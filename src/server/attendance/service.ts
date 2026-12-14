import {once} from '../operations.js';
import type { PoolClient } from 'pg';
import { assignDuplicateMarkers, classifyAttendanceAt } from './domain.js';
import type { AuthenticatedUser } from '../auth/service.js';
import { HttpError } from '../errors.js';
import { inTransaction, pool } from '../db.js';

interface SessionRow {
  id: string;
  group_code: string;
  local_date: string;
  opens_at: Date;
  starts_at: Date;
  late_at: Date;
  closes_at: Date;
  ends_at: Date;
  status: 'scheduled' | 'open' | 'closed' | 'cancelled';
}

async function requireCurrentPermission(
  client: PoolClient,
  actorId: string,
  action: string,
  groupCode: string,
): Promise<void> {
  const result = await client.query(
    `SELECT 1 FROM user_permissions
     WHERE user_id = $1 AND action = $2 AND group_code IN ('*', $3)
     LIMIT 1 FOR SHARE`,
    [actorId, action, groupCode],
  );
  if (!result.rowCount) throw new HttpError(403, 'FORBIDDEN', 'Bạn không có quyền cho thao tác này.');
}

async function sessionForActor(actor: AuthenticatedUser, sessionId: string, action: string): Promise<SessionRow> {
  const result = await pool.query<SessionRow>(
    `SELECT s.* FROM sessions s
     WHERE s.id = $1 AND EXISTS (
       SELECT 1 FROM user_permissions p
       WHERE p.user_id = $2 AND p.action = $3 AND p.group_code IN ('*', s.group_code)
     )`,
    [sessionId, actor.id, action],
  );
  if (!result.rows[0]) throw new HttpError(404, 'NOT_FOUND', 'Không tìm thấy ca hoặc bạn không có quyền xem.');
  return result.rows[0];
}

export interface MarkAttendanceInput {
  operationId: string;
  studentId: string;
}

export interface AttendanceResult {
  operationId: string;
  attendanceId: string;
  studentId: string;
  sessionId: string;
  status: 'present' | 'late' | 'absent' | 'excused';
  markedAt: string;
  duplicate: boolean;
  version: number;
}

export async function markAttendance(
  actor: AuthenticatedUser,
  sessionId: string,
  input: MarkAttendanceInput,
): Promise<AttendanceResult> {
  return inTransaction((client) => markAttendanceInTransaction(client, actor, sessionId, input));
}

