export interface ApiError extends Error {
  status: number;
  code: string;
  details?: unknown;
}

let csrfToken: string | null = null;

export function setCsrfToken(value: string | null): void {
  csrfToken = value;
}

export async function api<T>(path: string, options: {
  method?: 'GET' | 'POST' | 'PUT';
  body?: unknown;
  signal?: AbortSignal;
} = {}): Promise<T> {
  const method = options.method ?? 'GET';
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (options.body !== undefined) headers['Content-Type'] = 'application/json';
  if (method !== 'GET' && csrfToken) headers['X-CSRF-Token'] = csrfToken;
  const write = method !== 'GET' && options.body && typeof options.body==='object' && 'operationId' in options.body;
  if (write && !navigator.onLine) throw Object.assign(new Error('Mất mạng. Chưa gửi yêu cầu.'),{status:503,code:'OFFLINE'});
  function unknown() {
    window.dispatchEvent(new CustomEvent('unknown-write',{detail:(options.body as {operationId:string}).operationId}));
    return Object.assign(new Error('Chưa xác định kết quả. Hãy đối chiếu với máy chủ.'),{status:0,code:'UNKNOWN_ACK'});
  }
  let response: Response;
  try {
    response = await fetch(path, {
      method,
      headers,
      credentials: 'same-origin',
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      signal: options.signal ?? AbortSignal.timeout(10000),
    });
  } catch (cause) {
    if (write) throw unknown();
    throw Object.assign(new Error('Không liên lạc được máy chủ.'), { cause, status: 0, code: 'NETWORK_UNKNOWN' }) as ApiError;
  }
  let result: unknown;
  try {
    result = await response.json();
  } catch {
    if (write) throw unknown();
    throw Object.assign(new Error('Phản hồi máy chủ không hợp lệ.'),{status:502});
  }
  if (write && response.status>=500) throw unknown();
  if (!response.ok) {
    const payload = result as { error?: string; message?: string; details?: unknown };
    throw Object.assign(new Error(payload.message ?? `Yêu cầu lỗi (${response.status}).`), {
      status: response.status,
      code: payload.error ?? 'REQUEST_FAILED',
      details: payload.details,
    }) as ApiError;
  }
  return result as T;
}
