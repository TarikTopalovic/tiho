// Passes a request of one of the two sites on to the server (hosting/server), with the visitor's address for the rate limits.
const MAX = 50 * 1024 * 1024
export function forward({ request, env }, open: (path: string) => boolean) {
  if (!open(new URL(request.url).pathname)) return new Response(null, { status: 404 })
  if (Number(request.headers.get('content-length') ?? 0) > MAX) return new Response(null, { status: 413 })
  const headers = new Headers(request.headers)
  headers.set('x-forwarded-for', request.headers.get('cf-connecting-ip') ?? '')
  const eu = env.SERVER.jurisdiction('eu') // the data stays in the European Union
  return eu.get(eu.idFromName('main')).fetch(new Request(request, { headers }))
}
