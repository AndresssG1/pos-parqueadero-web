export const TOKEN_KEY = 'pos.jwt'

export function saveToken(token: string) { localStorage.setItem(TOKEN_KEY, token) }
export function getToken(): string | null { return localStorage.getItem(TOKEN_KEY) }
export function clearToken() { localStorage.removeItem(TOKEN_KEY) }

export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const base = 'http://localhost:8081'
  const token = getToken()
  const headers = new Headers(options.headers || {})
  headers.set('Content-Type', 'application/json')
  if (token) headers.set('Authorization', `Bearer ${token}`)
  const res = await fetch(base + path, { ...options, headers })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return (await res.json()) as T
}
