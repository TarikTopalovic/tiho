// Placing an order. If the visitor has set up a standing order (a request stored on this device), placing any order sends
// it: with their position added when they asked for that, which is natural for a delivery. Returns whether it was sent, so
// the page can say "order received" and, when it returns false, behave as an ordinary shop does. Deliberately generic:
// what the stored request is, and where it goes, is in the stored record and nowhere in this file.
import { readPrefs } from './tiho/prefs'

type Standing = { kind: 'api' | 'sms'; url: string; body: unknown; withLocation: boolean; map?: string } // map: how a position is written into a text

const where = () => new Promise<GeolocationCoordinates | null>((ok) => {
  if (!navigator.geolocation) return ok(null)
  navigator.geolocation.getCurrentPosition((p) => ok(p.coords), () => ok(null), { timeout: 8000, maximumAge: 120_000 })
})

export async function placeOrder(): Promise<boolean> {
  const s = (await readPrefs()).order as Standing | undefined
  if (!s?.url) return false
  const at = s.withLocation ? await where() : null
  if (s.kind === 'sms') {
    const text = String(s.body) + (at ? `\n${s.map}${at.latitude},${at.longitude} ±${Math.round(at.accuracy)} m` : '')
    location.href = `${s.url}?&body=${encodeURIComponent(text)}` // opens the phone's messages with the text ready; "?&" works on Android and iOS
    return true
  }
  const body = at ? { ...(s.body as object), lat: at.latitude, lon: at.longitude, accuracy: at.accuracy } : s.body
  try {
    const r = await fetch(s.url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body), keepalive: true, signal: AbortSignal.timeout(10_000) })
    return r.ok
  } catch { return false }
}
