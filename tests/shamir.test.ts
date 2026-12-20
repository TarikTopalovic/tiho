import { expect, it } from 'vitest'
import { combine, fromText, split, toText } from '../src/tiho/shamir'

const secret = () => crypto.getRandomValues(new Uint8Array(32))
const ID = 'a-b_cdEFGH-ijk_lmn123'

it('any 2 of the 3 shares give the key back', () => {
  for (let n = 0; n < 50; n++) {
    const k = secret()
    const [a, b, c] = split(k)
    expect(combine(a, b)).toEqual(k)
    expect(combine(a, c)).toEqual(k)
    expect(combine(c, b)).toEqual(k)
  }
})

it('one share alone is no better than a guess: every secret byte is still possible', () => {
  // Fix one share's x and look at its y over many keys: it must not follow the secret.
  const seen = new Set<number>()
  for (let n = 0; n < 2000; n++) seen.add(split(new Uint8Array(32))[0].y[0]) // the same secret every time
  expect(seen.size).toBeGreaterThan(200) // y alone varies over the whole byte range
  const [a] = split(new Uint8Array(32).fill(7))
  const [b] = split(new Uint8Array(32).fill(200))
  expect(a.y).not.toEqual(b.y)
  expect(() => combine(a, a)).toThrow() // one share twice is still one share
})

it('writes a share as TIHO1-<id>-<x>-<base32> and reads it back, wherever the id has dashes', () => {
  const [a] = split(secret())
  const text = toText(ID, a)
  expect(text).toMatch(/^TIHO1-a-b_cdEFGH-ijk_lmn123-1-[A-Z2-7]+$/)
  expect(fromText(text)).toEqual({ id: ID, share: a })
  expect(fromText(`  ${text.slice(0, 20)}\n ${text.slice(20)} `).share).toEqual(a) // pasted with a line break
  expect(fromText(text.toLowerCase().replace('tiho1', 'TIHO1')).share).toEqual(a)
})

it('a mistyped or cut-off share is refused', () => {
  const text = toText(ID, split(secret())[1])
  const flip = text.slice(0, -3) + (text.at(-3) === 'A' ? 'B' : 'A') + text.slice(-2)
  expect(() => fromText(flip)).toThrow('bad share')
  expect(() => fromText(text.slice(0, -2))).toThrow('bad share')
  expect(() => fromText('TIHO1-' + ID + '-9-' + text.split('-').pop())).toThrow('bad share')
  expect(() => fromText('hello')).toThrow('bad share')
})

it('a deliberately altered share gives a different key, so the backup stays shut', async () => {
  const k = secret()
  const [a, b] = split(k)
  const forged = { x: b.x, y: b.y.map((v, i) => (i === 0 ? v ^ 1 : v)) }
  const wrong = combine(a, forged)
  expect(wrong).not.toEqual(k)
  const key = (raw: Uint8Array<ArrayBuffer>) => crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt'])
  const iv = new Uint8Array(12)
  const sealed = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await key(k), new Uint8Array([1, 2, 3]))
  await expect(crypto.subtle.decrypt({ name: 'AES-GCM', iv }, await key(wrong as Uint8Array<ArrayBuffer>), sealed)).rejects.toThrow()
})
