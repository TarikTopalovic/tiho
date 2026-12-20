import { useEffect, useState } from 'react'
import { MediaView } from './Diary'
import { fmtDate, localDay, T, type Lang } from './i18n'
import { I } from './icons'
import * as vault from './vault'
import type { Entry } from './vault'

/** A dated, numbered statement of the diary for the police or a lawyer, printed or saved as PDF by the browser.
 *  Each photo and recording shows the SHA-256 fingerprint taken when it was saved. */
export default function Statement({ k, lang }: { k: CryptoKey; lang: Lang }) {
  const tx = T[lang]
  const t = tx.d
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [kind, setKind] = useState('')
  const [made] = useState(() => new Date().toISOString())
  const [entries, setEntries] = useState<Entry[]>([])
  useEffect(() => {
    let live = true
    vault.list(k).then((es) => { if (live) setEntries(es) })
    return () => { live = false }
  }, [k])
  const list = entries
    .filter((e) => (!from || localDay(e.at) >= from) && (!to || localDay(e.at) <= to) && (!kind || e.kind === kind))
    .sort((a, b) => a.at.localeCompare(b.at))
  const counts = [...new Set(list.map((e) => e.kind))].map((x) => [x, list.filter((e) => e.kind === x).length] as const)
  return (
    <div className="report">
      <div className="report-bar no-print">
        <button type="button" className="btn primary" onClick={() => print()}><I n="doc" />{t.printBtn}</button>
      </div>
      <div className="card no-print">
        <p className="muted">{t.statementLead}</p>
        <div className="pair">
          <label className="field"><span>{t.from}</span><input type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></label>
          <label className="field"><span>{t.to}</span><input type="date" value={to} onChange={(e) => setTo(e.target.value)} /></label>
          <label className="field"><span>{t.kind}</span>
            <select value={kind} onChange={(e) => setKind(e.target.value)}>
              <option value="">{t.allKinds}</option>
              {[...new Set(entries.map((e) => e.kind))].map((x) => <option key={x} value={x}>{x}</option>)}
            </select>
          </label>
        </div>
        <p className="muted">{t.printNote}</p>
      </div>
      <p className="muted">{t.made} {fmtDate(made)} · {list.length} {t.count}</p>
      <section>
        <h2>{t.total}</h2>
        <ul className="bullets">{counts.map(([x, c]) => <li key={x}>{x}: {c}</li>)}</ul>
      </section>
      {list.map((en, i) => (
        <article key={en.id} className="report-entry">
          <h3>{t.entryNo} {i + 1} · {fmtDate(en.at)} · {en.kind}</h3>
          <p className="entry-text">{en.text}</p>
          {en.stamp && (
            <p className="small">{t.stamp}: {en.stamp.tsa}, {fmtDate(en.stamp.time)} · {t.fingerprint}: <code>{en.stamp.sha256}</code> · <code>{en.stamp.token}</code></p>
          )}
          {en.photos.map((m) => (
            <figure key={m.id} className="evidence">
              <MediaView k={k} m={m} big />
              <figcaption className="small">{t.photoNote} · {t.fingerprint}: <code>{m.sha256 ?? '-'}</code></figcaption>
            </figure>
          ))}
          {en.audio?.map((m) => <p key={m.id} className="small">{t.audioNote} · {t.fingerprint}: <code>{m.sha256}</code></p>)}
        </article>
      ))}
      <p className="small">{t.integrity}</p>
      {list.some((e) => e.stamp) && <p className="small">{t.stampHint}</p>}
    </div>
  )
}
