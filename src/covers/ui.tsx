// Small things the covers share.
import { useMemo, useState, useSyncExternalStore } from 'react'
import type { Item } from '.'
import { placeOrder } from '../order'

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
