// RFC 3161 time-stamps: proof that a diary entry existed at a given time, signed by an independent time-stamp authority
// (FreeTSA by default). The browser sends only the SHA-256 of the entry, so the authority never sees what was written,
// and this server keeps nothing. The returned token is the authority's full reply (a .tsr file): anyone can check it
// with `openssl ts -verify`.
import { randomBytes } from 'node:crypto'
import { HttpError, limit, route } from './index.ts'

// ---- DER, just enough for this one request and its answer ----
const len = (n: number) => (n < 0x80 ? [n] : n < 0x100 ? [0x81, n] : [0x82, n >> 8, n & 255])
export const tlv = (tag: number, ...parts: Uint8Array[]) => {
  const size = parts.reduce((s, p) => s + p.length, 0)
  return Buffer.concat([Buffer.from([tag, ...len(size)]), ...parts])
}
const SHA256_ALGORITHM = tlv(0x30, tlv(0x06, Buffer.from('608648016503040201', 'hex')), Buffer.from([0x05, 0x00])) // OID 2.16.840.1.101.3.4.2.1, NULL

/** A DER TimeStampReq: version 1, the SHA-256 message imprint, a random positive nonce, certReq TRUE (the reply then
 *  carries the authority's certificate, which a verifier needs). The nonce is 8 bytes with its top bit clear, and a
 *  non-zero first byte, so it is already a minimal DER INTEGER. */
export function buildRequest(sha256Hex: string, nonce: Buffer = randomBytes(8)) {
  const n = Buffer.from(nonce)
  n[0] = (n[0] & 0x7f) | 1
  return tlv(0x30,
    tlv(0x02, Buffer.from([1])),
    tlv(0x30, SHA256_ALGORITHM, tlv(0x04, Buffer.from(sha256Hex, 'hex'))),
    tlv(0x02, n),
    tlv(0x01, Buffer.from([0xff])))
}

type Node = { tag: number; start: number; end: number }
function node(b: Buffer, at: number): Node {
  const tag = b[at]
  let l = b[at + 1], p = at + 2
  if (l & 0x80) { const k = l & 0x7f; l = 0; for (let i = 0; i < k; i++) l = l * 256 + b[p++] }
  if (p + l > b.length) throw new Error('bad DER')
  return { tag, start: p, end: p + l }
}
const kids = (b: Buffer, n: Node) => { const out: Node[] = []; for (let p = n.start; p < n.end;) { const k = node(b, p); out.push(k); p = k.end } return out }
const body = (b: Buffer, n: Node) => b.subarray(n.start, n.end)

/** Reads a TimeStampResp: checks that it was granted, that it stamps our hash with our nonce, and returns genTime as ISO. */
export function parseResponse(b: Buffer, sha256Hex: string, nonce: Buffer) {
  const resp = node(b, 0)
  const [status, token] = kids(b, resp)
  const code = body(b, kids(b, status)[0])[0]
  if (code !== 0 && code !== 1 || !token) throw new Error('the authority refused')
  const signed = kids(b, kids(b, token)[1])[0] //     ContentInfo -> [0] -> SignedData
  const encap = kids(b, signed)[2] //                  SignedData: version, digestAlgorithms, encapContentInfo
  const tst = node(b, kids(b, kids(b, encap)[1])[0].start) // eContent: [0] -> OCTET STRING -> TSTInfo
  const info = kids(b, tst)
  const imprint = body(b, kids(b, info[2])[1])
  if (imprint.toString('hex') !== sha256Hex) throw new Error('the reply is for another hash')
  const echoed = info.slice(5).find((k) => k.tag === 0x02)
  if (!echoed || !body(b, echoed).equals(nonce)) throw new Error('the reply has another nonce')
  const t = body(b, info[4]).toString('ascii') // 20261220123456Z, possibly with fractions
  const m = /^(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)(\d\d)(\.\d+)?Z$/.exec(t)
  if (!m) throw new Error('bad time')
  return `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}${(m[7] ?? '').slice(0, 4)}Z`
}

export async function stamp(sha256Hex: string) {
  const nonce = randomBytes(8)
  const req = buildRequest(sha256Hex, nonce)
  const nonceUsed = Buffer.from(req.subarray(req.length - 3 - 8, req.length - 3)) // the nonce as it went out (first byte adjusted)
  const url = process.env.TSA_URL ?? 'https://freetsa.org/tsr'
  const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/timestamp-query' }, body: req, signal: AbortSignal.timeout(15_000) })
  if (!r.ok) throw new Error(`the authority answered ${r.status}`)
  const reply = Buffer.from(await r.arrayBuffer())
  return { token: reply.toString('base64'), time: parseResponse(reply, sha256Hex, nonceUsed), tsa: process.env.TSA_NAME ?? 'FreeTSA' }
}

route('POST', '/api/timestamp', async (c) => {
  limit('stamp:' + c.ip, 60, 3_600_000)
  const { sha256 } = await c.json<{ sha256?: unknown }>()
  if (typeof sha256 !== 'string' || !/^[0-9a-f]{64}$/.test(sha256)) throw new HttpError(400, 'bad hash')
  try { return await stamp(sha256) } catch { throw new HttpError(502, 'the time-stamp authority did not answer') }
})
