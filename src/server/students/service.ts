import { randomUUID } from 'node:crypto';
import { pool, inTransaction } from '../db.js';
import { hashPassword } from '../auth/passwords.js';
import type { AuthenticatedUser } from '../auth/service.js';
import {once} from '../operations.js';
import { assignDuplicateMarkers, normalizeStudentName } from '../attendance/domain.js';
import { markAttendanceInTransaction, type AttendanceResult } from '../attendance/service.js';
import { HttpError } from '../errors.js';

export async function canAccess(actorId: string, action: string, groupCode: string | null): Promise<boolean> {
  const result = await pool.query(
    `SELECT 1 FROM user_permissions
     WHERE user_id = $1 AND action = $2 AND ($3::text IS NULL AND group_code = '*' OR group_code IN ('*', $3))
     LIMIT 1`,
    [actorId, action, groupCode],
  );
  return Boolean(result.rowCount);
}

export async function listGroups(actor: AuthenticatedUser) {
  if (!await canAccess(actor.id, 'app:read', null)) throw new HttpError(403, 'FORBIDDEN', 'Bạn không có quyền truy cập.');
  const result = await pool.query<{ code: string; grade: string; display_name: string }>(
    'SELECT code, grade, display_name FROM groups WHERE active ORDER BY grade::integer, display_name',
  );
  return result.rows.map((row) => ({ code: row.code, grade: row.grade, displayName: row.display_name }));
}

export async function listSessions(actor: AuthenticatedUser, groupCode: string) {
  if (!await canAccess(actor.id, 'attendance:read', groupCode)) throw new HttpError(404, 'NOT_FOUND', 'Không tìm thấy ca hoặc bạn không có quyền xem.');
  const result = await pool.query<{
    id: string; group_code: string; local_date: string; opens_at: Date; starts_at: Date; late_at: Date;
    closes_at: Date; ends_at: Date; status: string; display_name: string;
  }>(
    `SELECT s.*, g.display_name FROM sessions s JOIN groups g ON g.code = s.group_code
     WHERE s.group_code = $1 ORDER BY s.local_date DESC LIMIT 20`,
    [groupCode],
  );
  return result.rows.map((row) => ({
    id: row.id,
    groupCode: row.group_code,
    groupName: row.display_name,
    date: row.local_date,
    opensAt: row.opens_at.toISOString(),
    startsAt: row.starts_at.toISOString(),
    lateAt: row.late_at.toISOString(),
    closesAt: row.closes_at.toISOString(),
    endsAt: row.ends_at.toISOString(),
    status: row.status,
  }));
}

export async function dashboard(actor: AuthenticatedUser) {
  const permitted = await pool.query<{ group_code: string }>(
    "SELECT DISTINCT group_code FROM user_permissions WHERE user_id = $1 AND action = 'attendance:read'",
    [actor.id],
  );
  const scopes = permitted.rows.some((row) => row.group_code === '*')
    ? null
    : permitted.rows.map((row) => row.group_code);
  const result = await pool.query<{
    code: string; grade: string; display_name: string; student_count: string; next_session: Date | null;
  }>(
    `SELECT g.code, g.grade, g.display_name,
            COUNT(DISTINCT st.id) FILTER (WHERE st.state IN ('pending', 'studying')) AS student_count,
            MIN(s.starts_at) FILTER (WHERE s.status IN ('scheduled', 'open')) AS next_session
     FROM groups g LEFT JOIN students st ON st.group_code = g.code
     LEFT JOIN sessions s ON s.group_code = g.code
     WHERE ($1::text[] IS NULL OR g.code = ANY($1))
     GROUP BY g.code ORDER BY g.grade, g.display_name`,
    [scopes],
  );
  return {
    groups: result.rows.map((row) => ({
      code: row.code,
      grade: row.grade,
      name: row.display_name,
      studentCount: Number(row.student_count),
      nextSessionAt: row.next_session?.toISOString() ?? null,
    })),
    financialStatus: 'not_ready' as const,
  };
}

export async function listStudents(actor: AuthenticatedUser, groupCode: string, search = '') {
  if (!await canAccess(actor.id, 'student:read', groupCode)) throw new HttpError(404, 'NOT_FOUND', 'Không tìm thấy nhóm hoặc bạn không có quyền xem.');
  const normalized = normalizeStudentName(search).replace(/[\\%_]/gu, '\\$&');
  const allNames = await pool.query<{ id: string; normalized_name: string }>(
    `SELECT id, normalized_name FROM students WHERE group_code = $1 AND state NOT IN ('left', 'completed')
     ORDER BY normalized_name, id`,
    [groupCode],
  );
  const counts = new Map<string, string[]>();
  for (const row of allNames.rows) counts.set(row.normalized_name, [...(counts.get(row.normalized_name) ?? []), row.id]);
  const markers = new Map<string, ReturnType<typeof assignDuplicateMarkers>[number]>();
  for (const ids of counts.values()) ids.forEach((id, index) => markers.set(id, assignDuplicateMarkers(ids)[index]));
  const result = await pool.query<{
    id: string; group_code: string; full_name: string; normalized_name: string; guardian_phone: string | null;
    school: string | null; state: string;
  }>(
    `SELECT id, group_code, full_name, normalized_name, guardian_phone, school, state
     FROM students WHERE group_code = $1 AND state NOT IN ('left', 'completed')
       AND ($2 = '' OR normalized_name LIKE '%' || $2 || '%' OR id::text LIKE '%' || $3 || '%')
     ORDER BY normalized_name, full_name, id`,
    [groupCode, normalized, search.trim()],
  );
  return result.rows.map((row) => ({
    id: row.id,
    groupCode: row.group_code,
    fullName: row.full_name,
    phone: row.guardian_phone,
    school: row.school,
    state: row.state,
    marker: markers.get(row.id) ?? null,
  }));
}

