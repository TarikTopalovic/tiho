import { useEffect, useRef, useState } from 'react'
import { hasApi } from './api'
import { recoverFromCloud } from './cloud'
import Export from './Export'
import { stampEntry } from './stamp'
import { fmtDate, T, type Lang, type Screen, type Text } from './i18n'
import { I } from './icons'
import { group, type By } from './period'
import * as vault from './vault'
import type { Entry, Media } from './vault'

const nowLocal = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 16) }
const canRecord = typeof MediaRecorder !== 'undefined'

/** A photo, video or voice note, decrypted only while it is on screen. */
export function MediaView({ k, m, big }: { k: CryptoKey; m: Media; big?: boolean }) {
  const [url, setUrl] = useState('')
  useEffect(() => {
    let u = ''
    let live = true
    vault.blob(k, m).then((b) => { if (live) setUrl((u = URL.createObjectURL(b))) })
    return () => { live = false; URL.revokeObjectURL(u) } // decrypted bytes never outlive the view
  }, [k, m])
  if (m.type.startsWith('audio/')) return url ? <audio className="audio" controls src={url} /> : <span className="audio" />
  if (m.type.startsWith('video/')) return url ? <video className="video" controls playsInline src={url} /> : <span className="video" />
  return url ? <img className={big ? 'photo big' : 'photo'} src={url} alt={m.name} /> : <span className={big ? 'photo big' : 'photo'} />
}

/** Records a voice note with the microphone. The recording stays in memory until the entry is saved (encrypted). */
function Recorder({ t, onDone }: { t: Text['d']; onDone: (b: Blob) => void }) {
  const [rec, setRec] = useState<MediaRecorder | null>(null)
  const [secs, setSecs] = useState(0)
  const [err, setErr] = useState('')
  const mounted = useRef(false)
  const stream = useRef<MediaStream | null>(null)
  // On exit the microphone goes off, even if the browser was still asking for permission when the person left.
  useEffect(() => {
    mounted.current = true
    return () => { mounted.current = false; for (const track of stream.current?.getTracks() ?? []) track.stop() }
  }, [])
  useEffect(() => {
    if (!rec) return
    const started = Date.now()
    // Speaking is not leaving: each tick also restarts the idle timer (Tiho.tsx), which would throw the recording away.
    // ponytail: no longest recording; add one if a forgotten recording holding the help open becomes a problem.
    const id = setInterval(() => { setSecs(Math.floor((Date.now() - started) / 1000)); dispatchEvent(new Event('busy')) }, 500)
    return () => { clearInterval(id); if (rec.state === 'recording') rec.stop() } // leaving the form stops the microphone
  }, [rec])
  async function start() {
    setErr('')
    let s: MediaStream
    try { s = await navigator.mediaDevices.getUserMedia({ audio: true }) } catch { setErr(t.micDenied); return }
    if (!mounted.current) { for (const track of s.getTracks()) track.stop(); return } // left while the browser asked
    stream.current = s
    const r = new MediaRecorder(s)
    const chunks: Blob[] = []
    r.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data) }
    r.onstop = () => {
      for (const track of s.getTracks()) track.stop()
      stream.current = null
      setRec(null)
      setSecs(0)
      onDone(new Blob(chunks, { type: r.mimeType || 'audio/webm' }))
    }
    r.start()
    setRec(r)
  }
  return (
    <>
      {rec
        ? <button type="button" className="btn danger" onClick={() => rec.stop()}><I n="mic" />{t.stop} · {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, '0')}</button>
        : <button type="button" className="btn" onClick={start}><I n="mic" />{t.record}</button>}
      {rec && <span className="sr" role="status">{t.recording}</span>}
      {err && <p className="err" role="alert">{err}</p>}
    </>
  )
}

type Form = { at: string; max: string; kind: number; text: string; files: Blob[] }
type Props = { lang: Lang; k: CryptoKey | null; setK: (k: CryptoKey | null) => void; picking: (on: boolean) => void; go: (s: Screen) => void }