export async function markAttendanceInTransaction(
  client: PoolClient,
  actor: AuthenticatedUser,
  sessionId: string,
  input: MarkAttendanceInput,
  registration = false,
): Promise<AttendanceResult> {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/iu.test(input.operationId)) {
    throw new HttpError(400, 'INVALID_OPERATION_ID', 'Mã thao tác không hợp lệ.');
  }
    const sessionResult = await client.query<SessionRow>('SELECT * FROM sessions WHERE id = $1 FOR UPDATE', [sessionId]);
    const session = sessionResult.rows[0];
    if (!session) throw new HttpError(404, 'NOT_FOUND', 'Không tìm thấy ca.');
    await requireCurrentPermission(client, actor.id, 'attendance:mark', session.group_code);

    const studentResult = await client.query<{
      id: string; group_code: string; state: string; first_attendance_at: Date | null;
    }>('SELECT id, group_code, state, first_attendance_at FROM students WHERE id = $1 FOR UPDATE', [input.studentId]);
    const student = studentResult.rows[0];
    if (!student || student.group_code !== session.group_code) {
      throw new HttpError(404, 'STUDENT_NOT_FOUND', 'Không tìm thấy học sinh trong ca này.');
    }
    const write = async (): Promise<AttendanceResult> => {
    if (!['pending', 'studying'].includes(student.state)) {
      throw new HttpError(409, 'STUDENT_INACTIVE', 'Hồ sơ hiện không nhận điểm danh.');
    }
    const nowResult = await client.query<{ now: Date }>('SELECT clock_timestamp() AS now');
    const now = nowResult.rows[0].now;
    const attendanceStatus = classifyAttendanceAt(now, {
      opensAt: session.opens_at,
      lateAt: session.late_at,
      closesAt: session.closes_at,
    });
    if (attendanceStatus === 'not-open') throw new HttpError(409, 'SESSION_NOT_OPEN', 'Ca chưa mở.');
    if (attendanceStatus === 'closed' || session.status === 'closed' || session.status === 'cancelled') {
      throw new HttpError(409, 'SESSION_CLOSED', 'Ca đã đóng; dùng luồng sửa riêng nếu có quyền.');
    }

    const existingAttendance = await client.query<{ id: string; status: AttendanceResult['status']; marked_at: Date; version:number }>(
      'SELECT id, status, marked_at, version FROM attendance WHERE student_id = $1 AND session_id = $2',
      [input.studentId, sessionId],
    );
    let result: AttendanceResult;
    if (existingAttendance.rows[0]) {
      const row = existingAttendance.rows[0];
      result = {
        operationId: input.operationId,
        attendanceId: row.id,
        studentId: input.studentId,
        sessionId,
        status: row.status,
        markedAt: row.marked_at.toISOString(),
        duplicate: true, version:row.version,
      };
    } else {
      const status = attendanceStatus === 'late' ? 'late' : 'present';
      const inserted = await client.query<{ id: string; marked_at: Date }>(
        `INSERT INTO attendance (student_id, session_id, status, source, marked_at, actor_id)
         VALUES ($1, $2, $3, 'online', $4, $5) RETURNING id, marked_at`,
        [input.studentId, sessionId, status, now, actor.id],
      );
      const row = inserted.rows[0];
      if (!student.first_attendance_at) {
        await client.query(`INSERT INTO audit_events(actor_id,action,resource_type,resource_id,after_json)
          VALUES($1,'student.first_attendance','student',$2,$3)`,
        [actor.id,student.id,{sessionId,attendanceId:row.id,date:session.local_date,markedAt:now,status}]);
      }
      await client.query(
        'UPDATE students SET state = $2, first_attendance_at = COALESCE(first_attendance_at, $3) WHERE id = $1',
        [input.studentId, 'studying', now],
      );
      await client.query(
        `INSERT INTO attendance_events (attendance_id, after_status, actor_id)
         VALUES ($1, $2, $3)`,
        [row.id, status, actor.id],
      );
      await client.query(
        `INSERT INTO audit_events (actor_id, action, resource_type, resource_id, after_json)
         VALUES ($1, 'attendance.mark', 'attendance', $2, $3::jsonb)`,
        [actor.id, row.id, JSON.stringify({ sessionId, studentId: input.studentId, status, markedAt: row.marked_at.toISOString() })],
      );
      result = {
        operationId: input.operationId,
        attendanceId: row.id,
        studentId: input.studentId,
        sessionId,
        status,
        markedAt: row.marked_at.toISOString(),
        duplicate: false, version:1,
      };
    }
    return result;
    };
    return registration ? write() : once(client,actor.id,input.operationId,{sessionId,studentId:input.studentId},write);
}

export async function getOperationResult(actor: AuthenticatedUser, operationId: string): Promise<AttendanceResult> {
  const result = await pool.query<{ response_json: AttendanceResult | null }>(
    `SELECT CASE WHEN o.response_json->'attendance'->>'attendanceId' IS NOT NULL THEN o.response_json->'attendance' ELSE o.response_json END AS response_json
     FROM operations o LEFT JOIN sessions s ON s.id::text=o.response_json->>'sessionId'
     WHERE o.id=$1 AND o.actor_id=$2 AND EXISTS (
       SELECT 1 FROM user_permissions p WHERE p.user_id=$2 AND p.action='operation:read'
       AND p.group_code IN ('*',coalesce(s.group_code,o.response_json->'student'->>'groupCode')))`,
    [operationId, actor.id],
  );
  if (!result.rows[0]?.response_json) throw new HttpError(404, 'OPERATION_UNKNOWN', 'Chưa tìm thấy kết quả trên máy chủ.');
  return result.rows[0].response_json;
}