export interface CreateStudentInput {
  grade: string;
  groupCode: string;
  fullName: string;
  guardianPhone?: string;
  school?: string;
  sessionId?: string;
  operationId?: string;
  confirmDuplicate?: boolean;
}

export async function createStudent(actor: AuthenticatedUser, input: CreateStudentInput) {
  const fullName = input.fullName?.trim().replace(/\s+/gu, ' ');
  if (!fullName || fullName.length > 120) throw new HttpError(400, 'INVALID_NAME', 'Nhập họ tên từ 1 đến 120 ký tự.');
  if (!input.groupCode || !input.grade) throw new HttpError(400, 'GROUP_REQUIRED', 'Chọn khối và nhóm.');
  if ((input.guardianPhone?.length ?? 0) > 40 || (input.school?.length ?? 0) > 120) {
    throw new HttpError(400, 'FIELD_TOO_LONG', 'Số điện thoại hoặc trường vượt giới hạn.');
  }
  if (!await canAccess(actor.id, 'student:create', input.groupCode)) throw new HttpError(403, 'FORBIDDEN', 'Bạn không có quyền tạo hồ sơ trong nhóm này.');
  if (input.sessionId && (!input.operationId || !await canAccess(actor.id, 'attendance:mark', input.groupCode))) {
    throw new HttpError(403, 'FORBIDDEN', 'Bạn không có quyền lưu và điểm danh trong nhóm này.');
  }

  return inTransaction(async (client) => {
    const permission = await client.query(
      `SELECT 1 FROM user_permissions WHERE user_id = $1 AND action = 'student:create'
       AND group_code IN ('*', $2) LIMIT 1 FOR SHARE`,
      [actor.id, input.groupCode],
    );
    if (!permission.rowCount) throw new HttpError(403, 'FORBIDDEN', 'Quyền tạo hồ sơ đã bị thu hồi.');
    if (input.sessionId) {
      const mark = await client.query("SELECT 1 FROM user_permissions WHERE user_id=$1 AND action='attendance:mark' AND group_code IN ('*',$2) FOR SHARE",[actor.id,input.groupCode]);
      if (!mark.rowCount) throw new HttpError(403,'FORBIDDEN','Quyền đã thay đổi.');
    }
    const payload={kind:'registration', ...Object.fromEntries(Object.entries(input).filter(([,v])=>v !== undefined))};
    return once(client,actor.id,input.operationId ?? randomUUID(),payload,async()=>{
    const group = await client.query<{ grade: string }>('SELECT grade FROM groups WHERE code = $1 AND active = true FOR UPDATE', [input.groupCode]);
    if (!group.rows[0] || group.rows[0].grade !== input.grade) throw new HttpError(400, 'INVALID_GROUP', 'Khối không khớp nhóm đã chọn.');
    const normalizedName = normalizeStudentName(fullName);
    const duplicates = await client.query<{ id: string; full_name: string }>(
      'SELECT id, full_name FROM students WHERE group_code = $1 AND normalized_name = $2 FOR SHARE',
      [input.groupCode, normalizedName],
    );
    if ((duplicates.rowCount ?? 0) > 0 && !input.confirmDuplicate) {
      throw new HttpError(409, 'DUPLICATE_NAME', 'Đã có học sinh cùng tên trong nhóm. Xác nhận đây là người khác để tiếp tục.', {
        matches: duplicates.rows.map((row) => ({ id: row.id, fullName: row.full_name })),
      });
    }
    const id = randomUUID();
    const created = await client.query<{ id: string; created_at: Date }>(
      `INSERT INTO students (id, group_code, full_name, normalized_name, guardian_phone, school, state, created_by)
       VALUES ($1, $2, $3, $4, $5, $6, 'pending', $7) RETURNING id, created_at`,
      [id, input.groupCode, fullName, normalizedName, input.guardianPhone?.trim() || null, input.school?.trim() || null, actor.id],
    );
    await client.query(
      `INSERT INTO audit_events (actor_id, action, resource_type, resource_id, after_json)
       VALUES ($1, 'student.create', 'student', $2, $3::jsonb)`,
      [actor.id, id, JSON.stringify({ groupCode: input.groupCode, name: fullName })],
    );
    let attendance: AttendanceResult | null = null;
    if (input.sessionId && input.operationId) {
      attendance = await markAttendanceInTransaction(client, actor, input.sessionId, { operationId: input.operationId, studentId: id },true);
    }
    const result = {
      student: { id: created.rows[0].id, groupCode: input.groupCode, fullName, createdAt: created.rows[0].created_at.toISOString() },
      duplicateWarning: (duplicates.rowCount ?? 0) > 0,
      matches: duplicates.rows.map((row) => row.id),
      attendance,
    };
    return result;
    });
  });
}

