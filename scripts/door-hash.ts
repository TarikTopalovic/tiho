// Prints what a partner site's Safe Door script needs for a word: node scripts/door-hash.ts <word>
// The hash is PBKDF2-SHA256 with a fresh random salt and ITER iterations (the same cost as the sealed help bundle in
// scripts/seal.ts), because the partner's page source is public and a bare hash of a short word falls to a dictionary.
// The word is normalised first, exactly like the cover's door does.
import { pbkdf2Sync, randomBytes } from 'node:crypto'
import { ITER, norm } from './seal.ts'

export { ITER }
export const doorHash = (word: string, salt: string, iter = ITER) => pbkdf2Sync(norm(word), salt, iter, 32, 'sha256').toString('hex')
/** A new random salt, for one partner's script tag. */
export const newSalt = () => randomBytes(16).toString('hex')

if (import.meta.main) {
  const word = process.argv[2]
  if (!word) { console.error('usage: node scripts/door-hash.ts <word>'); process.exit(1) }
  const salt = newSalt()
  console.log(`data-hash="${doorHash(word, salt)}" data-salt="${salt}" data-iter="${ITER}"`)
}
