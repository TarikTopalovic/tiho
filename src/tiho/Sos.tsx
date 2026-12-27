import { useEffect, useState } from 'react'
import { api, ApiError, apiUrl, hasSms, post } from './api'
import { I } from './icons'
import type { Text } from './i18n'
import { readPrefs, updatePrefs } from './prefs'

type Setup = { name: string; to: string; text: string; withLocation: boolean }
type Timer = { id: string; token: string; dueAt: string }
const NUMBER = /^\+(387|381|385|382)\d{6,10}$/
const clean = (n: string) => n.replace(/[\s()/.-]/g, '')
const hhmm = (iso: string) => new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

/** "Tihi SOS i provjera": who gets the silent message, what it says, and the check-in timer. Saving stores a ready-made
 *  request in the device settings; the cover sends it (src/order.ts) without opening this help. */
export default function Sos({ t }: { t: Text }) {
  const s = t.sos
  const [form, setForm] = useState<Setup>({ name: '', to: '', text: s.messageDefault, withLocation: true })
  const [saved, setSaved] = useState(false)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const [timer, setTimer] = useState<Timer | null>(null)
  const [minutes, setMinutes] = useState(30)
  const [busy, setBusy] = useState(false)
  const [notOk, setNotOk] = useState('') // why "I'm OK" did not cancel, shown at that button

  useEffect(() => {
    readPrefs().then((p) => {
      const sos = p.sos as Setup | undefined
      if (sos) { setForm(sos); setSaved(true) }
      const c = p.checkin as Timer | undefined
      if (c && Date.parse(c.dueAt) > Date.now()) setTimer(c)
    })
  }, [])

  const valid = NUMBER.test(clean(form.to)) && !!form.text.trim() && form.text.length <= 480
  const say = (ok: boolean, text: string) => setMsg({ ok, text })
  const edit = (patch: Partial<Setup>) => { setForm({ ...form, ...patch }); setSaved(false); setMsg(null) }

  async function save(e: React.FormEvent) {
    e.preventDefault()
    if (!valid) return say(false, s.bad)
    const to = clean(form.to), text = form.text.trim()
    // The ready-made request the cover will send. Without a server it is a text-message link, which the phone's own
    // messages app sends.
    const order = hasSms
      ? { kind: 'api', url: apiUrl('/api/sos'), body: { to, text }, withLocation: form.withLocation }
      : { kind: 'sms', url: `sms:${to}`, body: text, withLocation: form.withLocation, map: 'https://maps.google.com/?q=' }
    await updatePrefs((p) => ({ ...p, sos: { ...form, to, text }, order }))
    setForm({ ...form, to, text })
    setSaved(true)
    say(true, s.saved)
  }

  async function test() {
    setBusy(true)
    try {
      if (hasSms) { await api('/api/sos?test', post({ to: clean(form.to), text: form.text.trim() })); say(true, s.testSent) }
      else location.href = `sms:${clean(form.to)}?&body=${encodeURIComponent(form.text.trim())}`
    } catch { say(false, s.testFail) } finally { setBusy(false) }
  }

  async function remove() {
    await updatePrefs((p) => { const { sos: _a, order: _b, ...rest } = p; return rest })
    setForm({ name: '', to: '', text: s.messageDefault, withLocation: true })
    setSaved(false)
    say(true, s.removed)
  }

  async function arm() {
    setBusy(true)
    try {
      const dueAt = new Date(Date.now() + minutes * 60_000).toISOString()
      const r = await api<{ id: string; token: string }>('/api/checkins', post({ to: clean(form.to), text: s.timerMessage, dueAt }))
      const c = { ...r, dueAt }
      await updatePrefs((p) => ({ ...p, checkin: c }))
      setTimer(c)
      setMsg(null)
      setNotOk('')
    } catch { say(false, s.timerFail) } finally { setBusy(false) }
  }

  async function ok() {
    if (!timer) return
    let gone = false // 404: the server no longer has it, so there is nothing left to cancel
    try { await api(`/api/checkins/${timer.id}/ok`, post({ token: timer.token })) } catch (e) {
      if (!(e instanceof ApiError && e.status === 404)) return setNotOk(s.okFail) // still armed: it will be sent
      gone = true
    }
    await updatePrefs((p) => { const { checkin: _, ...rest } = p; return rest })
    setTimer(null)
    if (gone && Date.now() >= Date.parse(timer.dueAt)) { setMsg(null); return setNotOk(s.alreadySent) }
    setNotOk('')
    say(true, s.cancelled)
  }

  return (
    <>
      <p className="lead">{s.lead}</p>
      <form className="card" onSubmit={save}>
        <label className="field"><span>{s.name}</span><input value={form.name} autoComplete="off" maxLength={40} onChange={(e) => edit({ name: e.target.value })} /></label>
        <label className="field"><span>{s.number}</span>
          <input type="tel" inputMode="tel" autoComplete="off" value={form.to} placeholder="+387…" onChange={(e) => edit({ to: e.target.value })} />
        </label>
        <p className="small">{s.numberHint}</p>
        <label className="field"><span>{s.message}</span>
          <textarea rows={4} maxLength={480} value={form.text} onChange={(e) => edit({ text: e.target.value })} />
        </label>
        <label className="check"><input type="checkbox" checked={form.withLocation} onChange={(e) => edit({ withLocation: e.target.checked })} /><span>{s.location}</span></label>
        <p className="small">{s.locationHint}</p>
        {!hasSms && <p className="note">{s.smsNote}</p>}
        <div className="row">
          <button className="btn primary grow" disabled={busy}>{s.save}</button>
          <button type="button" className="btn grow" disabled={busy || !saved} onClick={test}><I n="phone" />{s.test}</button>
        </div>
        {msg && <p className={msg.ok ? 'ok' : 'err'} role="status">{msg.text}</p>}
        {saved && <button type="button" className="danger-text" onClick={remove}>{s.remove}</button>}
      </form>
      <p className="note">{s.how}</p>

      {hasSms && (
        <section className="card">
          <h2>{s.timerTitle}</h2>
          <p className="muted">{s.timerLead}</p>
          {timer ? (
            <>
              <p className="ok" role="status">{s.armed} {hhmm(timer.dueAt)}</p>
              <button type="button" className="btn primary" onClick={ok}>{s.imOk}</button>
            </>
          ) : saved ? (
            <>
              <label className="field"><span>{s.minutes}</span>
                <select value={minutes} onChange={(e) => setMinutes(+e.target.value)}>{[10, 30, 60, 120, 240, 720].map((m) => <option key={m} value={m}>{m}</option>)}</select>
              </label>
              <button type="button" className="btn primary" disabled={busy} onClick={arm}>{s.arm}</button>
            </>
          ) : <p className="muted">{s.needSaved}</p>}
          {notOk && <p className="err" role="alert">{notOk}</p>}
        </section>
      )}
    </>
  )
}
