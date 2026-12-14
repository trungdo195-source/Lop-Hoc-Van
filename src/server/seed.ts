import { randomUUID } from 'node:crypto';
import { hashPassword } from './auth/passwords.js';
import { pool } from './db.js';

const groups = [
  { code: 'g8', grade: '8', name: 'Khối 8' },
  { code: '9a', grade: '9', name: 'Lớp 9A' },
  { code: '9b', grade: '9', name: 'Lớp 9B' },
  { code: '10a', grade: '10', name: 'Lớp 10A' },
  { code: '10b', grade: '10', name: 'Lớp 10B' },
] as const;

const accounts = [
  { username: 'owner.demo', displayName: 'Owner (test)', role: 'admin', passwordEnv: 'DEMO_OWNER_PASSWORD' },
  { username: 'spouse.demo', displayName: 'Admin 2 (test)', role: 'admin', passwordEnv: 'DEMO_SPOUSE_PASSWORD' },
  { username: 'mother.demo', displayName: 'Tài khoản mẹ (test)', role: 'mother', passwordEnv: 'DEMO_MOTHER_PASSWORD' },
  { username: 'support.demo', displayName: 'Hỗ trợ 9A (test)', role: 'support', passwordEnv: 'DEMO_SUPPORT_PASSWORD' },
] as const;

const studentFixtures = [
  ['10000000-0000-4000-8000-000000000001', '9a', 'Nguyễn An', 'studying'],
  ['10000000-0000-4000-8000-000000000002', '9a', 'Trần Minh', 'studying'],
  ['10000000-0000-4000-8000-000000000003', '9a', 'Trần Minh', 'studying'],
  ['10000000-0000-4000-8000-000000000004', '9a', 'Lê Mai', 'studying'],
  ['10000000-0000-4000-8000-000000000005', '9a', 'Lê Mai', 'studying'],
  ['10000000-0000-4000-8000-000000000006', '9a', 'Lê Mai', 'studying'],
  ['10000000-0000-4000-8000-000000000007', '9a', 'Phạm Hoa', 'studying'],
  ['10000000-0000-4000-8000-000000000008', '9a', 'Phạm Hoa', 'studying'],
  ['10000000-0000-4000-8000-000000000009', '9a', 'Phạm Hoa', 'studying'],
  ['10000000-0000-4000-8000-000000000010', '9a', 'Phạm Hoa', 'paused'],
  ['10000000-0000-4000-8000-000000000011', '9a', 'Đỗ Bình', 'pending'],
  ['10000000-0000-4000-8000-000000000012', '9a', 'Vũ Chi', 'left'],
  ['10000000-0000-4000-8000-000000000013', '9b', 'Trần Minh', 'studying'],
  ['10000000-0000-4000-8000-000000000014', 'g8', 'Hoàng Lan', 'studying'],
  ['10000000-0000-4000-8000-000000000015', '10a', 'Bùi Nam', 'studying'],
  ['10000000-0000-4000-8000-000000000017', '9a', 'Hồ Tú', 'completed'],
  ['10000000-0000-4000-8000-000000000016', '10b', 'Phan Thảo', 'studying'],
] as const;

function localDateInHcm(date: Date): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Ho_Chi_Minh', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(date);
}

function demoSessionDate(): string {
  if (process.env.DEMO_SESSION_DATE) return process.env.DEMO_SESSION_DATE;
  const now = new Date();
  const localTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).format(now);
  if (localTime >= '18:45') now.setUTCDate(now.getUTCDate() + 1);
  return localDateInHcm(now);
}

function fixtureInstant(date: string, time: string): string {
  return new Date(`${date}T${time}:00+07:00`).toISOString();
}

function dateDaysBefore(date: string, days: number): string {
  const value = new Date(`${date}T00:00:00+07:00`);
  value.setUTCDate(value.getUTCDate() - days);
  return localDateInHcm(value);
}

