// Everything the weather cover draws: the map, the current reading, the next 24 hours, the week and the climate.
import { useEffect } from 'react'
import { BORDER, H, project, RIVERS, W } from './bih'
import { CITIES, describe, type Forecast, type Hour } from './forecast'
import Icon from './Icons'
import { locate, nearest, usePermission, usePlace, type Spot } from './place'
import type { Block } from './types'
import { deg, useForecasts } from './useForecasts'

const num = (x: number) => x.toFixed(1).replace('.', ',').replace('-', '−')
const DAYS = ['ned', 'pon', 'uto', 'sri', 'čet', 'pet', 'sub']
const MONTHS = ['Januar', 'Februar', 'Mart', 'April', 'Maj', 'Juni', 'Juli', 'August', 'Septembar', 'Oktobar', 'Novembar', 'Decembar']
/** One colour per temperature, the same on the map and in the week. */
const tone = (t: number) => (t <= 0 ? '#3b78d8' : t <= 10 ? '#1f97b0' : t <= 20 ? '#4c9a4a' : t <= 28 ? '#d0861a' : '#c8463a')
const compass = (d: number) => ['S', 'SI', 'I', 'JI', 'J', 'JZ', 'Z', 'SZ'][Math.round(d / 45) % 8]
const sky = (f?: Forecast) => (!f ? 'cloudy' : f.night ? 'night' : describe(f.code)[0])

function Unavailable({ all, retry }: { all: null | undefined; retry: () => void }) {
  if (all === undefined) return <p className="wx-wait" role="status">Učitavanje prognoze…</p>
  return (
    <div className="cv-notice cv-offline" role="status">
      <p>Prognoza trenutno nije dostupna</p>
      <button type="button" className="cv-cta" onClick={retry}>Pokušaj ponovo</button>
    </div>
  )
}

function Reading({ f }: { f: Forecast }) {
  const [icon, text] = describe(f.code)
  return (
    <div className="wx-big">
      <Icon name={icon} size={72} />
      <b>{deg(f.temp)}</b>
      <span>{text}{f.feels !== undefined && <small>Osjeća se kao {deg(f.feels)}</small>}</span>
    </div>
  )
}

