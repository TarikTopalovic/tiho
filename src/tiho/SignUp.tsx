// The first thing behind the door: a page that anyone looking over a shoulder takes for this site's own newsletter sign-up.
// What is typed here goes to the team (server/reports.ts), who read it in the admin pages and can send the police to the
// address. Nothing is kept on the device: leaving the page forgets it all.
import { useEffect, useRef, useState } from 'react'
import { api, ApiError, post } from './api'
import { coverClass, coverId, part, photo } from './dress'
import type { Lang, Text } from './i18n'
import { LANGS } from './i18n'
import { I } from './icons'

// What this cover would offer, in the cover's own language; the other languages say "free newsletter".
const OFFER: Record<string, string> = {
  pizza: '10% popusta na prvu narudžbu', boutique: '10% popusta na prvu kupovinu', recipe: 'Novi recepti svakog petka',
  weather: 'Upozorenja za tvoje mjesto', wordsearch: 'Nova osmosmjerka svake sedmice', football: 'Vijesti o tvom klubu',
  reading: 'Nove lektire svakog mjeseca', calendar: 'Praznici i neradni dani na vrijeme', sudoku: 'Novi sudoku svako jutro', calculator: 'Novi kalkulatori na tvoj mail',
  knitting: 'Novi uzorci svake sedmice', household: 'Savjeti za dom svake sedmice', textiles: '10% popusta na prvu narudžbu', tailor: '10% popusta na prvu prepravku',
  salon: '10% popusta na prvi termin', cakes: '10% popusta na prvu tortu', florist: '10% popusta na prvi buket', toys: '10% popusta na prvu kupovinu',
  garden: 'Sezonski savjeti za vrt', travel: 'Novi izleti svakog petka',
  kuhar: 'Nove ideje za obrok svake sedmice', arena: 'Sportske vijesti svakog jutra', cosak: '10% popusta na prvu narudžbu', nana: 'Novi recepti svakog petka', ena: '10% popusta na prvu kupovinu',
}
const MAX_PHOTOS = 3, SIDE = 1600, MAX_BYTES = 1_400_000

/** A new JPEG drawn from the picture: smaller, and without the place, time and phone model a camera writes into the file. */
async function jpeg(file: File): Promise<string> {
  const img = await createImageBitmap(file)
  for (let side = SIDE, q = 0.82; ; side *= 0.75, q -= 0.08) {
    const k = Math.min(1, side / Math.max(img.width, img.height))
    const c = document.createElement('canvas')
    c.width = Math.round(img.width * k); c.height = Math.round(img.height * k)
    c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
    const url = c.toDataURL('image/jpeg', q)
    if (url.length * 0.75 < MAX_BYTES || side < 500) return url
  }
}

type Place = { lat: number; lon: number; accuracy: number }
type P = { t: Text; lang: Lang; setLang: (l: Lang) => void; title: React.Ref<HTMLHeadingElement>; veiled: boolean; onExit: () => void; onAccount: () => void; picking: (on: boolean) => void }

