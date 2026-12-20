import { useEffect, useState } from 'react'
import { hasApi } from './api'
import { backupToCloud, cloudOf, deleteCloud } from './cloud'
import { T, type Lang } from './i18n'
import { I } from './icons'
import * as vault from './vault'

const today = () => new Date().toISOString().slice(0, 10)
const backupName = () => `kuhinja-${today()}.bak` // a dull name: the file may sit in Downloads for a while

/** Decoy PIN, delete PIN and backup. Only the real diary reaches this screen. */
export default function DiarySettings({ k, lang, picking }: { k: CryptoKey; lang: Lang; picking: (on: boolean) => void }) {
  const tx = T[lang]
  const t = tx.d
  const [slots, setSlots] = useState<{ decoy: boolean; panic: boolean } | null>(null)
  const [edit, setEdit] = useState<'decoy' | 'panic' | null>(null)
  const [pin, setPin] = useState('')
  const [pin2, setPin2] = useState('')
  const [err, setErr] = useState('')
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const [canShare] = useState(() => typeof navigator.canShare === 'function' && navigator.canShare({ files: [new File([''], 'x.bak')] }))

  const [shares, setShares] = useState<string[]>([])
  const [copied, setCopied] = useState(-1)
  const [hasCloud, setHasCloud] = useState(false)
  useEffect(() => { vault.slots(k).then(setSlots) }, [k])
  useEffect(() => { cloudOf().then((c) => setHasCloud(!!c)) }, [])

  async function makeCloud() {
    setBusy(true); setErr(''); setMsg('')
    try { setShares(await backupToCloud(k)); setHasCloud(true) } catch { setErr(t.cloudFail) } finally { setBusy(false) }
  }
  async function dropCloud() {
    try { await deleteCloud(); setHasCloud(false); setShares([]); setMsg(t.cloudDeleted) } catch { setErr(t.cloudFail) }
  }
  async function copy(i: number) {
    try { await navigator.clipboard.writeText(shares[i]); setCopied(i) } catch { /* the text can still be selected by hand */ }
  }

  const open = (which: 'decoy' | 'panic') => { setEdit(which); setPin(''); setPin2(''); setErr(''); setMsg('') }

  async function savePin(e: React.FormEvent) {
    e.preventDefault()
    setErr('')
    if (pin.length < 6) return setErr(t.pinShort)
    if (pin !== pin2) return setErr(t.pinMismatch)
    setBusy(true)
    try {
      if (edit === 'decoy') {
        const notes = tx.decoyNotes.map((text, i) => ({ id: crypto.randomUUID(), at: new Date(Date.now() - (i + 2) * 86_400_000).toISOString(), kind: tx.decoyKinds[i % tx.decoyKinds.length], text, photos: [] }))
        await vault.setDecoy(k, pin, notes)
      } else await vault.setPanic(k, pin)
      setSlots(await vault.slots(k))
      setEdit(null)
      setMsg(t.pinSet)
    } catch (x) {
      setErr(x instanceof Error && x.message.includes('decoy PIN first') ? t.needDecoy : t.taken)
    } finally {
      setBusy(false)
      setPin('')
      setPin2('')
    }
  }

  async function removeDecoy() {
    if (!confirm(t.removeAsk)) return
    await vault.removeDecoy(k)
    setSlots(await vault.slots(k))
  }

  async function download() {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(await vault.exportBackup(k))
    a.download = backupName()
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 10_000)
  }

  async function share() {
    const file = new File([await vault.exportBackup(k)], backupName(), { type: 'application/octet-stream' })
    picking(true) // the share sheet must not count as leaving the page
    try { await navigator.share({ files: [file] }) } catch { /* the person closed the share sheet */ } finally { picking(false) }
  }

  const status = (on?: boolean) => <span className="chip">{on ? t.isSet : t.notSet}</span>
  return (
    <div className="diary">

      <section className="card">
        <div className="row"><h3 className="grow">{t.decoy}</h3>{status(slots?.decoy)}</div>
        <p className="muted">{t.decoyHint}</p>
        <div className="row">
          <button type="button" className="btn" onClick={() => open('decoy')}>{t.set}</button>
          {slots?.decoy && <button type="button" className="btn" onClick={removeDecoy}>{t.remove}</button>}
        </div>
      </section>

      <section className="card">
        <div className="row"><h3 className="grow">{t.panic}</h3>{status(slots?.panic)}</div>
        <p className="muted">{t.panicHint}</p>
        {slots?.decoy
          ? <div className="row"><button type="button" className="btn" onClick={() => open('panic')}>{t.set}</button></div>
          : <p className="muted">{t.needDecoy}</p>}
      </section>

      {edit && (
        <form className="card" onSubmit={savePin}>
          <h3>{edit === 'decoy' ? t.decoy : t.panic}</h3>
          <label className="field"><span>{t.newPin}</span><input type="password" autoComplete="off" value={pin} onChange={(e) => setPin(e.target.value)} /></label>
          <label className="field"><span>{t.pin2}</span><input type="password" autoComplete="off" value={pin2} onChange={(e) => setPin2(e.target.value)} /></label>
          {err && <p className="err" role="alert">{err}</p>}
          <div className="row">
            <button type="button" className="btn grow" onClick={() => setEdit(null)}>{t.cancel}</button>
            <button className="btn primary grow" disabled={busy || !pin}>{busy ? t.saving : t.save}</button>
          </div>
        </form>
      )}
      {msg && <p className="ok" role="status">{msg}</p>}

      <section className="card">
        <h3>{t.backup}</h3>
        <p className="muted">{t.backupHint}</p>
        <div className="row">
          <button type="button" className="btn" onClick={download}><I n="download" />{t.exportBtn}</button>
          {canShare && <button type="button" className="btn" onClick={share}><I n="share" />{t.shareBtn}</button>}
        </div>
      </section>

      {hasApi && (
        <section className="card">
          <h3>{t.cloud}</h3>
          <p className="muted">{t.cloudHint}</p>
          <div className="row">
            <button type="button" className="btn" disabled={busy} onClick={makeCloud}>{busy ? t.working : t.cloudMake}</button>
            {hasCloud && <button type="button" className="btn small" onClick={dropCloud}>{t.cloudDelete}</button>}
          </div>
          {!!shares.length && (
            <>
              <h3>{t.cloudShares}</h3>
              <p className="muted">{t.cloudSharesHint}</p>
              <ul className="shares">
                {shares.map((s, i) => (
                  <li key={s}>
                    <code data-share>{s}</code>
                    <button type="button" className="btn small" onClick={() => copy(i)}>{copied === i ? t.cloudCopied : t.cloudCopy}</button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}
    </div>
  )
}
