import assert from 'node:assert/strict';
import test, { after, before } from 'node:test';

import { startFixture } from './fixture.mjs';
import { randomUUID } from 'node:crypto';
let fixture, pool;
const testSessionA = '40000000-0000-4000-8000-000000000001';
const testSessionB = '40000000-0000-4000-8000-000000000002';
const testSessionC = '40000000-0000-4000-8000-000000000003';
const testStudentId = '10000000-0000-4000-8000-000000000002';
const operationA = '50000000-0000-4000-8000-000000000001';
const operationB = '50000000-0000-4000-8000-000000000002';
const operationC = '50000000-0000-4000-8000-000000000003';
const createdStudentIds = [];
let baseUrl;

async function login(username, password) {
  const response = await fetch(`${baseUrl}/api/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: baseUrl },
    body: JSON.stringify({ username, password }),
  });
  const body = await response.json();
  assert.equal(response.status, 200, JSON.stringify(body));
  return { cookie: response.headers.get('set-cookie').split(';')[0], csrf: body.csrfToken };
}

async function api(path, auth, options = {}) {
  const headers = { ...(options.body ? { 'Content-Type': 'application/json' } : {}), Origin: baseUrl, Cookie: auth.cookie };
  if (options.method && options.method !== 'GET') headers['X-CSRF-Token'] = auth.csrf;
  const response = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers: { ...headers, ...options.headers },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  return { response, body: await response.json() };
}

before(async () => {
  fixture = await startFixture();
  ({pool,baseUrl} = fixture);
  const now = await pool.query(
    "SELECT clock_timestamp() AS now, to_char(clock_timestamp() AT TIME ZONE 'Asia/Ho_Chi_Minh', 'YYYY-MM-DD') AS local_date",
  );
  const opens = new Date(now.rows[0].now.getTime() - 60_000);
  const late = new Date(now.rows[0].now.getTime() + 86_400_000);
  const closes = new Date(now.rows[0].now.getTime() + 172_800_000);
  const ends = new Date(closes.getTime() + 900_000);
  for (const [id, groupCode, day] of [
    [testSessionA, '9a', '2099-01-01'], [testSessionB, '9a', '2099-01-02'], [testSessionC, '9a', '2099-01-03'],
  ]) {
    await pool.query(
      `INSERT INTO sessions (id, group_code, local_date, opens_at, starts_at, late_at, closes_at, ends_at, status)
       VALUES ($1, $2, $3::date, $4, $4, $5, $6, $7, 'open')`,
      [id, groupCode, day, opens, late, closes, ends],
    );
  }

});

after(async () => {
  await fixture?.close();
});

test('HTTP integration: login, server RBAC, registration warning, attendance replay and revocation', async (t) => {
  const owner = await login('owner.demo', process.env.DEMO_OWNER_PASSWORD);
  const support = await login('support.demo', process.env.DEMO_SUPPORT_PASSWORD);

  await t.test('health and group fixtures use the live PostgreSQL service', async () => {
    const health = await fetch(`${baseUrl}/api/health`);
    assert.equal(health.status, 200);
    assert.equal((await health.json()).database, 'ok');
    const groups = await api('/api/groups', support);
    assert.equal(groups.response.status, 200);
    assert.deepEqual(groups.body.groups.map((group) => group.code), ['g8', '9a', '9b', '10a', '10b']);
    const dashboard = await api('/api/dashboard', support);
    assert.equal(dashboard.response.status, 200);
    assert.equal(dashboard.body.groups.find((group) => group.code === '9a').studentCount, 10);
    const history = await api(`/api/students/10000000-0000-4000-8000-000000000001/history?limit=10`, support);
    assert.equal(history.response.status, 200);
    assert.equal(history.body.events.length, 10);
  });

  await t.test('student history checks current server permission after revocation', async () => {
    const user = await pool.query("SELECT id FROM users WHERE username = 'support.demo'");
    await pool.query("DELETE FROM user_permissions WHERE user_id = $1 AND action = 'attendance:read' AND group_code = '9a'", [user.rows[0].id]);
    try {
      const denied = await api('/api/students/10000000-0000-4000-8000-000000000001/history?limit=5', support);
      assert.equal(denied.response.status, 404);
    } finally {
      await pool.query("INSERT INTO user_permissions (user_id, action, group_code) VALUES ($1, 'attendance:read', '9a') ON CONFLICT DO NOTHING", [user.rows[0].id]);
    }
  });

  await t.test('direct API enforces support scope and denies account administration', async () => {
    const allowed = await api('/api/sessions?group=9a', support);
    assert.equal(allowed.response.status, 200);
    const outside = await api('/api/sessions?group=9b', support);
    assert.equal(outside.response.status, 404);
    const denied = await api('/api/users', support, { method: 'POST', body: {
      username: 'denied.demo', displayName: 'Denied test', password: 'fake-password-1234', role: 'support',
    } });
    assert.equal(denied.response.status, 403);
  });

  await t.test('duplicate student names require confirmation and keep separate stable IDs', async () => {
    const input = { grade: '9', groupCode: '9a', fullName: 'Trần Minh', guardianPhone: '', school: '' };
    const warning = await api('/api/students', owner, { method: 'POST', body: input });
    assert.equal(warning.response.status, 409);
    assert.equal(warning.body.error, 'DUPLICATE_NAME');
    const confirmed = await api('/api/students', owner, { method: 'POST', body: { ...input, confirmDuplicate: true } });
    assert.equal(confirmed.response.status, 201);
    assert.equal(confirmed.body.duplicateWarning, true);
    assert.equal(confirmed.body.matches.length, 2);
    assert.notEqual(confirmed.body.student.id, confirmed.body.matches[0]);
    createdStudentIds.push(confirmed.body.student.id);
  });

  await t.test('attendance commits once, replays after closure, conflicts on changed operation, and stays unique', async () => {
    const marked = await api(`/api/sessions/${testSessionA}/attendance`, owner, {
      method: 'POST', body: { operationId: operationA, studentId: testStudentId },
    });
    assert.equal(marked.response.status, 200, JSON.stringify(marked.body));
    assert.equal(marked.body.result.status, 'present');
    assert.equal(marked.body.result.duplicate, false);

    const distinct = await api(`/api/sessions/${testSessionA}/attendance`, owner, {
      method: 'POST', body: { operationId: operationB, studentId: testStudentId },
    });
    assert.equal(distinct.response.status, 200);
    assert.equal(distinct.body.result.duplicate, true);
    await pool.query("UPDATE sessions SET status = 'closed' WHERE id = $1", [testSessionA]);

    const replay = await api(`/api/sessions/${testSessionA}/attendance`, owner, {
      method: 'POST', body: { operationId: operationA, studentId: testStudentId },
    });
    assert.equal(replay.response.status, 200);
    assert.equal(replay.body.result.attendanceId, marked.body.result.attendanceId);
    const conflict = await api(`/api/sessions/${testSessionB}/attendance`, owner, {
      method: 'POST', body: { operationId: operationA, studentId: testStudentId },
    });
    assert.equal(conflict.response.status, 409);
    const stored = await pool.query('SELECT count(*)::int AS count FROM attendance WHERE session_id = $1 AND student_id = $2', [testSessionA, testStudentId]);
    assert.equal(stored.rows[0].count, 1);
    const lookup = await api(`/api/operations/${operationA}`, owner);
    assert.equal(lookup.body.result.attendanceId, marked.body.result.attendanceId);
  });

  await t.test('revocation is checked again at the write boundary', async () => {
    const user = await pool.query("SELECT id FROM users WHERE username = 'support.demo'");
    await pool.query("DELETE FROM user_permissions WHERE user_id = $1 AND action = 'attendance:mark' AND group_code = '9a'", [user.rows[0].id]);
    try {
      const denied = await api(`/api/sessions/${testSessionC}/attendance`, support, {
        method: 'POST', body: { operationId: operationC, studentId: testStudentId },
      });
      assert.equal(denied.response.status, 403);
    } finally {
      await pool.query("INSERT INTO user_permissions (user_id, action, group_code) VALUES ($1, 'attendance:mark', '9a') ON CONFLICT DO NOTHING", [user.rows[0].id]);
    }
  });

  await t.test('ATT-009 dates remain civil dates for history and roster', async () => {
    for(const item of [(await api('/api/sessions?group=9a',owner)).body.sessions[0],
      (await api('/api/sessions/'+testSessionA+'/attendance',owner)).body.session,
      ...(await api('/api/students/10000000-0000-4000-8000-000000000001/history',owner)).body.events]) {
      assert.match(item.date,/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  await t.test('B02-004 RBAC-001/003 independent admins, restricted mother, no implicit grants', async () => {
    const spouse = await login('spouse.demo',process.env.DEMO_SPOUSE_PASSWORD);
    const mother = await login('mother.demo',process.env.DEMO_MOTHER_PASSWORD);
    const [a,b] = await Promise.all([owner,spouse].map(async auth=>(await api('/api/session',auth)).body.user));
    assert.notEqual(a.id,b.id);
    assert.deepEqual(a.permissions,b.permissions);
    const {canAccess}=await import('../dist/server/students/service.js');
    for(const action of ['approve','spend','grade','unlock']) assert.equal(await canAccess(a.id,action,'9a'),false);
    assert.equal((await api('/api/sessions?group=9a',mother)).response.status,404);
    assert.equal((await api('/api/users',mother)).response.status,403);
    const body={username:'staff.demo',displayName:'Test staff',password:'synthetic-password',role:'support'};
    assert.equal((await api('/api/users',spouse,{method:'POST',body})).response.status,201);
    assert.equal((await api('/api/users',owner,{method:'POST',body,headers:{'X-CSRF-Token':''}})).response.status,403);
    assert.equal((await fetch(baseUrl+'/api/signup',{method:'POST'})).status,401);
  });

  await t.test('STU-002 save + mark atomic rollback, stable replay, conflict', async () => {
    const body={groupCode:'9a',grade:'9',fullName:'Học Sinh Giả',operationId:randomUUID(),sessionId:testSessionA};
    const save=()=>api('/api/students',owner,{method:'POST',body});
    assert.equal((await save()).response.status,409);
    assert.equal((await pool.query('SELECT id FROM students WHERE full_name=$1',[body.fullName])).rowCount,0);
    body.sessionId=testSessionB;
    const first=await save();
    assert.equal(first.response.status,201);
    assert.equal(first.body.attendance.studentId,first.body.student.id);
    assert.deepEqual((await save()).body,first.body);
    body.fullName='Khác';
    assert.equal((await save()).response.status,409);
    assert.equal((await api('/api/operations/'+body.operationId,owner)).body.result.studentId,first.body.student.id);
  });

  await t.test('G1-ATT-03/04/07 concurrent marks, excused, cancelled, corrections, catch-up', async () => {
    const {finalizeDueSessions}=await import('../dist/server/attendance/service.js');
    const path='/api/sessions/'+testSessionC+'/attendance';
    const replies=await Promise.all([owner,support,owner].map(auth=>api(path,auth,{method:'POST',body:{studentId:testStudentId,operationId:randomUUID()}})));
    assert.deepEqual(replies.map(x=>x.response.status),[200,200,200]);
    assert.equal(replies.filter(x=>!x.body.result.duplicate).length,1);
    const id=replies[0].body.result.attendanceId;
    const correct=(auth,reason,operationId=randomUUID())=>api('/api/attendance/'+id+'/correction',auth,{method:'PUT',body:{status:'late',reason,expectedVersion:1,operationId}});
    assert.equal((await correct(support,'Điều chỉnh')).response.status,403);
    assert.equal((await correct(owner,'')).response.status,400);
    const leave=await api(path+'/excuse',owner,{method:'POST',body:{studentId:'10000000-0000-4000-8000-000000000003',reason:'Đã xác nhận'}});
    assert.equal(leave.response.status,201);
    await pool.query("UPDATE sessions SET status='cancelled' WHERE id=$1",[testSessionB]);
    await pool.query("UPDATE sessions SET opens_at=now()-interval '2h',starts_at=now()-interval '90m',late_at=now()-interval '1h',closes_at=now()-interval '1s' WHERE id=ANY($1::uuid[])",[[testSessionC,testSessionB]]);
    await finalizeDueSessions();
    assert.equal((await correct(owner,'Điều chỉnh')).response.status,200);
    assert.equal((await correct(owner,'Phiên cũ')).response.status,409);
    assert.equal(await finalizeDueSessions(),0);
    const rows=(await pool.query("SELECT right(student_id::text,2) AS n,status FROM attendance WHERE session_id=$1 ORDER BY n",[testSessionC])).rows;
    assert.deepEqual(rows.map(x=>x.n+':'+x.status),['01:absent','02:late','03:excused','04:absent','05:absent','06:absent','07:absent','08:absent','09:absent']);
    assert.equal((await pool.query("SELECT 1 FROM attendance WHERE session_id=$1 AND status='absent'",[testSessionB])).rowCount,0);
    assert.equal((await pool.query("SELECT 1 FROM audit_events WHERE action='attendance.correct' AND actor_id IS NOT NULL AND before_json IS NOT NULL AND after_json IS NOT NULL AND reason IS NOT NULL AND resource_id=$1",[id])).rowCount,1);
  });

  await t.test('RBAC-002 revoke support through API persists across seed',async()=>{
    const user=(await api('/api/session',support)).body.user;
    const path='/api/users/'+user.id+'/mark';
    const change=(auth,enabled)=>api(path,auth,{method:'PUT',body:{enabled}});
    assert.equal((await change(support,true)).response.status,403);
    assert.equal((await change(owner,false)).response.status,200);
    await fixture.seedDemoData();
    assert.equal((await api('/api/session',support)).body.user.permissions.some(p=>p.action==='attendance:mark'),false);
    assert.equal((await change(owner,true)).response.status,200);
  });

  await t.test('ATT-008 operation lookup rechecks permission and correction never overwritten',async()=>{
    const id=(await api('/api/operations/'+operationA,owner)).body.result.attendanceId;
    const body={status:'excused',reason:'Đã xác nhận',operationId:randomUUID(),expectedVersion:1};
    const change=()=>api('/api/attendance/'+id+'/correction',owner,{method:'PUT',body});
    const first=await change();
    assert.equal(first.response.status,200);
    assert.deepEqual((await change()).body,first.body);
    body.reason='Khác';
    assert.equal((await change()).response.status,409);
    await api('/api/sessions/'+testSessionA+'/attendance',owner,{method:'POST',body:{operationId:operationA,studentId:testStudentId}});
    assert.equal((await pool.query('SELECT status FROM attendance WHERE id=$1',[id])).rows[0].status,'excused');
    await pool.query("DELETE FROM user_permissions WHERE action='operation:read' AND user_id=(SELECT id FROM users WHERE username='owner.demo')");
    assert.equal((await api('/api/operations/'+operationA,owner)).response.status,404);
  });

  await t.test('STU-001 required fields, reload by ID, duplicate and cross-group scope',async()=>{
    const body={fullName:'Trần Minh',groupCode:'9a',grade:'9'};
    for(const field of Object.keys(body))assert.equal((await api('/api/students',owner,{method:'POST',body:{...body,[field]:''}})).response.status,400);
    const byName=await api('/api/students?group=9a&q='+encodeURIComponent(body.fullName),support);
    assert.equal(byName.body.students.length,3);
    assert.ok(byName.body.students.some(x=>x.id===createdStudentIds[0]));
    for(const student of byName.body.students)assert.equal((await api('/api/students?group=9a&q='+student.id,support)).body.students[0].id,student.id);
    assert.equal((await api('/api/students?group=9b',support)).response.status,404);
  });

  await t.test('STU-002 first late entry and B02-015 close race with server clock only',async()=>{
    const {finalizeDueSessions}=await import('../dist/server/attendance/service.js');
    const id=randomUUID();
    const studentId=createdStudentIds[0];
    await pool.query("INSERT INTO sessions(id,group_code,local_date,opens_at,starts_at,late_at,closes_at,ends_at) VALUES($1,'9a','2099-02-01',now()+interval '1h',now()+interval '2h',now()+interval '3h',now()+interval '4h',now()+interval '5h')",[id]);
    const mark=(student)=>api('/api/sessions/'+id+'/attendance',owner,{method:'POST',body:{studentId:student,operationId:randomUUID(),markedAt:'2001-01-01'}});
    assert.equal((await mark(studentId)).body.error,'SESSION_NOT_OPEN');
    await pool.query("UPDATE sessions SET opens_at=now()-interval '50m',starts_at=now()-interval '20m',late_at=now()-interval '5m' WHERE id=$1",[id]);
    await finalizeDueSessions();
    assert.equal((await mark(studentId)).body.result.status,'late');
    assert.equal((await pool.query("SELECT 1 FROM students st JOIN attendance a ON a.student_id=st.id WHERE st.id=$1 AND a.marked_at=st.first_attendance_at AND st.state='studying'",[studentId])).rowCount,1);
    assert.equal((await pool.query("SELECT 1 FROM audit_events WHERE action='student.first_attendance' AND resource_id=$1 AND after_json->>'sessionId'=$2",[studentId,id])).rowCount,1);
    await pool.query("UPDATE sessions SET closes_at=clock_timestamp() WHERE id=$1",[id]);
    const [late]=await Promise.all([mark(testStudentId),finalizeDueSessions(),finalizeDueSessions()]);
    assert.equal(late.body.error,'SESSION_CLOSED');
    await finalizeDueSessions();
    assert.deepEqual((await pool.query('SELECT status FROM attendance WHERE session_id=$1 AND student_id=$2',[id,testStudentId])).rows,[{status:'absent'}]);
    assert.equal((await pool.query("SELECT 1 FROM audit_events WHERE action='attendance.session_finalize' AND resource_id=$1",[id])).rowCount,1);
  });

  await t.test('logout revokes the server session', async () => {
    const result = await api('/api/logout', support, { method: 'POST', body: {} });
    assert.equal(result.response.status, 200);
    const afterLogout = await api('/api/session', support);
    assert.equal(afterLogout.response.status, 401);
  });
});
