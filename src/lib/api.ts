import type { SessionUser } from './types';

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    ...init,
  });

  const text = await response.text();
  const data = text ? (JSON.parse(text) as unknown) : null;

  if (!response.ok) {
    const message =
      (data as { error?: string } | null)?.error ?? 'Permintaan gagal. Coba lagi.';
    throw new ApiError(message, response.status);
  }
  return data as T;
}

export const apiGet = <T>(path: string) => request<T>(path);
export const apiPost = <T>(path: string, body: unknown) =>
  request<T>(path, { method: 'POST', body: JSON.stringify(body) });
export const apiPatch = <T>(path: string, body: unknown) =>
  request<T>(path, { method: 'PATCH', body: JSON.stringify(body) });
export const apiDelete = <T>(path: string) => request<T>(path, { method: 'DELETE' });

export const fetchSession = async (): Promise<SessionUser | null> => {
  const result = await apiGet<{ user: SessionUser | null }>('/api/session');
  return result.user;
};

const readCsrfToken = async (): Promise<string> => {
  const result = await apiGet<{ csrfToken: string }>('/api/auth/csrf');
  return result.csrfToken;
};

export interface SignInResult {
  error: string | null;
}

export const signInWithPassword = async (
  email: string,
  password: string
): Promise<SignInResult> => {
  const csrfToken = await readCsrfToken();
  const body = new URLSearchParams({ csrfToken, email, password, callbackUrl: '/dashboard' });

  const response = await fetch('/api/auth/callback/credentials', {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'X-Auth-Return-Redirect': '1',
    },
    body,
    redirect: 'manual',
  });

  const text = await response.text();
  let url = '';
  try {
    url = (JSON.parse(text) as { url?: string }).url ?? '';
  } catch {
    url = response.headers.get('location') ?? '';
  }

  if (url.includes('error=')) return { error: url };
  if (!response.ok && response.type !== 'opaqueredirect') {
    return { error: `auth-${response.status}` };
  }
  return { error: null };
};

export const signOutOfSession = async (): Promise<void> => {
  const csrfToken = await readCsrfToken();
  const body = new URLSearchParams({ csrfToken, callbackUrl: '/masuk' });
  await fetch('/api/auth/signout', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
    redirect: 'manual',
  });
};
