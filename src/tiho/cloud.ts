// Cloud backup of the diary with Shamir 2-of-3. The backup file (already encrypted with the diary's keys) is encrypted
// once more with a random key that exists only as three share texts. The server stores the ciphertext; no share and no key
// ever reach it. To get the diary back on a new phone: any two shares, then the diary's own PIN.
import { api, apiRaw, hasApi } from './api'
import { b64u } from './chatcrypto'
import { readPrefs, updatePrefs } from './prefs'
import { combine, fromText, split, toText } from './shamir'
import * as vault from './vault'

export { hasApi }
type Cloud = { id: string; token: string }
export const cloudOf = async () => (await readPrefs()).cloud as Cloud | undefined

const aes = (raw: Uint8Array<ArrayBuffer>) => crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt'])

/** Uploads a fresh backup and returns the 3 share texts. Earlier shares stop working (the key is new each time). */
export async function backupToCloud(real: CryptoKey): Promise<string[]> {
  const key = crypto.getRandomValues(new Uint8Array(32))
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const plain = await (await vault.exportBackup(real)).arrayBuffer()
  const sealed = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await aes(key), plain))
  const blob = new Uint8Array(12 + sealed.length)
  blob.set(iv)
  blob.set(sealed, 12)
  const old = await cloudOf()
  const c = old ?? { id: b64u(crypto.getRandomValues(new Uint8Array(16))), token: b64u(crypto.getRandomValues(new Uint8Array(32))) }
  await apiRaw(`/api/vault/${c.id}`, { method: 'PUT', headers: { authorization: `Bearer ${c.token}`, 'content-type': 'application/octet-stream' }, body: blob })
  if (!old) await updatePrefs((p) => ({ ...p, cloud: c }))
  return split(key).map((s) => toText(c.id, s))
}

/** Replaces this device's diary with the cloud backup, from any two share texts. Throws 'bad share', 'different backups', or the API/crypto error. */
export async function recoverFromCloud(texts: string[]) {
  const got = texts.map(fromText)
  const two = got.filter((g, i) => got.findIndex((h) => h.share.x === g.share.x) === i)
  if (two.length < 2) throw new Error('need two different shares')
  if (two[0].id !== two[1].id) throw new Error('different backups')
  const key = combine(two[0].share, two[1].share) as Uint8Array<ArrayBuffer>
  const blob = new Uint8Array(await (await apiRaw(`/api/vault/${two[0].id}`)).arrayBuffer())
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: blob.slice(0, 12) }, await aes(key), blob.slice(12)) // a wrong or forged share fails here
  await vault.importBackup(new Blob([plain]))
}

/** Deletes the cloud copy (and forgets it on this device). */
export async function deleteCloud() {
  const c = await cloudOf()
  if (!c) return
  await api(`/api/vault/${c.id}`, { method: 'DELETE', headers: { authorization: `Bearer ${c.token}` } })
  await updatePrefs((p) => { const { cloud: _, ...rest } = p; return rest })
}
