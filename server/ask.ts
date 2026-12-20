// "Pitaj": plain answers to questions about rights, safety and where to call, from an AI model that is told to use only
// the help's own texts and numbers. The question and the answer are never logged or stored. Without ANTHROPIC_API_KEY
// the route answers 503 and the help hides the screen.
import en from '../src/tiho/i18n/en.ts'
import { LINES } from '../src/tiho/directory.ts'
import { HttpError, limit, route } from './index.ts'
import { dailyCap } from './sos.ts'

export const MAX_QUESTION = 1000

/** Everything the model may rely on: the help's English texts (the source of the other languages) and its numbers. */
function context() {
  const numbers = Object.entries(LINES).flatMap(([country, ls]) => ls.map((l) => ({ country, number: l.num, name: en.dir[l.key]?.[0], note: en.dir[l.key]?.[1], kind: en.contacts.cats[l.cat] })))
  return JSON.stringify({ rights: en.rights, safetyPlan: en.plan, leaving: en.leave, phone: en.phone, others: en.others, contacts: { note: en.contacts.afterCall, housesNote: en.contacts.housesNote }, numbers })
}
const CONTEXT = context()

const SYSTEM = `You are a calm helper for people facing domestic violence in Bosnia and Herzegovina, inside a help website.
- Answer in the language of the question, short and plain, as to someone frightened and in a hurry. A few sentences, no headings.
- Use ONLY the context below for facts, laws and phone numbers. If the context does not answer, say you do not know and give the right number from it. Never invent a number, law, address or organisation.
- Never ask for names, addresses, phone numbers or any detail that could identify someone.
- If there is danger now, say first: call 122 (police).
- Say once that this is not legal advice, and point to the free legal aid numbers from the context.
- Never tell the person to confront the abuser. Be warm, never preachy.

CONTEXT (JSON):
`

/** Only with TEST_MODE=1: switches the API key on and off, so one end-to-end run can see both the 503 and an answer. */
route('POST', '/api/test/ask-key', async (c) => {
  if (process.env.TEST_MODE !== '1') throw new HttpError(404)
  const { on } = await c.json<{ on?: boolean }>()
  if (on) process.env.ANTHROPIC_API_KEY = 'sk-e2e-fake'
  else delete process.env.ANTHROPIC_API_KEY
})

route('POST', '/api/ask', async (c) => {
  const key = process.env.ANTHROPIC_API_KEY
  if (!key) throw new HttpError(503, 'not available') // checked first: the help probes this to know whether to show the screen
  const { q, lang } = await c.json<{ q?: unknown; lang?: unknown }>()
  if (typeof q !== 'string' || !q.trim() || q.length > MAX_QUESTION) throw new HttpError(400, 'bad question')
  limit('ask:' + c.ip, 10, 3_600_000)
  dailyCap('ask', Number(process.env.ASK_DAILY_CAP ?? 500))
  let r: Response
  try {
    r = await fetch(`${process.env.ANTHROPIC_BASE_URL ?? 'https://api.anthropic.com'}/v1/messages`, {
      method: 'POST',
      headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL ?? 'claude-sonnet-5-5',
        max_tokens: 800,
        output_config: { effort: 'low' }, // short plain answers: no long reasoning inside the 800 tokens
        system: [{ type: 'text', text: SYSTEM + CONTEXT + `\nThe person's interface language code: ${typeof lang === 'string' ? lang.slice(0, 5) : 'bs'}`, cache_control: { type: 'ephemeral' } }],
        messages: [{ role: 'user', content: q.trim() }],
      }),
      signal: AbortSignal.timeout(45_000),
    })
  } catch { throw new HttpError(502, 'could not answer') }
  if (!r.ok) throw new HttpError(502, 'could not answer') // the status is not passed on, and the body never read into a log
  const m = (await r.json()) as { stop_reason?: string; content?: { type: string; text?: string }[] }
  const answer = (m.content ?? []).filter((b) => b.type === 'text').map((b) => b.text ?? '').join('').trim()
  if (!answer || m.stop_reason === 'refusal') throw new HttpError(502, 'could not answer')
  return { answer }
})
