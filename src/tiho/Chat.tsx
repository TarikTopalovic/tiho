import { useEffect, useRef, useState } from 'react'
import { api, ApiError, post } from './api'
import { Channel, newPair, safetyCode, sessionKeys } from './chatcrypto'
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
  const [ready, setReady] = useState(false) // the history has been read, so a new message gets the right number
  const chan = useRef<Channel | null>(null)
  const broken = useRef(false) // a message did not open: the conversation may have been tampered with, so it stops here
  const last = useRef(0)
  const reading = useRef<Promise<void> | null>(null) // one read at a time: two would open the same message twice

  useEffect(() => { readPrefs().then((p) => setMine((p.chat as Mine | undefined) ?? null)) }, [])

  async function forget() {
    await updatePrefs((p) => { const { chat: _, ...rest } = p; return rest })
    chan.current = null; last.current = 0; broken.current = false
    setMine(null); setCpub(null); setMsgs([]); setCode(''); setReady(false)
  }

  const poll = (m: Mine) => (reading.current ??= read(m).finally(() => { reading.current = null }))

  async function read(m: Mine) {
    if (broken.current) return
    try {
      const r = await api<Poll>(`/api/chats/${m.id}/messages?after=${last.current}`, auth(m))
      setNote('')
      if (r.cpub && !chan.current) {
        chan.current = new Channel('v', await sessionKeys(m.priv, r.cpub, m.id))
        setCpub(r.cpub)
        setCode(await safetyCode(m.pub, r.cpub))
      }
      if (!chan.current) return
      const add: Msg[] = []
      for (const x of r.messages) {
        const text = await chan.current.open(x.from, x.iv, x.data) // only the message that is exactly next opens
        if (text === null) { broken.current = true; setNote(c.tampered); break }
        add.push({ n: x.n, from: x.from, text })
        last.current = x.n
      }
      if (add.length) setMsgs((old) => [...old, ...add])
      setReady(true)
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
    if (!mine || !chan.current || !ready || busy || broken.current || !text.trim()) return
    const body = text.trim()
    setText('')
    setBusy(true) // one message on its way at a time: the server numbers them as they arrive
    try {
      const sealed = await chan.current.seal(body)
      try { await api(`/api/chats/${mine.id}/messages`, { ...post({ ...sealed, from: 'v' }), ...auth(mine) }) } catch (x) { chan.current?.unsent(); throw x }
      await reading.current // a read already on its way may have left before this message arrived
      await poll(mine)
    } catch { setText(body); setNote(c.error) } finally { setBusy(false) }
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
        <section className="card"><p>{c.safety}: <code>{code}</code></p><p className="small">{c.safetyHint}</p></section>
      )}
      <ul className="chat" aria-live="polite">
        {msgs.map((m) => <li key={m.n} className={m.from === 'v' ? 'me' : 'them'}><b>{m.from === 'v' ? c.you : c.counselor}</b><p className="entry-text">{m.text}</p></li>)}
      </ul>
      {note && <p className="err" role="alert">{note}</p>}
      {cpub && ready && !broken.current && (
        <form className="row" onSubmit={send}>
          <label className="field grow"><span className="sr">{c.placeholder}</span><textarea rows={2} maxLength={2000} value={text} placeholder={c.placeholder} onChange={(e) => setText(e.target.value)} /></label>
          <button className="btn primary" disabled={busy || !text.trim()}>{c.send}</button>
        </form>
      )}
      <button type="button" className="danger-text" onClick={del}>{c.del}</button>
    </>
  )
}
