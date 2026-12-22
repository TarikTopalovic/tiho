// The evidence bundle: the diary's entries in a form a court, a lawyer or anyone else can check without trusting Tiho.
// One JSON file holding the entries (plain text, NOT encrypted), their photos and recordings (base64), a manifest with
// the SHA-256 of every entry and file, any RFC 3161 time stamps, and an ECDSA P-256 signature over the manifest by the
// device's own key (signing.ts), whose public half is in the file. Change one byte anywhere and verifyBundle says so.
// Pure WebCrypto, no React and no storage: the help builds bundles with it and partner/verify.html checks them with it.
import type { Entry, Media } from './vault'

/** An RFC 3161 time stamp another part of the app may add to an entry: token = the base64 TimeStampToken (DER) whose
 *  message imprint is this entry's SHA-256 (entryHash below), time = the time the TSA signed, tsa = its name or URL. */
import type { Stamp } from './vault'
export type { Stamp } // { sha256 (the entry's fingerprint, entryHash below), token, time, tsa }
export type EvidenceEntry = Entry & { stamp?: Stamp }
export type FileInfo = { id: string; name: string; type: string; sha256: string; size: number }
export type ManifestEntry = { id: string; at: string; sha256: string; files: FileInfo[]; stamp?: Stamp }
export type Manifest = { made: string; entries: ManifestEntry[] }
export type Bundle = {
  format: 'evidence-bundle'
  version: 1
  manifest: Manifest
  entries: EvidenceEntry[]
  media: Record<string, string> // file id -> base64 bytes
  publicKey: JsonWebKey
  signature: string // base64, ECDSA P-256 / SHA-256, raw r||s (64 bytes), over canon(manifest)
}

const enc = new TextEncoder()
const SIGN = { name: 'ECDSA', hash: 'SHA-256' } as const
const KEY = { name: 'ECDSA', namedCurve: 'P-256' } as const

/** JSON with sorted keys and no spaces: the same value always gives the same bytes, on any device. */
export function canon(v: unknown): string {
  if (Array.isArray(v)) return '[' + v.map(canon).join(',') + ']'
  if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>
    return '{' + Object.keys(o).filter((k) => o[k] !== undefined).sort().map((k) => JSON.stringify(k) + ':' + canon(o[k])).join(',') + '}'
  }
  return JSON.stringify(v)
}

const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('')
export const sha256 = async (b: BufferSource) => hex(await crypto.subtle.digest('SHA-256', b))

export function toB64(u: Uint8Array) {
  let s = ''
  for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode(...u.subarray(i, i + 0x8000))
  return btoa(s)
}
export const fromB64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0))

/** The fingerprint of an entry: SHA-256 of its canonical JSON without the stamp (a stamp is made over this value, so it
 *  cannot be part of it). */
export function entryHash(e: EvidenceEntry) {
  const { stamp: _stamp, ...rest } = e
  return sha256(enc.encode(canon(rest)))
}

/** A short fingerprint of a public key, for comparing by eye or by phone: 8 groups of 4 hex digits. */
export async function keyFingerprint(k: JsonWebKey) {
  return (await sha256(enc.encode(canon({ crv: k.crv, kty: k.kty, x: k.x, y: k.y })))).slice(0, 32).match(/.{4}/g)!.join(' ')
}

const filesOf = (e: Entry): Media[] => [...e.photos, ...(e.video ?? []), ...(e.audio ?? [])]

/** Builds the signed bundle. `bytesOf` returns a photo's or recording's original bytes.
 *  ponytail: built in memory, fine for a diary of hundreds of photos; stream it if diaries ever get huge. */
export async function buildBundle(entries: EvidenceEntry[], bytesOf: (m: Media) => Promise<Uint8Array>, keys: CryptoKeyPair, made = new Date().toISOString()): Promise<Bundle> {
  const media: Record<string, string> = {}
  const list: ManifestEntry[] = []
  for (const e of entries) {
    const files: FileInfo[] = []
    for (const m of filesOf(e)) {
      const bytes = await bytesOf(m)
      media[m.id] = toB64(bytes)
      files.push({ id: m.id, name: m.name, type: m.type, sha256: await sha256(bytes as BufferSource), size: bytes.length })
    }
    list.push({ id: e.id, at: e.at, sha256: await entryHash(e), files, stamp: e.stamp })
  }
  const manifest: Manifest = { made, entries: list }
  const signature = toB64(new Uint8Array(await crypto.subtle.sign(SIGN, keys.privateKey, enc.encode(canon(manifest)))))
  return { format: 'evidence-bundle', version: 1, manifest, entries, media, publicKey: await crypto.subtle.exportKey('jwk', keys.publicKey), signature }
}

