// Prints what a partner site's Safe Door script needs for a word: node scripts/door-hash.ts <word> [salt]
// Without a salt: plain SHA-256 (data-hash). With a salt: PBKDF2-SHA256 (data-hash + data-salt + data-iter), which a
// dictionary cannot break as quickly. The word is normalised first, exactly like the cover's door does.
import { createHash, pbkdf2Sync } from 'node:crypto'
import { norm } from './seal.ts'

export const ITER = 200_000
export function doorHash(word: string, salt?: string) {
  const w = norm(word)
  return salt ? pbkdf2Sync(w, salt, ITER, 32, 'sha256').toString('hex') : createHash('sha256').update(w).digest('hex')
}

if (import.meta.main) {
  const [word, salt] = process.argv.slice(2)
  if (!word) { console.error('usage: node scripts/door-hash.ts <word> [salt]'); process.exit(1) }
  console.log(`data-hash="${doorHash(word, salt)}"${salt ? ` data-salt="${salt}" data-iter="${ITER}"` : ''}`)
}
