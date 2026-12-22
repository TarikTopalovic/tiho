import { useEffect, useState } from 'react'
import { MediaView } from './Diary'
import { buildBundle, keyFingerprint } from './evidence'
import { fmtDate, localDay, T, type Lang } from './i18n'
import { I } from './icons'
import { deviceKey } from './signing'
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
  const [ask, setAsk] = useState(false) // the warning before the unencrypted export is showing
  const [busy, setBusy] = useState(false)
  const [fingerprint, setFingerprint] = useState('') // of the device key, after an export
  const [failed, setFailed] = useState(false)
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
  /** The signed evidence file for the entries on screen (src/tiho/evidence.ts), as a download. */
  async function exportEvidence() {
    setBusy(true); setFailed(false); setFingerprint('')
    try {
      const bundle = await buildBundle(list, async (m) => new Uint8Array(await (await vault.blob(k, m)).arrayBuffer()), await deviceKey())
      const a = document.createElement('a')
      a.href = URL.createObjectURL(new Blob([JSON.stringify(bundle)], { type: 'application/json' }))
      a.download = `kuhinja-${made.slice(0, 10)}.json` // a dull name: the file may sit in Downloads for a while
      a.click()
      setTimeout(() => URL.revokeObjectURL(a.href), 10_000)
      setFingerprint(await keyFingerprint(bundle.publicKey))
      setAsk(false)
    } catch { setFailed(true) } finally { setBusy(false) }
  }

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
      <div className="card no-print">
        <h2>{t.evidence}</h2>
        <p className="muted">{t.evidenceLead}</p>
        {ask ? (
          <div className="card warn" role="alert">
            <h3>{t.evidenceWarnTitle}</h3>
            <p>{t.evidenceWarn}</p>
            <div className="report-bar">
              <button type="button" className="btn danger" disabled={busy} onClick={exportEvidence}><I n="download" />{busy ? t.evidenceBusy : t.evidenceGo}</button>
              <button type="button" className="btn" disabled={busy} onClick={() => setAsk(false)}>{t.evidenceCancel}</button>
            </div>
          </div>
        ) : (
          <button type="button" className="btn" disabled={!list.length} onClick={() => { setAsk(true); setFingerprint('') }}><I n="shield" />{t.evidence}</button>
        )}
        {failed && <p className="note" role="alert">{t.evidenceFail}</p>}
        {fingerprint && <p role="status">{t.evidenceDone} <code>{fingerprint}</code></p>}
      </div>
      <p className="muted">{t.made} {fmtDate(made)} · {t.count}: {list.length}</p>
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
          {en.video?.map((m) => <p key={m.id} className="small">{t.videoNote} · {t.fingerprint}: <code>{m.sha256}</code></p>)}
          {en.audio?.map((m) => <p key={m.id} className="small">{t.audioNote} · {t.fingerprint}: <code>{m.sha256}</code></p>)}
        </article>
      ))}
      <p className="small">{t.integrity}</p>
      {list.some((e) => e.stamp) && <p className="small">{t.stampHint}</p>}
    </div>
  )
}