/** What went wrong with one entry. */
export type Problem = 'entry-changed' | 'entry-missing' | 'not-in-manifest' | 'file-missing' | 'file-changed' | 'file-unlisted' | 'stamp-differs' | 'stamp-mismatch'
export type EntryReport = { id: string; at: string; kind: string; sha256: string; ok: boolean; problems: Problem[]; files: { id: string; name: string; type: string; ok: boolean }[]; stamp?: Stamp }
export type Report = { ok: boolean; error?: 'format'; signature: boolean; made: string; key: string; entries: EntryReport[] }

const bad = (error: 'format'): Report => ({ ok: false, error, signature: false, made: '', key: '', entries: [] })

/** Recomputes every hash and checks the signature. Never throws: a file that is not a bundle gives { error: 'format' }.
 *  A valid signature proves the content is unchanged since the key signed it, and that the same device key made it
 *  (compare `key` with the fingerprint noted at export); it does not by itself prove who the device belongs to. */
export async function verifyBundle(input: unknown): Promise<Report> {
  try { return await check(input as Bundle) } catch { return bad('format') }
}

async function check(b: Bundle): Promise<Report> {
  if (b?.format !== 'evidence-bundle' || b.version !== 1 || !Array.isArray(b.entries) || !Array.isArray(b.manifest?.entries) || typeof b.signature !== 'string' || !b.publicKey) return bad('format')
  const pub = await crypto.subtle.importKey('jwk', b.publicKey, KEY, true, ['verify'])
  const signature = await crypto.subtle.verify(SIGN, pub, fromB64(b.signature) as BufferSource, enc.encode(canon(b.manifest)))
  const byId = new Map(b.entries.map((e) => [e.id, e]))
  const entries: EntryReport[] = []
  for (const m of b.manifest.entries) {
    const e = byId.get(m.id)
    byId.delete(m.id)
    const problems: Problem[] = []
    const files: EntryReport['files'] = []
    if (!e) { entries.push({ id: m.id, at: m.at, kind: '', sha256: m.sha256, ok: false, problems: ['entry-missing'], files, stamp: m.stamp }); continue }
    if ((await entryHash(e)) !== m.sha256) problems.push('entry-changed')
    if (canon(e.stamp) !== canon(m.stamp)) problems.push('stamp-differs')
    if (e.stamp && e.stamp.sha256 !== m.sha256) problems.push('stamp-mismatch') // a stamp made over some other text
    const listed = new Set(m.files.map((f) => f.id))
    if (filesOf(e).some((f) => !listed.has(f.id))) problems.push('file-unlisted')
    for (const f of m.files) {
      const raw = b.media[f.id]
      const saved = filesOf(e).find((x) => x.id === f.id)?.sha256 // the fingerprint taken when the diary saved the file
      let ok = false
      if (typeof raw !== 'string') problems.push('file-missing')
      else {
        const h = await sha256(fromB64(raw) as BufferSource)
        ok = h === f.sha256 && (!saved || h === saved)
        if (!ok) problems.push('file-changed')
      }
      files.push({ id: f.id, name: f.name, type: f.type, ok })
    }
    entries.push({ id: e.id, at: e.at, kind: e.kind, sha256: m.sha256, ok: !problems.length, problems, files, stamp: m.stamp })
  }
  // entries in the file that the signed manifest does not list were added afterwards
  for (const e of byId.values()) entries.push({ id: e.id, at: e.at, kind: e.kind, sha256: '', ok: false, problems: ['not-in-manifest'], files: [], stamp: e.stamp })
  return { ok: signature && entries.every((x) => x.ok), signature, made: b.manifest.made, key: await keyFingerprint(b.publicKey), entries }
}
