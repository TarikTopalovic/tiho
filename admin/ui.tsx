// What every page of the workspace shares: the request helper, times, tags, the page head and the side panel.
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

export type Me = { id: number; email: string; name: string; org: string; role: 'admin' | 'ngo' }

export async function call<T>(method: string, path: string, body?: unknown): Promise<T> {
  const r = await fetch(path, { method, headers: body === undefined ? {} : { 'content-type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) })
  if (r.status === 401 && path !== '/api/admin/login') dispatchEvent(new Event('signed-out'))
  if (!r.ok) throw new Error(String(r.status))
  return (r.status === 204 ? undefined : await r.json()) as T
}

export const today = () => new Date().toISOString().slice(0, 10)
const two = (n: number) => String(n).padStart(2, '0')
export const day = (iso: string) => { const [y, m, d] = iso.split('-'); return `${+d}. ${+m}. ${y}.` }
export const when = (ms: number) => { const d = new Date(ms); return `${d.getDate()}. ${d.getMonth() + 1}. ${d.getFullYear()}. ${two(d.getHours())}:${two(d.getMinutes())}` }
export function ago(ms: number, now = Date.now()) {
  const min = Math.floor((now - ms) / 60_000)
  if (min < 1) return 'upravo sada'
  if (min < 60) return `prije ${min} min`
  if (min < 24 * 60) return `prije ${Math.floor(min / 60)} h`
  const days = Math.round((new Date(now).setHours(0, 0, 0, 0) - new Date(ms).setHours(0, 0, 0, 0)) / 86_400_000)
  return days === 1 ? 'jučer' : days < 7 ? `prije ${days} dana` : day(new Date(ms).toISOString().slice(0, 10))
}

export type Colour = 'red' | 'orange' | 'yellow' | 'green' | 'blue' | 'purple' | 'gray'
export const Tag = ({ c, children }: { c: Colour; children: React.ReactNode }) => <span className={'tag ' + c}>{children}</span>

/** A property that is a coloured tag and opens a list when pressed. */
export function Pick({ label, value, options, colour, onPick }: { label: string; value: string; options: [string, string][]; colour: Colour; onPick: (v: string) => void }) {
  return (
    <span className={'pick tag ' + colour}>
      {options.find(([v]) => v === value)?.[1] ?? 'Prazno'}
      <select aria-label={label} value={value} onChange={(e) => onPick(e.target.value)}>{options.map(([v, name]) => <option key={v} value={v}>{name}</option>)}</select>
    </span>
  )
}

export function Page({ emoji, title, lead, children, tools }: { emoji: string; title: string; lead?: string; children: React.ReactNode; tools?: React.ReactNode }) {
  return (
    <article className="page">
      <header className="page-head">
        <span className="page-emoji" aria-hidden="true">{emoji}</span>
        <div className="page-title"><h1>{title}</h1>{tools}</div>
        {lead && <p className="muted">{lead}</p>}
      </header>
      {children}
    </article>
  )
}

export const Empty = ({ children }: { children: React.ReactNode }) => <p className="empty">{children}</p>

/** The side panel a row opens in. On a phone it covers the whole screen. */
export function Peek({ label, onClose, tools, children }: { label: string; onClose: () => void; tools?: React.ReactNode; children: React.ReactNode }) {
  const box = useRef<HTMLElement>(null)
  useEffect(() => {
    const from = document.activeElement as HTMLElement | null, page = document.getElementById('root')!
    page.inert = true // the page behind cannot be tabbed into or read out while the panel is open
    box.current?.focus()
    return () => { page.inert = false; from?.focus?.() }
  }, [])
  useEffect(() => {
    const on = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    addEventListener('keydown', on)
    return () => removeEventListener('keydown', on)
  }, [onClose])
  return createPortal(
    <>
      <div className="peek-back" onClick={onClose} />
      <aside className="peek" role="dialog" aria-modal="true" aria-label={label} ref={box} tabIndex={-1}>
        <div className="peek-bar">
          <button type="button" className="ghost" onClick={onClose}><Icon n="close" />Zatvori</button>
          <span className="grow" />
          {tools}
        </div>
        <div className="peek-body">{children}</div>
      </aside>
    </>, document.body)
}

const PATHS = {
  close: 'M6 6l12 12M18 6 6 18', menu: 'M4 7h16M4 12h16M4 17h16', plus: 'M12 5v14M5 12h14', phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2',
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1', trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13', pin: 'M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z', check: 'M5 12.500 10 17.500 19.500 7',
  table: 'M4 5h16v14H4zM4 10h16M10 10v9', board: 'M4 5h4v14H4zM10 5h4v9h-4zM16 5h4v12h-4z', map: 'M9 4 4 6v14l5-2 6 2 5-2V4l-5 2zM9 4v14M15 6v14', out: 'M14 5h5v14h-5M10 8l-4 4 4 4M6 12h9', link: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6', search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l4 4',
}
export const Icon = ({ n }: { n: keyof typeof PATHS }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={PATHS[n]} /></svg>
)
