import { createHash, randomBytes } from 'node:crypto';
import { pool } from '../db.js';
import { verifyPassword } from './passwords.js';
import type { Grant } from './authorization.js';

const SESSION_MS = 12 * 60 * 60 * 1000;
const DUMMY_SALT = 'codex-demo-invalid-account-salt';
const DUMMY_HASH = 'c5a8a61da6b5706992f2f08f31bbbd53c0c7d5eea1e8ef551488c29b27c7a36013f6da7e86001a887a1841dbaf42cb8755c41525f656f708e796aecb524'.slice(0, 128);

export interface AuthenticatedUser {
  id: string;
  username: string;
  displayName: string;
  role: 'admin' | 'mother' | 'support';
  csrfToken: string;
  permissions: Grant[];
}

export interface CreatedSession {
  token: string;
  expiresAt: string;
  user: AuthenticatedUser;
}

export function hashSessionToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

export async function signIn(username: string, password: string): Promise<CreatedSession | null> {
  const result = await pool.query<{
    id: string; username: string; display_name: string; role_code: AuthenticatedUser['role'];
    password_salt: string; password_hash: string; active: boolean;
  }>(
    `SELECT id, username, display_name, role_code, password_salt, password_hash, active
     FROM users WHERE username = $1`,
    [username.trim().toLocaleLowerCase('en-US')],
  );
  const account = result.rows[0];
  const passwordValid = account
    ? verifyPassword(password, account.password_salt, account.password_hash)
    : verifyPassword(password, DUMMY_SALT, DUMMY_HASH);
  if (!account || !account.active || !passwordValid) return null;

  const token = randomBytes(32).toString('base64url');
  const csrfToken = randomBytes(32).toString('base64url');
  const expiresAt = new Date(Date.now() + SESSION_MS).toISOString();
  await pool.query(
    'INSERT INTO auth_sessions (token_hash, user_id, csrf_token, expires_at) VALUES ($1, $2, $3, $4)',
    [hashSessionToken(token), account.id, csrfToken, expiresAt],
  );
  const permissions = await loadPermissions(account.id);
  return {
    token,
    expiresAt,
    user: {
      id: account.id,
      username: account.username,
      displayName: account.display_name,
      role: account.role_code,
      csrfToken,
      permissions,
    },
  };
}

export async function authenticate(token: string | null): Promise<AuthenticatedUser | null> {
  if (!token) return null;
  const result = await pool.query<{
    id: string; username: string; display_name: string; role_code: AuthenticatedUser['role']; csrf_token: string;
  }>(
    `SELECT u.id, u.username, u.display_name, u.role_code, s.csrf_token
     FROM auth_sessions s JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = $1 AND s.revoked_at IS NULL AND s.expires_at > now() AND u.active = true`,
    [hashSessionToken(token)],
  );
  const account = result.rows[0];
  if (!account) return null;
  return {
    id: account.id,
    username: account.username,
    displayName: account.display_name,
    role: account.role_code,
    csrfToken: account.csrf_token,
    permissions: await loadPermissions(account.id),
  };
}

async function loadPermissions(userId: string): Promise<Grant[]> {
  const result = await pool.query<{ action: string; group_code: string }>(
    'SELECT action, group_code FROM user_permissions WHERE user_id = $1 ORDER BY action, group_code',
    [userId],
  );
  return result.rows.map((row) => ({
    action: row.action,
    groupIds: row.group_code === '*' ? ['*'] : [row.group_code],
  }));
}

export async function revokeSession(token: string): Promise<void> {
  await pool.query('UPDATE auth_sessions SET revoked_at = now() WHERE token_hash = $1 AND revoked_at IS NULL', [hashSessionToken(token)]);
}

export function getCookie(headers: string | undefined, name: string): string | null {
  if (!headers) return null;
  for (const item of headers.split(';')) {
    const [key, ...rest] = item.trim().split('=');
    if (key === name) return decodeURIComponent(rest.join('='));
  }
  return null;
}

export function sessionCookie(token: string, maxAgeSeconds: number): string {
  const secure = process.env.COOKIE_SECURE === 'true' ? '; Secure' : '';
  return `lhv_session=${encodeURIComponent(token)}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${maxAgeSeconds}${secure}`;
}

export function clearSessionCookie(): string {
  return `lhv_session=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0${process.env.COOKIE_SECURE === 'true' ? '; Secure' : ''}`;
}
