import { useEffect, useRef, useState } from 'react'
import Diary from './Diary'
import Help from './Help'
import { LANGS, T, type Lang } from './i18n'

const IDLE_MS = 5 * 60_000

export default function Tiho({ onExit }: { onExit: () => void }) {
  const [view, setView] = useState<'help' | 'diary'>('help')
  const [lang, setLang] = useState<Lang>('bs') // memory only: nothing on the device says a language was picked
  const [key, setKey] = useState<CryptoKey | null>(null)
  const picking = useRef(false)

  useEffect(() => {
    let idle = setTimeout(onExit, IDLE_MS)
    const poke = () => { clearTimeout(idle); idle = setTimeout(onExit, IDLE_MS) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onExit(); else poke() }
    // Switching apps or tabs hides everything, except while the photo picker / camera is open.
    const onHide = () => { if (!document.hidden) picking.current = false; else if (!picking.current) onExit() }
    const onFocus = () => { picking.current = false }
    addEventListener('popstate', onExit) // the Back button also hides everything
    addEventListener('keydown', onKey); addEventListener('pointerdown', poke)
    document.addEventListener('visibilitychange', onHide); addEventListener('focus', onFocus)
    return () => {
      removeEventListener('focus', onFocus); removeEventListener('popstate', onExit)
      clearTimeout(idle); removeEventListener('keydown', onKey); removeEventListener('pointerdown', poke)
      document.removeEventListener('visibilitychange', onHide)
    }
  }, [onExit])

  const t = T[lang]
  return (
    <div className="tiho" dir={lang === 'ar' ? 'rtl' : 'ltr'} lang={lang}>
      <header className="t-head">
        <div className="t-top">
          <span className="t-logo">Tiho</span>
          <div className="seg" role="group" aria-label="Jezik">
            {LANGS.map((l) => <button key={l.id} className={l.id === lang ? 'on' : ''} onClick={() => setLang(l.id)}>{l.label}</button>)}
          </div>
          <button className="exit" onClick={onExit}>✕ {t.exit}</button>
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
