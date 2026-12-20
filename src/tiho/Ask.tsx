import { useState } from 'react'
import { api, post } from './api'
import { line } from './directory'
import type { Lang, Text } from './i18n'
import { Lines } from './Journey'

/** "Pitaj": a question to the AI helper (/api/ask), answered from the help's own texts. Nothing is kept: the answer is
 *  only on the screen until the person leaves it. */
export default function Ask({ t, lang }: { t: Text; lang: Lang }) {
  const a = t.ask
  const [q, setQ] = useState('')
  const [answer, setAnswer] = useState('')
  const [state, setState] = useState<'idle' | 'busy' | 'error'>('idle')

  async function go(e: React.FormEvent) {
    e.preventDefault()
    if (!q.trim()) return
    setState('busy'); setAnswer('')
    try { setAnswer((await api<{ answer: string }>('/api/ask', post({ q: q.trim(), lang }))).answer); setState('idle') } catch { setState('error') }
  }

  return (
    <>
      <p className="lead">{a.lead}</p>
      <div className="chips">{a.examples.map((x) => <button key={x} type="button" className="btn small" onClick={() => setQ(x)}>{x}</button>)}</div>
      <form className="card" onSubmit={go}>
        <label className="field"><span>{a.placeholder}</span><textarea rows={3} maxLength={1000} value={q} onChange={(e) => setQ(e.target.value)} /></label>
        <button className="btn primary" disabled={state === 'busy' || !q.trim()}>{state === 'busy' ? a.thinking : a.send}</button>
      </form>
      <div aria-live="polite">
        {answer && <section className="card"><p className="entry-text">{answer}</p></section>}
        {state === 'error' && <p className="err" role="alert">{a.error}</p>}
      </div>
      <p className="note">{a.notLegal}</p>
      <Lines t={t} lines={[line('vasaPrava'), line('legalAidKs'), line('legalAidRs'), line('police')]} />
    </>
  )
}
