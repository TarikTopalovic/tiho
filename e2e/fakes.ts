// Stand-ins for the two outside services the server calls, for the end-to-end run: a time-stamp authority and the Anthropic
// Messages API. Started by playwright.config.ts next to the real server; nothing here is a real account or a real service.
import { createServer } from 'node:http'
import { fakeReply } from '../tests/server/fake-tsa.ts'

const body = (req: import('node:http').IncomingMessage) => new Promise<Buffer>((ok) => { const c: Buffer[] = []; req.on('data', (d) => c.push(d)); req.on('end', () => ok(Buffer.concat(c))) })

createServer(async (req, res) => {
  if (req.method !== 'POST') { res.writeHead(200).end('fake time-stamp authority'); return }
  res.writeHead(200, { 'content-type': 'application/timestamp-reply' }).end(fakeReply(await body(req), '20261220123456Z'))
}).listen(8892)

createServer(async (req, res) => {
  if (req.method !== 'POST') { res.writeHead(200).end('fake anthropic'); return }
  const q = JSON.parse((await body(req)).toString()).messages?.[0]?.content as string
  res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ stop_reason: 'end_turn', content: [{ type: 'text', text: `Pozovi 122 ako je opasno. Odgovor na: ${q}` }] }))
}).listen(8891)
