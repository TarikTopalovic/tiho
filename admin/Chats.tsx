// Chats with people who write from the help: this browser holds the counselor's private keys (IndexedDB), the server never
// sees them.
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Channel, newPair, safetyCode, sessionKeys } from '../src/tiho/chatcrypto'
import { ago, call, Empty, Face, Icon, Page, Peek, useEscape, when } from './ui'

const keyDb = () => new Promise<IDBDatabase>((ok, fail) => {
  const r = indexedDB.open('tiho-admin', 1)
  r.onupgradeneeded = () => r.result.createObjectStore('keys')
  r.onsuccess = () => ok(r.result)
  r.onerror = () => fail(r.error)
})
const keyGet = async (id: string) => { const d = await keyDb(); return new Promise<{ priv: JsonWebKey; pub: string } | undefined>((ok) => { const r = d.transaction('keys').objectStore('keys').get(id); r.onsuccess = () => ok(r.result) }) }
const keyPut = async (id: string, v: unknown) => { const d = await keyDb(); return new Promise<void>((ok) => { const t = d.transaction('keys', 'readwrite'); t.objectStore('keys').put(v, id); t.oncomplete = () => ok() }) }

type Poll = { claimed: boolean; cpub: string | null; messages: { n: number; from: 'v' | 'c'; iv: string; data: string }[] }
export type ChatList = { waiting: { id: string; created: number }[]; mine: { id: string; vpub: string; last: number }[] }

// Wide screens keep the conversation beside the list; narrower ones open it over the page.
const WIDE = matchMedia('(min-width: 1100px)')
const useWide = () => useSyncExternalStore((f) => { WIDE.addEventListener('change', f); return () => WIDE.removeEventListener('change', f) }, () => WIDE.matches)

function Conversation({ id, vpub, wide, onClose }: { id: string; vpub: string; wide: boolean; onClose: () => void }) {
  const [msgs, setMsgs] = useState<{ n: number; from: string; text: string }[]>([])
  const [code, setCode] = useState('')
  const [text, setText] = useState('')
  const [note, setNote] = useState('')
  const [ready, setReady] = useState(false)
  const [sending, setSending] = useState(false)
  const [stopped, setStopped] = useState(false) // mirrors `broken` for the screen
  const chan = useRef<Channel | null>(null)
  const last = useRef(0)
  const broken = useRef(false)

  useEffect(() => {
    let live = true
    let reading = false // one read at a time: two would open the same message twice
    async function read() {
      if (broken.current) return
      try {
        if (!chan.current) {
          const k = await keyGet(id)
          if (!k) { setNote('Ključ za ovaj razgovor nije u ovom pregledniku. Otvorite ga tamo gdje ste ga preuzeli.'); broken.current = true; setStopped(true); return }
          chan.current = new Channel('c', await sessionKeys(k.priv, vpub, id))
          setCode(await safetyCode(vpub, k.pub))
        }
        const r = await call<Poll>('GET', `/api/admin/chats/${id}/messages?after=${last.current}`)
        const add: { n: number; from: string; text: string }[] = []
        for (const x of r.messages) {
          const t = await chan.current.open(x.from, x.iv, x.data)
          if (t === null) { broken.current = true; setStopped(true); setNote('Jedna poruka se ne može otvoriti: moguće je da neko mijenja razgovor. Prekinite ga.'); break }
          add.push({ n: x.n, from: x.from, text: t })
          last.current = x.n
        }
        if (live && add.length) setMsgs((o) => [...o, ...add])
        if (live) setReady(true)
      } catch { if (live) setNote('Razgovor je završen ili obrisan.') }
    }
    const poll = async () => { if (reading) return; reading = true; await read(); reading = false }
    poll()
    const t = setInterval(poll, 3000)
    return () => { live = false; clearInterval(t) }
  }, [id, vpub])

  async function send(e: React.FormEvent) {
    e.preventDefault()
    if (!chan.current || sending || !text.trim() || broken.current) return
    const body = text.trim()
    setText('')
    setSending(true) // one message on its way at a time: the server numbers them as they arrive
    try {
      const sealed = await chan.current.seal(body)
      try { await call('POST', `/api/admin/chats/${id}/messages`, { ...sealed, from: 'c' }) } catch (x) { chan.current.unsent(); throw x }
      setNote('')
    } catch { setText(body); setNote('Poruka nije poslana. Pokušajte ponovo.') } finally { setSending(false) }
  }
  async function del() { if (confirm('Obrisati ovaj razgovor na obje strane?')) { await call('DELETE', `/api/admin/chats/${id}`).catch(() => {}); onClose() } }

  const tools = <button type="button" className="ghost" onClick={del}><Icon n="trash" />Obriši razgovor</button>
  const head = <><Face icon="chat" /><div className="two"><h2 className="peek-title">Razgovor</h2><small>Šifrirano</small></div></>
  const body = (
    <>
      <p className="code"><Icon n="lock" /><span>Sigurnosni kod: <code>{code}</code> Ako želite biti sigurni da niko ne prisluškuje, uporedite ga s osobom telefonom. Na obje strane mora biti isti.</span></p>
      <ul className="msgs" aria-live="polite">{msgs.map((m) => <li key={m.n} className={m.from === 'c' ? 'me' : ''}>{m.text}</li>)}</ul>
      {note && <p className="err" role="alert">{note}</p>}
      {ready && !stopped && (
        <form className="comment" onSubmit={send}><label>Poruka<textarea rows={2} value={text} onChange={(e) => setText(e.target.value)} /></label><button className="primary" disabled={sending || !text.trim()}>Pošalji</button></form>
      )}
    </>
  )
  return wide ? <Pane head={head} tools={tools} onClose={onClose}>{body}</Pane> : <Peek label="Razgovor" onClose={onClose} head={head} tools={tools}>{body}</Peek>
}

