import { useEffect, useState } from 'react'
import { T, type Lang } from './i18n'
import { I } from './icons'
import { pack } from './pack'
import type { By } from './period'
import police from './police.json'
import * as vault from './vault'
import type { Entry } from './vault'
import { zip } from './zip'

const SHARE_FILES = 10, SHARE_BYTES = 50_000_000 // what Chrome lets a page hand to another app at once
const SUBJECT = 'Dokumentacija', BODY = 'Šaljem dokumentaciju o nasilju u porodici. Dokumentacija je u prilogu. Molim potvrdu prijema.'

/** The entries as one file to keep, or handed over to the phone's e-mail app for the police. Everything is made ready
 *  when this opens, because browsers only share a file in the same moment as the tap. */
export default function Export({ k, lang, title, entries, by, picking, onClose }: { k: CryptoKey; lang: Lang; title: string; entries: Entry[]; by: By; picking: (on: boolean) => void; onClose: () => void }) {
  const t = T[lang].d
  const [ready, setReady] = useState<{ zip: File; share: File[] | null } | null>(null)
  const [unit, setUnit] = useState('')
  const [said, setSaid] = useState('')
  const [bad, setBad] = useState(false)
  const u = police.find((x) => x.id === unit)

  useEffect(() => {
    let live = true
    ;(async () => {
      const blobOf = (m: vault.Media) => vault.blob(k, m)
      const all = await pack(entries, by, blobOf)
      const z = new File([zip(all)], `kuhinja-${new Date().toISOString().slice(0, 10)}.zip`, { type: 'application/zip' }) // a dull name: it may sit in Downloads for a while
      let share: File[] | null = null
      if (navigator.canShare?.({ files: [z] })) share = [z]
      else if (all.length <= SHARE_FILES && z.size < SHARE_BYTES) { // Android's Chrome shares pages, photos and videos, but no ZIP
        const flat = (await pack(entries, by, blobOf, true)).map((f) => new File([f.data], f.name, { type: f.type }))
        if (navigator.canShare?.({ files: flat })) share = flat
      }
      if (live) setReady({ zip: z, share })
    })().catch(() => { if (live) setBad(true) })
    return () => { live = false }
  }, [k, entries, by])

  function download() {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(ready!.zip)
    a.download = ready!.zip.name
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 60_000)
    setSaid(t.exportDone)
  }
  async function send() {
    picking(true) // the e-mail app comes to the front: that is not someone leaving
    if (ready!.share) {
      if (u?.email) await navigator.clipboard?.writeText(u.email).catch(() => {})
      try { await navigator.share({ files: ready!.share, title: SUBJECT, text: BODY }); setSaid('') } catch { picking(false) }
      return
    }
    download()
    setSaid(t.policeAttach)
    location.href = `mailto:${u!.email}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(BODY)}`
  }

  return (
    <section className="card export" aria-label={t.exportTitle}>
      <h2>{t.exportTitle}: {title}</h2>
      <p className="note"><b>{t.evidenceWarnTitle}</b> {t.evidenceWarn}</p>
      <button type="button" className="btn primary" disabled={!ready} onClick={download}><I n="download" />{ready || bad ? t.zipBtn : t.evidenceBusy}</button>
      <label className="field"><span>{t.policeWhich}</span>
        <select value={unit} onChange={(e) => { setUnit(e.target.value); setSaid('') }}><option value="">{t.policePick}</option>{police.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select>
      </label>
      {u && (u.email
        ? <><p>{t.policeMail} <b dir="ltr">{u.email}</b></p><button type="button" className="btn" disabled={!ready} onClick={send}><I n="share" />{t.policeBtn}</button></>
        : <p>{t.policeNoMail}</p>)}
      {u && <a className="btn" href={`tel:${u.phone.replace(/ /g, '')}`}><I n="phone" /><bdi>{u.phone}</bdi></a>}
      <p className="muted">{t.policeHint}</p>
      {said && <p className="ok" role="status">{said}</p>}
      {bad && <p className="err" role="alert">{t.evidenceFail}</p>}
      <button type="button" className="btn" onClick={onClose}>{t.cancel}</button>
    </section>
  )
}
