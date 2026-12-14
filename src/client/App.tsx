import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { api, setCsrfToken, type ApiError } from './api.js';

type Grant = { action: string; groupIds?: string[] };
type User = { id: string; username: string; displayName: string; role: string; permissions: Grant[] };
type Group = { code: string; grade: string; displayName: string };
type Session = { id: string; groupCode: string; date: string; opensAt: string; startsAt: string; lateAt: string; closesAt: string; endsAt: string; status: string; groupName?: string };
type Marker = { kind: 'badge'; label: string; shape: string; color: string } | { kind: 'id'; label: string } | null;
type Student = { id: string; fullName: string; state: string; marker: Marker; attendance: { id: string; status: string; markedAt?: string; version:number; source: string } | null };
type View = 'home' | 'attendance' | 'students' | 'users';
type NetworkState = 'connected' | 'offline' | 'server-error';

function operationKey() {
  // LAN HTTP may not expose randomUUID, but getRandomValues remains available.
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 15) | 64;
  bytes[8] = (bytes[8] & 63) | 128;
  return Array.from(bytes, (b,i) => ([4,6,8,10].includes(i) ? '-' : '') + b.toString(16).padStart(2,'0')).join('');
}

const VIETNAMESE = new Intl.Collator('vi', { sensitivity: 'base', numeric: true });
const givenName = (name: string) => name.trim().split(/\s+/u).at(-1) ?? name;

function sortVietnamese(rows: Student[]): Student[] {
  return [...rows].sort((left, right) =>
    VIETNAMESE.compare(givenName(left.fullName), givenName(right.fullName)) ||
    VIETNAMESE.compare(left.fullName, right.fullName) || left.id.localeCompare(right.id));
}

function dateLabel(value: string, options: Intl.DateTimeFormatOptions = {}): string {
  return new Intl.DateTimeFormat('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', ...options }).format(new Date(value));
}

