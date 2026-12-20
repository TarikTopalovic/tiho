// Time-stamps for diary entries. The hash covers what the entry says and when: its text, date, kind and the fingerprints
// of its photos and recordings, so changing any of them afterwards no longer matches the stamp. Only the hash leaves the
// device. Without a server, or when it cannot be reached, the entry is saved without a stamp: it is never blocked.
import { api, hasApi, post } from './api'
import type { Entry, Stamp } from './vault'

const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('')

/** SHA-256 over a fixed, unambiguous layout: a JSON array of the text, date, kind and the media fingerprints in order. */
export async function entryHash(e: Entry) {
  const parts = [e.text, e.at, e.kind, ...e.photos.map((m) => m.sha256 ?? ''), ...(e.audio ?? []).map((m) => m.sha256 ?? '')]
  return hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify(parts))))
}

/** Adds `stamp` to the entry when the server stamps it. Call after the media are saved (their fingerprints are in the hash). */
export async function stampEntry(e: Entry) {
  if (!hasApi) return
  try {
    const sha256 = await entryHash(e)
    const s = await api<Omit<Stamp, 'sha256'>>('/api/timestamp', post({ sha256 }))
    e.stamp = { sha256, ...s }
  } catch { /* offline, or the authority is down: no stamp */ }
}
