import 'fake-indexeddb/auto'
import { expect, it } from 'vitest'
import { buildBundle, canon, entryHash, fromB64, keyFingerprint, sha256, toB64, verifyBundle, type Bundle, type EvidenceEntry } from '../src/tiho/evidence'
import { deviceKey, forgetDeviceKey } from '../src/tiho/signing'

const photo = new Uint8Array([1, 2, 3, 4, 5, 6])
const sound = new Uint8Array([9, 8, 7])
async function entries(): Promise<EvidenceEntry[]> {
  const es: EvidenceEntry[] = [
    { id: 'a', at: '2026-12-01T10:00:00.000Z', kind: 'Fizičko nasilje', text: 'Udario me je.', photos: [{ id: 'p1', name: 'p.jpg', type: 'image/jpeg', sha256: await sha256(photo) }], audio: [{ id: 'v1', name: '', type: 'audio/webm', sha256: await sha256(sound) }] },
    { id: 'b', at: '2026-12-02T10:00:00.000Z', kind: 'Prijetnje', text: 'Prijetio je.', photos: [], stamp: { sha256: '', token: 'AAEC', time: '2026-12-02T10:00:05Z', tsa: 'https://tsa.example' } },
  ]
  es[1].stamp!.sha256 = await entryHash(es[1]) // a real stamp is made over the entry's own fingerprint (src/tiho/stamp.ts)
  return es
}
const bytesOf = async (m: { id: string }) => (m.id === 'p1' ? photo : sound)
/** A bundle that went through a file: written as JSON and read again, like the real thing. */
const roundTrip = async () => JSON.parse(JSON.stringify(await buildBundle(await entries(), bytesOf, await deviceKey()))) as Bundle
const tamper = (b64: string) => { const u = fromB64(b64); u[0] ^= 1; return toB64(u) } // one changed byte

it('canon gives the same bytes for the same data, whatever the key order', () => {
  expect(canon({ b: 1, a: [2, { d: 1, c: undefined }] })).toBe('{"a":[2,{"d":1}],"b":1}')
})

it('a bundle built from entries verifies: signature, every entry and every file', async () => {
  const r = await verifyBundle(await roundTrip())
  expect(r.ok).toBe(true)
  expect(r.signature).toBe(true)
  expect(r.entries.map((e) => [e.id, e.ok, e.files.length])).toEqual([['a', true, 2], ['b', true, 0]])
  expect(r.entries[1].stamp?.tsa).toBe('https://tsa.example')
  expect(r.key).toMatch(/^([0-9a-f]{4} ){7}[0-9a-f]{4}$/)
})

it('the manifest holds the hash of every entry and file, and the stamp', async () => {
  const b = await roundTrip()
  const [a, s] = b.manifest.entries
  expect(a.sha256).toBe(await entryHash((await entries())[0]))
  expect(a.files.map((f) => f.sha256)).toEqual([await sha256(photo), await sha256(sound)])
  expect(s.stamp?.token).toBe('AAEC')
})

it('the stamp does not change the fingerprint a stamp is made over', async () => {
  const [, b] = await entries()
  expect(await entryHash(b)).toBe(await entryHash({ ...b, stamp: undefined }))
})

it('one changed byte in a photo fails that entry, and only that one', async () => {
  const b = await roundTrip()
  b.media.p1 = tamper(b.media.p1)
  const r = await verifyBundle(b)
  expect(r.ok).toBe(false)
  expect(r.signature).toBe(true) // the manifest is intact; the file no longer matches it
  expect(r.entries.map((e) => e.ok)).toEqual([false, true])
  expect(r.entries[0].problems).toEqual(['file-changed'])
  expect(r.entries[0].files.map((f) => f.ok)).toEqual([false, true])
})

it('a changed word in an entry fails it', async () => {
  const b = await roundTrip()
  b.entries[0].text = 'Nije me udario.'
  const r = await verifyBundle(b)
  expect(r.entries[0].problems).toContain('entry-changed')
  expect(r.ok).toBe(false)
})

it('a changed hash in the manifest breaks the signature', async () => {
  const b = await roundTrip()
  b.manifest.entries[0].sha256 = '0'.repeat(64)
  const r = await verifyBundle(b)
  expect(r.signature).toBe(false)
  expect(r.ok).toBe(false)
})

it('a removed file, an added entry, a swapped stamp and a removed entry are all found', async () => {
  const gone = await roundTrip()
  delete gone.media.v1
  expect((await verifyBundle(gone)).entries[0].problems).toContain('file-missing')

  const extra = await roundTrip()
  extra.entries.push({ id: 'c', at: '2026-12-03T10:00:00.000Z', kind: 'Drugo', text: 'dodano kasnije', photos: [] })
  const r = await verifyBundle(extra)
  expect(r.entries[2].problems).toEqual(['not-in-manifest'])
  expect(r.ok).toBe(false)

  const stamped = await roundTrip()
  stamped.entries[1].stamp = { sha256: stamped.entries[1].stamp!.sha256, token: 'AAEC', time: '2020-01-01T00:00:00Z', tsa: 'https://tsa.example' }
  expect((await verifyBundle(stamped)).entries[1].problems).toEqual(['stamp-differs'])

  const lost = await roundTrip()
  lost.entries.pop()
  expect((await verifyBundle(lost)).entries[1].problems).toEqual(['entry-missing'])
})

it('a bundle signed by another key does not verify as the first one, and has another fingerprint', async () => {
  const b = await roundTrip()
  const other = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign', 'verify'])
  const c = JSON.parse(JSON.stringify(await buildBundle(await entries(), bytesOf, other))) as Bundle
  expect((await verifyBundle(c)).ok).toBe(true)
  expect(await keyFingerprint(c.publicKey)).not.toBe(await keyFingerprint(b.publicKey))
  c.signature = b.signature // another bundle's signature on this manifest
  expect((await verifyBundle(c)).signature).toBe(false)
})

it('a file that is not a bundle is reported, never thrown', async () => {
  for (const junk of [null, 'x', {}, { format: 'evidence-bundle', version: 1 }, { format: 'evidence-bundle', version: 1, manifest: { entries: [] }, entries: [], signature: '!!', publicKey: {} }])
    expect((await verifyBundle(junk)).error).toBe('format')
})

it('the signing key is made once, cannot be read out, and is forgotten on request', async () => {
  const k = await deviceKey()
  expect(k.privateKey.extractable).toBe(false)
  await expect(crypto.subtle.exportKey('jwk', k.privateKey)).rejects.toThrow()
  const again = await deviceKey()
  expect(await keyFingerprint(await crypto.subtle.exportKey('jwk', again.publicKey))).toBe(await keyFingerprint(await crypto.subtle.exportKey('jwk', k.publicKey)))
  await forgetDeviceKey()
  const fresh = await deviceKey()
  expect(await keyFingerprint(await crypto.subtle.exportKey('jwk', fresh.publicKey))).not.toBe(await keyFingerprint(await crypto.subtle.exportKey('jwk', k.publicKey)))
})

it('a stamp made over different content is flagged', async () => {
  const b = await roundTrip()
  b.entries[1].stamp = { ...b.entries[1].stamp!, sha256: '0'.repeat(64) }
  b.manifest.entries[1].stamp = b.entries[1].stamp // as if the device had stamped some other text
  expect((await verifyBundle(b)).entries[1].problems).toContain('stamp-mismatch')
})