export async function getSessionRoster(actor: AuthenticatedUser, sessionId: string) {
  const session = await sessionForActor(actor, sessionId, 'attendance:read');
  const result = await pool.query<{
    id: string; full_name: string; normalized_name: string; state: string; attendance_id: string | null;
    attendance_status: AttendanceResult['status'] | null; marked_at: Date | null; source: string | null; version: number;
  }>(
    `SELECT st.id, st.full_name, st.normalized_name, st.state,
            a.id AS attendance_id, a.status AS attendance_status, a.marked_at, a.source, a.version
     FROM students st LEFT JOIN attendance a ON a.student_id = st.id AND a.session_id = $2
     WHERE st.group_code = $1 AND st.state NOT IN ('left', 'completed')
     ORDER BY st.normalized_name, st.full_name, st.id`,
    [session.group_code, sessionId],
  );
  const byName = new Map<string, typeof result.rows>();
  for (const row of result.rows) {
    const sameName = byName.get(row.normalized_name) ?? [];
    sameName.push(row);
    byName.set(row.normalized_name, sameName);
  }
  const markers = new Map<string, ReturnType<typeof assignDuplicateMarkers>[number]>();
  for (const duplicateGroup of byName.values()) {
    const groupMarkers = assignDuplicateMarkers(duplicateGroup.map((row) => row.id));
    duplicateGroup.forEach((row, index) => markers.set(row.id, groupMarkers[index]));
  }
  return {
    session: {
      id: session.id,
      groupCode: session.group_code,
      date: session.local_date,
      opensAt: session.opens_at.toISOString(),
      startsAt: session.starts_at.toISOString(),
      lateAt: session.late_at.toISOString(),
      closesAt: session.closes_at.toISOString(),
      endsAt: session.ends_at.toISOString(),
      status: session.status,
    },
    students: result.rows.map((row) => ({
      id: row.id,
      fullName: row.full_name,
      state: row.state,
      marker: markers.get(row.id) ?? null,
      attendance: row.attendance_id ? {
        id: row.attendance_id,
        status: row.attendance_status,
        markedAt: row.marked_at?.toISOString(),
        source: row.source,
        version: row.version,
      } : null,
    })),
  };
}

export async function getStudentHistory(actor: AuthenticatedUser, studentId: string, limit: 5 | 10) {
  const student = await pool.query<{ group_code: string; full_name: string }>('SELECT group_code, full_name FROM students WHERE id = $1', [studentId]);
  if (!student.rows[0]) throw new HttpError(404, 'NOT_FOUND', 'Không tìm thấy học sinh.');
  const permission = await pool.query(
    `SELECT 1 FROM user_permissions WHERE user_id = $1 AND action = 'attendance:read'
     AND group_code IN ('*', $2) LIMIT 1`,
    [actor.id, student.rows[0].group_code],
  );
  if (!permission.rowCount) {
    throw new HttpError(404, 'NOT_FOUND', 'Không tìm thấy học sinh hoặc bạn không có quyền xem.');
  }
  const history = await pool.query<{ local_date: string; group_code: string; status: string; marked_at: Date }>(
    `SELECT s.local_date, s.group_code, a.status, a.marked_at
     FROM attendance a JOIN sessions s ON s.id = a.session_id
     WHERE a.student_id = $1 ORDER BY a.marked_at DESC LIMIT $2`,
    [studentId, limit],
  );
  return { student: student.rows[0].full_name, events: history.rows.map((row) => ({
    date: row.local_date,
    groupCode: row.group_code,
    status: row.status,
    markedAt: row.marked_at.toISOString(),
  })) };
}

export async function excuse(actor: AuthenticatedUser, sessionId: string, studentId: string, reason: string, operationId: string) {
  if (!reason.trim() || reason.length > 500) throw new HttpError(400,'REASON_REQUIRED','Cần lý do xác nhận nghỉ.');
  return inTransaction(async client => {
    const session = (await client.query<SessionRow>('SELECT * FROM sessions WHERE id=$1 FOR UPDATE',[sessionId])).rows[0];
    if (!session) throw new HttpError(404,'NOT_FOUND','Không tìm thấy ca.');
    await requireCurrentPermission(client,actor.id,'attendance:edit',session.group_code);
    return once(client,actor.id,operationId,{kind:'leave',sessionId,studentId,reason},async()=>{
    const saved = await client.query(`INSERT INTO attendance(student_id,session_id,status,source,marked_at,actor_id,reason)
      SELECT st.id,s.id,'excused','manual_correction',clock_timestamp(),$3,$4 FROM students st JOIN sessions s ON s.group_code=st.group_code
      WHERE s.id=$1 AND st.id=$2 AND st.state='studying' AND st.first_attendance_at IS NOT NULL
        AND s.status IN ('scheduled','open') AND s.closes_at>clock_timestamp()
      ON CONFLICT DO NOTHING RETURNING id`,[sessionId,studentId,actor.id,reason.trim()]);
    if (!saved.rowCount) throw new HttpError(409,'UNAVAILABLE','Ca hoặc hồ sơ không thể xác nhận nghỉ.');
    const id=saved.rows[0].id;
    await client.query("INSERT INTO attendance_events(attendance_id,after_status,actor_id,reason) VALUES($1,'excused',$2,$3)",[id,actor.id,reason.trim()]);
    await client.query("INSERT INTO audit_events(actor_id,action,resource_type,resource_id,after_json,reason) VALUES($1,'attendance.excuse','attendance',$2,$3,$4)",[actor.id,id,{studentId,sessionId,status:'excused'},reason.trim()]);
    return {id,sessionId,studentId};
    });
  });
}

