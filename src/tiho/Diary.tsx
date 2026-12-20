import { useEffect, useState } from 'react'
import { T, type Lang } from './i18n'
import * as vault from './vault'
import type { Entry, Media } from './vault'

const nowLocal = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 16) }
const p2 = (n: number) => String(n).padStart(2, '0')
const fmt = (at: string) => { const d = new Date(at); return `${p2(d.getDate())}.${p2(d.getMonth() + 1)}.${d.getFullYear()}. ${p2(d.getHours())}:${p2(d.getMinutes())}` }

function Photo({ k, p, big }: { k: CryptoKey; p: Media; big?: boolean }) {
  const [url, setUrl] = useState('')
  useEffect(() => {
    let u = ''
    vault.blob(k, p).then((b) => setUrl((u = URL.createObjectURL(b))))
    return () => URL.revokeObjectURL(u) // decrypted pixels never outlive the view
  }, [k, p])
  return url ? <img className={big ? 'photo big' : 'photo'} src={url} alt={p.name} /> : <span className={big ? 'photo big' : 'photo'} />
}

type Props = { lang: Lang; k: CryptoKey | null; setK: (k: CryptoKey | null) => void; picking: (on: boolean) => void }

export default function Diary({ lang, k, setK, picking }: Props) {
  const t = T[lang].d, kinds = T[lang].kinds
  const [has, setHas] = useState<boolean | null>(null)
  const [pin, setPin] = useState(''), [pin2, setPin2] = useState('')
  const [err, setErr] = useState(''), [busy, setBusy] = useState('')
  const [entries, setEntries] = useState<Entry[]>([])
  const [form, setForm] = useState<{ at: string; max: string; kind: number; text: string; files: File[] } | null>(null)
  const [report, setReport] = useState<string | null>(null) // when the report was opened

  useEffect(() => { vault.exists().then(setHas) }, [])
  useEffect(() => {
    if (!k) return
    let live = true // a lock while the list is still decrypting must not bring the entries back
    vault.list(k).then((es) => { if (live) setEntries(es) })
    return () => { live = false }
  }, [k])

  async function enter(e: React.FormEvent) {
    e.preventDefault(); setErr('')
    if (!has) {
      if (pin.length < 6) return setErr(t.pinShort)
      if (pin !== pin2) return setErr(t.pinMismatch)
    }
    setBusy(t.working)
    const key = await vault.unlock(pin, !has).catch(() => null)
    setBusy(''); setPin(''); setPin2('')
    if (!key) return setErr(t.wrong)
    setHas(true); setK(key)
  }

  async function save(e: React.FormEvent) {
    e.preventDefault()
    if (!k || !form || !form.text.trim()) return
    setBusy(t.saving)
    try {
      await vault.save(k, { id: crypto.randomUUID(), at: new Date(form.at).toISOString(), kind: kinds[form.kind], text: form.text.trim(), photos: [] }, form.files)
      setForm(null); setEntries(await vault.list(k))
    } catch (x) { setErr(String(x)) } finally { setBusy('') }
  }

  async function drop(en: Entry) {
    if (!k || !confirm(t.delAsk)) return
    await vault.remove(en); setEntries(await vault.list(k))
  }

  async function wipe() {
    if (!confirm(t.wipeAsk)) return
    if (!k) return
    await vault.wipe(k); setEntries([]); setK(null); setHas(await vault.exists())
  }

  if (has === null) return null

  if (!k) return (
    <form className="card narrow" onSubmit={enter}>
      <h2>{has ? t.unlock : t.create}</h2>
      {!has && <p className="muted">{t.createHint}</p>}
      <label className="field"><span>{has ? 'PIN' : t.pin}</span>
        <input type="password" inputMode="text" autoComplete="off" value={pin} onChange={(e) => setPin(e.target.value)} autoFocus />
      </label>
      {!has && <label className="field"><span>{t.pin2}</span>
        <input type="password" autoComplete="off" value={pin2} onChange={(e) => setPin2(e.target.value)} />
      </label>}
      {err && <p className="err" role="alert">{err}</p>}
      <button className="btn primary" disabled={!!busy || !pin}>{busy || (has ? t.open : t.make)}</button>
    </form>
  )

  if (report) return (
    <div className="report">
      <div className="report-bar no-print">
        <button className="btn" onClick={() => setReport(null)}>{t.cancel}</button>
        <button className="btn primary" onClick={() => print()}>PDF / Print</button>
      </div>
      <h1>{t.reportTitle}</h1>
      <p className="muted">{fmt(report)} · {entries.length} {t.count}</p>
      {[...entries].reverse().map((en) => (
        <article key={en.id} className="report-entry">
          <h3>{fmt(en.at)} · {en.kind}</h3>
          <p>{en.text}</p>
          {en.photos.map((p) => <Photo key={p.id} k={k} p={p} big />)}
        </article>
      ))}
    </div>
  )

  return (
    <div className="diary">
      <div className="row">
        <h2 className="grow">{t.title} <span className="muted">· {entries.length} {t.count}</span></h2>
        <button className="btn" onClick={() => { setEntries([]); setK(null) }}>{t.lock}</button>
      </div>

      {form ? (
        <form className="card" onSubmit={save}>
          <h2>{t.newEntry}</h2>
          <div className="pair">
            <label className="field"><span>{t.when}</span>
              <input type="datetime-local" value={form.at} max={form.max} onChange={(e) => setForm({ ...form, at: e.target.value })} required />
            </label>
            <label className="field"><span>{t.kind}</span>
              <select value={form.kind} onChange={(e) => setForm({ ...form, kind: +e.target.value })}>{kinds.map((n, i) => <option key={n} value={i}>{n}</option>)}</select>
            </label>
          </div>
          <label className="field"><span>{t.what}</span>
            <textarea rows={6} value={form.text} placeholder={t.whatHint} onChange={(e) => setForm({ ...form, text: e.target.value })} required />
          </label>
          <label className="btn file">
            {t.addPhotos}{form.files.length ? ` (${form.files.length})` : ''}
            <input type="file" accept="image/*" multiple onClick={() => picking(true)}
              onChange={(e) => { picking(false); setForm({ ...form, files: [...form.files, ...(e.target.files ?? [])] }) }} />
          </label>
          {err && <p className="err" role="alert">{err}</p>}
          <div className="row">
            <button type="button" className="btn grow" onClick={() => setForm(null)}>{t.cancel}</button>
            <button className="btn primary grow" disabled={!!busy}>{busy || t.save}</button>
          </div>
        </form>
      ) : (
        <div className="row">
          <button className="btn primary grow" onClick={() => { const now = nowLocal(); setForm({ at: now, max: now, kind: 0, text: '', files: [] }) }}>+ {t.newEntry}</button>
          <button className="btn grow" disabled={!entries.length} onClick={() => setReport(new Date().toISOString())}>{t.report}</button>
        </div>
      )}

      {!entries.length && !form && <p className="muted center">{t.empty}</p>}
      <ul className="entries">
        {entries.map((en) => (
          <li key={en.id} className="card">
            <div className="row">
              <span className="grow"><b>{fmt(en.at)}</b> <span className="chip">{en.kind}</span></span>
              <button className="btn small" onClick={() => drop(en)}>{t.del}</button>
            </div>
            <p className="entry-text">{en.text}</p>
            {!!en.photos.length && <div className="photos">{en.photos.map((p) => <Photo key={p.id} k={k} p={p} />)}</div>}
          </li>
        ))}
      </ul>
      {!form && <button className="btn danger-text" onClick={wipe}>{t.wipe}</button>}
    </div>
  )
}
