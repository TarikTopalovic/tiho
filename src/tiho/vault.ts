// Encrypted diary storage: everything is encrypted in the browser (PBKDF2-SHA256 -> AES-256-GCM) before it
// touches IndexedDB, so the stored data is unreadable without the PIN. Nothing ever leaves the device.
// The database has a dull name so it doesn't stand out in the browser's storage list.

const DB = 'kuhinja-cache'
const S = { meta: 'postavke', entries: 'recepti', media: 'slike' } as const // v1 called them meta, entries, photos
const ITER = 600_000

export type Entry = { id: string; at: string; kind: string; text: string; photos: { id: string; name: string; type: string }[] }
type Sealed = { iv: Uint8Array<ArrayBuffer>; data: ArrayBuffer }

const db = new Promise<IDBDatabase>((ok, fail) => {
  const r = indexedDB.open(DB, 2)
  r.onupgradeneeded = (e) => {
    const d = r.result
    for (const s of Object.values(S)) d.createObjectStore(s)
    if (e.oldVersion !== 1) return
    // v1 used telling store names: copy every record across, then drop the old stores
    for (const [from, to] of [['meta', S.meta], ['entries', S.entries], ['photos', S.media]]) {
      const old = r.transaction!.objectStore(from), next = r.transaction!.objectStore(to)
      const c = old.openCursor()
      c.onsuccess = () => {
        if (c.result) { next.put(c.result.value, c.result.key); c.result.continue() } else d.deleteObjectStore(from)
      }
    }
  }
  r.onsuccess = () => ok(r.result)
  r.onerror = () => fail(r.error)
})

async function tx<T>(store: string, mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const s = (await db).transaction(store, mode).objectStore(store)
  return new Promise((ok, fail) => { const r = fn(s); r.onsuccess = () => ok(r.result); r.onerror = () => fail(r.error) })
}
const get = <T>(store: string, key: string) => tx<T | undefined>(store, 'readonly', (s) => s.get(key))
const put = (store: string, key: string, val: unknown) => tx(store, 'readwrite', (s) => s.put(val, key))
const del = (store: string, key: string) => tx(store, 'readwrite', (s) => s.delete(key))
const all = <T>(store: string) => tx<T[]>(store, 'readonly', (s) => s.getAll())
const keys = (store: string) => tx<IDBValidKey[]>(store, 'readonly', (s) => s.getAllKeys())

async function derive(pin: string, salt: Uint8Array<ArrayBuffer>) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveKey'])
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt'])
}
async function seal(key: CryptoKey, bytes: ArrayBuffer | Uint8Array<ArrayBuffer>): Promise<Sealed> {
  const iv = crypto.getRandomValues(new Uint8Array(12))
  return { iv, data: await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, bytes) }
}
const open = (key: CryptoKey, s: Sealed) => crypto.subtle.decrypt({ name: 'AES-GCM', iv: s.iv }, key, s.data)
const enc = (v: unknown) => new TextEncoder().encode(JSON.stringify(v))
const dec = <T>(b: ArrayBuffer) => JSON.parse(new TextDecoder().decode(b)) as T

export const exists = async () => !!(await get(S.meta, 'salt'))

/** Creates the diary, or unlocks it. Returns null when the PIN is wrong (AES-GCM refuses to decrypt). */
export async function unlock(pin: string, create = false): Promise<CryptoKey | null> {
  let salt = await get<Uint8Array<ArrayBuffer>>(S.meta, 'salt')
  if (create) {
    if (salt) throw new Error('diary already exists')
    salt = crypto.getRandomValues(new Uint8Array(16))
    const key = await derive(pin, salt)
    await put(S.meta, 'check', await seal(key, enc('ok')))
    await put(S.meta, 'salt', salt)
    return key
  }
  if (!salt) return null
  const key = await derive(pin, salt)
  try { await open(key, (await get<Sealed>(S.meta, 'check'))!); return key } catch { return null }
}

export async function list(key: CryptoKey): Promise<Entry[]> {
  const rows = await all<Sealed>(S.entries)
  const out = await Promise.all(rows.map(async (r) => dec<Entry>(await open(key, r))))
  return out.sort((a, b) => b.at.localeCompare(a.at))
}

export async function save(key: CryptoKey, e: Entry, files: File[] = []) {
  for (const f of files) {
    const id = crypto.randomUUID()
    await put(S.media, id, await seal(key, await f.arrayBuffer())) // original bytes: keeps the photo's own date/EXIF as evidence
    e.photos.push({ id, name: f.name, type: f.type || 'image/jpeg' })
  }
  await put(S.entries, e.id, await seal(key, enc(e)))
}

export async function photo(key: CryptoKey, p: Entry['photos'][number]): Promise<Blob> {
  return new Blob([await open(key, (await get<Sealed>(S.media, p.id))!)], { type: p.type })
}

export async function remove(e: Entry) {
  for (const p of e.photos) await del(S.media, p.id)
  await del(S.entries, e.id)
}

export async function wipe() {
  for (const s of Object.values(S)) for (const k of await keys(s)) await del(s, String(k))
}
