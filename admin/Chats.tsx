// Chats with people who write from the help: this browser holds the counselor's private keys (IndexedDB), the server never
// sees them.
import { useCallback, useEffect, useRef, useState } from 'react'
import { Channel, newPair, safetyCode, sessionKeys } from '../src/tiho/chatcrypto'
import { ago, call, Empty, Icon, Page, Peek, Tag, when } from './ui'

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

function Conversation({ id, vpub, onClose }: { id: string; vpub: string; onClose: () => void }) {
  const [msgs, setMsgs] = useState<{ n: number; from: string; text: string }[]>([])
  const [code, setCode] = useState('')
  const [text, setText] = useState('')
  const [note, setNote] = useState('')
  const [ready, setReady] = useState(false)
  const [stopped, setStopped] = useState(false) // mirrors `broken` for the screen
  const chan = useRef<Channel | null>(null)
  const last = useRef(0)
  const broken = useRef(false)

  useEffect(() => {
    let live = true
    async function poll() {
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
    poll()
    const t = setInterval(poll, 3000)
    return () => { live = false; clearInterval(t) }
  }, [id, vpub])

  async function send(e: React.FormEvent) {
    e.preventDefault()
    if (!chan.current || !text.trim() || broken.current) return
    const body = text.trim()
    setText('')
    await call('POST', `/api/admin/chats/${id}/messages`, { ...(await chan.current.seal(body)), from: 'c' })
  }
  async function del() { if (confirm('Obrisati ovaj razgovor na obje strane?')) { await call('DELETE', `/api/admin/chats/${id}`).catch(() => {}); onClose() } }

  return (
    <Peek label="Razgovor" onClose={onClose} tools={<button type="button" className="ghost" onClick={del}><Icon n="trash" />Obriši razgovor</button>}>
      <h2 className="peek-title">Razgovor</h2>
      <p className="muted">Sigurnosni kod: <code>{code}</code> Ako želite biti sigurni da niko ne prisluškuje, uporedite ga s osobom telefonom. Na obje strane mora biti isti.</p>
      <ul className="msgs" aria-live="polite">{msgs.map((m) => <li key={m.n} className={m.from === 'c' ? 'me' : ''}>{m.text}</li>)}</ul>
      {note && <p className="err" role="alert">{note}</p>}
      {ready && !stopped && (
        <form className="comment" onSubmit={send}><label>Poruka<textarea rows={2} value={text} onChange={(e) => setText(e.target.value)} /></label><button className="primary" disabled={!text.trim()}>Pošalji</button></form>
      )}
    </Peek>
  )
}

export default function Chats({ list, reload }: { list: ChatList; reload: () => void }) {
  const [open, setOpen] = useState<{ id: string; vpub: string } | null>(null)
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
  return (
    <Page title="Razgovori" lead="Poruke su šifrirane između vašeg preglednika i osobe. Razgovor se briše 24 sata poslije zadnje poruke.">
      <div className="cols">
        <section className="box col">
          <h2>Čekaju</h2>
          {list.waiting.map((w) => <div key={w.id} className="line hot"><Tag c="red">Čeka</Tag><span className="grow">{ago(w.created)}</span><button type="button" className="primary" onClick={() => claim(w.id)}>Preuzmi razgovor</button></div>)}
          {!list.waiting.length && <Empty>Niko ne čeka.</Empty>}
        </section>
        <section className="box col">
          <h2>Vaši razgovori</h2>
          {list.mine.map((m) => <div key={m.id} className="line"><Tag c="green">U toku</Tag><span className="grow">Zadnja poruka {when(m.last)}</span><button type="button" onClick={() => setOpen({ id: m.id, vpub: m.vpub })}>Otvori</button></div>)}
          {!list.mine.length && <Empty>Nemate otvorenih razgovora.</Empty>}
        </section>
      </div>
      {open && <Conversation id={open.id} vpub={open.vpub} onClose={close} />}
    </Page>
  )
}