export async function correctAttendance(
  actor: AuthenticatedUser,
  attendanceId: string,
  status: 'present' | 'late' | 'excused' | 'absent',
  reason: string,
  expectedVersion: number,
  operationId: string,
) {
  if (reason.trim().length < 4 || reason.length > 500) throw new HttpError(400, 'REASON_REQUIRED', 'Nhập lý do sửa từ 4 đến 500 ký tự.');
  return inTransaction(async (client) => {
    const current = await client.query<{
      id: string; student_id: string; session_id: string; status: string; version: number; group_code: string;
    }>(
      `SELECT a.id, a.student_id, a.session_id, a.status, a.version, s.group_code
       FROM attendance a JOIN sessions s ON s.id = a.session_id WHERE a.id = $1 FOR UPDATE OF a`,
      [attendanceId],
    );
    const row = current.rows[0];
    if (!row) throw new HttpError(404, 'NOT_FOUND', 'Không tìm thấy lượt điểm danh.');
    await requireCurrentPermission(client, actor.id, 'attendance:edit', row.group_code);
    return once(client,actor.id,operationId,{kind:'correction',attendanceId,status,reason,expectedVersion},async()=>{
    if (row.version!==expectedVersion) throw new HttpError(409,'VERSION_CONFLICT','Lượt này đã thay đổi. Tải lại trước khi sửa.');
    const changed = await client.query<{ status: string; version: number }>(
      `UPDATE attendance SET status = $2, source = 'manual_correction', actor_id = $3, reason = $4, version = version + 1
       WHERE id = $1 RETURNING status, version`,
      [attendanceId, status, actor.id, reason.trim()],
    );
    await client.query(
      `INSERT INTO attendance_events (attendance_id, before_status, after_status, actor_id, reason)
       VALUES ($1, $2, $3, $4, $5)`,
      [attendanceId, row.status, status, actor.id, reason.trim()],
    );
    await client.query(
      `INSERT INTO audit_events (actor_id, action, resource_type, resource_id, before_json, after_json, reason)
       VALUES ($1, 'attendance.correct', 'attendance', $2, $3::jsonb, $4::jsonb, $5)`,
      [actor.id, attendanceId, JSON.stringify({ status: row.status, version: row.version }), JSON.stringify(changed.rows[0]), reason.trim()],
    );
    return { id: attendanceId, sessionId:row.session_id, status: changed.rows[0].status, version: changed.rows[0].version };
    });
  });
}

export async function finalizeDueSessions(): Promise<number> {
  return inTransaction(async (client) => {
    await client.query(
      `UPDATE sessions SET status = 'open'
       WHERE status = 'scheduled' AND opens_at <= clock_timestamp() AND closes_at > clock_timestamp()`,
    );
    const due = await client.query<{ id: string; group_code: string }>(
      `SELECT id, group_code FROM sessions
       WHERE status IN ('scheduled', 'open') AND closes_at <= clock_timestamp()
       ORDER BY closes_at LIMIT 20 FOR UPDATE SKIP LOCKED`,
    );
    let finalized = 0;
    for (const session of due.rows) {
      const updated = await client.query(
        `UPDATE sessions SET status = 'closed' WHERE id = $1 AND status IN ('scheduled', 'open')`,
        [session.id],
      );
      if (!updated.rowCount) continue;
      const inserted = await client.query<{ id: string; student_id: string; status: string }>(
        `INSERT INTO attendance (student_id, session_id, status, source, marked_at)
         SELECT st.id, $1, 'absent', 'server_finalize', clock_timestamp()
         FROM students st
         WHERE st.group_code = $2 AND st.state = 'studying' AND st.first_attendance_at < (SELECT closes_at FROM sessions WHERE id=$1)
           AND NOT EXISTS (
             SELECT 1 FROM attendance a WHERE a.student_id = st.id AND a.session_id = $1
           )
         ON CONFLICT (student_id, session_id) DO NOTHING
         RETURNING id, student_id, status`,
        [session.id, session.group_code],
      );
      for (const row of inserted.rows) {
        await client.query(
          `INSERT INTO attendance_events (attendance_id, after_status) VALUES ($1, 'absent')`,
          [row.id],
        );
      }
      await client.query(
        `INSERT INTO audit_events (action, resource_type, resource_id, after_json)
         VALUES ('attendance.session_finalize', 'session', $1, $2::jsonb)`,
        [session.id, JSON.stringify({ groupCode: session.group_code, insertedAbsences: inserted.rowCount })],
      );
      finalized += 1;
    }
    return finalized;
  });
}
