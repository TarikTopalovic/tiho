import { pbkdf2Sync } from 'node:crypto'
import { expect, it } from 'vitest'
import { ITER as SEAL_ITER } from '../scripts/seal.ts'
import { doorHash, ITER, newSalt } from '../scripts/door-hash.ts'
import { readFileSync } from 'node:fs'
import { tenant } from '../scripts/tenant.ts'

it('the hash costs as much as the sealed bundle: PBKDF2-SHA256, the same iterations, a salt', () => {
  expect(ITER).toBe(SEAL_ITER)
  expect(doorHash(' Kamilica ', 'salt')).toBe(pbkdf2Sync('kamilica', 'salt', SEAL_ITER, 32, 'sha256').toString('hex'))
})

it('every call to newSalt is different, so no two partners share a hash', () => {
  const [a, b] = [newSalt(), newSalt()]
  expect(a).not.toBe(b)
  expect(a).toMatch(/^[0-9a-f]{32}$/)
  expect(doorHash('kamilica', a)).not.toBe(doorHash('kamilica', b))
})

it('the SDK refuses a script tag without salt or with fewer iterations than the sealed bundle (checked by the e2e test), and says what the minimum is', () => {
  expect(readFileSync('sdk/safe-door.js', 'utf8')).toContain('var MIN_ITER = ' + SEAL_ITER)
})

it('vercel.json lets exactly the tenant\'s partners (and the cover itself) frame the cover', () => {
  const csp = JSON.parse(readFileSync('vercel.json', 'utf8')).headers[0].headers.find((h: { key: string }) => h.key === 'Content-Security-Policy').value
  expect(csp).toBe(`frame-ancestors 'self' ${tenant.partners.join(' ')}`)
})
