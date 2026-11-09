import { useCallback, useEffect, useRef, useState } from 'react'
import Cover from './Cover'
import Diary from './Diary'
import Help from './Help'
import { pickCover } from './covers'
import { LANGS, T, type Lang } from './i18n'

const IDLE_MS = 5 * 60_000

export default function App() {
  const [cover, setCover] = useState(() => pickCover(location.hash))
  const [view, setView] = useState<'cover' | 'help' | 'diary'>('cover')
  const [lang, setLang] = useState<Lang>('bs') // memory only: nothing on the device says a language was picked
  const [key, setKey] = useState<CryptoKey | null>(null)
  const picking = useRef(false)

  // The tab icon always belongs to the cover (the cover sets the title), also while the help is open.
  useEffect(() => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><text y="52" font-size="52">${cover.icon}</text></svg>`
    document.querySelector<HTMLLinkElement>('link[rel=icon]')!.href = 'data:image/svg+xml,' + encodeURIComponent(svg)
  }, [cover])

  const exit = useCallback(() => {
    setKey(null) // drops the diary key: the diary needs the PIN again
    setView('cover')
    setCover(pickCover())
    history.replaceState(null, '', '/')
    scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (view === 'cover') return
    let idle = setTimeout(exit, IDLE_MS)
    const poke = () => { clearTimeout(idle); idle = setTimeout(exit, IDLE_MS) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') exit(); else poke() }
    // Switching apps or tabs hides everything, except while the photo picker / camera is open.
    const onHide = () => { if (!document.hidden) picking.current = false; else if (!picking.current) exit() }
    const onFocus = () => { picking.current = false }
    addEventListener('popstate', exit) // the Back button also hides everything
    addEventListener('keydown', onKey); addEventListener('pointerdown', poke)
    document.addEventListener('visibilitychange', onHide); addEventListener('focus', onFocus)
    return () => {
      removeEventListener('focus', onFocus); removeEventListener('popstate', exit)
      clearTimeout(idle); removeEventListener('keydown', onKey); removeEventListener('pointerdown', poke)
      document.removeEventListener('visibilitychange', onHide)
    }
  }, [view, exit])

  if (view === 'cover') return <Cover key={cover.id} c={cover} onSecret={() => { setView('help'); scrollTo(0, 0) }} />

  const t = T[lang]
  return (
    <div className="tiho" dir={lang === 'ar' ? 'rtl' : 'ltr'} lang={lang}>
      <header className="t-head">
        <div className="t-top">
          <span className="t-logo">Tiho</span>
          <div className="seg" role="group" aria-label="Jezik">
            {LANGS.map((l) => <button key={l.id} className={l.id === lang ? 'on' : ''} onClick={() => setLang(l.id)}>{l.label}</button>)}
          </div>
          <button className="exit" onClick={exit}>✕ {t.exit}</button>
        </div>
        <nav className="tabs">
          {(['help', 'diary'] as const).map((v, i) => (
            <button key={v} className={view === v ? 'on' : ''} onClick={() => setView(v)}>{t.tabs[i]}</button>
          ))}
        </nav>
      </header>
      <main className="t-main">
        <p className="hint">{t.exitHint}</p>
        {view === 'help' ? <Help lang={lang} /> : <Diary lang={lang} k={key} setK={setKey} picking={(on) => (picking.current = on)} />}
      </main>
    </div>
  )
}
