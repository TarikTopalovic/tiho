import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { hasApi } from './api'
import Ask from './Ask'
import Chat from './Chat'
import Diary from './Diary'
import DiarySettings from './DiarySettings'
import { brand, colours } from './dress'
import type { Country, Lang, Screen, Topic } from './i18n'
import { LANGS, T } from './i18n'
import { I } from './icons'
import SignUp from './SignUp'
import Sos from './Sos'
import { Abuse, Contacts, Danger, Friend, Home, Leave, Menu, Others, Phone, Plan, Rights, Risk } from './Journey'
import Statement from './Statement'
import { isDecoy } from './vault'

const IDLE_MS = 5 * 60_000
declare const __COUNTRY__: Country // the NGO's country (tenants/<id>.json), where the contact list starts

/** The help behind the door: first the sign-up page that hides a report (when there is a server to send it to), then the
 *  help itself: a header with the way out, and one screen at a time. Screens change in memory only, so
 *  they add nothing to the browser history; the app's own Back button walks back through them. */
export default function Tiho({ onExit }: { onExit: () => void }) {
  const [stack, setStack] = useState<Screen[]>([hasApi ? 'signup' : 'home'])
  const [look] = useState(() => ({ brand: brand(), colours: colours() }))
  const [lang, setLang] = useState<Lang>('bs') // memory only: nothing on the device says a language was picked
  const [key, setKey] = useState<CryptoKey | null>(null)
  const [country, setCountry] = useState<Country>(__COUNTRY__)
  const [veiled, setVeiled] = useState(false) // hidden while the window is not in front (app switcher, other window)
  const picking = useRef(false)
  const title = useRef<HTMLHeadingElement>(null)
  const screen = stack[stack.length - 1]

  // Before the first paint, not after it: Esc and Back must work from the very moment the help can be seen.
  useLayoutEffect(() => {
    let idle = setTimeout(onExit, IDLE_MS)
    const poke = () => { clearTimeout(idle); idle = setTimeout(onExit, IDLE_MS) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onExit(); else poke() }
    // Switching apps or tabs hides everything, except while the photo picker / camera is open.
    const onHide = () => { if (!document.hidden) picking.current = false; else if (!picking.current) onExit() }
    const onFocus = () => { picking.current = false; setVeiled(false) }
    const onBlur = () => { if (!picking.current) setVeiled(true) }
    addEventListener('blur', onBlur)
    addEventListener('popstate', onExit) // the browser's Back button also hides everything
    addEventListener('pagehide', onExit) // and so does leaving the page, so Forward never restores an open help
    addEventListener('keydown', onKey); addEventListener('pointerdown', poke); addEventListener('busy', poke) // busy: a voice recording
    document.addEventListener('visibilitychange', onHide); addEventListener('focus', onFocus)
    return () => {
      removeEventListener('focus', onFocus); removeEventListener('blur', onBlur); removeEventListener('popstate', onExit); removeEventListener('pagehide', onExit)
      clearTimeout(idle); removeEventListener('keydown', onKey); removeEventListener('pointerdown', poke); removeEventListener('busy', poke)
      document.removeEventListener('visibilitychange', onHide)
    }
  }, [onExit])

  // Screens that need the server are hidden without one. Opening the help sends no request at all (see src/door.ts):
  // the AI helper says whether it is available only when someone asks it something.
  const hide = new Set<Topic>()
  if (!hasApi) { hide.add('chat'); hide.add('ask') }

  // A new screen starts at the top, and screen readers start at its heading.
  useEffect(() => { scrollTo(0, 0); title.current?.focus() }, [stack])

  const go = (s: Screen) => setStack((st) => [...st, s])
  const back = () => setStack((st) => (st.length > 1 ? st.slice(0, -1) : st))
  const t = T[lang]
  const meta = LANGS.find((l) => l.id === lang)!
  const p = { t, go }

  if (screen === 'signup') return <SignUp t={t} lang={lang} setLang={setLang} title={title} veiled={veiled} onExit={onExit} onAccount={() => go('home')} picking={(on) => (picking.current = on)} />

  let body
  switch (screen) {
    case 'home': body = <Home {...p} />; break
    case 'menu': body = <Menu {...p} hide={hide} />; break
    case 'danger': body = <Danger {...p} />; break
    case 'abuse': body = <Abuse {...p} />; break
    case 'risk': body = <Risk {...p} />; break
    case 'rights': body = <Rights {...p} />; break
    case 'plan': body = <Plan {...p} />; break
    case 'leave': body = <Leave {...p} />; break
    case 'phone': body = <Phone {...p} />; break
    case 'others': body = <Others {...p} />; break
    case 'friend': body = <Friend {...p} />; break
    case 'sos': body = <Sos t={t} />; break
    case 'chat': body = <Chat t={t} />; break
    case 'ask': body = <Ask t={t} lang={lang} />; break
    case 'contacts': body = <Contacts t={t} lang={lang} country={country} setCountry={setCountry} />; break
    case 'diary': body = <Diary lang={lang} k={key} setK={setKey} picking={(on) => (picking.current = on)} go={go} />; break
    // Only the real diary, unlocked, reaches these two; anything else falls back to the diary screen.
    case 'statement': body = key && !isDecoy(key) ? <Statement k={key} lang={lang} /> : null; break
    case 'settings': body = key && !isDecoy(key) ? <DiarySettings k={key} lang={lang} picking={(on) => (picking.current = on)} /> : null; break
  }

  return (
    <div className={(veiled ? 'tiho veiled' : 'tiho') + (screen !== 'home' ? ' has-bar' : '')} dir={meta.rtl ? 'rtl' : 'ltr'} lang={lang} style={look.colours as React.CSSProperties}>
      <header className="t-head">
        <div className="t-top">
          <button type="button" className="t-logo" onClick={() => setStack(['home'])}>{look.brand || t.ui.home}</button>
          <label className="t-lang">
            <I n="globe" />
            <span className="sr">{t.ui.lang}</span>
            <select value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
              {LANGS.map((l) => <option key={l.id} value={l.id} lang={l.id}>{l.label}</option>)}
            </select>
          </label>
          <button type="button" className="exit" onClick={onExit}><I n="close" />{t.ui.exit}</button>
        </div>
      </header>
      <main className="t-main">
        {screen !== 'home' && (
          <button type="button" className="back" onClick={back}><I n="back" flip />{t.ui.back}</button>
        )}
        <h1 ref={title} tabIndex={-1}>{screen === 'home' ? t.home.safe : screen === 'menu' ? t.ui.menu : t.items[screen][0]}</h1>
        {meta.auto && <p className="note">{t.ui.auto}</p>}
        {body}
        <footer className="t-foot">
          <p>{t.ui.exitHint}</p>
          <p>{t.ui.checked}</p>
        </footer>
      </main>
      {screen !== 'home' && (
        // Wherever a person is, the way to the start and the way to help now stay in the same place at the bottom.
        <nav className="t-bar" aria-label={t.ui.home}>
          <button type="button" className="bar-home" onClick={() => setStack(['home'])}><I n="home" />{t.ui.home}</button>
          {screen !== 'danger' && (
            <button type="button" className="bar-help" onClick={() => go('danger')}><I n="phone" />{t.items.danger[0]}</button>
          )}
        </nav>
      )}
    </div>
  )
}
