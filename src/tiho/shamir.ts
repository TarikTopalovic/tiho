// Splits a 256-bit key into 3 shares of which any 2 give it back (Shamir over GF(256)), and writes a share as text a
// person can copy: K1-<backup id>-<x>-<base32 of y bytes + 2 check bytes>. One share reveals nothing about the key.
// The check bytes (CRC-16) catch a mistyped or cut-off share; a deliberately altered share still yields a wrong key, which
// then fails to decrypt the backup (AES-GCM), so the backup is never opened with a bad key.

// GF(256) with the AES polynomial x^8 + x^4 + x^3 + x + 1.
function mul(a: number, b: number) {
  let p = 0
  for (let i = 0; i < 8; i++) {
    if (b & 1) p ^= a
    const hi = a & 0x80
    a = (a << 1) & 0xff
    if (hi) a ^= 0x1b
    b >>= 1
  }
  return p
}
const inv = (a: number) => { let r = 1; for (let i = 0; i < 254; i++) r = mul(r, a); return r } // a^254 = a^-1

export type Share = { x: number; y: Uint8Array }

/** 3 shares, any 2 recover `secret`. Each byte is the constant term of a random line, read at x = 1, 2, 3. */
export function split(secret: Uint8Array): Share[] {
  const slope = crypto.getRandomValues(new Uint8Array(secret.length))
  return [1, 2, 3].map((x) => ({ x, y: secret.map((s, i) => s ^ mul(slope[i], x)) }))
}

/** The secret from any 2 different shares (Lagrange at x = 0). */
export function combine(a: Share, b: Share): Uint8Array {
  if (a.x === b.x || a.y.length !== b.y.length) throw new Error('need two different shares')
  const la = mul(b.x, inv(a.x ^ b.x)), lb = mul(a.x, inv(a.x ^ b.x)) // in GF(2^8), minus is xor
  return a.y.map((y, i) => mul(y, la) ^ mul(b.y[i], lb))
}

// ---- as text ----
const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'
function b32(b: Uint8Array) {
  let out = '', bits = 0, acc = 0
  for (const x of b) { acc = (acc << 8) | x; bits += 8; while (bits >= 5) { out += A[(acc >> (bits - 5)) & 31]; bits -= 5 } }
  return bits ? out + A[(acc << (5 - bits)) & 31] : out
}
function unb32(s: string) {
  const out: number[] = []
  let bits = 0, acc = 0
  for (const c of s) {
    const v = A.indexOf(c)
    if (v < 0) throw new Error('bad share')
    acc = (acc << 5) | v; bits += 5
    if (bits >= 8) { out.push((acc >> (bits - 8)) & 255); bits -= 8 }
  }
  return Uint8Array.from(out)
}
function crc16(b: Uint8Array) {
  let c = 0xffff
  for (const x of b) { c ^= x << 8; for (let i = 0; i < 8; i++) c = c & 0x8000 ? ((c << 1) ^ 0x1021) & 0xffff : (c << 1) & 0xffff }
  return c
}

/** "K1-<id>-<x>-<payload>" (a code like any voucher's, with no name in it): the id is base64url and may hold "-", so a share is read from the right. */
export function toText(id: string, s: Share) {
  const body = new Uint8Array(s.y.length + 2)
  body.set(s.y)
  const c = crc16(Uint8Array.from([s.x, ...s.y]))
  body[s.y.length] = c >> 8
  body[s.y.length + 1] = c & 255
  return `K1-${id}-${s.x}-${b32(body)}`
}

export function fromText(text: string): { id: string; share: Share } {
  const parts = text.trim().replace(/\s+/g, '').split('-')
  const payload = parts.pop(), x = Number(parts.pop())
  if (parts.shift()?.toUpperCase() !== 'K1' || !payload || ![1, 2, 3].includes(x) || !parts.length) throw new Error('bad share')
  const body = unb32(payload.toUpperCase())
  const y = body.slice(0, -2)
  if (y.length !== 32 || crc16(Uint8Array.from([x, ...y])) !== ((body[body.length - 2] << 8) | body[body.length - 1])) throw new Error('bad share')
  return { id: parts.join('-'), share: { x, y } }
}