export async function seedDemoData(): Promise<void> {
  for (const group of groups) {
    await pool.query(
      'INSERT INTO groups (code, grade, display_name) VALUES ($1, $2, $3) ON CONFLICT (code) DO NOTHING',
      [group.code, group.grade, group.name],
    );
  }

  for (const account of accounts) {
    const password = process.env[account.passwordEnv];
    if (!password) throw new Error(`${account.passwordEnv} must be set for demo seed`);
    const credentials = hashPassword(password);
    const user = await pool.query<{ id: string }>(
      `INSERT INTO users (username, display_name, role_code, password_salt, password_hash)
       VALUES ($1, $2, $3, $4, $5) ON CONFLICT (username) DO NOTHING
       RETURNING id`,
      [account.username, account.displayName, account.role, credentials.salt, credentials.hash],
    );
    // A restart must never restore revoked grants.
    const current = user.rows[0];
    if (!current) continue;

    const actions = account.role === 'admin'
      ? ['app:read', 'user:manage', 'student:read', 'student:create', 'attendance:read', 'attendance:mark', 'attendance:edit', 'operation:read']
      : account.role === 'support'
        ? ['app:read', 'student:read', 'student:create', 'attendance:read', 'attendance:mark', 'operation:read']
        : ['app:read'];
    for (const action of actions) {
      const scope = account.role === 'support' && action !== 'app:read' ? '9a' : '*';
      await pool.query(
        'INSERT INTO user_permissions (user_id, action, group_code) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING',
        [current.id, action, scope],
      );
    }
  }

  await pool.query("DELETE FROM user_permissions p USING users u WHERE u.id=p.user_id AND u.role_code='mother' AND p.action='attendance:read'");
  const ownerId = (await pool.query<{ id: string }>("SELECT id FROM users WHERE username = 'owner.demo'")).rows[0]?.id;
  if (!ownerId) throw new Error('Owner demo account is missing');

  const date = demoSessionDate();
  const sessionId = randomUUID();
  await pool.query(
    `INSERT INTO sessions (id, group_code, local_date, opens_at, starts_at, late_at, closes_at, ends_at)
     VALUES ($1, '9a', $2, $3, $4, $5, $6, $7) ON CONFLICT (group_code, local_date) DO NOTHING`,
    [sessionId, date, fixtureInstant(date, '17:00'), fixtureInstant(date, '17:30'), fixtureInstant(date, '17:45'), fixtureInstant(date, '18:45'), fixtureInstant(date, '19:00')],
  );

  for (const [id, groupCode, fullName, state] of studentFixtures) {
    const normalizedName = fullName.normalize('NFKC').trim().replace(/\s+/gu, ' ').toLocaleLowerCase('vi-VN');
    await pool.query(
      `INSERT INTO students (id, group_code, full_name, normalized_name, state, created_by)
       VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT (id) DO NOTHING`,
      [id, groupCode, fullName, normalizedName, state, ownerId],
    );
  }

  const historyStudentId = studentFixtures[0][0];
  for (let index = 1; index <= 10; index += 1) {
    const historyDate = dateDaysBefore(date, index * 7);
    const session = await pool.query<{ id: string }>(
      `INSERT INTO sessions (group_code, local_date, opens_at, starts_at, late_at, closes_at, ends_at, status)
       VALUES ('9a', $1, $2, $3, $4, $5, $6, 'closed')
       ON CONFLICT (group_code, local_date) DO NOTHING
       RETURNING id`,
      [historyDate, fixtureInstant(historyDate, '17:00'), fixtureInstant(historyDate, '17:30'), fixtureInstant(historyDate, '17:45'), fixtureInstant(historyDate, '18:45'), fixtureInstant(historyDate, '19:00')],
    );
    const sessionId = session.rows[0]?.id;
    if (!sessionId) continue;
    const status = index % 2 === 0 ? 'present' : 'late';
    const markedAt = fixtureInstant(historyDate, status === 'present' ? '17:40' : '17:50');
    const attendance = await pool.query<{ id: string }>(
      `INSERT INTO attendance (student_id, session_id, status, source, marked_at)
       VALUES ($1, $2, $3, 'online', $4) ON CONFLICT (student_id, session_id) DO NOTHING RETURNING id`,
      [historyStudentId, sessionId, status, markedAt],
    );
    if (attendance.rows[0]) {
      await pool.query(
        `INSERT INTO attendance_events (attendance_id, after_status) VALUES ($1, $2)`,
        [attendance.rows[0].id, status],
      );
    }
  }
  await pool.query(
    `UPDATE students SET first_attendance_at = COALESCE(first_attendance_at, $2)
     WHERE id = ANY($1::uuid[])`,
    [studentFixtures.filter(row => row[1] === '9a' && row[3] === 'studying').map(row => row[0]), fixtureInstant(dateDaysBefore(date, 70), '17:40')],
  );
}
