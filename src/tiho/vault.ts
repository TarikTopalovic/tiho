// Encrypted diary storage. Everything is encrypted in the browser (PBKDF2-SHA256 -> AES-256-GCM) before it touches
// IndexedDB, so the stored data is unreadable without a PIN. Nothing leaves the device.
//
// One database can hold two diaries: the real one, opened with the real PIN, and an optional decoy (harmless notes)
// opened with a decoy PIN. A third, emergency PIN deletes the real diary and then opens the decoy, for when someone
// forces the diary open. Records of both diaries look alike on disk and each opens only with its own key, so list()
// simply skips what it can't open. Database, stores and keys have dull kitchen names so they don't stand out.

const DB = 'kuhinja-cache'
const S = { meta: 'postavke', entries: 'recepti', media: 'slike' } as const // v1 called them meta, entries, photos
const ITER = 600_000

/** A photo or voice note. sha256 is the fingerprint of the original bytes, taken when saved (v1 photos lack it). */
export type Media = { id: string; name: string; type: string; sha256?: string }
export type Entry = { id: string; at: string; kind: string; text: string; photos: Media[]; audio?: Media[] }
const mediaOf = (e: Entry) => [...e.photos, ...(e.audio ?? [])]
type Sealed = { iv: Uint8Array<ArrayBuffer>; data: ArrayBuffer }
type Salt = Uint8Array<ArrayBuffer>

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

async function derive(pin: string, salt: Salt) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveKey'])
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt'])
}
async function seal(key: CryptoKey, bytes: ArrayBuffer | Uint8Array<ArrayBuffer>): Promise<Sealed> {
  const iv = crypto.getRandomValues(new Uint8Array(12))
  return { iv, data: await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, bytes) }
}
const open = (key: CryptoKey, s: Sealed) => crypto.subtle.decrypt({ name: 'AES-GCM', iv: s.iv }, key, s.data)
/** The plaintext, or null when this key isn't the one the record was sealed with (or there is no record). */
const tryOpen = (key: CryptoKey, s?: Sealed) => (s ? open(key, s).catch(() => null) : Promise.resolve(null))
const enc = (v: unknown) => new TextEncoder().encode(JSON.stringify(v))
const dec = <T>(b: ArrayBuffer) => JSON.parse(new TextDecoder().decode(b)) as T

// Meta keys, always all present and always the same sizes, so the storage panel looks the same whether or not a
// decoy or an emergency PIN exists, and after the emergency PIN was used:
//   'salt'   16 random bytes
//   'check'  opens with the real key; holds two flags, decoy set and emergency set ("00".."11", v1 wrote "ok")
//   'k1'     the decoy's data key, sealed with the decoy PIN        } random filler of the same size while unset
//   'k1r'    the same key, sealed with the real key                 }
//   'k2'     the same key, sealed with the emergency PIN            }
const DEK_SEALED = 48 // a 32-byte key + the 16-byte GCM tag
const CHECK_SEALED = 20 // a 4-byte JSON string ("10") + the tag
const filler = (n: number): Sealed => ({ iv: crypto.getRandomValues(new Uint8Array(12)), data: crypto.getRandomValues(new Uint8Array(n)).buffer })
const fill = async (...ks: string[]) => { for (const k of ks) await put(S.meta, k, filler(DEK_SEALED)) }

const decoys = new WeakSet<CryptoKey>()
/** True when `key` came from the decoy or emergency PIN. */
export const isDecoy = (key: CryptoKey) => decoys.has(key)
async function decoyKey(raw: ArrayBuffer | Uint8Array<ArrayBuffer>) {
  const k = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt'])
  decoys.add(k)
  return k
}

export const exists = async () => !!(await get(S.meta, 'salt'))

/** Which PIN this is, without side effects: 'real', 'k1' (decoy), 'k2' (emergency) or null; with its derived key. */
async function probe(pin: string) {
  const salt = await get<Salt>(S.meta, 'salt')
  if (!salt) return null
  const key = await derive(pin, salt)
  const flags = await tryOpen(key, await get<Sealed>(S.meta, 'check'))
  if (flags) return { slot: 'real' as const, key, flags: dec<string>(flags) }
  for (const slot of ['k1', 'k2'] as const) {
    const raw = await tryOpen(key, await get<Sealed>(S.meta, slot))
    if (raw) return { slot, key, raw }
  }
  return { slot: null, key }
}
const setFlags = async (real: CryptoKey, decoy: boolean, panic: boolean) => put(S.meta, 'check', await seal(real, enc(`${+decoy}${+panic}`)))

