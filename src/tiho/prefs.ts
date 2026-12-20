// Settings kept on this device, readable without the diary PIN: the trusted contact and message, the check-in, the
// chat keys, the cloud-backup id. One small record, encrypted with an AES-GCM key that the browser keeps as a
// non-extractable CryptoKey in IndexedDB, so the record is gibberish in the storage panel and in a copy of the profile
// folder. (It is not secret from someone who can run code on this page: that is what the diary PIN is for.)
// The cover reads it too, to send the silent SOS (src/order.ts), so this file holds nothing that names Tiho: database,
// store and keys have dull names, and the field names live in the help's code, not here.

const DB = 'pekara-cache'
const STORE = 'ostava'
type Sealed = { iv: Uint8Array<ArrayBuffer>; data: ArrayBuffer }
export type Prefs = Record<string, unknown>

const db = () => new Promise<IDBDatabase>((ok, fail) => {
  const r = indexedDB.open(DB, 1)
  r.onupgradeneeded = () => r.result.createObjectStore(STORE)
  r.onsuccess = () => ok(r.result)
  r.onerror = () => fail(r.error)
})
async function get<T>(key: string) {
  const d = await db()
  return new Promise<T | undefined>((ok, fail) => { const r = d.transaction(STORE).objectStore(STORE).get(key); r.onsuccess = () => { d.close(); ok(r.result) }; r.onerror = () => fail(r.error) })
}
async function put(key: string, v: unknown) {
  const d = await db()
  return new Promise<void>((ok, fail) => { const t = d.transaction(STORE, 'readwrite'); t.objectStore(STORE).put(v, key); t.oncomplete = () => { d.close(); ok() }; t.onerror = () => fail(t.error) })
}

/** The stored settings ({} when none, or when they cannot be read). Never creates anything. */
export async function readPrefs(): Promise<Prefs> {
  try {
    const key = await get<CryptoKey>('k'), sealed = await get<Sealed>('v')
    if (!key || !sealed) return {}
    return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: sealed.iv }, key, sealed.data)))
  } catch { return {} }
}

/** Changes the settings: `change` gets the current ones and returns the new ones. */
export async function updatePrefs(change: (p: Prefs) => Prefs) {
  let key = await get<CryptoKey>('k')
  if (!key) {
    key = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt'])
    await put('k', key)
  }
  const next = change(await readPrefs())
  const iv = crypto.getRandomValues(new Uint8Array(12))
  await put('v', { iv, data: await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(next))) })
}