function Pane({ head, tools, onClose, children }: { head: React.ReactNode; tools: React.ReactNode; onClose: () => void; children: React.ReactNode }) {
  const box = useRef<HTMLElement>(null)
  useEffect(() => {
    const from = document.activeElement as HTMLElement | null
    box.current?.focus()
    return () => from?.focus?.()
  }, [])
  useEscape(onClose)
  return (
    <section className="talk" aria-label="Razgovor" ref={box} tabIndex={-1}>
      <div className="peek-bar"><div className="peek-head">{head}</div>{tools}<button type="button" className="ghost sq" aria-label="Zatvori" title="Zatvori" onClick={onClose}><Icon n="close" /></button></div>
      <div className="peek-body">{children}</div>
    </section>
  )
}

export default function Chats({ list, reload }: { list: ChatList; reload: () => void }) {
  const [open, setOpen] = useState<{ id: string; vpub: string } | null>(null)
  const wide = useWide()
  const close = useCallback(() => { setOpen(null); reload() }, [reload])
  async function claim(id: string) {
    const pair = await newPair()
    await keyPut(id, { priv: pair.priv, pub: pair.pub }) // stored first: a claim without the key could never be read
    try {
      const r = await call<{ vpub: string }>('PUT', `/api/admin/chats/${id}/claim`, { pub: pair.pub })
      setOpen({ id, vpub: r.vpub })
    } catch { alert('Neko drugi je već preuzeo ovaj razgovor.') }
    reload()
  }
  const talk = open && <Conversation key={open.id} id={open.id} vpub={open.vpub} wide={wide} onClose={close} />
  return (
    <Page title="Razgovori" lead="Poruke su šifrirane između vašeg preglednika i osobe. Razgovor se briše 24 sata poslije zadnje poruke.">
      <div className="inbox">
        <div className="threads">
          <section>
            <header className="ch"><h2>Čekaju</h2><span>{list.waiting.length || ''}</span></header>
            {list.waiting.map((w) => <div key={w.id} className="row hot wraps"><Face icon="chat" tone="urgent" /><span className="two"><b>Neko čeka</b><small>{ago(w.created)}</small></span><button type="button" className="primary" onClick={() => claim(w.id)}>Preuzmi razgovor</button></div>)}
            {!list.waiting.length && <Empty icon="check">Niko ne čeka.</Empty>}
          </section>
          <section>
            <header className="ch"><h2>Vaši razgovori</h2><span>{list.mine.length || ''}</span></header>
            {list.mine.map((m) => <div key={m.id} className={'row' + (open?.id === m.id ? ' on' : '')}><Face icon="chat" /><span className="two"><b>U toku</b><small>Zadnja poruka {when(m.last)}</small></span><button type="button" onClick={() => setOpen({ id: m.id, vpub: m.vpub })}>Otvori</button></div>)}
            {!list.mine.length && <Empty icon="chat">Nemate otvorenih razgovora.</Empty>}
          </section>
        </div>
        {wide && (talk || (
          <div className="talk idle">
            <Empty icon="chat">Preuzmite razgovor koji čeka ili otvorite svoj. Poruke se ovdje čitaju i pišu.</Empty>
            <ul>
              <li><Icon n="lock" />Ključevi razgovora ostaju u ovom pregledniku. Ako obrišete njegove podatke, preuzete razgovore više ne možete otvoriti.</li>
              <li><Icon n="check" />Sigurnosni kod mora biti isti na obje strane.</li>
              <li><Icon n="clock" />Razgovor se briše 24 sata poslije zadnje poruke.</li>
            </ul>
          </div>
        ))}
      </div>
      {!wide && talk}
    </Page>
  )
}
