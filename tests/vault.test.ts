import 'fake-indexeddb/auto'
import { afterEach, expect, it } from 'vitest'
import * as vault from '../src/tiho/vault'
import type { Entry } from '../src/tiho/vault'

const REAL = '111111'
const DECOY = '222222'
const PANIC = '333333'
const entry = (id: string, text: string): Entry => ({ id, at: '2026-12-01T10:00:00.000Z', kind: 'Drugo', text, photos: [] })
const texts = async (k: CryptoKey) => (await vault.list(k)).map((e) => e.text)
const bytes = async (b: Blob) => new Uint8Array(await b.arrayBuffer())

afterEach(() => vault.reset())

/** What anyone opening the browser's storage panel sees: every key in the settings store and the size of its value. */
async function layout() {
  const db = await new Promise<IDBDatabase>((ok) => { const r = indexedDB.open('kuhinja-cache'); r.onsuccess = () => ok(r.result) })
  const st = db.transaction('postavke').objectStore('postavke')
  const [ks, vs] = await Promise.all([st.getAllKeys(), st.getAll()].map((r) => new Promise<unknown[]>((ok) => { r.onsuccess = () => ok(r.result as unknown[]) })))
  db.close()
  return ks.map((k, i) => {
    const v = vs[i] as { data?: ArrayBuffer; byteLength?: number }
    return `${String(k)}:${v.data ? v.data.byteLength : v.byteLength}`
  })
}

it('creates a diary, refuses a wrong PIN, and keeps entries and photos only behind the right one', async () => {
  expect(await vault.exists()).toBe(false)
  expect(await vault.unlock(REAL, true)).not.toBeNull()
  expect(await vault.unlock('000000')).toBeNull()
  const k = (await vault.unlock(REAL))!
  await vault.save(k, entry('e1', 'tekst'), [new File([new Uint8Array([1, 2, 3])], 'p.jpg', { type: 'image/jpeg' })])
  const [got] = await vault.list(k)
  expect(got.text).toBe('tekst')
  expect(await bytes(await vault.blob(k, got.photos[0]))).toEqual(new Uint8Array([1, 2, 3]))
  await vault.remove(got)
  expect(await vault.list(k)).toEqual([])
  await vault.wipe(k)
  expect(await vault.exists()).toBe(false)
})

it('a decoy PIN opens a second diary that never shows the real entries', async () => {
  const real = (await vault.unlock(REAL, true))!
  await vault.save(real, entry('e1', 'pravi zapis'))
  await vault.setDecoy(real, DECOY, [entry('d1', 'kupiti brašno')])
  const decoy = (await vault.unlock(DECOY))!
  expect(vault.isDecoy(decoy)).toBe(true)
  expect(await texts(decoy)).toEqual(['kupiti brašno'])
  const again = (await vault.unlock(REAL))!
  expect(vault.isDecoy(again)).toBe(false)
  expect(await texts(again)).toEqual(['pravi zapis'])
})

it('the emergency PIN deletes the real diary and opens the decoy as if nothing happened', async () => {
  const real = (await vault.unlock(REAL, true))!
  const e = entry('e1', 'pravi zapis')
  await vault.save(real, e, [new File([new Uint8Array([9])], 'p.jpg', { type: 'image/jpeg' })])
  await vault.setDecoy(real, DECOY, [entry('d1', 'kupiti brašno')])
  await vault.setPanic(real, PANIC)
  const k = (await vault.unlock(PANIC))!
  expect(vault.isDecoy(k)).toBe(true)
  expect(await texts(k)).toEqual(['kupiti brašno'])
  const after = (await vault.unlock(REAL))!
  expect(await vault.list(after)).toEqual([])
  await expect(vault.blob(after, e.photos[0])).rejects.toThrow()
})

it('refuses a decoy or emergency PIN that is already in use, and the decoy cannot set PINs', async () => {
  const real = (await vault.unlock(REAL, true))!
  await vault.setDecoy(real, DECOY)
  await expect(vault.setDecoy(real, REAL)).rejects.toThrow()
  await expect(vault.setPanic(real, REAL)).rejects.toThrow()
  await expect(vault.setPanic(real, DECOY)).rejects.toThrow()
  const decoy = (await vault.unlock(DECOY))!
  await expect(vault.setPanic(decoy, PANIC)).rejects.toThrow()
  await expect(vault.setDecoy(decoy, PANIC)).rejects.toThrow()
  expect(vault.isDecoy((await vault.unlock(DECOY))!)).toBe(true) // still works after the refused attempts
})

it('the emergency PIN needs a decoy to open', async () => {
  const real = (await vault.unlock(REAL, true))!
  await expect(vault.setPanic(real, PANIC)).rejects.toThrow()
})

