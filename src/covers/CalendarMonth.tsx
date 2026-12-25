import { useState } from 'react'
import { holidays, hhmm, moonPhases, sun } from './calendarCalc'

const MONTHS = ['Januar', 'Februar', 'Mart', 'April', 'Maj', 'Juni', 'Juli', 'August', 'Septembar', 'Oktobar', 'Novembar', 'Decembar']
const DAYS = ['Pon', 'Uto', 'Sri', 'Čet', 'Pet', 'Sub', 'Ned']
const LAT = 43.856, LON = 18.413 // Sarajevo

/** One month of this year as a table, Monday first, with holidays, sun times and moon dates for Sarajevo. */
export default function CalendarMonth({ month }: { month: number }) {
  const [now] = useState(() => new Date()) // today, fixed for this visit
  const year = now.getFullYear()
  const today = Date.UTC(year, now.getMonth(), now.getDate())
  const first = new Date(Date.UTC(year, month, 1))
  const count = new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
  const lead = (first.getUTCDay() + 6) % 7
  const hol = holidays(year).filter((h) => h.date.getUTCMonth() === month)
  const holOn = (d: number) => hol.filter((h) => h.date.getUTCDate() === d)
  const cells: (number | null)[] = [...Array(lead).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)]
  while (cells.length % 7) cells.push(null)
  const weeks = Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7))
  const moon = moonPhases(year).filter((m) => m.date.getUTCMonth() === month)
  const suns = [1, 15].map((d) => ({ d, ...sun(new Date(Date.UTC(year, month, d)), LAT, LON) }))
  const when = (d: Date) => `${d.getUTCDate()}. ${month + 1}.`

  return (
    <div className="cal-wrap">
      <table className="cal-table">
        <caption>{MONTHS[month]} {year}.</caption>
        <thead><tr>{DAYS.map((d) => <th key={d} scope="col">{d}</th>)}</tr></thead>
        <tbody>
          {weeks.map((w, i) => (
            <tr key={i}>
              {w.map((d, j) => {
                if (!d) return <td key={j} className="cal-empty" />
                const hs = holOn(d), isToday = Date.UTC(year, month, d) === today
                const cls = ['cal-day', j === 6 && 'cal-sun', hs.length && 'cal-holiday', isToday && 'cal-today'].filter(Boolean).join(' ')
                return (
                  <td key={j} className={cls} aria-current={isToday ? 'date' : undefined} title={hs.map((h) => h.name).join(', ') || undefined}>
                    {d}{hs.length > 0 && <span className="cal-sr"> (praznik: {hs.map((h) => h.name).join(', ')})</span>}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <h3 className="cal-h">Praznici u mjesecu</h3>
      {hol.length ? (
        <ul className="cal-list">
          {hol.map((h, i) => <li key={i}><b>{when(h.date)}</b> {h.name} <small>({h.scope}{h.approx ? ', okvirno' : ''})</small></li>)}
        </ul>
      ) : <p className="cal-note">U ovom mjesecu nema državnih ni vjerskih praznika.</p>}

      <h3 className="cal-h">Sunce u Sarajevu</h3>
      <table className="cal-table cal-small">
        <thead><tr><th scope="col">Datum</th><th scope="col">Izlazak</th><th scope="col">Zalazak</th></tr></thead>
        <tbody>{suns.map((s) => <tr key={s.d}><th scope="row">{s.d}. {month + 1}.</th><td>{hhmm(s.sunrise)}</td><td>{hhmm(s.sunset)}</td></tr>)}</tbody>
      </table>

      <h3 className="cal-h">Mjesec</h3>
      <ul className="cal-list">
        {moon.map((m, i) => <li key={i}><b>{when(m.date)}</b> {m.phase === 'pun' ? 'pun mjesec' : 'mlad mjesec'}</li>)}
      </ul>
      <p className="cal-note">Mjesečeve mijene su računate prosječno i mogu biti dan pomaknute.</p>
    </div>
  )
}
