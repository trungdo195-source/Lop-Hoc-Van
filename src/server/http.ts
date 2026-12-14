import {randomUUID} from 'node:crypto';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { authenticate, clearSessionCookie, getCookie, revokeSession, sessionCookie, signIn, type AuthenticatedUser } from './auth/service.js';
import { pool } from './db.js';
import { excuse, correctAttendance, getOperationResult, getSessionRoster, getStudentHistory, markAttendance } from './attendance/service.js';
import { HttpError } from './errors.js';
import { configureMark, canAccess, createStudent, createUser, dashboard, listGroups, listSessions, listStudents, listUsers } from './students/service.js';

const MAX_BODY_BYTES = 64 * 1024;
const CLIENT_ROOT = resolve(process.cwd(), 'dist/client');
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

function sendJson(response: ServerResponse, status: number, body: unknown, headers: Record<string, string> = {}): void {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'same-origin',
    ...headers,
  });
  response.end(JSON.stringify(body));
}

async function readJson(request: IncomingMessage): Promise<Record<string, unknown>> {
  const contentType = request.headers['content-type'] ?? '';
  if (!contentType.toLowerCase().startsWith('application/json')) throw new HttpError(415, 'JSON_REQUIRED', 'Yêu cầu JSON.');
  const parts: Buffer[] = [];
  let length = 0;
  for await (const part of request) {
    const chunk = Buffer.isBuffer(part) ? part : Buffer.from(part);
    length += chunk.length;
    if (length > MAX_BODY_BYTES) throw new HttpError(413, 'BODY_TOO_LARGE', 'Yêu cầu vượt giới hạn.');
    parts.push(chunk);
  }
  try {
    const body: unknown = JSON.parse(Buffer.concat(parts).toString('utf8'));
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error('object expected');
    return body as Record<string, unknown>;
  } catch {
    throw new HttpError(400, 'INVALID_JSON', 'Nội dung JSON không hợp lệ.');
  }
}

function operation(body:Record<string,unknown>) {
  return typeof body.operationId==='string' ? body.operationId : randomUUID();
}

function sameOrigin(request: IncomingMessage): boolean {
  const origin = request.headers.origin;
  if (!origin) return true;
  try {
    return new URL(origin).host.toLowerCase() === (request.headers.host ?? '').toLowerCase();
  } catch {
    return false;
  }
}

function requireCsrf(request: IncomingMessage, user: AuthenticatedUser): void {
  if (!sameOrigin(request) || request.headers['x-csrf-token'] !== user.csrfToken) {
    throw new HttpError(403, 'CSRF_REJECTED', 'Phiên không hợp lệ. Tải lại trang rồi thử lại.');
  }
}

function sessionUser(user: AuthenticatedUser) {
  return {
    id: user.id,
    username: user.username,
    displayName: user.displayName,
    role: user.role,
    permissions: user.permissions,
  };
}

function takeLoginAttempt(ip: string): boolean {
  const now = Date.now();
  const current = loginAttempts.get(ip);
  if (!current || current.resetAt <= now) {
    loginAttempts.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
    return true;
  }
  current.count += 1;
  return current.count <= 10;
}

function resetLoginAttempts(ip: string): void {
  loginAttempts.delete(ip);
}

async function serveClient(request: IncomingMessage, response: ServerResponse, pathname: string): Promise<void> {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    sendJson(response, 405, { error: 'METHOD_NOT_ALLOWED' }, { Allow: 'GET, HEAD' });
    return;
  }
  const decoded = decodeURIComponent(pathname);
  const requested = decoded === '/' ? 'index.html' : decoded.replace(/^\/+/, '');
  const candidate = resolve(CLIENT_ROOT, requested);
  if (candidate !== CLIENT_ROOT && !candidate.startsWith(`${CLIENT_ROOT}${sep}`)) {
    sendJson(response, 404, { error: 'NOT_FOUND' });
    return;
  }
  let filePath = candidate;
  try {
    const file = await stat(filePath);
    if (!file.isFile()) filePath = resolve(CLIENT_ROOT, 'index.html');
  } catch {
    filePath = resolve(CLIENT_ROOT, 'index.html');
  }
  const types: Record<string, string> = {
    '.css': 'text/css; charset=utf-8',
    '.html': 'text/html; charset=utf-8',
    '.ico': 'image/x-icon',
    '.js': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml',
  };
  response.writeHead(200, {
    'Content-Type': types[extname(filePath)] ?? 'application/octet-stream',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'same-origin',
    'Content-Security-Policy': "default-src 'self'; connect-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
  });
  if (request.method === 'HEAD') response.end();
  else createReadStream(filePath).pipe(response);
}

