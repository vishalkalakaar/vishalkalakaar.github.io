// ============================================================================
// API CLIENT — the ONLY place that knows about fetch(), base URL and headers.
// To connect your real backend (ASP.NET Web API, Laravel, Node...):
//   1. set VITE_API_BASE_URL and VITE_USE_MOCK_API=false in .env
//   2. adjust ENDPOINTS / mapping in leadService.js
// Never put secrets here — everything in a Vite frontend is public.
// ============================================================================

export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')
export const USE_MOCK_API = String(import.meta.env.VITE_USE_MOCK_API ?? 'true') === 'true'

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

async function request(path, { method = 'GET', body, headers = {}, signal } = {}) {
  const isForm = typeof FormData !== 'undefined' && body instanceof FormData
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    signal,
    headers: {
      Accept: 'application/json',
      ...(body && !isForm ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
    body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
  })

  let data = null
  try {
    data = await res.json()
  } catch {
    /* empty or non-JSON body is fine */
  }
  if (!res.ok) throw new ApiError('Request failed', res.status)
  return data
}

export const apiClient = {
  get: (path, opts) => request(path, { ...opts, method: 'GET' }),
  post: (path, body, opts) => request(path, { ...opts, method: 'POST', body }),
}