export default function SignUp({ t: all, lang, setLang, title, veiled, onExit, onAccount, picking }: P) {
  const t = all.signup
  const [look] = useState(() => ({ id: coverId(), cls: coverClass(), head: part('.cv-strip, [data-dress=strip]', '.cv-head, [data-dress=head]'), foot: part('.cv-foot-cols', '.cv-foot-end'), own: part('[data-dress=foot]'), photo: photo() }))
  const [f, setF] = useState({ name: '', contact: '', how: 'message', place: '', text: '', urgency: 'today' })
  const [at, setAt] = useState<Place | 'busy' | 'failed' | null>(null)
  const [photos, setPhotos] = useState<string[]>([])
  const [err, setErr] = useState('')
  const [state, setState] = useState<'form' | 'busy' | 'sent'>('form')
  const [seen, setSeen] = useState(false) // someone has the panel open: never promise that when nobody has
  const live = useRef(true)
  const said = useRef<HTMLHeadingElement>(null)
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((o) => ({ ...o, [k]: e.target.value }))

  function locate() {
    if (!navigator.geolocation) return setAt('failed')
    setAt('busy')
    // The browser's own question takes the focus: that is not someone leaving. Once allowed there is no question, and the
    // search (up to 15 s) must not keep the page open when someone switches away.
    picking(true)
    navigator.permissions?.query({ name: 'geolocation' }).then((s) => {
      const allowed = () => { if (s.state === 'granted') picking(false) }
      s.onchange = allowed; allowed()
    }, () => {})
    const done = (v: Place | 'failed') => { picking(false); if (live.current) setAt(v) }
    navigator.geolocation.getCurrentPosition((p) => done({ lat: p.coords.latitude, lon: p.coords.longitude, accuracy: p.coords.accuracy }), () => done('failed'), { enableHighAccuracy: true, timeout: 15_000, maximumAge: 60_000 })
  }
  // Someone who already lets this site know where they are does not have to press anything: it shows, and can be removed.
  const start = useRef(locate)
  useEffect(() => {
    live.current = true
    navigator.permissions?.query({ name: 'geolocation' }).then((s) => { if (s.state === 'granted' && live.current) start.current() }, () => {})
    return () => { live.current = false }
  }, [])
  useEffect(() => { if (state === 'sent') { scrollTo(0, 0); said.current?.focus() } }, [state])

  async function addPhotos(files: FileList | null) {
    picking(false)
    setErr('')
    for (const file of [...(files ?? [])].slice(0, MAX_PHOTOS - photos.length)) {
      try { const url = await jpeg(file); setPhotos((p) => [...p, url].slice(0, MAX_PHOTOS)) } catch { setErr(t.photoBad) }
    }
  }
  async function send(e: React.FormEvent) {
    e.preventDefault()
    const pos = at && typeof at === 'object' ? at : null
    if (!f.text.trim() && !f.place.trim() && !f.contact.trim() && !pos && !photos.length) return setErr(t.empty)
    setErr(''); setState('busy')
    try {
      const r = await api<{ seen: boolean }>('/api/signup', post({ ...f, ...pos, photos: photos.map((u) => u.slice(u.indexOf(',') + 1)) }))
      setSeen(r.seen); setState('sent')
    } catch (x) { setState('form'); setErr(x instanceof ApiError && x.status === 429 ? t.many : t.fail) }
  }
  // The header and footer are the cover's own: a link leaves for the cover's page, anything else puts the cover back.
  const outside = (e: React.MouseEvent) => { const el = (e.target as Element).closest('a, button, input, select, summary'); if (el && !el.matches('a[href]')) { e.preventDefault(); onExit() } }

  const choice = (k: 'how' | 'urgency', legend: string, options: [string, string][]) => (
    <fieldset className="su-choice">
      <legend>{legend}</legend>
      <div>{options.map(([v, label]) => <label key={v} className={f[k] === v ? 'on' : ''}><input type="radio" name={k} value={v} checked={f[k] === v} onChange={set(k)} />{label}</label>)}</div>
    </fieldset>
  )

  return (
    <div className={`${look.cls} su${veiled ? ' su-veiled' : ''}`}>
      <div style={{ display: 'contents' }} onClickCapture={outside} dangerouslySetInnerHTML={{ __html: look.head }} />
      <main className="cv-main">
        <section className={look.photo ? 'su-card' : 'su-card plain'} lang={lang} dir={LANGS.find((l) => l.id === lang)!.rtl ? 'rtl' : 'ltr'}>
          {look.photo && <img className="su-photo" src={look.photo} alt="" />}
          <button type="button" className="su-x" aria-label={all.ui.exit} onClick={onExit}><I n="close" /></button>
          {state === 'sent' ? (
            <div className="su-form">
              <h1 ref={said} tabIndex={-1}>{t.sentTitle}</h1>
              <p>{seen ? t.seen : t.unseen} {f.how === 'none' || !f.contact.trim() ? t.sentQuiet : t.sent}</p>
              <p>{t.urgent}</p>
              <button type="button" className="cv-cta" onClick={onExit}>{t.back}</button>
              <button type="button" className="su-link" onClick={onAccount}>{t.more}</button>
            </div>
          ) : (
            <form className="su-form" onSubmit={send} aria-label={t.title}>
              <h1 ref={title} tabIndex={-1}>{(lang === 'bs' && OFFER[look.id]) || t.title}</h1>
              <p className="su-lead">{t.lead}</p>
              <div className="su-two">
                <label>{t.name}<input value={f.name} onChange={set('name')} placeholder={t.nameHint} maxLength={80} autoComplete="off" /></label>
                <label>{t.contact}<input value={f.contact} onChange={set('contact')} maxLength={120} autoComplete="off" /></label>
              </div>
              {choice('how', t.how, [['message', t.message], ['call', t.call], ['none', t.none]])}
              <label>{t.place}<input value={f.place} onChange={set('place')} placeholder={t.placeHint} maxLength={200} autoComplete="off" /></label>
              <div className="su-loc">
                {at && typeof at === 'object'
                  ? <><span role="status"><I n="pin" />{t.located} <bdi>(±{Math.round(at.accuracy)} m)</bdi></span><button type="button" className="su-link" onClick={() => setAt(null)}>{t.remove}</button></>
                  : <button type="button" className="su-btn" disabled={at === 'busy'} onClick={locate}><I n="pin" />{at === 'busy' ? t.locating : t.locate}</button>}
              </div>
              <p className="su-small" role="status">{at === 'failed' ? t.locateFail : t.placeWhy}</p>
              <label>{t.need}<textarea rows={3} value={f.text} onChange={set('text')} placeholder={t.needHint} maxLength={4000} /></label>
              {choice('urgency', t.when, [['now', t.now], ['today', t.today], ['later', t.later]])}
              {f.urgency === 'now' && <p className="su-small">{t.nowHint}</p>}
              {!!photos.length && <ul className="su-photos">{photos.map((u, n) => <li key={u}><img src={u} alt="" /><button type="button" aria-label={`${t.remove} ${n + 1}`} onClick={() => setPhotos((p) => p.filter((x) => x !== u))}><I n="close" size={16} /></button></li>)}</ul>}
              {photos.length < MAX_PHOTOS && <label className="su-btn">
                <I n="image" />{t.photo}
                <input type="file" accept="image/*" multiple onClick={() => picking(true)} onChange={(e) => { addPhotos(e.target.files); e.target.value = '' }} />
              </label>}
              {err && <p className="su-err" role="alert">{err}</p>}
              <button className="cv-cta" disabled={state === 'busy'}>{state === 'busy' ? t.sending : t.send}</button>
              <div className="su-end">
                <button type="button" className="su-link" onClick={onAccount}>{t.account}</button>
                <label className="su-lang"><I n="globe" /><span className="su-sr">{all.ui.lang}</span><select value={lang} onChange={(e) => setLang(e.target.value as Lang)}>{LANGS.map((l) => <option key={l.id} value={l.id} lang={l.id}>{l.label}</option>)}</select></label>
              </div>
            </form>
          )}
        </section>
      </main>
      {look.own // a shell cover's footer comes whole; src/Cover.tsx's only its columns, inside its own footer
        ? <div style={{ display: 'contents' }} onClickCapture={outside} dangerouslySetInnerHTML={{ __html: look.own }} />
        : <footer className="cv-foot" onClickCapture={outside} dangerouslySetInnerHTML={{ __html: look.foot }} />}
    </div>
  )
}