async function route(request: IncomingMessage, response: ServerResponse): Promise<void> {
  const url = new URL(request.url ?? '/', `http://${request.headers.host ?? 'localhost'}`);
  const method = request.method ?? 'GET';
  const path = url.pathname;

  if (path === '/api/health' && method === 'GET') {
    await pool.query('SELECT 1');
    sendJson(response, 200, { status: 'ok', database: 'ok', serverTime: new Date().toISOString() });
    return;
  }

  if (path === '/api/login' && method === 'POST') {
    const ip = request.socket.remoteAddress ?? 'unknown';
    if (!takeLoginAttempt(ip)) {
      sendJson(response, 429, { error: 'LOGIN_RATE_LIMIT', message: 'Tạm khóa thử đăng nhập. Chờ 15 phút rồi thử lại.' }, { 'Retry-After': '900' });
      return;
    }
    if (!sameOrigin(request)) throw new HttpError(403, 'ORIGIN_REJECTED', 'Nguồn yêu cầu không hợp lệ.');
    const body = await readJson(request);
    if (typeof body.username !== 'string' || typeof body.password !== 'string' || body.password.length > 128) {
      throw new HttpError(400, 'INVALID_CREDENTIALS', 'Tên đăng nhập hoặc mật khẩu không hợp lệ.');
    }
    const session = await signIn(body.username, body.password);
    if (!session) {
      sendJson(response, 401, { error: 'INVALID_CREDENTIALS', message: 'Tên đăng nhập hoặc mật khẩu không đúng.' });
      return;
    }
    resetLoginAttempts(ip);
    await pool.query(
      `INSERT INTO audit_events (actor_id, action, resource_type, resource_id)
       VALUES ($1, 'auth.login', 'user', $2)`,
      [session.user.id, session.user.id],
    );
    sendJson(response, 200, { user: sessionUser(session.user), csrfToken: session.user.csrfToken, expiresAt: session.expiresAt }, {
      'Set-Cookie': sessionCookie(session.token, 12 * 60 * 60),
    });
    return;
  }

  const rawToken = getCookie(request.headers.cookie, 'lhv_session');
  const user = await authenticate(rawToken);
  if (path === '/api/session' && method === 'GET') {
    if (!user) throw new HttpError(401, 'UNAUTHENTICATED', 'Đăng nhập để tiếp tục.');
    sendJson(response, 200, { user: sessionUser(user), csrfToken: user.csrfToken });
    return;
  }
  if (!path.startsWith('/api/')) {
    await serveClient(request, response, path);
    return;
  }
  if (!user) throw new HttpError(401, 'UNAUTHENTICATED', 'Đăng nhập để tiếp tục.');

  if (path === '/api/logout' && method === 'POST') {
    requireCsrf(request, user);
    if (rawToken) await revokeSession(rawToken);
    await pool.query(
      `INSERT INTO audit_events (actor_id, action, resource_type, resource_id)
       VALUES ($1, 'auth.logout', 'user', $2)`,
      [user.id, user.id],
    );
    sendJson(response, 200, { ok: true }, { 'Set-Cookie': clearSessionCookie() });
    return;
  }

  if (path === '/api/dashboard' && method === 'GET') {
    if (!await canAccess(user.id, 'app:read', null)) throw new HttpError(403, 'FORBIDDEN', 'Bạn không có quyền truy cập.');
    sendJson(response, 200, await dashboard(user));
    return;
  }
  if (path === '/api/groups' && method === 'GET') {
    sendJson(response, 200, { groups: await listGroups(user) });
    return;
  }
  if (path === '/api/sessions' && method === 'GET') {
    const groupCode = url.searchParams.get('group') ?? '9a';
    sendJson(response, 200, { sessions: await listSessions(user, groupCode) });
    return;
  }
  if (path === '/api/students' && method === 'GET') {
    const groupCode = url.searchParams.get('group') ?? '9a';
    sendJson(response, 200, { students: await listStudents(user, groupCode, url.searchParams.get('q') ?? '') });
    return;
  }
  if (path === '/api/students' && method === 'POST') {
    requireCsrf(request, user);
    const body = await readJson(request);
    const result = await createStudent(user, {
      grade: String(body.grade ?? ''),
      groupCode: String(body.groupCode ?? ''),
      fullName: String(body.fullName ?? ''),
      guardianPhone: typeof body.guardianPhone === 'string' ? body.guardianPhone : undefined,
      school: typeof body.school === 'string' ? body.school : undefined,
      sessionId: typeof body.sessionId === 'string' ? body.sessionId : undefined,
      operationId: typeof body.operationId === 'string' ? body.operationId : undefined,
      confirmDuplicate: body.confirmDuplicate === true,
    });
    sendJson(response, 201, result);
    return;
  }

  const permission = path.match(/^\/api\/users\/([0-9a-f-]{36})\/mark$/iu);
  if (permission && method === 'PUT') {
    requireCsrf(request,user);
    const body=await readJson(request);
    if (typeof body.enabled !== 'boolean') throw new HttpError(400,'INVALID_INPUT','Chọn trạng thái quyền.');
    sendJson(response,200,await configureMark(user,permission[1],body.enabled,operation(body)));
    return;
  }
  const leave = path.match(/^\/api\/sessions\/([0-9a-f-]{36})\/attendance\/excuse$/iu);
  if (leave && method === 'POST') {
    requireCsrf(request,user);
    const body=await readJson(request);
    sendJson(response,201,await excuse(user,leave[1],String(body.studentId),typeof body.reason === 'string' ? body.reason : '',operation(body)));
    return;
  }
  const attendancePath = path.match(/^\/api\/sessions\/([0-9a-f-]{36})\/attendance$/iu);
  if (attendancePath && method === 'GET') {
    sendJson(response, 200, await getSessionRoster(user, attendancePath[1]));
    return;
  }
  if (attendancePath && method === 'POST') {
    requireCsrf(request, user);
    const body = await readJson(request);
    if (typeof body.operationId !== 'string' || typeof body.studentId !== 'string') throw new HttpError(400, 'INVALID_INPUT', 'Thiếu mã thao tác hoặc học sinh.');
    sendJson(response, 200, { result: await markAttendance(user, attendancePath[1], { operationId: body.operationId, studentId: body.studentId }) });
    return;
  }

  const operationPath = path.match(/^\/api\/operations\/([0-9a-f-]{36})$/iu);
  if (operationPath && method === 'GET') {
    sendJson(response, 200, { result: await getOperationResult(user, operationPath[1]) });
    return;
  }
  const historyPath = path.match(/^\/api\/students\/([0-9a-f-]{36})\/history$/iu);
  if (historyPath && method === 'GET') {
    const limit = url.searchParams.get('limit') === '10' ? 10 : 5;
    sendJson(response, 200, await getStudentHistory(user, historyPath[1], limit));
    return;
  }
  const correctionPath = path.match(/^\/api\/attendance\/([0-9a-f-]{36})\/correction$/iu);
  if (correctionPath && method === 'PUT') {
    requireCsrf(request, user);
    const body = await readJson(request);
    if (!['present', 'late', 'excused', 'absent'].includes(String(body.status)) || typeof body.reason !== 'string') {
      throw new HttpError(400, 'INVALID_CORRECTION', 'Trạng thái hoặc lý do sửa không hợp lệ.');
    }
    sendJson(response, 200, await correctAttendance(user, correctionPath[1], body.status as 'present' | 'late' | 'excused' | 'absent', body.reason,Number(body.expectedVersion),operation(body)));
    return;
  }
  if (path === '/api/users' && method === 'GET') {
    sendJson(response, 200, { users: await listUsers(user) });
    return;
  }
  if (path === '/api/users' && method === 'POST') {
    requireCsrf(request, user);
    const body = await readJson(request);
    if (typeof body.username !== 'string' || typeof body.displayName !== 'string' || typeof body.password !== 'string' || !['mother', 'support'].includes(String(body.role))) {
      throw new HttpError(400, 'INVALID_USER', 'Thông tin nhân viên không hợp lệ.');
    }
    const created = await createUser(user, body.username, body.displayName, body.password, body.role as 'mother' | 'support',operation(body));
    sendJson(response, 201, { user: created });
    return;
  }
  sendJson(response, 404, { error: 'NOT_FOUND', message: 'Không tìm thấy địa chỉ.' });
}

export function createHttpServer() {
  return createServer((request, response) => {
    void route(request, response).catch((error: unknown) => {
      if (response.headersSent) {
        response.destroy();
        return;
      }
      if (error instanceof HttpError) {
        sendJson(response, error.status, { error: error.code, message: error.message, details: error.details });
        return;
      }
      if (typeof error === 'object' && error !== null && 'code' in error && error.code === '23505') {
        sendJson(response, 409, { error: 'ALREADY_EXISTS', message: 'Tài khoản này đã tồn tại.' });
        return;
      }
      if (typeof error === 'object' && error !== null && 'code' in error && error.code === '22P02') {
        sendJson(response,400,{error:'INVALID_INPUT',message:'Mã không hợp lệ.'});
        return;
      }
      const failure = error instanceof Error ? error : new Error(String(error));
      const code = 'code' in failure ? String(failure.code) : 'UNKNOWN';
      console.error(`Request failed (${code})`);
      sendJson(response, 500, { error: 'INTERNAL_ERROR', message: 'Máy chủ chưa xử lý được yêu cầu.' });
    });
  });
}
