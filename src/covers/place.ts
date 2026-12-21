// The visitor's position, kept in memory only: never saved, never sent to us. It is rounded to about a kilometre
// before the weather service sees it. Allowing it here also lets a standing order (src/order.ts) add it without asking.
import { useEffect, useState, useSyncExternalStore } from 'react'
import { TOWNS } from './towns'

export type Spot = { lat: number; lon: number }
type Place = { spot?: Spot; state: 'idle' | 'asking' | 'denied' | 'failed' }
let place: Place = { state: 'idle' }
const subs = new Set<() => void>()
const set = (p: Place) => { place = p; subs.forEach((f) => f()) }

export function locate() {
  if (place.state === 'asking') return
  if (!navigator.geolocation) return set({ state: 'failed' })
  set({ ...place, state: 'asking' })
  navigator.geolocation.getCurrentPosition(
    (p) => set({ spot: { lat: +p.coords.latitude.toFixed(2), lon: +p.coords.longitude.toFixed(2) }, state: 'idle' }),
    (e) => set({ state: e.code === 1 ? 'denied' : 'failed' }),
    { timeout: 10_000, maximumAge: 600_000 },
  )
}

const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
export const usePlace = () => useSyncExternalStore(subscribe, () => place, () => place)

/** The browser's location permission; 'prompt' where it cannot tell, undefined until it has answered. */
export function usePermission() {
  const [state, setState] = useState<PermissionState | undefined>(() => (typeof navigator !== 'undefined' && !navigator.permissions ? 'prompt' : undefined))
  useEffect(() => {
    if (!navigator.permissions) return
    let status: PermissionStatus | undefined
    const read = () => setState(status!.state)
    navigator.permissions.query({ name: 'geolocation' }).then((s) => { status = s; read(); s.addEventListener('change', read) }, () => setState('prompt'))
    return () => status?.removeEventListener('change', read)
  }, [])
  return state
}

export function nearest({ lat, lon }: Spot): { name: string; km: number } {
  let best = { name: '', km: Infinity }
  for (const [name, a, b] of TOWNS) {
    const km = Math.hypot((a - lat) * 111.2, (b - lon) * 111.2 * Math.cos((lat * Math.PI) / 180))
    if (km < best.km) best = { name, km }
  }
  return best
}