it('deleting the diary while in the decoy deletes only the decoy notes', async () => {
  const real = (await vault.unlock(REAL, true))!
  await vault.save(real, entry('e1', 'pravi zapis'))
  await vault.setDecoy(real, DECOY, [entry('d1', 'kupiti brašno')])
  const decoy = (await vault.unlock(DECOY))!
  const note = entry('d2', 'recept za kolače')
  await vault.save(decoy, note, [new File([new Uint8Array([7])], 'k.jpg', { type: 'image/jpeg' })])
  await vault.wipe(decoy)
  await expect(vault.blob(decoy, note.photos[0])).rejects.toThrow() // its photos go too
  expect(await vault.exists()).toBe(true)
  expect(await texts((await vault.unlock(DECOY))!)).toEqual([])
  expect(await texts((await vault.unlock(REAL))!)).toEqual(['pravi zapis'])
})

it('removing the decoy removes its notes and the emergency PIN', async () => {
  const real = (await vault.unlock(REAL, true))!
  await vault.setDecoy(real, DECOY, [entry('d1', 'kupiti brašno')])
  await vault.setPanic(real, PANIC)
  expect(await vault.slots(real)).toEqual({ decoy: true, panic: true })
  await vault.removeDecoy(real)
  expect(await vault.slots(real)).toEqual({ decoy: false, panic: false })
  expect(await vault.unlock(DECOY)).toBeNull()
  expect(await vault.unlock(PANIC)).toBeNull()
})

it('keeps photos and voice notes with a fingerprint of their original bytes', async () => {
  const k = (await vault.unlock(REAL, true))!
  await vault.save(k, entry('e1', 'x'), [
    new File([new Uint8Array([1, 2, 3])], 'a.jpg', { type: 'image/jpeg' }),
    new Blob([new Uint8Array([4, 5])], { type: 'audio/webm' }),
  ])
  const [got] = await vault.list(k)
  expect(got.photos.map((p) => p.sha256)).toEqual(['039058c6f2c0cb492c533b0a4d14ef77cc0f78abccced5287d84a1a2011cfb81']) // SHA-256 of the bytes 01 02 03 (node crypto, perl | shasum)
  expect(got.audio?.map((a) => a.type)).toEqual(['audio/webm'])
  expect(await bytes(await vault.blob(k, got.audio![0]))).toEqual(new Uint8Array([4, 5]))
  await vault.remove(got)
  await expect(vault.blob(k, got.audio![0])).rejects.toThrow() // removing an entry removes its recordings too
})

it('a backup file restores both diaries and reveals nothing without a PIN', async () => {
  const real = (await vault.unlock(REAL, true))!
  await vault.save(real, entry('e1', 'pravi zapis'), [new File([new Uint8Array([1, 2, 3])], 'p.jpg', { type: 'image/jpeg' })])
  await vault.setDecoy(real, DECOY, [entry('d1', 'kupiti brašno')])
  const file = await vault.exportBackup(real)
  const inside = await new Response(file.stream().pipeThrough(new DecompressionStream('gzip'))).text()
  expect(inside).not.toContain('pravi zapis')
  expect(inside).not.toContain('brašno')
  await vault.wipe(real)
  expect(await vault.exists()).toBe(false)
  await vault.importBackup(file)
  const k = (await vault.unlock(REAL))!
  const [e] = await vault.list(k)
  expect(e.text).toBe('pravi zapis')
  expect(await bytes(await vault.blob(k, e.photos[0]))).toEqual(new Uint8Array([1, 2, 3]))
  expect(await texts((await vault.unlock(DECOY))!)).toEqual(['kupiti brašno'])
})

it('refuses a file that is not a backup, and only the real diary can make one', async () => {
  const real = (await vault.unlock(REAL, true))!
  await vault.setDecoy(real, DECOY)
  await expect(vault.exportBackup((await vault.unlock(DECOY))!)).rejects.toThrow()
  await expect(vault.importBackup(new Blob(['nije kopija']))).rejects.toThrow()
  expect(await vault.exists()).toBe(true) // a bad file changes nothing
  expect(vault.isDecoy((await vault.unlock(DECOY))!)).toBe(true)
})

it('storage looks the same with or without a decoy and an emergency PIN', async () => {
  await vault.unlock(REAL, true)
  const plain = await layout()
  await vault.reset()
  const real = (await vault.unlock(REAL, true))!
  await vault.setDecoy(real, DECOY)
  await vault.setPanic(real, PANIC)
  expect(await layout()).toEqual(plain)
  expect(await vault.slots(real)).toEqual({ decoy: true, panic: true })
})

it('after the emergency PIN the real PIN opens nothing, and storage still looks the same', async () => {
  const real = (await vault.unlock(REAL, true))!
  await vault.setDecoy(real, DECOY, [entry('d1', 'kupiti brašno')])
  await vault.setPanic(real, PANIC)
  const before = await layout()
  await vault.unlock(PANIC)
  expect(await layout()).toEqual(before)
  expect(await vault.unlock(REAL)).toBeNull()
  expect(await texts((await vault.unlock(PANIC))!)).toEqual(['kupiti brašno']) // using it again still looks normal
})

it('start over deletes everything, for a forgotten PIN', async () => {
  await vault.unlock(REAL, true)
  await vault.reset()
  expect(await vault.exists()).toBe(false)
  expect(await vault.unlock(REAL, true)).not.toBeNull()
})
