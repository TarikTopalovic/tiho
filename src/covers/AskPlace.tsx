import { useState } from 'react'
import { locate, usePermission, usePlace } from './place'

/** Asks every visitor once, on whichever cover they enter. */
export default function AskPlace({ text }: { text: string }) {
  const permission = usePermission(), at = usePlace()
  const [no, setNo] = useState(() => { try { return !!sessionStorage.getItem('lokacija') } catch { return false } })
  if (permission !== 'prompt' || no || at.spot || at.state === 'denied') return null
  return (
    <aside className="cv-ask" aria-label="Lokacija">
      <p>{text}</p>
      <div>
        <button type="button" className="cv-cta" onClick={locate}>Dozvoli lokaciju</button>
        <button type="button" className="cv-ghost" onClick={() => { try { sessionStorage.setItem('lokacija', 'ne') } catch { /* storage is off */ } setNo(true) }}>Ne sada</button>
      </div>
    </aside>
  )
}
