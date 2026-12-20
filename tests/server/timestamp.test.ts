import { afterEach, expect, it } from 'vitest'
import { createServer } from 'node:http'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { buildRequest, parseResponse, stamp } from '../../server/timestamp.ts'
import { fakeReply } from './fake-tsa'
import { boot } from './helper'

let srv: Awaited<ReturnType<typeof boot>> | undefined
afterEach(async () => { await srv?.close(); srv = undefined })

const H = '11'.repeat(32)

it('builds the TimeStampReq exactly as a hand-checked DER vector', () => {
  const req = buildRequest(H, Buffer.from('0102030405060708', 'hex'))
  // SEQUENCE(67) { INTEGER 1, SEQUENCE(49) { SEQUENCE(13) { OID sha256, NULL }, OCTET STRING(32) hash }, INTEGER(8) nonce, BOOLEAN TRUE }
  expect(req.toString('hex')).toBe('3043' + '020101' + '3031' + '300d06096086480165030402010500' + '0420' + H + '0208' + '0102030405060708' + '0101ff')
})

it('makes the nonce a positive, minimal INTEGER whatever the random bytes are', () => {
  for (const first of [0x00, 0x80, 0xff]) {
    const req = buildRequest(H, Buffer.from([first, 0, 0, 0, 0, 0, 0, 0]))
    const nonce = req.subarray(req.length - 11, req.length - 3)
    expect(nonce[0]).toBeGreaterThan(0)
    expect(nonce[0]).toBeLessThan(0x80)
  }
})

it('reads genTime from a reply, and refuses a reply for another hash or nonce', () => {
  const req = buildRequest(H)
  const nonce = req.subarray(req.length - 11, req.length - 3)
  const reply = fakeReply(req)
  expect(parseResponse(reply, H, nonce)).toBe('2026-12-20T12:34:56Z')
  expect(() => parseResponse(reply, '22'.repeat(32), nonce)).toThrow('another hash')
  expect(() => parseResponse(reply, H, Buffer.from('0000000000000001', 'hex'))).toThrow('nonce')
  expect(() => parseResponse(Buffer.from('3003020101', 'hex'), H, nonce)).toThrow()
})

async function tsa(handler: (req: Buffer) => [number, Buffer]) {
  const s = createServer(async (req, res) => {
    const chunks: Buffer[] = []
    for await (const c of req) chunks.push(c as Buffer)
    expect(req.headers['content-type']).toBe('application/timestamp-query')
    const [status, body] = handler(Buffer.concat(chunks))
    res.writeHead(status, { 'content-type': 'application/timestamp-reply' }).end(body)
  })
  await new Promise<void>((ok) => s.listen(0, ok))
  return { url: `http://127.0.0.1:${(s.address() as { port: number }).port}/tsr`, close: () => new Promise<void>((ok) => { s.close(() => ok()); s.closeAllConnections() }) }
}

it('/api/timestamp sends the request to the authority and returns the token, the time and the name', async () => {
  const f = await tsa((req) => [200, fakeReply(req)])
  srv = await boot({ TSA_URL: f.url })
  const r = await srv.call('POST', '/api/timestamp', { sha256: H })
  expect(r.status).toBe(200)
  const b = r.body as { token: string; time: string; tsa: string }
  expect(b.time).toBe('2026-12-20T12:34:56Z')
  expect(b.tsa).toBe('FreeTSA')
  expect(Buffer.from(b.token, 'base64')[0]).toBe(0x30)
  expect((await srv.call('POST', '/api/timestamp', { sha256: 'xyz' })).status).toBe(400)
  await f.close()
})

it('/api/timestamp answers 502 when the authority is down or refuses', async () => {
  const f = await tsa(() => [500, Buffer.from('no')])
  srv = await boot({ TSA_URL: f.url })
  expect((await srv.call('POST', '/api/timestamp', { sha256: H })).status).toBe(502)
  await f.close()
})

// The tests that need the internet: a real stamp from FreeTSA. They are skipped when offline.
// Verifying the signature needs OpenSSL 1.1+ (macOS's LibreSSL 3.3 cannot read FreeTSA's ESSCertIDv2 and fails with
// "ess signing certificate error"), so that test is skipped on LibreSSL; a second one only has openssl read the reply.
const get = (u: string) => fetch(u, { signal: AbortSignal.timeout(8000) }).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status)))))
const online = await Promise.all(['https://freetsa.org/files/cacert.pem', 'https://freetsa.org/files/tsa.crt'].map(get)).then((f) => f.map((b) => Buffer.from(b))).catch(() => null)
const openssl = process.env.OPENSSL ?? 'openssl'
const version = (() => { try { return execFileSync(openssl, ['version'], { encoding: 'utf8', stdio: 'pipe' }) } catch { return '' } })()
const hasTs = /OpenSSL|LibreSSL/.test(version)
const hash = '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08' // sha256("test")

async function real() {
  delete process.env.TSA_URL // an earlier test pointed it at a fake authority
  const s = await stamp(hash)
  const dir = mkdtempSync(join(tmpdir(), 'tsa-'))
  writeFileSync(join(dir, 'token.tsr'), Buffer.from(s.token, 'base64'))
  writeFileSync(join(dir, 'cacert.pem'), online![0])
  writeFileSync(join(dir, 'tsa.crt'), online![1])
  return { s, dir }
}

it.skipIf(!online || !hasTs)('openssl can read a real FreeTSA reply for our hash', async () => {
  const { s, dir } = await real()
  expect(s.tsa).toBe('FreeTSA')
  const out = execFileSync(openssl, ['ts', '-reply', '-in', 'token.tsr', '-text'], { cwd: dir, encoding: 'utf8', stdio: 'pipe' })
  expect(out).toMatch(/Status: Granted/)
  const dump = out.replace(/[\s-]/g, '') // openssl prints the hash as a hex dump, 16 bytes to a line
  expect(dump).toContain(hash.slice(0, 32))
  expect(dump).toContain(hash.slice(32))
  expect(Math.abs(Date.parse(s.time) - Date.now())).toBeLessThan(5 * 60_000)
}, 30_000)

it.skipIf(!online || !/^OpenSSL/.test(version))('a real FreeTSA stamp verifies with openssl ts -verify', async () => {
  const { dir } = await real()
  const out = execFileSync(openssl, ['ts', '-verify', '-digest', hash, '-in', 'token.tsr', '-CAfile', 'cacert.pem', '-untrusted', 'tsa.crt'], { cwd: dir, encoding: 'utf8', stdio: 'pipe' })
  expect(out).toMatch(/Verification: OK/)
}, 30_000)