/** Creates the diary, or opens it. Returns null for a wrong PIN. The real PIN opens the real diary and a decoy PIN
 *  the decoy. The emergency PIN deletes the real diary and its keys, then opens the decoy as if nothing happened. */
export async function unlock(pin: string, create = false): Promise<CryptoKey | null> {
  if (create) {
    if (await exists()) throw new Error('diary already exists')
    const salt = crypto.getRandomValues(new Uint8Array(16))
    const key = await derive(pin, salt)
    await setFlags(key, false, false)
    await fill('k1', 'k1r', 'k2')
    await put(S.meta, 'salt', salt)
    return key
  }
  const p = await probe(pin)
  if (!p?.slot) return null
  if (p.slot === 'real') {
    if (!(await get(S.meta, 'k1'))) await fill('k1', 'k1r', 'k2') // a diary from before the slots existed
    return p.key
  }
  const key = await decoyKey(p.raw!)
  if (p.slot === 'k2') {
    await keepOnly(key)
    await put(S.meta, 'check', filler(CHECK_SEALED)) // the real PIN now opens nothing...
    await put(S.meta, 'k1r', filler(DEK_SEALED)) // ...and nothing links it to the decoy; sizes stay the same
  }
  return key
}

function realOnly(key: CryptoKey) { if (isDecoy(key)) throw new Error('only the real diary can do this') }
/** The real diary's flags and the decoy's data key (null when there is no decoy). */
async function realState(real: CryptoKey) {
  realOnly(real)
  const f = dec<string>((await tryOpen(real, await get<Sealed>(S.meta, 'check')))!)
  return { decoy: f[0] === '1', panic: f[1] === '1', raw: await tryOpen(real, await get<Sealed>(S.meta, 'k1r')) }
}

/** Sets (or replaces) the decoy PIN. `notes` are the harmless entries the decoy starts with. */
export async function setDecoy(real: CryptoKey, pin: string, notes: Entry[] = []) {
  realOnly(real)
  const p = await probe(pin)
  if (!p || p.slot) throw new Error('PIN already in use')
  await removeDecoy(real) // a new decoy replaces the old one, its notes and the emergency PIN
  const raw = crypto.getRandomValues(new Uint8Array(32))
  await put(S.meta, 'k1', await seal(p.key, raw))
  await put(S.meta, 'k1r', await seal(real, raw))
  await setFlags(real, true, false)
  const k = await decoyKey(raw)
  for (const e of notes) await save(k, e)
}

/** Sets the emergency PIN. It needs a decoy, because that is what it opens. */
export async function setPanic(real: CryptoKey, pin: string) {
  const { raw } = await realState(real)
  if (!raw) throw new Error('set a decoy PIN first')
  const p = await probe(pin)
  if (!p || p.slot) throw new Error('PIN already in use')
  await put(S.meta, 'k2', await seal(p.key, raw))
  await setFlags(real, true, true)
}

/** Removes the decoy, its notes and the emergency PIN. */
export async function removeDecoy(real: CryptoKey) {
  const { raw } = await realState(real)
  if (raw) await deleteWhere(await decoyKey(raw), true)
  await fill('k1', 'k1r', 'k2')
  await setFlags(real, false, false)
}

/** Which extra PINs are set, for the settings screen. */
export async function slots(real: CryptoKey) {
  const { decoy, panic } = await realState(real)
  return { decoy, panic }
}

/** Deletes the entries `key` can open (opens = true) or can't open (opens = false), with their photos. */
async function deleteWhere(key: CryptoKey, opens: boolean) {
  const ids = await keys(S.entries), rows = await all<Sealed>(S.entries)
  const kept = new Set<string>()
  for (let i = 0; i < rows.length; i++) {
    const plain = await tryOpen(key, rows[i])
    const photos = plain ? mediaOf(dec<Entry>(plain)) : []
    if (!!plain !== opens) { for (const p of photos) kept.add(p.id); continue }
    for (const p of photos) await del(S.media, p.id)
    await del(S.entries, String(ids[i]))
  }
  // Entries this key can't open don't tell us their photos: keep only the photos of the entries that stay.
  if (!opens) for (const id of await keys(S.media)) if (!kept.has(String(id))) await del(S.media, String(id))
}
/** Leaves only what `key` can open: the emergency PIN uses it to delete the real diary. */
const keepOnly = (key: CryptoKey) => deleteWhere(key, false)

