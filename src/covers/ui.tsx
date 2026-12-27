// Small things the covers share.
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import type { Item } from '.'
import { placeOrder } from '../order'
import { fold } from './urls'
import type { Line } from './view'

/** The search every site has: the items whose texts hold the query, with or without diacritics. */
export const searchItems = (items: Item[], q: string) => items.filter((i) =>
  fold([i.name, i.desc, i.cat, i.intro, ...(i.tags ?? []), ...(i.puzzle?.words ?? []), ...(i.sections ?? []).flatMap((s) => s.items)].join(' ')).includes(fold(q.trim())))

/** The basket: it survives going from page to page and the Back button, and works (without memory) with storage off. */
export function useBasket(c: { id: string; items: Item[] }) {
  const saved = (): Line[] => {
    try { return (JSON.parse(sessionStorage.getItem('korpa-' + c.id) ?? '[]') as Line[]).flatMap((l) => { const item = c.items.find((i) => i.slug === l.item.slug); return item ? [{ ...l, item }] : [] }) } catch { return [] }
  }
  const [cart, setCart] = useState<Line[]>(saved)
  useEffect(() => {
    try { if (cart.length) sessionStorage.setItem('korpa-' + c.id, JSON.stringify(cart)); else sessionStorage.removeItem('korpa-' + c.id) } catch { /* storage is off or full */ }
  }, [cart, c])
  useEffect(() => { // a page brought back by Back still holds its old basket
    const back = (e: PageTransitionEvent) => { if (e.persisted) setCart(saved()) }
    addEventListener('pageshow', back)
    return () => removeEventListener('pageshow', back)
  }, [c]) // eslint-disable-line react-hooks/exhaustive-deps
  return [cart, setCart] as const
}

export const money = (n: number) => n.toFixed(2).replace('.', ',') + ' KM'
export const stars = (n: number) => n.toFixed(1).replace('.', ',')
export const plural = (n: number, [one, few, many]: [string, string, string]) =>
  `${n} ${n % 10 === 1 && n % 100 !== 11 ? one : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? few : many}`

const subscribe = (changed: () => void) => {
  addEventListener('stored', changed); addEventListener('storage', changed)
  return () => { removeEventListener('stored', changed); removeEventListener('storage', changed) }
}

/** What an ordinary site remembers on the device (saved, wish list, best times), shared by every part that reads it.
 *  Never anything about Tiho. `start` is what the build writes into the page and what a first visit sees. */
export function useStored<T>(key: string, start: T): [T, (next: T | ((now: T) => T)) => void] {
  const raw = useSyncExternalStore(subscribe, () => { try { return localStorage.getItem(key) } catch { return null } }, () => null)
  const read = (s: string | null): T => { try { return s == null ? start : (JSON.parse(s) as T) } catch { return start } }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const value = useMemo(() => read(raw), [raw])
  const set = (next: T | ((now: T) => T)) => {
    let now: T = value
    try { now = read(localStorage.getItem(key)) } catch { /* storage is off */ }
    try { localStorage.setItem(key, JSON.stringify(typeof next === 'function' ? (next as (n: T) => T)(now) : next)); dispatchEvent(new Event('stored')) } catch { /* storage is off: nothing is remembered */ }
  }
  return [value, set]
}

/** The button on the few items that send the visitor's standing order (src/order.ts). Every item page must show it. */
export function Share({ i }: { i: Item }) {
  const [said, setSaid] = useState('')
  if (!i.share) return null
  return (
    <div className="cv-buy">
      <button type="button" className="cv-cta" onClick={async () => setSaid((await placeOrder()) ? i.share!.done : i.share!.failed)}>{i.share.label}</button>
      {said && <p className="cv-notice" role="status">{said}</p>}
    </div>
  )
}
