import { useEffect, useState } from 'react'
import { loadForecasts } from './forecast'
import type { Forecast } from './forecast'
import type { Spot } from './place'

export const deg = (t: number) => `${Math.round(t)}°`.replace('-', '−')

/** null = no forecast (offline, service down), undefined = still loading. Without a place: the ten cities. */
export function useForecasts(spot?: Spot | null) {
  const [got, setGot] = useState<{ key: string; f: Forecast[] | null }>()
  const [tries, setTries] = useState(0)
  const key = spot === null ? '' : `${spot?.lat ?? ''},${spot?.lon ?? ''},${tries}`
  useEffect(() => {
    if (!key) return
    let live = true
    loadForecasts(spot ? [spot] : undefined).then((f) => { if (live) setGot({ key, f }) })
    return () => { live = false }
  }, [key]) // eslint-disable-line react-hooks/exhaustive-deps
  return [got?.key === key ? got.f : undefined, () => setTries((n) => n + 1)] as const
}

