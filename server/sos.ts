// Silent SOS: one text to a trusted person, optionally with where the phone is. Nothing is stored: the request is
// validated, sent and forgotten. Limits keep it from being used to send spam: 3 per hour per address, and a daily cap.
import { HttpError, limit, route } from './index.ts'
import { send } from './sms.ts'

/** A number the SMS providers can reach for BiH and its neighbours, in international form. */
export const NUMBER = /^\+(387|381|385|382)\d{6,10}$/
export const MAX_TEXT = 480

const used = new Map<string, number>() // "sos 2026-12-20" -> count; yesterday's keys are dropped on the next call
export const resetDailyCaps = () => used.clear() // for tests
/** Counts one more use of `name` today against `max` (SOS_DAILY_CAP, default 200) or throws 429. */
export function dailyCap(name: string, max: number) {
  const k = name + ' ' + new Date().toISOString().slice(0, 10)
  for (const old of used.keys()) if (old.startsWith(name + ' ') && old !== k) used.delete(old)
  const n = used.get(k) ?? 0
  if (n >= max) throw new HttpError(429, 'daily limit reached')
  used.set(k, n + 1)
}

const num = (v: unknown, lo: number, hi: number) => typeof v === 'number' && Number.isFinite(v) && v >= lo && v <= hi
type Body = { to?: unknown; text?: unknown; lat?: unknown; lon?: unknown; accuracy?: unknown }

/** The text with the position appended, the way the phone's map link opens (used by the SOS and the check-in alike). */
export function withPlace(text: string, lat?: unknown, lon?: unknown, accuracy?: unknown) {
  if (lat === undefined && lon === undefined) return text
  if (!num(lat, -90, 90) || !num(lon, -180, 180)) throw new HttpError(400, 'bad position')
  const acc = num(accuracy, 0, 1e7) ? ` ±${Math.round(accuracy as number)} m` : ''
  return `${text}\nhttps://maps.google.com/?q=${lat},${lon}${acc}`
}

export function checkMessage(b: Body) {
  if (typeof b?.to !== 'string' || !NUMBER.test(b.to)) throw new HttpError(400, 'bad number')
  if (typeof b.text !== 'string' || !b.text.trim() || b.text.length > MAX_TEXT) throw new HttpError(400, 'bad text')
  return { to: b.to, text: b.text }
}

route('POST', '/api/sos', async (c) => {
  // The "send a test" button has its own count: three tries must never use up the real SOS of that hour.
  limit((c.url.searchParams.has('test') ? 'sos-test:' : 'sos:') + c.ip, 3, 3_600_000)
  const b = await c.json<Body>()
  const { to, text } = checkMessage(b)
  const full = withPlace(text, b.lat, b.lon, b.accuracy)
  dailyCap('sos', Number(process.env.SOS_DAILY_CAP ?? 200))
  try { await send(to, full) } catch { throw new HttpError(502, 'could not send') }
  return { ok: true }
})
