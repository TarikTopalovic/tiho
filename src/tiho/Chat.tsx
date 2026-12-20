import { useEffect, useRef, useState } from 'react'
import { api, ApiError, post } from './api'
import { decrypt, encrypt, newPair, safetyCode, sessionKey } from './chatcrypto'
import type { Text } from './i18n'
import { readPrefs, updatePrefs } from './prefs'

type Mine = { id: string; token: string; priv: JsonWebKey; pub: string }
type Msg = { n: number; from: 'v' | 'c'; text: string }
type Poll = { claimed: boolean; cpub: string | null; messages: { n: number; from: 'v' | 'c'; iv: string; data: string }[] }
const auth = (m: Mine) => ({ headers: { authorization: `Bearer ${m.token}` } })

/** "Razgovor sa savjetnicom": an end-to-end encrypted chat. The server relays ciphertext; the keys, the chat id and its
 *  token sit in the device settings so a conversation can be resumed, while the messages are only ever in memory. */
export default function Chat({ t }: { t: Text }) {
  const c = t.chat
  const [mine, setMine] = useState<Mine | null | undefined>(undefined) // undefined: reading the device settings
  const [cpub, setCpub] = useState<string | null>(null)
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [code, setCode] = useState('')
  const [text, setText] = useState('')
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const key = useRef<CryptoKey | null>(null)
  const last = useRef(0)

  useEffect(() => { readPrefs().then((p) => setMine((p.chat as Mine | undefined) ?? null)) }, [])

  async function forget() {
    await updatePrefs((p) => { const { chat: _, ...rest } = p; return rest })
    key.current = null; last.current = 0
    setMine(null); setCpub(null); setMsgs([]); setCode('')
  }

  async function poll(m: Mine) {
    try {
      const r = await api<Poll>(`/api/chats/${m.id}/messages?after=${last.current}`, auth(m))
      setNote('')
      if (r.cpub && !key.current) {
        key.current = await sessionKey(m.priv, r.cpub, m.id)
        setCpub(r.cpub)
        setCode(await safetyCode(m.pub, r.cpub))
      }
      if (!key.current || !r.messages.length) return
      const add: Msg[] = []
      for (const x of r.messages) { try { add.push({ n: x.n, from: x.from, text: await decrypt(key.current, x.iv, x.data) }) } catch { add.push({ n: x.n, from: x.from, text: '…' }) } }
      last.current = r.messages[r.messages.length - 1].n
      setMsgs((old) => [...old, ...add])
    } catch (e) {
      if (e instanceof ApiError && (e.status === 404 || e.status === 403)) { await forget(); setNote(c.ended) } else setNote(c.error)
    }
  }

  // Every 3 seconds while the screen is open; leaving the screen (or the help) stops it.
  useEffect(() => {
    if (!mine) return
    const first = setTimeout(() => poll(mine), 0)
    const id = setInterval(() => poll(mine), 3000)
    return () => { clearTimeout(first); clearInterval(id) }
    // oxlint-disable-next-line react-hooks/exhaustive-deps -- poll only reads refs and setters; it must not restart the timer on every render
  }, [mine])

  async function start() {
    setBusy(true); setNote('')
    try {
      const pair = await newPair()
      const r = await api<{ id: string; token: string }>('/api/chats', post({ pub: pair.pub }))
      const m = { ...r, ...pair }
      await updatePrefs((p) => ({ ...p, chat: m }))
      setMine(m)
    } catch { setNote(c.error) } finally { setBusy(false) }
  }

  async function send(e: React.FormEvent) {
    e.preventDefault()
    if (!mine || !key.current || !text.trim()) return
    const body = text.trim()
    setText('')
    try {
      await api(`/api/chats/${mine.id}/messages`, { ...post({ ...(await encrypt(key.current, body)), from: 'v' }), ...auth(mine) })
      await poll(mine)
    } catch { setText(body); setNote(c.error) }
  }

  async function del() {
    if (!mine || !confirm(c.delAsk)) return
    try { await api(`/api/chats/${mine.id}`, { method: 'DELETE', ...auth(mine) }) } catch { /* already gone */ }
    await forget()
  }

  if (mine === undefined) return null
  if (!mine) return (
    <>
      <p className="lead">{c.lead}</p>
      <p className="note">{c.e2e}</p>
      {note && <p className="err" role="alert">{note}</p>}
      <button type="button" className="btn primary big" disabled={busy} onClick={start}>{busy ? c.working : c.start}</button>
    </>
  )
  return (
    <>
      {!cpub ? (
        <section className="card" role="status"><h2>{c.waiting}</h2><p className="muted">{c.waitingHint}</p></section>
      ) : (
        <p className="small">{c.safety}: <code>{code}</code> · {c.safetyHint}</p>
      )}
      <ul className="chat" aria-live="polite">
        {msgs.map((m) => <li key={m.n} className={m.from === 'v' ? 'me' : 'them'}><b>{m.from === 'v' ? c.you : c.counselor}</b><p className="entry-text">{m.text}</p></li>)}
      </ul>
      {note && <p className="err" role="alert">{note}</p>}
      {cpub && (
        <form className="row" onSubmit={send}>
          <label className="field grow"><span className="sr">{c.placeholder}</span><textarea rows={2} maxLength={2000} value={text} placeholder={c.placeholder} onChange={(e) => setText(e.target.value)} /></label>
          <button className="btn primary" disabled={!text.trim()}>{c.send}</button>
        </form>
      )}
      <button type="button" className="danger-text" onClick={del}>{c.del}</button>
    </>
  )
}