const roleActions = {
  mother: ['app:read'],
  support: ['app:read', 'student:read', 'student:create', 'attendance:read', 'attendance:mark', 'operation:read'],
} as const;

export async function configureMark(actor: AuthenticatedUser, id: string, enabled: boolean, operationId:string) {
  return inTransaction(async client => {
    const grant = await client.query("SELECT 1 FROM user_permissions WHERE user_id=$1 AND action='user:manage' AND group_code='*' FOR SHARE",[actor.id]);
    if (!grant.rowCount) throw new HttpError(403,'FORBIDDEN','Không có quyền quản lý tài khoản.');
    const target = await client.query("SELECT id FROM users WHERE id=$1 AND role_code='support' FOR UPDATE",[id]);
    if (!target.rowCount) throw new HttpError(404,'NOT_FOUND','Chỉ áp dụng cho hỗ trợ 9A.');
    return once(client,actor.id,operationId,{kind:'support',id,enabled},async()=>{
    const changed = await client.query(enabled
      ? "INSERT INTO user_permissions VALUES ($1,'attendance:mark','9a') ON CONFLICT DO NOTHING"
      : "DELETE FROM user_permissions WHERE user_id=$1 AND action='attendance:mark' AND group_code='9a'",[id]);
    if (changed.rowCount) await client.query("INSERT INTO audit_events(actor_id,action,resource_type,resource_id,before_json,after_json) VALUES($1,'support.mark.9a','user',$2,$3,$4)",[actor.id,id,{enabled:!enabled},{enabled}]);
    return {enabled};
    });
  });
}

export async function listUsers(actor: AuthenticatedUser) {
  if (!await canAccess(actor.id, 'user:manage', null)) throw new HttpError(403, 'FORBIDDEN', 'Bạn không có quyền quản lý tài khoản.');
  const result = await pool.query("SELECT id, username, display_name, role_code, active, created_at, EXISTS(SELECT 1 FROM user_permissions WHERE user_id=users.id AND action='attendance:mark' AND group_code='9a') AS can_mark FROM users ORDER BY username");
  return result.rows;
}

export async function createUser(actor: AuthenticatedUser, usernameInput: string, displayNameInput: string, password: string, role: 'mother' | 'support', operationId:string) {
  if (!await canAccess(actor.id, 'user:manage', null)) throw new HttpError(403, 'FORBIDDEN', 'Bạn không có quyền quản lý tài khoản.');
  const username = usernameInput.trim().toLocaleLowerCase('en-US');
  const displayName = displayNameInput.trim();
  if (!/^[a-z0-9][a-z0-9._-]{2,63}$/u.test(username)) throw new HttpError(400, 'INVALID_USERNAME', 'Tên đăng nhập cần 3–64 ký tự chữ thường, số, chấm, gạch ngang hoặc gạch dưới.');
  if (displayName.length < 2 || displayName.length > 100) throw new HttpError(400, 'INVALID_DISPLAY_NAME', 'Nhập tên hiển thị từ 2 đến 100 ký tự.');
  if (password.length < 12 || password.length > 128) throw new HttpError(400, 'INVALID_PASSWORD', 'Mật khẩu cần 12–128 ký tự.');
  const credentials = hashPassword(password);
  return inTransaction(async (client) => {
    const currentPermission = await client.query(
      `SELECT 1 FROM user_permissions WHERE user_id = $1 AND action = 'user:manage' AND group_code = '*' LIMIT 1`,
      [actor.id],
    );
    if (!currentPermission.rowCount) throw new HttpError(403, 'FORBIDDEN', 'Bạn không có quyền quản lý tài khoản.');
    return once(client,actor.id,operationId,{kind:'staff',username,displayName,role,password},async()=>{
    const created = await client.query<{ id: string; username: string; display_name: string; role_code: string }>(
      `INSERT INTO users (username, display_name, role_code, password_salt, password_hash)
       VALUES ($1, $2, $3, $4, $5) RETURNING id, username, display_name, role_code`,
      [username, displayName, role, credentials.salt, credentials.hash],
    );
    for (const action of roleActions[role]) {
      const groupCode = role === 'support' && action !== 'app:read' ? '9a' : '*';
      await client.query('INSERT INTO user_permissions (user_id, action, group_code) VALUES ($1, $2, $3)', [created.rows[0].id, action, groupCode]);
    }
    await client.query(
      `INSERT INTO audit_events (actor_id, action, resource_type, resource_id, after_json)
       VALUES ($1, 'user.create', 'user', $2, $3::jsonb)`,
      [actor.id, created.rows[0].id, JSON.stringify({ username, role })],
    );
    return created.rows[0];
    });
  });
}
