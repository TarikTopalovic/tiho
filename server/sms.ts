// Sending a text message. One function, three providers chosen by SMS_PROVIDER: infobip, twilio, or console (the
// default: prints a masked line and sends nothing, for development). Nothing here logs or keeps a message text.
import { HttpError, route } from './index.ts'

/** "+38761234545" -> "+3876…45": enough to tell two calls apart, not enough to call anyone. */
export const mask = (n: string) => n.slice(0, 5) + '…' + n.slice(-2)

/** Only with TEST_MODE=1 (the end-to-end tests): the last text "sent" by the console provider. Never set otherwise. */
let last: { line: string; text: string } | undefined
route('GET', '/api/test/last-sms', () => {
  if (process.env.TEST_MODE !== '1') throw new HttpError(404)
  return last ?? { line: '', text: '' }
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
      const line = `sms to ${mask(to)}`
      console.log(line)
      if (process.env.TEST_MODE === '1') last = { line, text }
      return
    }
    default: throw new Error('unknown SMS_PROVIDER')
  }
}