function Stats({ f }: { f: Forecast }) {
  const today = f.days[0]
  const rows: [string, string | undefined][] = [
    ['Vjetar', f.wind === undefined ? undefined : `${Math.round(f.wind)} km/h${f.dir === undefined ? '' : ` ${compass(f.dir)}`}`],
    ['Vlažnost', f.humidity === undefined ? undefined : `${Math.round(f.humidity)} %`],
    ['Pritisak', f.pressure === undefined ? undefined : `${Math.round(f.pressure)} hPa`],
    ['UV indeks', today.uv === undefined ? undefined : String(Math.round(today.uv))],
    ['Izlazak sunca', today.sunrise?.slice(11, 16)],
    ['Zalazak sunca', today.sunset?.slice(11, 16)],
  ]
  return <dl className="wx-stats">{rows.map(([k, v]) => v !== undefined && <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
}

const COL = 56
function Hours({ hours }: { hours: Hour[] }) {
  const lo = Math.min(...hours.map((h) => h.temp)), hi = Math.max(...hours.map((h) => h.temp))
  const at = hours.map((h, n) => [n * COL + COL / 2, 8 + (1 - (h.temp - lo) / (hi - lo || 1)) * 32])
  return (
    <div className="wx-hours" tabIndex={0} role="region" aria-label="Prognoza po satima">
      <div style={{ width: hours.length * COL }}>
        <ol>
          {hours.map((h, n) => (
            <li key={h.time}>
              <span>{n ? `${h.time.slice(11, 13)} h` : 'Sad'}</span>
              <Icon name={describe(h.code)[0]} size={28} />
              <b>{deg(h.temp)}</b>
              <small>{h.prob === undefined ? '' : `${h.prob}%`}</small>
            </li>
          ))}
        </ol>
        <svg width={hours.length * COL} height="48" aria-hidden="true">
          <polyline points={at.join(' ')} />
          {at.map(([x, y], n) => <circle key={n} cx={x} cy={y} r="4" fill={tone(hours[n].temp)} />)}
        </svg>
      </div>
    </div>
  )
}

function Week({ f }: { f: Forecast }) {
  const lo = Math.min(...f.days.map((d) => d.min)), span = Math.max(...f.days.map((d) => d.max)) - lo || 1
  return (
    <table className="cv-table cv-week wx-week">
      <thead><tr><th scope="col">Dan</th><th scope="col">Vrijeme</th><th scope="col">Min i maks</th><th scope="col" className="hide-s">Padavine</th><th scope="col" className="hide-s">Vjetar</th></tr></thead>
      <tbody>
        {f.days.map((d, n) => {
          const [y, m, dd] = d.date.split('-').map(Number)
          const [icon, text] = describe(d.code)
          return (
            <tr key={d.date}>
              <th scope="row">{n === 0 ? 'Danas' : DAYS[new Date(y, m - 1, dd).getDay()]}<span>{dd}. {m}.</span></th>
              <td><span className="cv-wx"><Icon name={icon} size={28} /><span>{text}</span></span></td>
              <td>
                <span className="wx-range">
                  <span>{deg(d.min)}</span>
                  <i><b style={{ left: `${((d.min - lo) / span) * 100}%`, right: `${100 - ((d.max - lo) / span) * 100}%`, background: `linear-gradient(90deg, ${tone(d.min)}, ${tone(d.max)})` }} /></i>
                  <b>{deg(d.max)}</b>
                </span>
              </td>
              <td className="hide-s">{num(d.rain)} mm{d.prob !== undefined && ` · ${d.prob}%`}</td>
              <td className="hide-s">{Math.round(d.wind)} km/h</td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

// Where each city's label sits on the map (drawing units), moved off its dot where neighbours would collide.
const LABEL: Record<string, [number, number]> = {
  sarajevo: [780, 543], 'banja-luka': [335, 122], mostar: [457, 707], tuzla: [710, 298], zenica: [575, 447],
  bihac: [91, 177], bijeljina: [896, 213], brcko: [707, 85], trebinje: [768, 890], travnik: [380, 365],
}

function MapOfBih({ all, spot, link }: { all?: Forecast[] | null; spot?: Spot; link: (slug: string) => string }) {
  const you = spot && project(spot.lat, spot.lon)
  return (
    <div className="wx-map" style={{ aspectRatio: `${W} / ${H}` }}>
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <path className="wx-land" d={BORDER} />
        {RIVERS.map(([name, d]) => <path key={name} className="wx-river" d={d} />)}
        {CITIES.map((c) => {
          const [x, y] = project(c.lat, c.lon), [a, b] = LABEL[c.slug]
          return <g key={c.slug} className="wx-pin"><line x1={x} y1={y} x2={a} y2={b} /><circle cx={x} cy={y} r="8" /></g>
        })}
        {you && you[0] > 0 && you[0] < W && you[1] > 0 && you[1] < H && <circle className="wx-you" cx={you[0]} cy={you[1]} r="16" />}
      </svg>
      {CITIES.map((c, n) => (
        <a key={c.slug} href={link(c.slug)} style={{ left: `${LABEL[c.slug][0] / W * 100}%`, top: `${LABEL[c.slug][1] / H * 100}%`, borderColor: all ? tone(all[n].temp) : undefined }}>
          <span>{c.name}</span>
          <b>{all ? deg(all[n].temp) : '–'}</b>
        </a>
      ))}
    </div>
  )
}

/** The top of the home page: the reading for where the visitor is (Sarajevo until they say), beside the map. */
export function WeatherHero({ link }: { link: (slug: string) => string }) {
  const [all, retry] = useForecasts()
  const at = usePlace(), permission = usePermission()
  useEffect(() => { if (permission === 'granted') locate() }, [permission])
  const [mine, retryMine] = useForecasts(at.spot ?? null)
  const near = at.spot && nearest(at.spot)
  const f = at.spot ? mine?.[0] : all?.[0]
  return (
    <section className={`wx-hero wx-${sky(f)}`}>
      <div className="wx-now">
        <div className="wx-place">
          <span className="cv-h1">{near ? (near.km < 4 ? near.name : `Blizu: ${near.name}`) : 'Vrijeme u Sarajevu'}</span>
          <span>{near ? `Tvoja lokacija${near.km < 4 ? '' : ` · ${Math.round(near.km)} km od mjesta ${near.name}`}` : 'Glavni grad · 518 m nadmorske visine'}</span>
        </div>
        {f ? <><Reading f={f} />{f.hours && <Hours hours={f.hours.slice(0, 12)} />}</> : <Unavailable all={(at.spot ? mine : all) === null ? null : undefined} retry={at.spot ? retryMine : retry} />}
        <div className="wx-actions">
          {!at.spot && <a className="cv-cta" href={link('sarajevo')}>Sedam dana</a>}
          <button type="button" className="cv-ghost" onClick={locate} disabled={at.state === 'asking'}>{at.state === 'asking' ? 'Tražim te…' : at.spot ? 'Osvježi lokaciju' : 'Moja lokacija'}</button>
        </div>
        {at.state === 'denied' && <p className="wx-hint" role="status">Lokacija nije dozvoljena. Izaberi grad na karti.</p>}
        {at.state === 'failed' && <p className="wx-hint" role="status">Nismo mogli odrediti lokaciju. Pokušaj ponovo.</p>}
      </div>
      <MapOfBih all={all} spot={at.spot} link={link} />
      {at.spot && f && <div className="wx-mine"><h2>Sedam dana na tvojoj lokaciji</h2><Week f={f} /></div>}
    </section>
  )
}

/** A city's own page: the reading, the next 24 hours, the week. */
export function CityForecast({ city }: { city: number }) {
  const [all, retry] = useForecasts()
  if (!all) return <Unavailable all={all} retry={retry} />
  const f = all[city]
  return (
    <>
      <section className={`wx-panel wx-${sky(f)}`} aria-label="Trenutno">
        <Reading f={f} />
        <Stats f={f} />
      </section>
      {f.hours && <section className="cv-block"><h2>Naredna 24 sata</h2><Hours hours={f.hours} /></section>}
      <section className="cv-block"><h2>Prognoza za sedam dana</h2><Week f={f} /></section>
    </>
  )
}

/** The temperature on a city's photo card. */
export function CityTag({ city }: { city: number }) {
  const [all] = useForecasts()
  const f = all?.[city]
  if (!f) return null
  return (
    <span className="wx-tag">
      <Icon name={describe(f.code)[0]} size={24} />
      <b className="cv-temp">{deg(f.temp)}</b>
    </span>
  )
}

/** Monthly normals as two small charts, one for temperature and one for rain, with the numbers underneath. */
export function Climate({ b }: { b: Extract<Block, { type: 'climate' }> }) {
  const temps = b.high ? b.high.map((h, i) => [b.low![i], h]) : b.mean!.map((m) => [m, m])
  const hi = Math.max(...temps.map((t) => t[1])), min = Math.min(...temps.map((t) => t[0]))
  const y = (t: number) => ((t - (min - 7)) / (hi - min + 14)) * 100 // room for the two labels
  const wet = Math.max(...b.rain)
  const hottest = temps.findIndex((t) => t[1] === hi), coldest = temps.findIndex((t) => t[0] === min)
  const temp = (i: number) => (b.high ? `${num(temps[i][1])}° / ${num(temps[i][0])}°` : `${num(temps[i][0])}°`)
  return (
    <>
      <div className="wx-climate">
        <figure>
          <figcaption>{b.high ? 'Temperatura: od prosječne najniže do najviše, °C' : 'Prosječna temperatura, °C'}</figcaption>
          <ol>
            {temps.map(([a, z], i) => (
              <li key={i} title={`${MONTHS[i]}: ${temp(i)}`}>
                <span>
                  <i style={{ bottom: `${y(a)}%`, height: `${y(z) - y(a)}%`, background: tone(b.high ? z - 4 : z) }} />
                  {i === hottest && <em style={{ bottom: `${y(z)}%` }}>{deg(z)}</em>}
                  {i === coldest && <em className="under" style={{ top: `${100 - y(a)}%` }}>{deg(a)}</em>}
                </span>
                <small>{MONTHS[i][0]}</small>
              </li>
            ))}
          </ol>
        </figure>
        <figure>
          <figcaption>Padavine, mm</figcaption>
          <ol>
            {b.rain.map((r, i) => (
              <li key={i} title={`${MONTHS[i]}: ${Math.round(r)} mm`}>
                <span>
                  <i className="rain" style={{ bottom: 0, height: `${(r / wet) * 100}%` }} />
                  {r === wet && <em style={{ bottom: '100%' }}>{Math.round(r)}</em>}
                </span>
                <small>{MONTHS[i][0]}</small>
              </li>
            ))}
          </ol>
        </figure>
      </div>
      <div className="cv-faq">
        <details>
          <summary>Brojke po mjesecima</summary>
          <table className="cv-table">
            <thead><tr><th scope="col">Mjesec</th><th scope="col">{b.high ? 'Najviša / najniža' : 'Prosjek'}</th><th scope="col">Padavine</th></tr></thead>
            <tbody>{MONTHS.map((m, i) => <tr key={m}><th scope="row">{m}</th><td>{temp(i)}</td><td>{Math.round(b.rain[i])} mm</td></tr>)}</tbody>
          </table>
        </details>
      </div>
    </>
  )
}
