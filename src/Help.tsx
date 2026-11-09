import { useState } from 'react'
import { SOURCES, T, type Lang } from './i18n'

type Line = { num: string; name: string; note: string }

function Lines({ rows, big }: { rows: Line[]; big?: boolean }) {
  return (
    <ul className={big ? 'lines big' : 'lines'}>
      {rows.map((r) => (
        <li key={r.name + r.num}>
          <a className="line" href={`tel:${r.num.replace(/\s/g, '')}`}>
            <span className="line-num" dir="ltr">{r.num}</span>
            <span className="line-text"><b>{r.name}</b><span>{r.note}</span></span>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" /></svg>
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function Help({ lang }: { lang: Lang }) {
  const t = T[lang]
  const [done, setDone] = useState<boolean[]>([]) // in memory only, on purpose
  return (
    <div className="help">
      <p className="safe">{t.safe}</p>
      <section className="card">
        <h2>{t.urgent}</h2>
        <Lines rows={t.urgentLines} big />
      </section>
      <section className="card">
        <h2>{t.houses}</h2>
        <p className="muted">{t.housesNote}</p>
        <Lines rows={t.houseLines} />
        <p className="muted">{t.housesMore}</p>
      </section>
      <section className="card">
        <h2>{t.legal}</h2>
        <Lines rows={t.legalLines} />
      </section>
      <section className="card">
        <h2>{t.plan}</h2>
        <ul className="checks">
          {t.planItems.map((p, i) => (
            <li key={i}>
              <label>
                <input type="checkbox" checked={!!done[i]} onChange={() => setDone((d) => { const n = [...d]; n[i] = !n[i]; return n })} />
                <span>{p}</span>
              </label>
            </li>
          ))}
        </ul>
        <p className="muted">{t.planNote}</p>
      </section>
      <section className="card">
        <h2>{t.rights}</h2>
        <ul className="bullets">{t.rightsItems.map((r) => <li key={r}>{r}</li>)}</ul>
      </section>
      <p className="muted small">{t.checked} <span dir="ltr">{SOURCES.join(' · ')}</span></p>
    </div>
  )
}
