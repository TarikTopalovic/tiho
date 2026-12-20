// Encrypts the built help app for the cover build (vite.config.ts). Output layout: a 12-byte AES-GCM IV, then
// AES-256-GCM(gzip(tiho.js)) with the 16-byte tag at the end, which is the layout WebCrypto's decrypt expects.
// The key is PBKDF2-SHA256(door word, random salt, ITER). src/door.ts reverses it in the browser.
import { createCipheriv, createHash, pbkdf2Sync, randomBytes } from 'node:crypto'
import { gzipSync } from 'node:zlib'

export const ITER = 200_000

/** Same normalisation as the browser side (src/door.ts norm), so "Kamilica " opens the door too. */
export const norm = (s: string) => s.normalize('NFC').trim().toLowerCase()

export function seal(js: Uint8Array, door: string) {
  const salt = randomBytes(16)
  const iv = randomBytes(12)
  const key = pbkdf2Sync(norm(door), salt, ITER, 32, 'sha256')
  const c = createCipheriv('aes-256-gcm', key, iv)
  const bytes = Buffer.concat([iv, c.update(gzipSync(js, { level: 9 })), c.final(), c.getAuthTag()])
  const fileName = `assets/${createHash('sha256').update(bytes).digest('hex').slice(0, 10)}.bin`
  return { fileName, bytes, info: { src: `/${fileName}`, salt: salt.toString('base64'), iter: ITER } }
}
