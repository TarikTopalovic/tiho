// The help's link to Tiho's server. Its address is set at build time (tenants/<id>.json "api", or TIHO_API) and exists
// only inside the encrypted help bundle, never in the cover. Without a server ('') the help hides what needs one.
// 'same': the site itself answers under /api (hosting/), so a network log shows nothing but the site.
declare const __API__: string
declare const __SMS__: boolean

const BASE = __API__ === 'same' ? '' : __API__
export const hasApi = !!__API__
/** The server can send text messages (tenants/<id>.json "sms"). Without it the phone's own messages app sends them. */
export const hasSms = hasApi && __SMS__

export class ApiError extends Error {
  status: number
  constructor(status: number) { super(`api ${status}`); this.status = status }
}

/** The server's address, for the request the cover sends later (src/order.ts keeps it in the encrypted device settings). */
export const apiUrl = (path: string) => BASE + path

/** A request to the server with the answer left as it is. Throws ApiError for a non-2xx answer, and the browser's error when offline. */
export async function apiRaw(path: string, init: RequestInit = {}): Promise<Response> {
  const r = await fetch(BASE + path, init)
  if (!r.ok) throw new ApiError(r.status)
  return r
}

/** JSON request to the server. */
export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const r = await apiRaw(path, { ...init, headers: { 'content-type': 'application/json', ...init.headers } })
  return (r.status === 204 ? undefined : await r.json()) as T
}

/** A JSON POST: api('/api/sos', post({ to, text })). */
export const post = (body: unknown): RequestInit => ({ method: 'POST', body: JSON.stringify(body) })
