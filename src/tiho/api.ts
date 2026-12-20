// The help's link to Tiho's server. Its address is set at build time (tenants/<id>.json "api", or TIHO_API) and exists
// only inside the encrypted help bundle, never in the cover. Without a server ('') the help hides what needs one.
declare const __API__: string

export const hasApi = !!__API__

export class ApiError extends Error {
  status: number
  constructor(status: number) { super(`api ${status}`); this.status = status }
}

/** JSON request to the server. Throws ApiError for a non-2xx answer, and the browser's error when offline. */
export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const r = await fetch(__API__ + path, { ...init, headers: { 'content-type': 'application/json', ...init.headers } })
  if (!r.ok) throw new ApiError(r.status)
  return (r.status === 204 ? undefined : await r.json()) as T
}
