// The device's signing key for evidence bundles (evidence.ts): an ECDSA P-256 pair made once, then kept in IndexedDB as
// a non-extractable key. Its private half can sign but can never be read out, not even by this page's own code, so a
// copied bundle cannot be re-signed elsewhere. The public half goes into every bundle. It lives in a database of its own
// (dull name, like the diary's) and is deleted with the diary (vault.reset), so a wiped device keeps no trace of it.
const DB = 'zacini'
const STORE = 'kljucevi'

const done = <T>(r: IDBRequest<T>) => new Promise<T>((ok, fail) => { r.onsuccess = () => ok(r.result); r.onerror = () => fail(r.error) })

function open() {
  const r = indexedDB.open(DB, 1)
  r.onupgradeneeded = () => { r.result.createObjectStore(STORE) }
  return done(r)
}

/** This device's signing key pair, made on first use. */
export async function deviceKey(): Promise<CryptoKeyPair> {
  const db = await open()
  try {
    const have = await done<CryptoKeyPair | undefined>(db.transaction(STORE).objectStore(STORE).get('potpis'))
    if (have) return have
    const pair = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign', 'verify'])
    await done(db.transaction(STORE, 'readwrite').objectStore(STORE).put(pair, 'potpis'))
    return pair
  } finally { db.close() }
}

/** Deletes the key, if there is one. */
export function forgetDeviceKey() {
  return done(indexedDB.deleteDatabase(DB)).then(() => undefined)
}