export async function list(key: CryptoKey): Promise<Entry[]> {
  const out: Entry[] = []
  for (const row of await all<Sealed>(S.entries)) {
    const plain = await tryOpen(key, row)
    if (plain) out.push(dec<Entry>(plain)) // rows that don't open belong to the other diary
  }
  return out.sort((a, b) => b.at.localeCompare(a.at))
}

const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('')

/** Saves an entry (new or changed) with any new photos and voice notes (audio/* files go to `audio`). */
export async function save(key: CryptoKey, e: Entry, files: Blob[] = []) {
  for (const f of files) {
    const id = crypto.randomUUID()
    const bytes = await f.arrayBuffer()
    await put(S.media, id, await seal(key, bytes)) // original bytes: a photo keeps its own date/EXIF as evidence
    const m: Media = { id, name: f instanceof File ? f.name : '', type: f.type || 'image/jpeg', sha256: hex(await crypto.subtle.digest('SHA-256', bytes)) }
    if (m.type.startsWith('audio/')) (e.audio ??= []).push(m)
    else e.photos.push(m)
  }
  await put(S.entries, e.id, await seal(key, enc(e)))
}

/** A photo or voice note, decrypted. */
export async function blob(key: CryptoKey, m: Media): Promise<Blob> {
  return new Blob([await open(key, (await get<Sealed>(S.media, m.id))!)], { type: m.type })
}

export async function remove(e: Entry) {
  for (const m of mediaOf(e)) await del(S.media, m.id)
  await del(S.entries, e.id)
}

/** Deletes the diary `key` opened. The real key deletes everything, decoy and PINs included. The decoy key deletes only
 *  the decoy's notes, so deleting "everything" under pressure never touches the real diary. */
export async function wipe(key: CryptoKey) {
  if (isDecoy(key)) return deleteWhere(key, true)
  await reset()
}

/** Deletes everything on this device without a PIN: for a forgotten PIN, or before restoring a backup. */
export async function reset() {
  for (const s of Object.values(S)) for (const k of await keys(s)) await del(s, String(k))
}

// ---- Backup file ----
// ponytail: the backup is built in memory, fine for hundreds of photos; stream it if diaries ever get huge.
const B64 = '$b64'
function toB64(u: Uint8Array) {
  let s = ''
  for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode(...u.subarray(i, i + 0x8000))
  return btoa(s)
}
const fromB64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0))
/** JSON can't hold bytes: ArrayBuffers and Uint8Arrays become { $b64, t } and come back as the same type. */
function pack(v: unknown): unknown {
  if (v instanceof ArrayBuffer) return { [B64]: toB64(new Uint8Array(v)), t: 'buf' }
  if (ArrayBuffer.isView(v)) return { [B64]: toB64(new Uint8Array(v.buffer, v.byteOffset, v.byteLength)), t: 'u8' }
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pack(x)]))
  return v
}
function unpack(v: unknown): unknown {
  if (!v || typeof v !== 'object') return v
  const o = v as Record<string, unknown>
  if (typeof o[B64] === 'string') { const u = fromB64(o[B64]); return o.t === 'buf' ? u.buffer : u }
  return Object.fromEntries(Object.entries(o).map(([k, x]) => [k, unpack(x)]))
}
const gzip = (text: string) => new Response(new Blob([text]).stream().pipeThrough(new CompressionStream('gzip'))).blob()
const gunzip = (b: Blob) => new Response(b.stream().pipeThrough(new DecompressionStream('gzip'))).text()

/** The whole database as one file. Every record stays as encrypted as on the phone, so without a PIN the file
 *  reveals nothing; with the real PIN it restores both diaries. Format: gzip(JSON { tiho: 2, stores }). */
export async function exportBackup(real: CryptoKey): Promise<Blob> {
  realOnly(real)
  const stores: Record<string, [string, unknown][]> = {}
  for (const s of Object.values(S)) {
    const ks = await keys(s), vs = await all(s)
    stores[s] = ks.map((k, i) => [String(k), pack(vs[i])])
  }
  return gzip(JSON.stringify({ tiho: 2, stores }))
}

/** Replaces everything on this device with a backup file. A file that isn't a backup changes nothing. */
export async function importBackup(file: Blob) {
  let b: { tiho?: number; stores?: Record<string, [string, unknown][]> }
  try { b = JSON.parse(await gunzip(file)) } catch { throw new Error('not a backup file') }
  if (b?.tiho !== 2 || !b.stores?.[S.meta]?.some(([k]) => k === 'salt')) throw new Error('not a backup file')
  await reset()
  for (const s of Object.values(S)) for (const [k, v] of b.stores[s] ?? []) await put(s, String(k), unpack(v))
}
