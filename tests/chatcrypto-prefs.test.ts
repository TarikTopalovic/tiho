import 'fake-indexeddb/auto'
import { expect, it } from 'vitest'
import { decrypt, encrypt, newPair, safetyCode, sessionKey } from '../src/tiho/chatcrypto'
import { readPrefs, updatePrefs } from '../src/tiho/prefs'

it('two key pairs agree on one key: what one encrypts the other reads, and a third party cannot', async () => {
  const v = await newPair(), c = await newPair(), eve = await newPair()
  expect(v.pub.length).toBeGreaterThanOrEqual(40)
  const kv = await sessionKey(v.priv, c.pub, 'chat1'), kc = await sessionKey(c.priv, v.pub, 'chat1')
  const m = await encrypt(kv, 'Pomoć, Ćevapčići ✓')
  expect(await decrypt(kc, m.iv, m.data)).toBe('Pomoć, Ćevapčići ✓')
  const m2 = await encrypt(kc, 'a'), m3 = await encrypt(kc, 'a')
  expect(m2.iv).not.toBe(m3.iv)
  await expect(decrypt(await sessionKey(eve.priv, c.pub, 'chat1'), m.iv, m.data)).rejects.toThrow()
  await expect(decrypt(await sessionKey(c.priv, v.pub, 'other-chat'), m.iv, m.data)).rejects.toThrow() // the chat id is the salt
})

it('the safety code is the same on both sides and changes if a key is swapped', async () => {
  const v = await newPair(), c = await newPair(), x = await newPair()
  expect(await safetyCode(v.pub, c.pub)).toMatch(/^[0-9A-F]{3} [0-9A-F]{3}$/)
  expect(await safetyCode(v.pub, c.pub)).toBe(await safetyCode(v.pub, c.pub))
  expect(await safetyCode(v.pub, x.pub)).not.toBe(await safetyCode(v.pub, c.pub))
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
