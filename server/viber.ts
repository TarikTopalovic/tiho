// The Viber bot: a friendly recipe bot that is also a door. Anyone can message it for a recipe; whoever sends the
// secret word (tenants/<id>.json "door") gets the help instead: the emergency numbers as plain text, a link to the cover
// site and a reminder to delete the chat. Setup, costs and limits: server/README-viber.md.
// The server keeps nothing: no message, no sender, no log of either. It forwards the answer and forgets.
import { createHmac, timingSafeEqual } from 'node:crypto'
import type { IncomingMessage } from 'node:http'
import { norm } from '../scripts/seal.ts'
import { tenant } from '../scripts/tenant.ts'
import { recipe } from '../src/covers/recipe.ts'
import { line } from '../src/tiho/directory.ts'
import { HttpError, limit, route, type Ctx } from './index.ts'

type Item = (typeof recipe.items)[number]

// ---- what the bot says ----
const NUMBERS: [key: string, label: string][] = [
  ['police', 'policija'], ['ambulance', 'hitna pomoć'], ['sosFbih', 'SOS linija, Federacija BiH, besplatno'],
  ['sosRs', 'SOS linija, Republika Srpska, besplatno'], ['fldSos', 'SOS linija, Sarajevo'],
]

function help() {
  const cover = process.env.VIBER_COVER_URL
  return [
    'Ovdje si na sigurnom. Možeš nazvati, besplatno i bez objašnjavanja:',
    ...NUMBERS.map(([k, label]) => `${line(k).num}  ${label}`),
    '',
    cover ? `Sigurnosni plan, tvoja prava i šifrirani dnevnik: ${cover} (u pretragu upiši istu riječ koju si mi poslala).` : 'Sigurnosni plan, tvoja prava i šifrirani dnevnik su na stranici s receptima: upiši istu riječ u njenu pretragu.',
    '',
    'VAŽNO: kad završiš, obriši ovaj razgovor u Viberu (drži pritisnut razgovor na listi, ili ga povuci ulijevo, pa Obriši) i zaključaj telefon.',
  ].join('\n')
}

/** Lower case without accents, so "spinat" finds "špinat" and "djevojacki" finds "đevojački". */
const fold = (s: string) => s.toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/\p{M}/gu, '')
const ingredients = (i: Item) => (i.sections?.find((s) => s.title === 'Sastojci')?.items ?? []).join(' ')

function fullRecipe(i: Item) {
  const [ing, how] = [i.sections?.find((s) => s.title === 'Sastojci'), i.sections?.find((s) => s.title === 'Priprema')]
  return [
    `${i.name}${i.meta ? ` (${i.meta})` : ''}`, i.intro ?? i.desc, '',
    'Sastojci:', ...(ing?.items ?? []).map((x) => '- ' + x), '',
    'Priprema:', ...(how?.items ?? []).map((x, n) => `${n + 1}. ${x}`),
    ...(i.tip ? ['', 'Savjet: ' + i.tip] : []),
  ].join('\n').slice(0, 7000) // a Viber text message holds 7000 characters
}

/** A recipe for the dish or ingredient named, a short list when several fit, and a hint when none does. */
function recipeReply(text: string) {
  const terms = fold(text).split(/[^a-z0-9]+/).filter((t) => t.length >= 3)
  const scored = recipe.items
    .map((i) => ({ i, n: terms.reduce((n, t) => n + (fold(i.name).includes(t) ? 3 : 0) + (fold(ingredients(i)).includes(t) ? 1 : 0), 0) }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n)
  if (scored.length === 1 || (scored.length > 1 && scored[0].n > scored[1].n)) return fullRecipe(scored[0].i)
  if (scored.length) return `Našla sam nekoliko recepata: ${scored.slice(0, 5).map((x) => x.i.name).join(', ')}. Napiši naziv jela pa ti šaljem cijeli recept.`
  return `Zdravo! Ja sam kuhinjski bot. Napiši naziv jela ili sastojak (na primjer „${recipe.items[0].name.toLowerCase()}” ili „sir”) pa ti šaljem recept. Imam: ${recipe.items.map((x) => x.name).join(', ')}.`
}

/** The answer to one message: the help for the door word, a recipe for anything else. */
export const replyFor = (text: string) => (norm(text) === norm(tenant.door) ? help() : recipeReply(text))

// ---- the webhook ----
async function raw(req: IncomingMessage, max = 64 * 1024) {
  const chunks: Buffer[] = []
  let size = 0
  for await (const c of req as AsyncIterable<Buffer>) {
    size += c.length
    if (size > max) throw new HttpError(413, 'body too large')
    chunks.push(c)
  }
  return Buffer.concat(chunks)
}

/** Viber signs every call: X-Viber-Content-Signature is the hex HMAC-SHA256 of the raw body under the bot's auth token. */
function signed(body: Buffer, header: string | string[] | undefined, token: string) {
  const want = createHmac('sha256', token).update(body).digest()
  const got = typeof header === 'string' && /^[0-9a-f]{64}$/i.test(header) ? Buffer.from(header, 'hex') : null
  return !!got && timingSafeEqual(got, want)
}

/** Sends one text message. A failure is logged by name only (never the text) and does not fail the webhook, or Viber
 *  would deliver the same message again and the person would get the answer twice. */
async function send(token: string, receiver: string, text: string) {
  try {
    const r = await fetch((process.env.VIBER_API_BASE ?? 'https://chatapi.viber.com/pa') + '/send_message', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'X-Viber-Auth-Token': token },
      body: JSON.stringify({ receiver, min_api_version: 1, sender: { name: process.env.VIBER_BOT_NAME ?? 'Domaća kuhinja' }, type: 'text', text }),
      signal: AbortSignal.timeout(8000),
    })
    const status = ((await r.json().catch(() => ({}))) as { status?: number }).status
    if (!r.ok || status !== 0) console.error('viber send failed', r.status, status)
  } catch (e) { console.error('viber send failed', (e as Error).name) }
}

async function webhook({ req }: Ctx) {
  const token = process.env.VIBER_AUTH_TOKEN
  if (!token) throw new HttpError(503, 'not configured')
  const body = await raw(req)
  if (!signed(body, req.headers['x-viber-content-signature'], token)) throw new HttpError(403, 'bad signature') // before anything is parsed
  let ev: { event?: string; sender?: { id?: unknown }; message?: { type?: string; text?: unknown } }
  try { ev = JSON.parse(body.toString('utf8')) } catch { throw new HttpError(400, 'invalid JSON') }
  if (ev.event === 'message' && ev.message?.type === 'text' && typeof ev.message.text === 'string' && typeof ev.sender?.id === 'string') {
    try { limit('viber', 600, 60_000) } catch { return { status: 0 } } // one shared limit: nothing per person is kept
    await send(token, ev.sender.id, replyFor(ev.message.text))
  }
  return { status: 0 } // every other event (webhook set-up, delivered, seen, ...) just wants a 200
}

// index.ts imports this file before its own body has run, so route() may still throw (its table is not created yet):
// try again on the next turn until it works. That is long before the first request.
function register() {
  try { route('POST', '/viber/webhook', webhook) } catch { setTimeout(register, 0) }
}
register()
