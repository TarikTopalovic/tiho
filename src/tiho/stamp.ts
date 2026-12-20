// Time-stamps for diary entries. The hash is the entry's evidence fingerprint (src/tiho/evidence.ts entryHash): all of
// the entry but the stamp, media fingerprints included, so changing anything afterwards no longer matches the stamp. Only the hash leaves the
// device. Without a server, or when it cannot be reached, the entry is saved without a stamp: it is never blocked.
import { api, hasApi, post } from './api'
import { entryHash } from './evidence' // the same fingerprint the evidence bundle and its verifier use
import type { Entry, Stamp } from './vault'

/** Adds `stamp` to the entry when the server stamps it. Call after the media are saved (their fingerprints are in the hash). */
export async function stampEntry(e: Entry) {
  if (!hasApi) return
  try {
    const sha256 = await entryHash(e)
    const s = await api<Omit<Stamp, 'sha256'>>('/api/timestamp', post({ sha256 }))
    e.stamp = { sha256, ...s }
  } catch { /* offline, or the authority is down: no stamp */ }
}
