// The picture that stands in for a photo on the covers that have none.
import type { Item } from '.'
import { describe } from './forecast'
import Icon from './Icons'
import { deg, useForecasts } from './useForecasts'

/** The picture of an item that has no photo: its icon, and for a city the current weather. */
export function Pic({ i, size = 56 }: { i: Item; size?: number }) {
  const [f] = useForecasts()
  const now = i.city !== undefined ? f?.[i.city] : undefined
  return (
    <span className="cv-pic">
      <Icon name={now ? describe(now.code)[0] : i.icon ?? 'ball'} size={size} />
      {now && <b className="cv-temp">{deg(now.temp)}</b>}
    </span>
  )
}
