// The horoscope changes every week, like a real site's, and is still the same for everyone and on every reload:
// the text is chosen from the ISO week number, never at random.
export type Week = { year: number; week: number; monday: Date; sunday: Date }

/** The ISO 8601 week (Monday first, week 1 holds the year's first Thursday) that a date falls in. */
export function isoWeek(d: Date): Week {
  const day = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
  const dow = (day.getUTCDay() + 6) % 7 // Monday = 0
  const monday = new Date(day.getTime() - dow * 864e5)
  const thursday = new Date(monday.getTime() + 3 * 864e5)
  const year = thursday.getUTCFullYear()
  const week = Math.floor((thursday.getTime() - Date.UTC(year, 0, 1)) / (7 * 864e5)) + 1
  return { year, week, monday, sunday: new Date(monday.getTime() + 6 * 864e5) }
}

/** Indexes into the three pools of weekly texts (love, work, advice). Each step is coprime to the pool size, so a sign
 *  never gets the same text two weeks in a row, and two signs rarely share one in the same week. */
export function weeklyPick(sign: number, d: Date, pool: number): [number, number, number] {
  const { year, week } = isoWeek(d)
  const w = year * 53 + week
  return [(w * 7 + sign * 5) % pool, (w * 5 + sign * 7 + 3) % pool, (w * 11 + sign * 5 + 6) % pool]
}

const dm = (d: Date) => `${d.getUTCDate()}. ${d.getUTCMonth() + 1}.`
/** "21. – 27. 12. 2026." */
export function weekRange({ monday, sunday }: Week) {
  const from = monday.getUTCMonth() === sunday.getUTCMonth() ? `${monday.getUTCDate()}.` : dm(monday)
  return `${from} – ${dm(sunday)} ${sunday.getUTCFullYear()}.`
}
