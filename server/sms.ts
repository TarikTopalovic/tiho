// Sending a text message. One function, three providers chosen by SMS_PROVIDER: infobip, twilio, or console (the
// default: prints a masked line and sends nothing, for development). Nothing here logs or keeps a message text.
import { isLocal } from './admin.ts'
import { HttpError, route } from './index.ts'

/** "+38761234545" -> "+3876…45": enough to tell two calls apart, not enough to call anyone. */
export const mask = (n: string) => n.slice(0, 5) + '…' + n.slice(-2)

/** Only with TEST_MODE=1 (the end-to-end tests): the last text "sent" by the console provider. Never set otherwise. */
let last: { line: string; text: string } | undefined
const lastTo = new Map<string, { line: string; text: string }>()
/** The last text, or with ?to=<full number> the last one sent to that number (so parallel tests do not see each other's). */
route('GET', '/api/test/last-sms', (c) => {
  if (process.env.TEST_MODE !== '1') throw new HttpError(404)
  const to = c.url.searchParams.get('to')
  return (to ? lastTo.get(to) : last) ?? { line: '', text: '' }
})

const env = (k: string) => process.env[k] ?? ''

async function post(url: string, init: RequestInit) {
  const r = await fetch(url, { ...init, method: 'POST', signal: AbortSignal.timeout(10_000) })
  if (!r.ok) throw new Error(`sms provider answered ${r.status}`) // the status only, never the body
}

export async function send(to: string, text: string) {
  switch (env('SMS_PROVIDER') || 'console') {
    case 'infobip':
      return post(`${env('INFOBIP_BASE_URL')}/sms/3/messages`, {
        headers: { Authorization: `App ${env('INFOBIP_API_KEY')}`, 'content-type': 'application/json' },
        body: JSON.stringify({ messages: [{ sender: env('INFOBIP_SENDER'), destinations: [{ to }], content: { text } }] }),
      })
    case 'twilio': {
      const sid = env('TWILIO_ACCOUNT_SID')
      return post(`${env('TWILIO_BASE_URL') || 'https://api.twilio.com'}/2010-04-01/Accounts/${sid}/Messages.json`, {
        headers: { Authorization: 'Basic ' + Buffer.from(`${env('TWILIO_API_KEY')}:${env('TWILIO_API_SECRET')}`).toString('base64'), 'content-type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ To: to, From: env('TWILIO_FROM'), Body: text }),
      })
    }
    case 'console': {
      if (!isLocal()) throw new Error('no SMS provider') // on a real server a text that goes nowhere must never look sent
      const line = `sms to ${mask(to)}`
      console.log(line)
      if (process.env.TEST_MODE === '1') { last = { line, text }; lastTo.set(to, last) }
      return
    }
    default: throw new Error('unknown SMS_PROVIDER')
  }
}