export default function Diary({ lang, k, setK, picking, go }: Props) {
  const tx = T[lang]
  const t = tx.d
  const decoy = !!k && vault.isDecoy(k) // the decoy looks like a plain notes app: no abuse kinds, no statement
  const kinds = decoy ? tx.decoyKinds : tx.kinds
  const [has, setHas] = useState<boolean | null>(null)
  const [pin, setPin] = useState('')
  const [pin2, setPin2] = useState('')
  const [err, setErr] = useState('')
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState('')
  const [entries, setEntries] = useState<Entry[]>([])
  const [form, setForm] = useState<Form | null>(null)
  const [shares, setShares] = useState('')
  const [by, setBy] = useState<By>('day')
  const [out, setOut] = useState<{ title: string; entries: Entry[] } | null>(null) // what is being exported

  useEffect(() => { vault.exists().then(setHas) }, [])
  useEffect(() => {
    if (!k) return
    let live = true // a lock while the list is still decrypting must not bring the entries back
    vault.list(k).then((es) => { if (live) setEntries(es) })
    return () => { live = false }
  }, [k])

  const lock = () => { setEntries([]); setForm(null); setOut(null); setK(null) }

  async function enter(e: React.FormEvent) {
    e.preventDefault()
    setErr('')
    setMsg('')
    if (!has) {
      if (pin.length < 6) return setErr(t.pinShort)
      if (pin !== pin2) return setErr(t.pinMismatch)
    }
    setBusy(t.working)
    const key = await vault.unlock(pin, !has).catch(() => null)
    setBusy('')
    setPin('')
    setPin2('')
    if (!key) return setErr(t.wrong)
    setHas(true)
    setK(key)
  }

  async function forgot() {
    if (!confirm(t.forgotAsk)) return
    await vault.reset()
    setHas(false)
    setErr('')
  }

  async function restore(f: File) {
    if (!confirm(t.restoreAsk)) return
    try {
      await vault.importBackup(f)
      setHas(true)
      setErr('')
      setMsg(t.restored)
    } catch { setErr(t.restoreBad) }
  }

  async function restoreCloud(e: React.FormEvent) {
    e.preventDefault()
    if (!confirm(t.restoreAsk)) return
    setErr('')
    setBusy(t.working)
    try {
      await recoverFromCloud(shares.split(/\s+/).filter(Boolean))
      setHas(true)
      setShares('')
      setMsg(t.cloudOk)
    } catch (x) {
      setMsg('')
      setErr(x instanceof Error && /share|backups/.test(x.message) ? t.cloudBad : x instanceof Error && x.name === 'OperationError' ? t.cloudBad : t.cloudFail)
    } finally { setBusy('') }
  }

  async function save(e: React.FormEvent) {
    e.preventDefault()
    if (!k || !form || !form.text.trim()) return
    setBusy(t.saving)
    try {
      const en: Entry = { id: crypto.randomUUID(), at: new Date(form.at).toISOString(), kind: kinds[form.kind], text: form.text.trim(), photos: [] }
      await vault.save(k, en, form.files)
      // With a server, the entry's hash gets an independent time-stamp (the real diary only; a failure just means no stamp).
      if (!decoy && hasApi) { await stampEntry(en); if (en.stamp) await vault.save(k, en) }
      setForm(null)
      setOut(null) // an open export holds the list from before this entry
      setEntries(await vault.list(k))
    } catch (x) { setErr(String(x)) } finally { setBusy('') }
  }

  async function drop(en: Entry) {
    if (!k || !confirm(t.delAsk)) return
    await vault.remove(en)
    setOut(null)
    setEntries(await vault.list(k))
  }

  async function wipe() {
    if (!k || !confirm(t.wipeAsk)) return
    await vault.wipe(k)
    lock()
    setHas(await vault.exists())
  }

  const addFiles = (list: FileList | null) => {
    if (!form || !list?.length) return
    const ok = [...list].filter((f) => f.size <= vault.MAX_FILE)
    setErr(ok.length < list.length ? t.tooBig : '')
    setForm({ ...form, files: [...form.files, ...ok] })
  }

  if (has === null) return null

  if (!k) return (
    <div className="diary">
      <form className="card narrow" onSubmit={enter}>
        <h2>{has ? t.unlock : t.create}</h2>
        {!has && <p className="muted">{t.createHint}</p>}
        <label className="field"><span>{has ? 'PIN' : t.pin}</span>
          <input type="password" autoComplete="off" value={pin} onChange={(e) => setPin(e.target.value)} />
        </label>
        {!has && <label className="field"><span>{t.pin2}</span>
          <input type="password" autoComplete="off" value={pin2} onChange={(e) => setPin2(e.target.value)} />
        </label>}
        {err && <p className="err" role="alert">{err}</p>}
        {msg && <p className="ok" role="status">{msg}</p>}
        <button className="btn primary" disabled={!!busy || !pin}>{busy || (has ? t.open : t.make)}</button>
      </form>
      <div className="row narrow">
        <label className="btn small file grow">{t.restore}
          <input type="file" onClick={() => picking(true)} onChange={(e) => { picking(false); const f = e.target.files?.[0]; e.target.value = ''; if (f) restore(f) }} />
        </label>
        {has && <button type="button" className="btn small grow" onClick={forgot}>{t.forgot}</button>}
      </div>
      {hasApi && (
        <details className="card narrow">
          <summary>{t.cloudRecover}</summary>
          <form onSubmit={restoreCloud}>
            <p className="muted">{t.cloudRecoverHint}</p>
            <label className="field"><span>{t.cloudPaste}</span><textarea rows={3} value={shares} autoComplete="off" spellCheck={false} onChange={(e) => setShares(e.target.value)} /></label>
            <button className="btn" disabled={!!busy || !shares.trim()}>{t.cloudGo}</button>
          </form>
        </details>
      )}
    </div>
  )


  const n = (type: string) => form?.files.filter((f) => f.type.startsWith(type)).length ?? 0
  return (
    <div className="diary">
      <div className="row">
        <h2 className="grow">{decoy ? t.notesTitle : t.title} <span className="muted">· {t.count}: {entries.length}</span></h2>
        <button type="button" className="btn" onClick={lock}><I n="lock" />{t.lock}</button>
      </div>

      {form ? (
        <form className="card" onSubmit={save}>
          <h2>{t.newEntry}</h2>
          <div className="pair">
            <label className="field"><span>{t.when}</span>
              <input type="datetime-local" value={form.at} max={form.max} onChange={(e) => setForm({ ...form, at: e.target.value })} required />
            </label>
            <label className="field"><span>{t.kind}</span>
              <select value={form.kind} onChange={(e) => setForm({ ...form, kind: +e.target.value })}>{kinds.map((x, i) => <option key={x} value={i}>{x}</option>)}</select>
            </label>
          </div>
          <label className="field"><span>{t.what}</span>
            <textarea rows={6} value={form.text} placeholder={t.whatHint} onChange={(e) => setForm({ ...form, text: e.target.value })} required />
          </label>
          <div className="media">
            <label className="btn file"><I n="camera" />{t.takePhoto}
              <input type="file" accept="image/*" capture="environment" onClick={() => picking(true)} onChange={(e) => { picking(false); addFiles(e.target.files); e.target.value = '' }} />
            </label>
            <label className="btn file"><I n="video" />{t.takeVideo}
              <input type="file" accept="video/*" capture="environment" onClick={() => picking(true)} onChange={(e) => { picking(false); addFiles(e.target.files); e.target.value = '' }} />
            </label>
            <label className="btn file"><I n="image" />{t.addPhotos}
              <input type="file" accept="image/*,video/*" multiple onClick={() => picking(true)} onChange={(e) => { picking(false); addFiles(e.target.files); e.target.value = '' }} />
            </label>
            {canRecord && <Recorder t={t} onDone={(b) => setForm((f) => (f ? { ...f, files: [...f.files, b] } : f))} />}
          </div>
          {!!form.files.length && <p className="muted" role="status">{n('image/')} × {t.photoNote} · {n('video/')} × {t.videoNote} · {n('audio/')} × {t.audioNote}</p>}
          <p className="muted">{t.photoHint}</p>
          {canRecord && !decoy && <p className="muted">{t.recordHint}</p>}
          {err && <p className="err" role="alert">{err}</p>}
          <div className="row">
            <button type="button" className="btn grow" onClick={() => setForm(null)}>{t.cancel}</button>
            <button className="btn primary grow" disabled={!!busy}>{busy || t.save}</button>
          </div>
        </form>
      ) : (
        <div className="row wide">
          <button type="button" className="btn primary grow" onClick={() => { const now = nowLocal(); setForm({ at: now, max: now, kind: 0, text: '', files: [] }) }}><I n="plus" />{t.newEntry}</button>
          {!decoy && <button type="button" className="btn grow" disabled={!entries.length} onClick={() => go('statement')}><I n="doc" />{t.statement}</button>}
        </div>
      )}

      {!entries.length && !form && <p className="muted center">{t.empty}</p>}
      {!!entries.length && !form && (
        <div className="row wide">
          <fieldset className="seg grow"><legend className="sr">{t.sortBy}</legend>{([['day', t.byDay], ['week', t.byWeek], ['month', t.byMonth]] as const).map(([v, name]) => <label key={v} className={by === v ? 'on' : ''}><input type="radio" name="by" checked={by === v} onChange={() => { setBy(v); setOut(null) }} />{name}</label>)}</fieldset>
          {!decoy && <button type="button" className="btn grow" onClick={() => setOut({ title: t.exportEverything, entries })}><I n="download" />{t.exportAll}</button>}
        </div>
      )}
      {k && out && !form && <Export key={out.title} k={k} lang={lang} title={out.title} entries={out.entries} by={by} picking={picking} onClose={() => setOut(null)} />}
      {group(entries, by, lang).map((p) => (
      <section key={p.key} className="period">
      <div className="row">
        <h3 className="grow">{p.label} <span className="muted">· {t.count}: {p.entries.length}</span></h3>
        {!decoy && !form && <button type="button" className="btn small" aria-label={t.exportOne + ': ' + p.label} onClick={() => { setOut({ title: p.label, entries: p.entries }); scrollTo(0, 0) }}><I n="download" size={16} />{t.exportOne}</button>}
      </div>
      <ul className="entries">
        {p.entries.map((en) => (
          <li key={en.id} className="card">
            <div className="row">
              <span className="grow"><b>{fmtDate(en.at)}</b> <span className="chip">{en.kind}</span></span>
              <button type="button" className="btn small" onClick={() => drop(en)}>{t.del}</button>
            </div>
            <p className="entry-text">{en.text}</p>
            {en.stamp && <p className="small">✓ {t.stamp}: {en.stamp.tsa}, {fmtDate(en.stamp.time)}</p>}
            {!!en.photos.length && <div className="photos">{en.photos.map((m) => <MediaView key={m.id} k={k} m={m} />)}</div>}
            {en.video?.map((m) => <MediaView key={m.id} k={k} m={m} />)}
            {en.audio?.map((m) => <MediaView key={m.id} k={k} m={m} />)}
          </li>
        ))}
      </ul>
      </section>
      ))}

      {!decoy && !form && (
        <>
          <details className="card tips">
            <summary>{t.tipsTitle}</summary>
            <ul className="bullets">{tx.tips.map((x) => <li key={x}>{x}</li>)}</ul>
          </details>
          <ul className="items">
            <li>
              <button type="button" className="item" onClick={() => go('settings')}>
                <I n="shield" />
                <span className="item-text"><b>{t.settings}</b><span>{t.decoy} · {t.panic} · {t.backup}</span></span>
                <I n="chevron" flip />
              </button>
            </li>
          </ul>
        </>
      )}
      {!form && <button type="button" className="danger-text" onClick={wipe}>{t.wipe}</button>}
    </div>
  )
}