function timeLabel(value: string): string {
  return dateLabel(value, { hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
}

function hasPermission(user: User | null, action: string, groupCode: string | null = null): boolean {
  return Boolean(user?.permissions.some((grant) => {
    if (grant.action !== action && grant.action !== '*') return false;
    if (grant.groupIds?.includes('*')) return true;
    return groupCode !== null && grant.groupIds?.includes(groupCode);
  }));
}

function messageForError(error: unknown): string {
  if (error && typeof error === 'object' && 'message' in error) return String(error.message);
  return 'Yêu cầu chưa hoàn tất.';
}

function MarkerBadge({ marker }: { marker: Marker }) {
  if (!marker) return null;
  if (marker.kind === 'id') return <span className="student-id-marker" title={marker.label}>ID {marker.label}</span>;
  return <span className={`duplicate-marker ${marker.shape}`} style={{ backgroundColor: marker.color }} aria-label={`Mã trùng ${marker.label}`}>{marker.label}</span>;
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [duplicatesOnly, setDuplicatesOnly] = useState(false);
  const [view, setView] = useState<View>('home');
  const [groups, setGroups] = useState<Group[]>([]);
  const [groupCode, setGroupCode] = useState('9a');
  const [sessions, setSessions] = useState<Session[]>([]);
  const [session, setSession] = useState<Session | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [dashboard, setDashboard] = useState<{ groups: { code: string; grade: string; name: string; studentCount: number; nextSessionAt: string | null }[]; financialStatus: string } | null>(null);
  const [network, setNetwork] = useState<NetworkState>('server-error');
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState<'not-arrived' | 'all'>('not-arrived');
  const [search, setSearch] = useState('');
  const [searchBusy, setSearchBusy] = useState(false);
  const [feedback, setFeedback] = useState<string[]>([]);
  const pending = useRef(new Set<string>());
  const currentSession = useRef('');
  const requestVersion = useRef(0);
  const [unresolved, setUnresolved] = useState<string[]>([]);
  const unknownAck=unresolved[0];
  const blocked=network!=='connected' || !!unknownAck;
  useEffect(()=>{
    const record=(event:Event)=>{
      const id=(event as CustomEvent<string>).detail;
      setUnresolved(ids=>ids.includes(id)?ids:[...ids,id]);
      setDialog(null);
      setCorrection(null);
      setNetwork(navigator.onLine?'server-error':'offline');
    };
    window.addEventListener('unknown-write',record);
    return ()=>window.removeEventListener('unknown-write',record);
  },[]);
  const [dialog, setDialog] = useState<'student' | 'users' | null>(null);
  const [history, setHistory] = useState<{ studentId: string; name: string; events: { date: string; groupCode: string; status: string; markedAt: string }[] } | null>(null);
  const [historyLimit, setHistoryLimit] = useState<5 | 10>(5);
  const [users, setUsers] = useState<{ id: string; username: string; display_name: string; role_code: string; active: boolean; can_mark: boolean }[]>([]);
  const [correction, setCorrection] = useState<{ attendanceId: string; studentName: string; version?:number; leave?: string; studentId?: string } | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const canMark = hasPermission(user, 'attendance:mark', groupCode);
  const canCreateStudent = hasPermission(user, 'student:create', groupCode);
  const canEditAttendance = hasPermission(user, 'attendance:edit', groupCode);
  const canManageUsers = hasPermission(user, 'user:manage');

  const refreshRoster = useCallback(async (sessionId: string) => {
    const version = ++requestVersion.current;
    const result = await api<{ session: Session; students: Student[] }>(`/api/sessions/${sessionId}/attendance`);
    if (version !== requestVersion.current) return;
    setGroupCode(result.session.groupCode);
    currentSession.current = sessionId;
    setSession(result.session);
    setStudents(sortVietnamese(result.students));
  }, []);

  const loadWorkspace = useCallback(async (currentUser: User) => {
    const [groupResult, dashboardResult] = await Promise.all([
      api<{ groups: Group[] }>('/api/groups'),
      api<typeof dashboard>('/api/dashboard'),
    ]);
    setGroups(groupResult.groups.filter(g=>hasPermission(currentUser,'attendance:read',g.code)));
    setDashboard(dashboardResult);
    if (hasPermission(currentUser, 'attendance:read', '9a')) {
      const sessionResult = await api<{ sessions: Session[] }>('/api/sessions?group=9a');
      setSessions(sessionResult.sessions);
      const latest = sessionResult.sessions[0] ?? null;
      setSession(latest);
      if (latest) await refreshRoster(latest.id);
    } else {
      setSessions([]);
      setSession(null);
      setStudents([]);
    }
  }, [refreshRoster]);

  async function openRequestedView(actor: User) {
    const path=window.location.pathname;
    if (path==='/settings/users' && hasPermission(actor,'user:manage')) {
      setView('users');
      await loadUsers();
    } else if (path==='/students/new' && hasPermission(actor,'student:create','9a')) {
      setView('students');
      setDialog('student');
    } else if (path==='/students' && hasPermission(actor,'student:read','9a')) {
      setView('students');
    } else if ((path.startsWith('/attendance/') || path==='/schedule' || path==='/cards') && hasPermission(actor,'attendance:read','9a')) {
      if (path.startsWith('/attendance/')) {
        const selected=path.slice('/attendance/'.length);
        try {await refreshRoster(selected);}
        catch (error) {setPageError(messageForError(error));return;}
      }
      setView('attendance');
      if(path==='/cards') requestAnimationFrame(()=>searchRef.current?.focus());
    }
  }

  useEffect(() => {
    if (loading || !user) return;
    const path = dialog==='student' ? '/students/new' :
      view==='users'?'/settings/users':view==='students'?'/students':
      view==='attendance' && session ? '/attendance/'+session.id : '/dashboard';
    window.history.replaceState(null,'',path);
  },[view,session,dialog,user,loading]);

  useEffect(() => {
    let active = true;
    void api<{ user: User; csrfToken: string }>('/api/session').then(async (result) => {
      if (!active) return;
      setUser(result.user);

      setCsrfToken(result.csrfToken);
      await loadWorkspace(result.user);
      if (active) await openRequestedView(result.user);
    }).catch(() => undefined).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [loadWorkspace]);

  useEffect(() => {
    let active = true;
    const offline = () => setNetwork('offline');
    let disconnected = false;
    let checking=false;
    const check = async () => {
      if (!navigator.onLine) { disconnected=true; offline(); return; }
      if(checking) return;
      checking=true;
      try {
        await api('/api/health');
        if (user) {
          const fresh=await api<{user:User;csrfToken:string}>('/api/session');
          if (!active) return;
          if (fresh.user.id!==user.id) { window.location.reload(); return; }
          if (disconnected || JSON.stringify(user.permissions)!==JSON.stringify(fresh.user.permissions)) {
            setCsrfToken(fresh.csrfToken);
            if (!hasPermission(fresh.user,'attendance:read',groupCode)) {
              setStudents([]); setSession(null); setHistory(null); setView('home');
            } else if (currentSession.current) await refreshRoster(currentSession.current);
            if (JSON.stringify(user.permissions)!==JSON.stringify(fresh.user.permissions)) {
              setUser(fresh.user);
              setDialog(null);
              setCorrection(null);
              setUsers([]);
              setView('home');
              await loadWorkspace(fresh.user);
            }
          }
        }
        disconnected=false;
        if (active && navigator.onLine) setNetwork('connected');
      } catch (error) {
        disconnected=true;
        if (active && (error as ApiError).status===401) {window.location.reload();return;}
        if (active) setNetwork(navigator.onLine ? 'server-error' : 'offline');
      } finally {checking=false;}
    };
    void check();
    const timer = window.setInterval(() => { void check(); }, 2500);
    window.addEventListener('online', check);
    const onOffline=()=>{disconnected=true;offline();};
    window.addEventListener('offline',onOffline);
    return () => {
      active = false;
      window.clearInterval(timer);
      window.removeEventListener('online', check);
      window.removeEventListener('offline',onOffline);
    };
  }, [user,groupCode,loadWorkspace,refreshRoster]);

  useEffect(() => {
    if (!user || !session || view !== 'attendance' || network!=='connected') return;
    const timer = window.setInterval(() => {
      void refreshRoster(session.id).catch((error) => setPageError(messageForError(error)));
    }, 15000);
    return () => window.clearInterval(timer);
  }, [user, session, view, network, refreshRoster]);

  const filteredStudents = useMemo(() => {
    const arrived = (student: Student) => Boolean(student.attendance && !feedback.includes(student.id));
    const tab = activeTab === 'not-arrived'
      ? students.filter(student => !arrived(student))
      : [...students].sort((a,b)=>Number(arrived(a))-Number(arrived(b)));
    const counts = new Map<string,number>();
    const key = (s:Student)=>s.fullName.normalize('NFKC').toLocaleLowerCase('vi-VN');
    for (const row of tab) counts.set(key(row),(counts.get(key(row)) ?? 0)+1);
    const rows = duplicatesOnly ? tab.filter(row=>(counts.get(key(row)) ?? 0)>1) : tab;
    const query = search.trim().toLocaleLowerCase('vi-VN');
    if (!query) return rows;
    return rows.filter((student) => student.fullName.toLocaleLowerCase('vi-VN').includes(query) || student.id.toLocaleLowerCase('en-US').includes(query));
  }, [students, activeTab, search, feedback, duplicatesOnly]);

  const sessionReady = Boolean(session && !unknownAck && session.status !== 'closed' && session.status !== 'cancelled' && network === 'connected');
  const withinWindow = session?.status === 'open';

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoginError('');
    const data = new FormData(event.currentTarget);
    setLoading(true);
    try {
      const result = await api<{ user: User; csrfToken: string }>('/api/login', {
        method: 'POST', body: { username: data.get('username'), password: data.get('password') },
      });
      setUser(result.user);

      setCsrfToken(result.csrfToken);
      await loadWorkspace(result.user);
      setView('home');
      await openRequestedView(result.user);
    } catch (error) {
      setLoginError(messageForError(error));
    } finally {setLoading(false);}
  }

  async function handleLogout() {
    try {
      await api('/api/logout', { method: 'POST', body: {} });
    } catch {
      setPageError('Không xác nhận được đăng xuất. Kết nối lại để kiểm tra phiên.');
      return;
    }
    window.history.replaceState(null,'','/login');
    setCsrfToken(null);

    requestVersion.current++;
    currentSession.current='';
    setSession(null);
    setSessions([]);
    setGroupCode('9a');
    setUsers([]);
    setDialog(null);
    setCorrection(null);
    setHistory(null);
    setPageError('');
    setFeedback([]);
    setDuplicatesOnly(false);
    setSearch('');
    setActiveTab('not-arrived');
    setUnresolved([]);
    setUser(null);
    setStudents([]);
    setDashboard(null);
    setView('home');
  }

  async function changeGroup(nextGroup: string) {
    currentSession.current='';
    const version=++requestVersion.current;
    setSessions([]);
    setGroupCode(nextGroup);
    setDuplicatesOnly(false);
    setSearch('');
    setPageError('');
    setSession(null);
    setStudents([]);
    try {
      const result = await api<{ sessions: Session[] }>(`/api/sessions?group=${encodeURIComponent(nextGroup)}`);
      if (version!==requestVersion.current) return;
      setSessions(result.sessions);
      const latest = result.sessions[0] ?? null;
      setSession(latest);
      if (latest) await refreshRoster(latest.id);
      else if (hasPermission(user,'student:read',nextGroup)) {
        const directory=await api<{students:Student[]}>('/api/students?group='+encodeURIComponent(nextGroup));
        if (version===requestVersion.current) setStudents(directory.students);
      }
    } catch (error) {
      setPageError(messageForError(error));
    }
  }

  function applyConfirmedAttendance(studentId: string, attendance: Student['attendance']) {
    const list=document.querySelector<HTMLElement>('.attendance-view .roster-list');
    if (list) list.style.minHeight=list.offsetHeight+'px';
    setStudents((current) => current.map((student) => student.id === studentId ? { ...student, attendance } : student));
    requestVersion.current++;
    setFeedback(ids => [...ids,studentId]);
    window.setTimeout(() => {
      const row=document.activeElement?.closest<HTMLElement>('[data-student]');
      if (row?.dataset.student===studentId) {
        const next=row.nextElementSibling?.querySelector<HTMLElement>('button:enabled');
        (next ?? searchRef.current)?.focus({preventScroll:true});
      }
      setFeedback(ids=>ids.filter(id=>id!==studentId));
    },1200);

  }

  async function markStudent(student: Student) {
    if (!session || !canMark || !sessionReady || !withinWindow) return;
    if (pending.current.has(student.id) || feedback.includes(student.id)) return;
    pending.current.add(student.id);
    const operationId = operationKey();
    setPageError('');
    try {
      const result = await api<{ result: { attendanceId: string; status: string; markedAt: string; version:number; source?: string } }>(
        `/api/sessions/${session.id}/attendance`,
        { method: 'POST', body: { operationId, studentId: student.id } },
      );
      if (currentSession.current!==session.id) return;
      setSearch('');
      applyConfirmedAttendance(student.id, {
        id: result.result.attendanceId,
        status: result.result.status,
        markedAt: result.result.markedAt,
        version:result.result.version,
        source: result.result.source ?? 'online',
      });
    } catch (error) {
      const apiError = error as ApiError;
      if (apiError.status === 0 || apiError.status >= 500) {
        if(apiError.code==='OFFLINE') { setNetwork('offline'); return; }
        setPageError('Chưa xác định kết quả. Không gửi lại tự động; hãy đối chiếu máy chủ.');
      } else {
        setPageError(messageForError(error));
      }
    } finally {
      pending.current.delete(student.id);
    }
  }

  async function reconcileUnknownAck() {
    if (!unknownAck || network!=='connected') return;
    try {
      await api('/api/operations/'+unknownAck);
      if (currentSession.current) await refreshRoster(currentSession.current);
      else await changeGroup(groupCode);
      if (canManageUsers && view==='users') await loadUsers();
      setSearch('');
      setUnresolved(ids=>ids.filter(id=>id!==unknownAck));
      setPageError('Đã đối chiếu. Dữ liệu hiển thị theo trạng thái hiện tại của máy chủ.');
    } catch (error) {
      if ((error as ApiError).status===404) {
        setPageError('Chưa có kết quả. Kiểm tra danh sách và nhật ký trước khi thao tác lại.');
      } else setPageError(messageForError(error));
    }
  }

  async function submitScan(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (unknownAck) return;
    const value = search.trim().toLocaleLowerCase('vi-VN');
    if (!value) return;
    setSearchBusy(true);
    setPageError('');
    try {
      const result = await api<{ students: Student[] }>(`/api/students?group=${encodeURIComponent(groupCode)}&q=${encodeURIComponent(search.trim())}`);
      const exactId = result.students.find((student) => student.id.toLocaleLowerCase('en-US') === value);
      const exactName = result.students.filter((student) => student.fullName.toLocaleLowerCase('vi-VN') === value);
      if (!result.students.length) {
        const outside = groups.filter(g=>g.code!==groupCode && hasPermission(user,'student:read',g.code));
        const found = await Promise.all(outside.map(async g=>{
          const data=await api<{students:Student[]}>('/api/students?group='+encodeURIComponent(g.code)+'&q='+encodeURIComponent(value));
          return data.students.map(s=>g.displayName+' · '+s.fullName+' · '+s.id);
        }));
        const matches=found.flat();
        setPageError(matches.length ? 'Ngoài nhóm · '+matches.join(' / ')+' · Không điểm danh.' : 'Không tìm thấy học sinh.');
        return;
      }
      if (!canMark || !sessionReady || !withinWindow) {setPageError('Chỉ xem kết quả. Hiện không thể điểm danh.');return;}
      if (exactId) await markStudent(exactId);
      else if (exactName.length === 1) await markStudent(exactName[0]);
      else {
        setDuplicatesOnly(false);
        setPageError(exactName.length > 1 ? 'Tên trùng. Chọn đúng học sinh theo mã ổn định.' : 'Chọn một học sinh trong kết quả.');
      }
    } catch (error) {
      setPageError(messageForError(error));
    } finally {
      setSearchBusy(false);
      searchRef.current?.focus();
    }
  }

  async function loadHistory(student: Student) {
    setHistoryLimit(5);
    const result = await api<{ student: string; events: { date: string; groupCode: string; status: string; markedAt: string }[] }>(`/api/students/${student.id}/history?limit=5`);
    setHistory({ studentId: student.id, name: result.student, events: result.events });
  }

  async function showTenHistory() {
    if (!history) return;
    setHistoryLimit(10);
    const result = await api<{ student: string; events: { date: string; groupCode: string; status: string; markedAt: string }[] }>(`/api/students/${history.studentId}/history?limit=10`);
    setHistory({ studentId: history.studentId, name: result.student, events: result.events });
  }

  if (loading) return <div className="boot-screen"><div className="brand-mark">LH</div><p>Đang kết nối máy chủ…</p></div>;
  if (!user) {
    return <main className="login-layout">
      <section className="login-story">
        <div className="brand-lockup"><div className="brand-mark">LH</div><div><strong>Lớp Học Văn</strong><span>Sổ lớp học</span></div></div>
        <p className="eyebrow">SỔ LỚP HỌC · BẢN DÙNG THỬ</p>
        <h1>Mỗi buổi học,<br /><em>đúng một lượt.</em></h1>
        <p className="story-copy">Điểm danh trực tuyến theo ca. Mọi lần ghi đều chờ máy chủ xác nhận.</p>
        <div className="login-stamp"><span className="stamp-dot" /> Chỉ dùng dữ liệu giả</div>
      </section>
      <section className="login-panel">
        <div className="login-card">
          <div className="section-kicker">KHU VỰC NỘI BỘ</div>
          <h2>Đăng nhập</h2>
          <p>Dùng tài khoản demo được cấp cho máy này.</p>
          <form onSubmit={handleLogin} className="form-stack">
            <label>Tên đăng nhập<input name="username" autoComplete="username" required placeholder="owner.demo" /></label>
            <label>Mật khẩu<input name="password" type="password" autoComplete="current-password" required /></label>
            {loginError && <div className="form-error" role="alert">{loginError}</div>}
            <button className="button button-primary button-wide" type="submit">Vào sổ lớp <span>↗</span></button>
          </form>
          <div className="login-footnote"><span className="lock-symbol">●</span> Không có đăng ký công khai</div>
        </div>
      </section>
    </main>;
  }

  const selectedGroup = groups.find((group) => group.code === groupCode);
  const unmarkedCount = students.filter((student) => !student.attendance).length;
  const presentCount = students.filter((student) => ['present', 'late'].includes(student.attendance?.status ?? '')).length;
  const isSessionClosed = session?.status === 'closed';
  const isBeforeOpen = session?.status === 'scheduled';

  return <div className="app-shell">
    <header className="topbar">
      <button className="brand-lockup brand-button" onClick={() => setView('home')} aria-label="Về tổng quan">
        <div className="brand-mark">LH</div><div className="brand-name"><strong>Lớp Học Văn</strong><span>Sổ lớp học</span></div>
      </button>
      <div className="topbar-center"><span className={`connection-dot ${network}`} />
        <span>{network === 'connected' ? 'ĐANG KẾT NỐI' : network === 'offline' ? 'MẤT INTERNET' : 'MÁY CHỦ KHÔNG TRẢ LỜI'}</span>
      </div>
      <div className="topbar-user"><span className="user-avatar">{user.displayName.slice(0, 1)}</span><span className="user-name">{user.displayName}</span><button className="quiet-button" onClick={handleLogout}>Thoát</button></div>
    </header>

    {network !== 'connected' && <div className="network-banner" role="status">
      <strong>{network === 'offline' ? 'Mất kết nối Internet.' : 'Máy chủ hoặc cơ sở dữ liệu không truy cập được.'}</strong>
      <span> Thao tác ghi đang khóa. Không lưu ngoại tuyến.</span>
    </div>}
    {pageError && <div className="page-alert" role="status"><span>{pageError}</span><button onClick={() => setPageError('')} aria-label="Đóng thông báo">×</button></div>}

    <div className="workspace">
      <aside className="sidebar">
        <div className="sidebar-label">KHÔNG GIAN LÀM VIỆC</div>
        <nav className="nav-list" aria-label="Điều hướng chính">
          <button className={`nav-item ${view === 'home' ? 'active' : ''}`} onClick={() => setView('home')}><span className="nav-icon">⌂</span><span>Tổng quan</span></button>
          {groups.length>0 && <button className={`nav-item ${view === 'attendance' ? 'active' : ''}`} onClick={() => setView('attendance')}><span className="nav-icon">✓</span><span>Điểm danh</span>{unmarkedCount > 0 && <span className="nav-count">{unmarkedCount}</span>}</button>}
          {hasPermission(user,'student:read',groupCode) && <button className={`nav-item ${view === 'students' ? 'active' : ''}`} onClick={() => setView('students')}><span className="nav-icon">◇</span><span>Học sinh</span></button>}
          {canManageUsers && <button className={`nav-item ${view === 'users' ? 'active' : ''}`} onClick={() => { setView('users'); void loadUsers(); }}><span className="nav-icon">◌</span><span>Tài khoản</span></button>}
        </nav>
      </aside>

      <main className="main-content">
        {view === 'home' && <section className="page-view">
          <div className="page-heading">
            <div><div className="eyebrow">LỚP HỌC VĂN</div><h1>Tổng quan</h1><p>Nhịp học hôm nay, trong một màn hình.</p></div>
            <span className="date-pill">{dateLabel(new Date().toISOString(), { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })}</span>
          </div>
          <div className="summary-grid">
            <article className="summary-card highlight-card"><div className="summary-top"><span>NHÓM ĐƯỢC CẤP</span><span className="summary-symbol">01</span></div><strong>{groups.length}</strong><p>nhóm được xem</p><div className="summary-foot"><span className="tiny-live" /> Dữ liệu giả, máy chủ là nguồn chính</div></article>
            <article className="summary-card"><div className="summary-top"><span>{selectedGroup?.displayName ?? 'Ca học'}</span><span className="summary-symbol pale">↗</span></div><strong>{presentCount}<small> / {session ? students.length : '—'}</small></strong><p>{session ? session.date+' · Có mặt / danh sách' : 'Chưa chọn ca'}</p>{session && <button className="text-link" onClick={() => setView('attendance')}>Mở điểm danh <span>→</span></button>}</article>
            <article className="summary-card finance-card"><div className="summary-top"><span>HỌC PHÍ</span><span className="locked-label">CHƯA SẴN SÀNG</span></div><strong className="finance-placeholder">—</strong><p>Phần tài chính chưa thuộc lát S0/S1.</p><span className="finance-lock">Thu tiền đang khóa</span></article>
          </div>
          {groups.length===0 && <p>Bạn chưa được cấp quyền xem lớp học.</p>}
          {session && <div className="dashboard-note">Ca {session.date} · {session.status==='open'?'Đang mở':session.status==='scheduled'?'Sắp mở':session.status==='closed'?'Đã chốt':'Đã hủy'} · Chưa ghi nhận: {unmarkedCount} · Khách: chưa có dữ liệu</div>}
          <div className="section-heading"><div><div className="section-kicker">NHÓM LỚP</div><h2>Danh sách nhóm</h2></div><span className="section-note">Điểm danh trực tuyến · 9A</span></div>
          <div className="group-grid">{dashboard?.groups.map((item) => {
            const enabled = item.code === '9a' && hasPermission(user, 'attendance:read', item.code);
            return <button className={`group-card ${enabled ? 'group-card-ready' : ''}`} key={item.code} onClick={() => { if (enabled) { void changeGroup(item.code); setView('attendance'); } }} disabled={!enabled}>
              <span className="group-grade">KHỐI {item.grade}</span><strong>{item.name}</strong><span className="group-meta">{item.studentCount} hồ sơ đăng ký</span>
              {enabled ? <span className="group-action">Mở ca 9A <b>→</b></span> : <span className="group-action muted">Chỉ xem</span>}
            </button>;
          })}</div>
          <div className="dashboard-note"><span className="note-mark">i</span><span>Mọi trạng thái điểm danh chỉ hiện sau xác nhận từ máy chủ. Khi mất kết nối, ứng dụng khóa ghi và không xếp hàng thao tác.</span></div>
        </section>}

        {view === 'attendance' && <section className="page-view attendance-view">
          <div className="page-heading attendance-heading">
            <div><div className="eyebrow">ĐIỂM DANH TRỰC TUYẾN · {selectedGroup?.displayName ?? 'NHÓM LỚP'}</div><h1>Điểm danh</h1><p>Quét mã, tìm tên hoặc chọn học sinh trong danh sách.</p></div>
            <div className="session-date">{session ? <><span>CA HỌC</span><strong>{dateLabel(`${session.date}T12:00:00+07:00`, { weekday: 'long', day: '2-digit', month: 'long' })}</strong></> : <span>Chưa có ca fixture</span>}</div>
          </div>
          <div className="session-toolbar">
            <label className="group-select-label">NHÓM<select value={groupCode} onChange={(event) => void changeGroup(event.target.value)}>{groups.map((group) => <option value={group.code} key={group.code}>{group.displayName}</option>)}</select></label>
            {session ? <div className="session-time"><span className="session-live-dot" /><div><strong>{session.groupCode.toUpperCase()} · {timeLabel(session.startsAt).slice(0,5)} – {timeLabel(session.endsAt).slice(0,5)}</strong><small>Mở {timeLabel(session.opensAt)} <i>·</i> Chốt {timeLabel(session.closesAt)}</small></div></div> : <div className="session-empty">Nhóm này chưa có ca được cấp.</div>}
            {canCreateStudent && <button className="button button-outline" onClick={() => setDialog('student')}><span className="plus">＋</span> Thêm học sinh</button>}
          </div>

          {sessions.length>0 && <label className="session-picker">Lịch nhóm · Chọn buổi <select aria-label="Chọn buổi" value={session?.id ?? ''} disabled={!!unknownAck} onChange={event=>void refreshRoster(event.target.value).catch(error=>setPageError(messageForError(error)))}>{sessions.map(s=><option key={s.id} value={s.id}>{s.date} · {s.groupCode.toUpperCase()} · {timeLabel(s.startsAt).slice(0,5)}–{timeLabel(s.endsAt).slice(0,5)}</option>)}</select></label>}
          {session && <>
            {isBeforeOpen && <div className="session-banner upcoming"><span className="banner-icon">◷</span><span>Ca chưa mở. Có thể xem fixture; thao tác điểm danh mở lúc {timeLabel(session.opensAt)}.</span><strong>SẮP MỞ</strong></div>}
            {isSessionClosed ? <div className="session-banner closed"><span className="banner-icon">✓</span><span>Ca đã đóng lúc {timeLabel(session.closesAt)}. Lượt chưa đến được chốt bởi máy chủ.</span><strong>ĐÃ ĐÓNG</strong></div> : null}
            {session.status === 'cancelled' && <div className="session-banner closed"><span>Buổi hủy. Không chốt vắng.</span></div>}
          </>}

          <form className="scan-search" onSubmit={submitScan}>
            <span className="scan-glyph">⌕</span><input ref={searchRef} value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Quét mã hoặc tìm tên" aria-label="Quét mã hoặc tìm học sinh" />
            {search && <button type="button" className="clear-search" onClick={() => { setSearch(''); searchRef.current?.focus(); }}>Xóa</button>}
            <button type="submit" className="scan-submit" disabled={!search.trim() || searchBusy || network !== 'connected'}>{searchBusy ? 'Đang tìm…' : 'Tìm / quét'}</button>
          </form>
          <div className="scan-hint">Máy quét mã dạng bàn phím: quét vào ô trên rồi nhấn Enter. Tên trùng cần chọn theo ID.</div>

          <div className="roster-header">
            <div className="roster-tabs" role="tablist" aria-label="Lọc danh sách">
              <button role="tab" aria-selected={activeTab === 'not-arrived'} className={activeTab === 'not-arrived' ? 'selected' : ''} onClick={() => setActiveTab('not-arrived')}>Chưa đến <span>{unmarkedCount}</span></button>
              <button role="tab" aria-selected={activeTab === 'all'} className={activeTab === 'all' ? 'selected' : ''} onClick={() => setActiveTab('all')}>Tất cả <span>{students.length}</span></button>
            </div>
            <button className="button button-outline duplicate-toggle" aria-pressed={duplicatesOnly} onClick={()=>setDuplicatesOnly(!duplicatesOnly)}>Trùng tên</button>
            <div className="roster-summary"><span className="present-dot" /> {presentCount} đã xác nhận</div>
          </div>

          <div className="roster-list" key={[session?.id,search,activeTab,duplicatesOnly].join(':')}>
            {!session && <div className="empty-state"><div className="empty-illustration">9A</div><h3>Chưa có ca để điểm danh</h3><p>Chọn nhóm 9A để mở fixture được cấp.</p></div>}
            {session && filteredStudents.map((student) => <article data-student={student.id} className={`student-row ${feedback.includes(student.id) ? 'student-confirmed' : ''}`} key={student.id}>
              <div className="student-avatar">{givenName(student.fullName).slice(0,1)}</div>
              <div className="student-main"><div className="student-title"><strong>{student.fullName}</strong><MarkerBadge marker={student.marker} />{student.state !== 'studying' && <span className={`state-tag state-${student.state}`}>{student.state === 'pending' ? 'Chờ nhập học' : student.state === 'paused' ? 'Tạm nghỉ' : student.state}</span>}</div><div className="student-subline">{student.marker?.kind!=='id' && <code>{student.id}</code>}{student.attendance?.markedAt && <span>Ghi lúc {timeLabel(student.attendance.markedAt)}</span>}</div></div>
              <div className="student-actions">
                {student.attendance ? <><span className={`attendance-status ${student.attendance.status}`}>{student.attendance.status === 'present' ? 'Có mặt' : student.attendance.status === 'late' ? 'Đi trễ' : student.attendance.status === 'absent' ? 'Vắng' : 'Có phép'}</span>{canEditAttendance && session?.status!=='cancelled' && <button className="mini-action" disabled={blocked} onClick={() => setCorrection({ attendanceId: student.attendance!.id, version:student.attendance!.version, studentName: student.fullName })}>Sửa</button>}</> : <button className="mark-button" onClickCapture={event=>{const row=event.currentTarget.closest('article'); (row?.querySelector('.history-button') as HTMLElement)?.focus({preventScroll:true});}} disabled={!canMark || !sessionReady || !withinWindow || !['pending', 'studying'].includes(student.state)} onClick={() => void markStudent(student)}>{feedback.includes(student.id) ? <><span className="check-mark">✓</span> Đã ghi</> : 'Ghi có mặt'}</button>}
                {canEditAttendance && student.state==='studying' && !student.attendance && !isSessionClosed && session.status!=='cancelled' && <button className="mini-action" disabled={blocked} onClick={()=>setCorrection({attendanceId:'',studentName:student.fullName,leave:'/api/sessions/'+session.id+'/attendance/excuse',studentId:student.id})}>Nghỉ phép</button>}
                <button className="history-button" title="Xem lịch sử 5 lượt gần nhất" onClick={() => void loadHistory(student).catch((error) => setPageError(messageForError(error)))}>Lịch sử</button>
              </div>
            </article>)}
            {session && filteredStudents.length === 0 && <div className="empty-state compact"><h3>{activeTab === 'not-arrived' ? 'Không còn học sinh chưa đến' : 'Không tìm thấy học sinh'}</h3><p>{activeTab === 'not-arrived' ? 'Danh sách cập nhật sau xác nhận máy chủ.' : 'Thử tên khác hoặc quét lại ID.'}</p></div>}
          </div>
          <div className="attendance-footer"><span><b>{students.length}</b> hồ sơ trong nhóm</span><span>Học phí: <b className="fee-fixture">Fixture · chưa sẵn sàng</b></span><button disabled title="Thu tiền thuộc lát chưa được cấp">Thu tiền đang khóa</button></div>
        </section>}

        {view === 'students' && <section className="page-view">
          <div className="page-heading"><div><div className="eyebrow">HỒ SƠ GIẢ · TÌM KIẾM VÀ ĐĂNG KÝ</div><h1>Học sinh</h1><p>Mỗi hồ sơ giữ ID riêng. Tên trùng chỉ cảnh báo, không tự gộp.</p></div>{canCreateStudent && <button className="button button-primary" onClick={() => setDialog('student')}>＋ Thêm học sinh</button>}</div>
          <div className="student-search-row"><select value={groupCode} onChange={(event) => void changeGroup(event.target.value)}>{groups.map((group) => <option value={group.code} key={group.code}>{group.displayName}</option>)}</select><div className="search-wrap"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Tìm theo tên hoặc ID ổn định" /></div></div>
          <div className="roster-list directory-list">{sortVietnamese(students.filter((student) => !search.trim() || student.fullName.toLowerCase().includes(search.toLowerCase()) || student.id.includes(search.trim()))).map((student) => <article className="student-row" key={student.id}><div className="student-avatar">{givenName(student.fullName).slice(0,1)}</div><div className="student-main"><div className="student-title"><strong>{student.fullName}</strong><MarkerBadge marker={student.marker} /></div><div className="student-subline"><code>{student.id}</code><span>{selectedGroup?.displayName}</span></div></div><span className={`state-tag state-${student.state}`}>{student.state === 'studying' ? 'Đang học' : student.state === 'pending' ? 'Chờ nhập học' : 'Tạm nghỉ'}</span></article>)}
          </div>
        </section>}

        {view === 'users' && <section className="page-view">
          <div className="page-heading"><div><div className="eyebrow">S0 · QUYỀN TÀI KHOẢN</div><h1>Tài khoản nội bộ</h1><p>Quyền kiểm tra ở máy chủ theo từng yêu cầu.</p></div><button className="button button-primary" onClick={() => { setDialog('users'); void loadUsers(); }}>＋ Tạo tài khoản</button></div>
          <div className="user-table"><div className="user-table-head"><span>NGƯỜI DÙNG</span><span>VAI TRÒ</span><span>TRẠNG THÁI</span></div>{users.map((item) => <div className="user-table-row" key={item.id}><div className="user-table-person"><span className="user-avatar">{item.display_name.slice(0, 1)}</span><div><strong>{item.display_name}</strong><small>{item.username}</small></div></div><span className="role-pill">{item.role_code === 'admin' ? 'Quản trị S0/S1' : item.role_code === 'support' ? 'Hỗ trợ 9A' : 'Đọc fixture'}</span><span className="active-state">{item.role_code==='support' && <button className="button button-outline" disabled={blocked} onClick={()=>void api('/api/users/'+item.id+'/mark',{method:'PUT',body:{operationId:operationKey(),enabled:!item.can_mark}}).then(loadUsers).catch(error=>setPageError(messageForError(error)))}>{item.can_mark?'Thu hồi điểm danh':'Cấp điểm danh'}</button>} ● {item.active ? 'Đang hoạt động' : 'Đã khóa'}</span></div>)}</div>
          <div className="dashboard-note"><span className="note-mark">i</span><span>Tạo mới chỉ cấp vai trò hỗ trợ 9A hoặc đọc fixture. Không thể tạo quyền tài chính, phụ huynh, duyệt, chi hay khóa kỳ.</span></div>
        </section>}
      </main>
    </div>

    <fieldset className="write-forms" disabled={blocked}>
    {dialog === 'student' && <StudentDialog groups={groups} selectedGroup={groupCode} session={session} canMark={canMark && sessionReady && withinWindow} onClose={() => setDialog(null)} onDone={async (code) => { if (session && session.groupCode===code) await refreshRoster(session.id); else await changeGroup(code); setDialog(null); const data=await api<typeof dashboard>('/api/dashboard');setDashboard(data); }} />}
    {dialog === 'users' && <UserDialog onClose={() => setDialog(null)} onDone={async () => { setDialog(null); await loadUsers(); }} onError={(message) => setPageError(message)} />}
    {history && <div className="modal-scrim" onMouseDown={(event) => { if (event.target === event.currentTarget) setHistory(null); }}><section className="side-panel history-panel" role="dialog" aria-modal="true" aria-label={`Lịch sử ${history.name}`}><button className="modal-close" onClick={() => setHistory(null)}>×</button><div className="section-kicker">LỊCH SỬ ĐIỂM DANH</div><h2>{history.name}</h2><p>Nhóm gốc / thực tế · Giờ máy chủ · Học phí chưa sẵn sàng.</p><button className="button button-outline" disabled>Thu tiền đang khóa</button><div className="history-list">{history.events.map((event, index) => <div className="history-row" key={`${event.date}-${index}`}><span className="history-date">{dateLabel(`${event.date}T12:00:00+07:00`, { day: '2-digit', month: 'short' })}</span><span className="history-group">{event.groupCode.toUpperCase()}/{event.groupCode.toUpperCase()}</span><span className={`attendance-status ${event.status}`}>{event.status === 'present' ? 'Có mặt' : event.status === 'late' ? 'Đi trễ' : event.status === 'absent' ? 'Vắng' : 'Có phép'}</span><time>{timeLabel(event.markedAt)}</time></div>)}{history.events.length === 0 && <div className="empty-state compact">Chưa có lượt lịch sử.</div>}</div>{historyLimit === 5 && <button className="button button-outline button-wide" onClick={() => void showTenHistory().catch(error=>setPageError(messageForError(error)))}>Xem 10 lượt gần nhất</button>}</section></div>}
    {correction && <CorrectionDialog target={correction} onClose={() => setCorrection(null)} onDone={async () => { setCorrection(null); if (session) await refreshRoster(session.id); }} onError={(message) => setPageError(message)} />}
    </fieldset>
    {unknownAck && <div className="unknown-ack"><div><strong>Chưa xác định kết quả</strong><span>Kiểm tra nhật ký máy chủ. Không tự gửi lại.</span></div><button className="button button-light" disabled={network!=='connected'} onClick={() => void reconcileUnknownAck()}>Đối chiếu</button></div>}
      <footer className="mobile-footer"><span>Dữ liệu giả</span><span className="footer-live">{network === 'connected' ? 'ONLINE' : 'GHI ĐANG KHÓA'}</span></footer>
  </div>;

  async function loadUsers() {
    try {
      const result = await api<{ users: typeof users }>('/api/users');
      setUsers(result.users);
    } catch (error) { setPageError(messageForError(error)); }
  }
}

function StudentDialog({ groups, selectedGroup, session, canMark, onClose, onDone }: {
  groups: Group[]; selectedGroup: string; session: Session | null; canMark: boolean;
  onClose: () => void; onDone: (code:string) => Promise<void>;
}) {
  const [groupCode, setGroupCode] = useState(selectedGroup);
  const [busy, setBusy] = useState(false);
  const [duplicate, setDuplicate] = useState<{ fields: Record<string, FormDataEntryValue>; mark: boolean; operationId: string; matches: { id: string; fullName: string }[] } | null>(null);
  const [fieldError, setFieldError] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const group = groups.find((item) => item.code === groupCode);

  async function save(form: HTMLFormElement, mark = false, confirmed?: typeof duplicate) {
    const fields = confirmed?.fields ?? Object.fromEntries(new FormData(form).entries());
    const operationId = confirmed?.operationId ?? operationKey();
    setBusy(true);
    setFieldError('');
    try {
      await api('/api/students', { method: 'POST', body: {
        grade: fields.grade,
        groupCode: fields.groupCode,
        fullName: fields.fullName,
        guardianPhone: fields.guardianPhone,
        school: fields.school,
        confirmDuplicate: Boolean(confirmed), operationId,
        ...(mark && session ? { sessionId: session.id } : {}),
      } });
      await onDone(groupCode);
    } catch (error) {
      const apiError = error as ApiError;
      if (apiError.code === 'DUPLICATE_NAME') {
        const details = apiError.details as { matches?: { id: string; fullName: string }[] } | undefined;
        setDuplicate({ fields, mark, operationId, matches: details?.matches ?? [] });
      }
      else setFieldError(messageForError(error));
    } finally { setBusy(false); }
  }

  return <div className="modal-scrim" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="student-modal-title">
    <button className="modal-close" onClick={onClose} aria-label="Đóng">×</button><div className="section-kicker">S1 · ĐĂNG KÝ NHANH</div><h2 id="student-modal-title">Thêm học sinh</h2><p>Ba trường bắt buộc. Hệ thống cấp ID ổn định từ máy chủ.</p>
    <form ref={formRef} className="form-stack" onSubmit={(event) => { event.preventDefault(); void save(event.currentTarget); }}>
      <label>Khối<select name="grade" value={group?.grade ?? ''} onChange={(event) => { const first = groups.find((item) => item.grade === event.target.value); if (first) setGroupCode(first.code); }} required>{[...new Set(groups.map((item) => item.grade))].map((grade) => <option value={grade} key={grade}>Khối {grade}</option>)}</select></label>
      <label>Nhóm<select name="groupCode" value={groupCode} onChange={(event) => setGroupCode(event.target.value)} required>{groups.map((item) => <option value={item.code} key={item.code}>{item.displayName}</option>)}</select></label>
      <label>Họ và tên<input name="fullName" required maxLength={120} autoFocus placeholder="Ví dụ: Nguyễn Minh An" /></label>
      <div className="field-grid"><label>SĐT phụ huynh <span className="optional">Tùy chọn</span><input name="guardianPhone" maxLength={40} inputMode="tel" /></label><label>Trường <span className="optional">Tùy chọn</span><input name="school" maxLength={120} /></label></div>
      {fieldError && <div className="form-error" role="alert">{fieldError}</div>}
      <div className="modal-actions"><button className="button button-outline" type="button" onClick={onClose}>Hủy</button><button className="button button-outline" type="submit" disabled={busy}>{busy ? 'Đang lưu…' : 'Lưu hồ sơ'}</button><button className="button button-primary" type="button" disabled={!canMark || busy || groupCode !== '9a'} onClick={() => { if (formRef.current?.reportValidity()) void save(formRef.current, true); }}>{busy ? 'Đang lưu…' : 'Lưu & điểm danh'}</button></div>
      {!canMark && <small className="form-hint">Lưu & điểm danh chỉ bật khi ca mở và máy chủ kết nối.</small>}
    </form>
    {duplicate && <div className="confirm-scrim"><section className="confirm-card" role="alertdialog" aria-modal="true"><div className="duplicate-warning-icon">!</div><div className="section-kicker">CẢNH BÁO TRÙNG TÊN</div><h3>Đã có hồ sơ cùng tên</h3><p>Không gộp hồ sơ. Đối chiếu ID rồi xác nhận nếu đây là học sinh khác.</p><div className="duplicate-match-list">{duplicate.matches.map((match) => <span key={match.id}>{match.fullName}<code>{match.id}</code></span>)}</div><div className="modal-actions"><button className="button button-outline" onClick={() => setDuplicate(null)}>Quay lại</button><button className="button button-primary" disabled={busy} onClick={() => { if (formRef.current) void save(formRef.current, duplicate.mark, duplicate); }}>{busy ? 'Đang lưu…' : 'Đây là người khác'}</button></div></section></div>}
  </section></div>;
}

function UserDialog({ onClose, onDone, onError }: { onClose: () => void; onDone: () => Promise<void>; onError: (message: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    setBusy(true);
    setError('');
    try {
      await api('/api/users', { method: 'POST', body: {
        operationId:operationKey(), username: values.get('username'), displayName: values.get('displayName'), password: values.get('password'), role: values.get('role'),
      } });
      await onDone();
    } catch (cause) { setError(messageForError(cause)); onError(messageForError(cause)); }
    finally { setBusy(false); }
  }
  return <div className="modal-scrim"><section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="user-modal-title"><button className="modal-close" onClick={onClose}>×</button><div className="section-kicker">S0 · QUYỀN HẸP</div><h2 id="user-modal-title">Tạo tài khoản nội bộ</h2><p>Vai trò được cấp sẵn. Không có quyền tài chính hoặc phụ huynh.</p><form className="form-stack" onSubmit={(event) => void submit(event)}><label>Tên đăng nhập<input name="username" minLength={3} maxLength={64} required autoComplete="off" /></label><label>Tên hiển thị<input name="displayName" minLength={2} maxLength={100} required /></label><label>Mật khẩu giả<input name="password" type="password" minLength={12} maxLength={128} required autoComplete="new-password" /></label><label>Vai trò<select name="role"><option value="support">Hỗ trợ · nhóm 9A</option><option value="mother">Đọc fixture</option></select></label>{error && <div className="form-error">{error}</div>}<div className="modal-actions"><button type="button" className="button button-outline" onClick={onClose}>Hủy</button><button className="button button-primary" disabled={busy}>{busy ? 'Đang tạo…' : 'Tạo tài khoản'}</button></div></form></section></div>;
}

function CorrectionDialog({ target, onClose, onDone, onError }: { target: { attendanceId: string; studentName: string; version?:number; leave?: string; studentId?: string }; onClose: () => void; onDone: () => Promise<void>; onError: (message: string) => void }) {
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setBusy(true);
    try {
      if (target.leave) await api(target.leave,{method:'POST',body:{operationId:operationKey(),studentId:target.studentId,reason:fields.get('reason')}});
      else await api(`/api/attendance/${target.attendanceId}/correction`, { method: 'PUT', body: { operationId:operationKey(), expectedVersion:target.version, status: fields.get('status'), reason: fields.get('reason') } });
      await onDone();
    } catch (error) { onError(messageForError(error)); }
    finally { setBusy(false); }
  }
  return <div className="modal-scrim"><section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="correction-title"><button className="modal-close" onClick={onClose}>×</button><div className="section-kicker">SỬA RIÊNG · CÓ AUDIT</div><h2 id="correction-title">{target.leave?'Xác nhận nghỉ phép cho':'Sửa lượt của'} {target.studentName}</h2><p>Máy chủ lưu trạng thái trước, sau, người sửa và lý do.</p><form className="form-stack" onSubmit={(event) => void submit(event)}>{!target.leave && <label>Trạng thái<select name="status"><option value="present">Có mặt</option><option value="late">Đi trễ</option><option value="excused">Có phép</option><option value="absent">Vắng</option></select></label>}<label>Lý do<input name="reason" minLength={4} maxLength={500} required /></label><div className="modal-actions"><button type="button" className="button button-outline" onClick={onClose}>Hủy</button><button className="button button-primary" disabled={busy}>{busy ? 'Đang lưu…' : 'Lưu sửa đổi'}</button></div></form></section></div>;
}

export default App;
