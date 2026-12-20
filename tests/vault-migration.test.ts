import 'fake-indexeddb/auto'
import { expect, it } from 'vitest'

// A diary made by the first release (stores "meta", "entries", "photos") must still open after the update, and
// the old, telling store names must be gone. Builds the v1 records by hand, the way v1 wrote them.
async function v1Diary(pin: string, entry: unknown) {
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveKey'])
  const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 600_000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt'])
  const seal = async (v: unknown) => {
    const iv = crypto.getRandomValues(new Uint8Array(12))
    return { iv, data: await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(v))) }
  }
  const rows: [string, string, unknown][] = [['meta', 'salt', salt], ['meta', 'check', await seal('ok')], ['entries', 'e1', await seal(entry)]]
  await new Promise<void>((ok, fail) => {
    const r = indexedDB.open('kuhinja-cache', 1)
    r.onupgradeneeded = () => { for (const s of ['meta', 'entries', 'photos']) r.result.createObjectStore(s) }
    r.onsuccess = () => {
      const t = r.result.transaction(['meta', 'entries'], 'readwrite')
      for (const [s, k, v] of rows) t.objectStore(s).put(v, k)
      t.oncomplete = () => { r.result.close(); ok() }
      t.onerror = () => fail(t.error)
    }
    r.onerror = () => fail(r.error)
  })
}

it('opens a diary created before the stores got kitchen names, and drops the old names', async () => {
  const entry = { id: 'e1', at: '2026-11-09T20:00:00.000Z', kind: 'Drugo', text: 'stari zapis', photos: [] }
  await v1Diary('123456', entry)
  const vault = await import('../src/tiho/vault')
  const k = await vault.unlock('123456')
  expect(k).not.toBeNull()
  expect(await vault.list(k!)).toEqual([entry])
  const names = await new Promise<string[]>((ok) => {
    const r = indexedDB.open('kuhinja-cache')
    r.onsuccess = () => { ok([...r.result.objectStoreNames]); r.result.close() }
  })
  expect(names.sort()).toEqual(['postavke', 'recepti', 'slike'])
})
