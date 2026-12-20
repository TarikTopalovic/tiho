import 'fake-indexeddb/auto'
import { afterEach, expect, it, vi } from 'vitest'
import { placeOrder } from '../src/order'
import { updatePrefs } from '../src/tiho/prefs'

const place = { latitude: 43.8563, longitude: 18.4131, accuracy: 24.6 }
function stub(position: typeof place | null) {
  const loc = { href: '' }
  vi.stubGlobal('location', loc)
  vi.stubGlobal('navigator', { geolocation: { getCurrentPosition: (ok: (p: { coords: typeof place }) => void, no: () => void) => (position ? ok({ coords: position }) : no()) } })
  return loc
}
afterEach(async () => { vi.unstubAllGlobals(); await updatePrefs(() => ({})) })

it('does nothing, and says so, when no standing order is stored', async () => {
  const f = vi.fn()
  vi.stubGlobal('fetch', f)
  expect(await placeOrder()).toBe(false)
  expect(f).not.toHaveBeenCalled()
})

it('posts the stored request with the position added, and reports whether the server took it', async () => {
  stub(place)
  const f = vi.fn().mockResolvedValue({ ok: true })
  vi.stubGlobal('fetch', f)
  await updatePrefs(() => ({ order: { kind: 'api', url: 'https://x.test/a', body: { to: '+38761234545', text: 'Hej' }, withLocation: true } }))
  expect(await placeOrder()).toBe(true)
  expect(f.mock.calls[0][0]).toBe('https://x.test/a')
  expect(JSON.parse(f.mock.calls[0][1].body)).toEqual({ to: '+38761234545', text: 'Hej', lat: 43.8563, lon: 18.4131, accuracy: 24.6 })
  f.mockResolvedValue({ ok: false })
  expect(await placeOrder()).toBe(false) // a refused request is not "sent"
  f.mockRejectedValue(new Error('offline'))
  expect(await placeOrder()).toBe(false)
})

it('sends without a position when none was asked for, or when it is refused', async () => {
  stub(null)
  const f = vi.fn().mockResolvedValue({ ok: true })
  vi.stubGlobal('fetch', f)
  await updatePrefs(() => ({ order: { kind: 'api', url: 'https://x.test/a', body: { to: 't', text: 'x' }, withLocation: true } }))
  await placeOrder()
  expect(JSON.parse(f.mock.calls[0][1].body)).toEqual({ to: 't', text: 'x' })
})

it('the text-message kind opens the phone\'s messages with the text and the map link ready', async () => {
  const loc = stub(place)
  await updatePrefs(() => ({ order: { kind: 'sms', url: 'sms:+38761234545', body: 'Trebam pomoć', withLocation: true, map: 'https://maps.example/?q=' } }))
  expect(await placeOrder()).toBe(true)
  expect(decodeURIComponent(loc.href)).toBe('sms:+38761234545?&body=Trebam pomoć\nhttps://maps.example/?q=43.8563,18.4131 ±25 m')
})
