import 'fake-indexeddb/auto'
import { expect, it } from 'vitest'
import { Channel, newPair, safetyCode, sessionKeys } from '../src/tiho/chatcrypto'
import { readPrefs, updatePrefs } from '../src/tiho/prefs'

async function pair() {
  const v = await newPair(), c = await newPair()
  const person = new Channel('v', await sessionKeys(v.priv, c.pub, 'chat1'))
  const counselor = new Channel('c', await sessionKeys(c.priv, v.pub, 'chat1'))
  return { v, c, person, counselor }
}

it('a normal exchange works, in both directions, with any text', async () => {
  const { person, counselor } = await pair()
  const m1 = await person.seal('Pomoć, Ćevapčići ✓')
  expect(await counselor.open('v', m1.iv, m1.data)).toBe('Pomoć, Ćevapčići ✓')
  const m2 = await counselor.seal('Tu sam.')
  expect(await person.open('c', m2.iv, m2.data)).toBe('Tu sam.')
  const m3 = await person.seal('a'), m4 = await person.seal('a')
  expect(m3.iv).not.toBe(m4.iv)
  expect(await counselor.open('v', m3.iv, m3.data)).toBe('a')
  expect(await counselor.open('v', m4.iv, m4.data)).toBe('a')
  expect(await person.open('v', m1.iv, m1.data)).toBe('Pomoć, Ćevapčići ✓') // a person resuming reads their own history
})

it('a reflected message fails: the server cannot send a side its own words back as the other side\'s', async () => {
  const { person, counselor } = await pair()
  const m = await person.seal('tajna')
  expect(await person.open('c', m.iv, m.data)).toBeNull() // relabelled as the counselor's
  const r = await counselor.seal('odgovor')
  expect(await counselor.open('v', r.iv, r.data)).toBeNull() // and the other way
})

it('a replayed message fails', async () => {
  const { person, counselor } = await pair()
  const m = await person.seal('jednom')
  expect(await counselor.open('v', m.iv, m.data)).toBe('jednom')
  expect(await counselor.open('v', m.iv, m.data)).toBeNull()
})

it('a reordered message fails, and the right order still works afterwards', async () => {
  const { person, counselor } = await pair()
  const m1 = await person.seal('prva'), m2 = await person.seal('druga')
  expect(await counselor.open('v', m2.iv, m2.data)).toBeNull()
  expect(await counselor.open('v', m1.iv, m1.data)).toBe('prva')
  expect(await counselor.open('v', m2.iv, m2.data)).toBe('druga')
})

it('a message that was never delivered gives its number back, so the next one still opens', async () => {
  const { person, counselor } = await pair()
  await person.seal('izgubljena') // the request failed
  person.unsent()
  const m = await person.seal('ponovo')
  expect(await counselor.open('v', m.iv, m.data)).toBe('ponovo')
})

it('a third party, another chat and an altered message all fail', async () => {
  const { v, c, person, counselor } = await pair()
  const eve = await newPair()
  const m = await person.seal('x')
  const evesView = new Channel('c', await sessionKeys(eve.priv, v.pub, 'chat1'))
  expect(await evesView.open('v', m.iv, m.data)).toBeNull()
  const otherChat = new Channel('c', await sessionKeys(c.priv, v.pub, 'chat2'))
  expect(await otherChat.open('v', m.iv, m.data)).toBeNull()
  expect(await counselor.open('v', m.iv, m.data.slice(0, -2) + (m.data.endsWith('AA') ? 'BB' : 'AA'))).toBeNull()
})

it('the safety code is 25 digits, the same on both sides, in a fixed order, and changes if a key is swapped', async () => {
  const v = await newPair(), c = await newPair(), x = await newPair()
  const code = await safetyCode(v.pub, c.pub)
  expect(code).toMatch(/^\d{5}( \d{5}){4}$/)
  expect(code).toBe(await safetyCode(v.pub, c.pub))
  expect(await safetyCode(c.pub, v.pub)).not.toBe(code) // the person's key always goes first
  expect(await safetyCode(v.pub, x.pub)).not.toBe(code)
  expect(await safetyCode(x.pub, c.pub)).not.toBe(code)
})

it('device settings are stored encrypted, readable without a PIN, and an empty device reads {}', async () => {
  expect(await readPrefs()).toEqual({})
  await updatePrefs((p) => ({ ...p, secret: 'Tajna-Vrijednost' }))
  expect(await readPrefs()).toEqual({ secret: 'Tajna-Vrijednost' })
  await updatePrefs((p) => ({ ...p, more: 1 }))
  expect(await readPrefs()).toEqual({ secret: 'Tajna-Vrijednost', more: 1 })
  const db = await new Promise<IDBDatabase>((ok) => { const r = indexedDB.open('pekara-cache'); r.onsuccess = () => ok(r.result) })
  const raw = await new Promise<{ data: ArrayBuffer }>((ok) => { const r = db.transaction('ostava').objectStore('ostava').get('v'); r.onsuccess = () => ok(r.result) })
  expect(new TextDecoder().decode(raw.data)).not.toContain('Tajna')
  const key = await new Promise<CryptoKey>((ok) => { const r = db.transaction('ostava').objectStore('ostava').get('k'); r.onsuccess = () => ok(r.result) })
  expect(key.extractable).toBe(false)
})
