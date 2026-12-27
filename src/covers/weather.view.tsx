// The weather cover's own pages, after the section order of the big weather sites: now, the next two hours, the parts
// of the day, a 48-hour chart, ten days, air, sun and moon, what the day is good for, saved places, the map.
import { useState } from 'react'
import type { Item } from '.'
import { band, moon, useAir, type Air } from './air'
import { CITIES, describe, type Forecast, type Hour } from './forecast'
import Icon from './Icons'
import { locate, nearest, usePlace } from './place'
import { useStored } from './ui'
import { deg, useForecasts } from './useForecasts'
import type { Ctx, View } from './view'
import Blocks from './Blocks'
import { compass, DAYS, MapOfBih, num, Reading, Stats, tone, Unavailable, Week, WeatherHero } from './WeatherParts'
import './weather.css'

const clock = (t?: string) => t?.slice(11, 16) ?? '–'
const dayName = (date: string, i: number) => { const [y, m, d] = date.split('-').map(Number); return i === 0 ? 'Danas' : i === 1 ? 'Sutra' : DAYS[new Date(y, m - 1, d).getDay()] }

/** The place the single-place pages are about: a city chosen from the list, or the visitor's own spot. */
function useChosen(fixed?: number) {
  const [slug, setSlug] = useStored('vr-grad', 'sarajevo')
  const at = usePlace()
  const own = fixed === undefined && slug === 'moja' && at.spot ? at.spot : null
  const city = fixed ?? Math.max(0, CITIES.findIndex((c) => c.slug === slug))
  const [all, retry] = useForecasts()
  const [mine, retryMine] = useForecasts(own)
  const cityAir = useAir()
  const ownAir = useAir(own)
  return {
    city, own, slug, setSlug, all,
    name: own ? nearest(own).name : CITIES[city].name,
    f: own ? mine?.[0] : all?.[city],
    missing: (own ? mine : all) === null,
    retry: own ? retryMine : retry,
    air: own ? ownAir?.[0] : cityAir?.[city],
    cityAir,
  }
}
type Chosen = ReturnType<typeof useChosen>

function Picker({ w }: { w: Chosen }) {
  const at = usePlace()
  return (
    <label className="wx-pick">
      <span>Mjesto</span>
      <select value={w.own ? 'moja' : CITIES[w.city].slug} onChange={(e) => { w.setSlug(e.target.value); if (e.target.value === 'moja') locate() }}>
        <option value="moja">{at.state === 'denied' ? 'Moja lokacija (nije dozvoljena)' : 'Moja lokacija'}</option>
        {CITIES.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
      </select>
    </label>
  )
}

/** The next two hours in quarter-hour steps. */
function Nowcast({ f }: { f: Forecast }) {
  if (!f.soon) return null
  const first = f.soon.findIndex((p) => p.rain >= 0.1), now = f.soon[0]?.rain >= 0.1
  const stop = now ? f.soon.findIndex((p) => p.rain < 0.1) : -1
  const max = Math.max(1, ...f.soon.map((p) => p.rain))
  return (
    <section className="wx-card" aria-label="Naredna dva sata">
      <h2>Naredna dva sata</h2>
      <p className="wx-lead">{first < 0 ? 'Suho: ne očekujemo padavine.' : now ? (stop > 0 ? `Pada, a trebalo bi stati za oko ${stop * 15} minuta.` : 'Pada i neće brzo stati.') : `Padavine počinju za oko ${first * 15} minuta.`}</p>
      <ol className="wx-now-bars">
        {f.soon.slice(0, 9).map((p, i) => (
          <li key={p.time}><span><i style={{ height: `${Math.max(4, (p.rain / max) * 100)}%` }} className={p.rain >= 0.1 ? 'wet' : ''} /></span><small>{i % 4 === 0 ? (i ? `${i / 4} h` : 'Sad') : ''}</small></li>
        ))}
      </ol>
    </section>
  )
}

const PARTS = [['Noć', 0, 6], ['Jutro', 6, 12], ['Popodne', 12, 18], ['Veče', 18, 24]] as const
function partsOf(hours: Hour[], date: string) {
  return PARTS.map(([name, from, to]) => {
    const h = hours.filter((x) => x.time.startsWith(date) && +x.time.slice(11, 13) >= from && +x.time.slice(11, 13) < to)
    if (!h.length) return { name }
    const code = Math.max(...h.map((x) => x.code)) // the worst weather of the part is what one dresses for
    return { name, code, lo: Math.min(...h.map((x) => x.temp)), hi: Math.max(...h.map((x) => x.temp)), rain: h.reduce((s, x) => s + (x.rain ?? 0), 0) }
  })
}

function DayParts({ f }: { f: Forecast }) {
  if (!f.hours) return null
  const rows = f.days.slice(0, 2).map((d, i) => ({ title: i ? 'Sutra' : 'Danas', parts: partsOf(f.hours!, d.date) }))
  return (
    <section className="wx-card" aria-label="Kroz dan">
      <h2>Kroz dan</h2>
      {rows.map((r) => (
        <div key={r.title} className="wx-parts">
          <h3>{r.title}</h3>
          <ul>
            {r.parts.map((p) => (
              <li key={p.name} className={p.code === undefined ? 'past' : ''}>
                <b>{p.name}</b>
                {p.code === undefined ? <span>prošlo</span> : <>
                  <Icon name={describe(p.code)[0]} size={32} />
                  <span className="wx-temps">{deg(p.lo!)} / {deg(p.hi!)}</span>
                  <small>{p.rain! >= 0.1 ? `${num(p.rain!)} mm` : 'suho'}</small>
                </>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}

/** Temperature as a line and precipitation as bars over 48 hours, in a strip that scrolls on its own. */
function Meteogram({ hours }: { hours: Hour[] }) {
  const h = hours.slice(0, 48), W = 24, H = 200, TOP = 56, BOTTOM = 160
  const lo = Math.floor(Math.min(...h.map((x) => x.temp))) - 1, hi = Math.ceil(Math.max(...h.map((x) => x.temp))) + 1
  const y = (t: number) => BOTTOM - ((t - lo) / (hi - lo || 1)) * (BOTTOM - TOP)
  const wet = Math.max(2, ...h.map((x) => x.rain ?? 0))
  return (
    <div className="wx-meteo" tabIndex={0} role="region" aria-label="Grafikon za 48 sati">
      <svg width={h.length * W + 16} height={H} aria-hidden="true">
        {h.map((x, i) => {
          const hour = +x.time.slice(11, 13), at = 8 + i * W
          return (
            <g key={x.time}>
              {(hour === 0 || i === 0) && <><line className="day" x1={at} x2={at} y1="0" y2={BOTTOM} /><text className="day" x={at + 4} y="14">{i === 0 ? 'Danas' : dayName(x.time.slice(0, 10), 2)}</text></>}
              {(x.rain ?? 0) >= 0.1 && <rect className="rain" x={at + 4} width={W - 8} y={BOTTOM - ((x.rain ?? 0) / wet) * 48} height={((x.rain ?? 0) / wet) * 48} />}
              {hour % 3 === 0 && <>
                <g transform={`translate(${at} 22)`}><Icon name={describe(x.code)[0]} size={24} /></g>
                <text className="temp" x={at + W / 2} y={y(x.temp) - 8}>{deg(x.temp)}</text>
                <text className="hour" x={at + W / 2} y={H - 16}>{x.time.slice(11, 13)}</text>
              </>}
            </g>
          )
        })}
        <polyline points={h.map((x, i) => `${8 + i * W + W / 2},${y(x.temp)}`).join(' ')} />
      </svg>
    </div>
  )
}

function AirCard({ air, more }: { air?: Air; more?: string }) {
  if (!air) return null
  const [, word, colour, advice] = band(air.aqi)
  const parts: [string, number | undefined][] = [['PM2,5', air.pm25], ['PM10', air.pm10], ['NO₂', air.no2], ['O₃', air.o3]]
  return (
    <section className="wx-card" aria-label="Kvalitet zraka">
      <h2>Kvalitet zraka</h2>
      <div className="wx-aqi"><b style={{ background: colour }}>{Math.round(air.aqi)}</b><span><strong>{word}</strong>{advice}</span></div>
      <dl className="wx-pm">{parts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v === undefined ? '–' : Math.round(v)}<small> µg/m³</small></dd></div>)}</dl>
      {more && <a className="wx-more" href={more}>Svi gradovi i objašnjenje</a>}
    </section>
  )
}

function SunMoon({ f, more }: { f: Forecast; more?: string }) {
  const { sunrise, sunset } = f.days[0]
  const m = moon(new Date())
  const there = Date.parse(new Date().toLocaleString('sv-SE', { timeZone: 'Europe/Sarajevo' }).replace(' ', 'T')) // sunrise and sunset are Bosnian clock times
  const minutes = sunrise && sunset ? Math.round((Date.parse(sunset) - Date.parse(sunrise)) / 6e4) : 0
  const done = sunrise && sunset ? Math.min(1, Math.max(0, (there - Date.parse(sunrise)) / (Date.parse(sunset) - Date.parse(sunrise)))) : 0
  const angle = Math.PI * (1 - done)
  return (
    <section className="wx-card" aria-label="Sunce i mjesec">
      <h2>Sunce i mjesec</h2>
      <svg className="wx-arc" viewBox="0 0 200 110" aria-hidden="true">
        <path d="M10 100A90 90 0 0 1 190 100" /><line x1="0" x2="200" y1="100" y2="100" />
        {done > 0 && done < 1 ? <circle cx={100 + 90 * Math.cos(angle)} cy={100 - 90 * Math.sin(angle)} r="8" /> : <text x="100" y="80">{done === 0 ? 'Prije izlaska' : 'Sunce je zašlo'}</text>}
      </svg>
      <dl className="wx-pm">
        <div><dt>Izlazak</dt><dd>{clock(sunrise)}</dd></div>
        <div><dt>Zalazak</dt><dd>{clock(sunset)}</dd></div>
        <div><dt>Dan traje</dt><dd>{minutes ? `${Math.floor(minutes / 60)} h ${minutes % 60} min` : '–'}</dd></div>
        <div><dt>Mjesec</dt><dd>{m.name}<small> · {Math.round(m.lit * 100)}%</small></dd></div>
      </dl>
      {more && <a className="wx-more" href={more}>Narednih deset dana</a>}
    </section>
  )
}

/** What today is good for, from the numbers above. */
function Activities({ f, air }: { f: Forecast; air?: Air }) {
  const d = f.days[0], wet = d.rain >= 1 || (d.prob ?? 0) >= 60, windy = d.wind >= 35, cold = d.max < 3, hot = d.max >= 32, dirty = (air?.aqi ?? 0) > 60
  const rows: [string, string, 0 | 1 | 2, string][] = [
    ['puddle', 'Šetnja s djecom', wet ? 1 : cold || hot || dirty ? 1 : 2, wet ? 'Ponesite kabanice i čizme.' : dirty ? 'Kraće zbog zraka.' : cold ? 'Dobro ih obucite.' : hot ? 'Ujutro ili predvečer.' : 'Lijep dan za park.'],
    ['ball', 'Trčanje', dirty || d.rain >= 5 ? 0 : wet || hot || cold ? 1 : 2, dirty ? 'Zrak je loš, preskoči.' : d.rain >= 5 ? 'Previše kiše.' : hot ? 'Samo rano ujutro.' : cold ? 'Zagrij se dobro.' : 'Uslovi su dobri.'],
    ['sunny', 'Sušenje veša', wet ? 0 : d.max >= 12 && !windy ? 2 : 1, wet ? 'Suši unutra.' : windy ? 'Učvrsti štipaljke.' : d.max >= 12 ? 'Osušit će se danas.' : 'Sporo će se sušiti.'],
    ['cloudy', 'Pranje auta', wet || (f.days[1]?.rain ?? 0) >= 1 ? 0 : 2, wet || (f.days[1]?.rain ?? 0) >= 1 ? 'Kiša će ga opet isprljati.' : 'Ostat će čist bar dva dana.'],
    ['fog', 'Rad u bašti', d.min <= 0 ? 0 : wet ? 1 : 2, d.min <= 0 ? 'Noću mraz, pokrij osjetljivo.' : wet ? 'Zemlja je teška od vode.' : 'Zemlja i vrijeme su dobri.'],
    ['rain', 'Kišobran', wet ? 0 : (d.prob ?? 0) >= 30 ? 1 : 2, wet ? 'Ponesi ga sigurno.' : (d.prob ?? 0) >= 30 ? 'Za svaki slučaj.' : 'Ne treba ti.'],
  ]
  const word = ['Bolje ne', 'Može', 'Odlično']
  return (
    <section className="wx-card" aria-label="Za šta je dan">
      <h2>Za šta je dan</h2>
      <ul className="wx-acts">
        {rows.map(([icon, name, score, why]) => (
          <li key={name}><Icon name={icon === 'puddle' || icon === 'ball' ? 'partly' : icon} size={32} /><span><b>{name}</b><small>{why}</small></span><em className={`s${name === 'Kišobran' ? 2 - score : score}`}>{name === 'Kišobran' ? ['Da', 'Možda', 'Ne'][score] : word[score]}</em></li>
        ))}
      </ul>
    </section>
  )
}

function Saved({ all, link }: { all?: Forecast[] | null; link: Ctx['link'] }) {
  const [saved] = useStored<string[]>('vr-sacuvani', ['sarajevo', 'mostar', 'banja-luka', 'tuzla'])
  const list = CITIES.map((c, i) => ({ ...c, f: all?.[i] })).filter((c) => saved.includes(c.slug))
  return (
    <section className="wx-card" aria-label="Sačuvani gradovi">
      <h2>Sačuvani gradovi</h2>
      {list.length === 0 && <p className="wx-lead">Na stranici grada dodirni „Sačuvaj grad“.</p>}
      <ul className="wx-saved">
        {list.map((c) => (
          <li key={c.slug}><a href={link({ p: 'item', v: c.slug })}><span>{c.name}</span>{c.f && <><Icon name={describe(c.f.code)[0]} size={24} /><b>{deg(c.f.temp)}</b></>}</a></li>
        ))}
      </ul>
    </section>
  )
}

function SaveCity({ slug }: { slug: string }) {
  const [saved, set] = useStored<string[]>('vr-sacuvani', ['sarajevo', 'mostar', 'banja-luka', 'tuzla'])
  const on = saved.includes(slug)
  return <button type="button" className="wx-save" aria-pressed={on} onClick={() => set((s) => (on ? s.filter((x) => x !== slug) : [...s, slug]))}>{on ? '★ Sačuvan' : '☆ Sačuvaj grad'}</button>
}

const Card = ({ title, children }: { title: string; children: React.ReactNode }) => <section className="wx-card"><h2>{title}</h2>{children}</section>

// ---- header ----

const Nav = ({ route, link }: Ctx) => {
  const tabs: [string, string, boolean][] = [
    ['Danas', link({ p: 'home' }), route.p === 'home'],
    ...([['po-satu', 'Po satu'], ['deset-dana', '10 dana'], ['karta', 'Karta'], ['kvalitet-zraka', 'Zrak'], ['gradovi', 'Gradovi']] as const)
      .map(([slug, name]): [string, string, boolean] => [name, link({ p: 'info', v: slug }), route.p === 'info' && route.v === slug]),
  ]
  return <>{tabs.map(([name, href, on]) => <a key={name} href={href} className={on ? 'on' : ''}>{name}</a>)}</>
}

/** One line under the header, as on the big sites: where you are and what it is like now. */
const Under = ({ link }: Ctx) => {
  const w = useChosen()
  if (!w.f) return null
  return (
    <a className="wx-ticker" href={link({ p: 'item', v: CITIES[w.city].slug })}>
      <b>{w.name}</b><Icon name={describe(w.f.code)[0]} size={24} /><b>{deg(w.f.temp)}</b>
      <span>{describe(w.f.code)[1]}{w.air ? ` · zrak: ${band(w.air.aqi)[1].toLowerCase()}` : ''}</span>
    </a>
  )
}

// ---- pages ----

const Home = (p: Ctx) => {
  const { c, link, grid } = p
  const w = useChosen()
  return (
    <>
      <h1 className="sr-only">{c.brand}</h1>
      <WeatherHero link={(v) => link({ p: 'item', v })} />
      {w.f && (
        <div className="wx-cols">
          <div>
            <Nowcast f={w.f} />
            <DayParts f={w.f} />
            {w.f.hours && <Card title={`48 sati: ${w.name}`}><Picker w={w} /><Meteogram hours={w.f.hours} /><a className="wx-more" href={link({ p: 'info', v: 'po-satu' })}>Tabela po satima</a></Card>}
            <Card title={`Narednih deset dana: ${w.name}`}><Week f={w.f} /><a className="wx-more" href={link({ p: 'info', v: 'deset-dana' })}>Detaljna prognoza</a></Card>
          </div>
          <aside>
            <Saved all={w.all} link={link} />
            <AirCard air={w.air} more={link({ p: 'info', v: 'kvalitet-zraka' })} />
            <SunMoon f={w.f} more={link({ p: 'info', v: 'sunce-i-mjesec' })} />
            <Activities f={w.f} air={w.air} />
          </aside>
        </div>
      )}
      <section className="cv-section"><h2>{c.section}</h2>{grid(c.items)}</section>
      {c.list && <section className="cv-section"><h2>{c.list.title}</h2><ul className="cv-list">{c.list.rows.map(([a, b]) => <li key={a}><span>{a}</span><b>{b}</b></li>)}</ul></section>}
      <Blocks cover={c.path} blocks={c.home} />
      <section className="cv-about"><h2>{c.about.title}</h2><p>{c.about.text[0]}</p><a href={link({ p: 'about' })}>Pročitaj više</a></section>
    </>
  )
}

const CityPage = ({ i, c, link, grid, crumbs }: Ctx & { i: Item }) => {
  const w = useChosen(i.city)
  const f = w.f
  return (
    <article className="cv-section">
      {crumbs([[i.cat, link({ p: 'cat', v: i.cat })], [i.name]])}
      <header className="wx-banner">
        <img src={`/img/${i.img}.jpg`} alt={i.name} />
        <div><h1>{i.name}</h1><p>{i.cat} · {CITIES[i.city!].alt} m nadmorske visine</p></div>
      </header>
      <div className="wx-jump">
        <SaveCity slug={i.slug} />
        {([['sada', 'Sada'], ['sati', 'Po satu'], ['dani', '10 dana'], ['grad', 'O gradu']] as const).map(([id, name]) => <a key={id} href={'#' + id}>{name}</a>)}
      </div>
      {!f ? <Unavailable all={w.missing ? null : undefined} retry={w.retry} /> : (
        <div className="wx-cols">
          <div>
            <section id="sada" className={`wx-panel wx-${f.night ? 'night' : describe(f.code)[0]}`} aria-label="Trenutno">
              <Reading f={f} />
              <Stats f={f} more={[
                ['Tačka rose', f.dew === undefined ? undefined : deg(f.dew)],
                ['Vidljivost', f.visibility === undefined ? undefined : `${num(f.visibility / 1000)} km`],
                ['Oblačnost', f.cloud === undefined ? undefined : `${Math.round(f.cloud)} %`],
                ['Udari vjetra', f.gusts === undefined ? undefined : `${Math.round(f.gusts)} km/h`],
              ]} />
            </section>
            <Nowcast f={f} />
            <DayParts f={f} />
            {f.hours && <section id="sati" className="wx-card"><h2>Narednih 48 sati</h2><Meteogram hours={f.hours} /></section>}
            <section id="dani" className="wx-card"><h2>Prognoza za deset dana</h2><Week f={f} /></section>
          </div>
          <aside>
            <AirCard air={w.air} more={link({ p: 'info', v: 'kvalitet-zraka' })} />
            <SunMoon f={f} />
            <Activities f={f} air={w.air} />
          </aside>
        </div>
      )}
      <section id="grad" className="cv-block">
        <h2>O gradu</h2>
        <p className="cv-lead">{i.intro}</p>
        <dl className="cv-facts">{i.facts!.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>
      <Blocks cover={c.path} blocks={i.blocks} />
      <section className="cv-section"><h2>Drugi gradovi</h2>{grid(c.items.filter((x) => x !== i).slice(0, 4))}</section>
    </article>
  )
}

const Waiting = ({ w }: { w: Chosen }) => <Unavailable all={w.missing ? null : undefined} retry={w.retry} />

const HourlyPage = () => {
  const w = useChosen()
  return (
    <>
      <Picker w={w} />
      {!w.f ? <Waiting w={w} /> : !w.f.hours ? <p className="cv-notice" role="status">Satnica trenutno nije dostupna.</p> : (
        <>
          <Card title={`Grafikon: ${w.name}`}><Meteogram hours={w.f.hours} /></Card>
          <Card title="Sat po sat">
            <table className="cv-table wx-hourly">
              <thead><tr><th scope="col">Sat</th><th scope="col">Vrijeme</th><th scope="col">Temp.</th><th scope="col">Padavine</th><th scope="col" className="hide-s">Vjetar</th><th scope="col" className="hide-s">Vlažnost</th></tr></thead>
              <tbody>
                {w.f.hours.slice(0, 48).map((h) => (
                  <tr key={h.time}>
                    <th scope="row">{h.time.slice(11, 16)}{h.time.slice(11, 13) === '00' && <span>{dayName(h.time.slice(0, 10), 2)}</span>}</th>
                    <td><span className="cv-wx"><Icon name={describe(h.code)[0]} size={24} /><span className="hide-s">{describe(h.code)[1]}</span></span></td>
                    <td><b style={{ color: tone(h.temp) }}>{deg(h.temp)}</b></td>
                    <td>{h.prob ?? 0}%{(h.rain ?? 0) >= 0.1 && ` · ${num(h.rain!)} mm`}</td>
                    <td className="hide-s">{h.wind === undefined ? '–' : `${Math.round(h.wind)} km/h ${h.dir === undefined ? '' : compass(h.dir)}`}</td>
                    <td className="hide-s">{h.humidity === undefined ? '–' : `${Math.round(h.humidity)} %`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </>
      )}
    </>
  )
}

const TenDaysPage = () => {
  const w = useChosen()
  const f = w.f
  return (
    <>
      <Picker w={w} />
      {!f ? <Waiting w={w} /> : (
        <>
          <Card title={`Deset dana: ${w.name}`}><Week f={f} /></Card>
          {f.hours && (
            <div className="wx-days">
              {f.days.slice(0, 10).map((d, i) => (
                <section key={d.date} className="wx-card">
                  <h2>{dayName(d.date, i)}, {+d.date.slice(8)}. {+d.date.slice(5, 7)}.</h2>
                  <p className="wx-lead">{describe(d.code)[1]}, od {deg(d.min)} do {deg(d.max)}. {d.rain >= 0.1 ? `Padavine ${num(d.rain)} mm.` : 'Bez padavina.'} Vjetar do {Math.round(d.wind)} km/h.</p>
                  <div className="wx-parts"><ul>
                    {partsOf(f.hours!, d.date).map((p) => (
                      <li key={p.name} className={p.code === undefined ? 'past' : ''}><b>{p.name}</b>{p.code === undefined ? <span>–</span> : <><Icon name={describe(p.code)[0]} size={28} /><span className="wx-temps">{deg(p.lo!)} / {deg(p.hi!)}</span></>}</li>
                    ))}
                  </ul></div>
                </section>
              ))}
            </div>
          )}
        </>
      )}
    </>
  )
}

const LAYERS = {
  temp: { name: 'Temperatura', text: (f: Forecast) => deg(f.temp), colour: (f: Forecast) => tone(f.temp) },
  rain: { name: 'Padavine danas', text: (f: Forecast) => `${Math.round(f.days[0].rain)} mm`, colour: (f: Forecast) => (f.days[0].rain >= 10 ? '#1d4f91' : f.days[0].rain >= 1 ? '#3b78d8' : '#c9d2dc') },
  wind: { name: 'Vjetar', text: (f: Forecast) => `${Math.round(f.wind ?? f.days[0].wind)} km/h`, colour: (f: Forecast) => ((f.wind ?? 0) >= 40 ? '#c8463a' : (f.wind ?? 0) >= 20 ? '#d0861a' : '#4c9a4a') },
}

const MapPage = ({ link }: Ctx) => {
  const [layer, setLayer] = useState<keyof typeof LAYERS>('temp')
  const [all, retry] = useForecasts()
  const at = usePlace()
  return (
    <>
      <div className="wx-seg" role="group" aria-label="Sloj karte">
        {(Object.keys(LAYERS) as (keyof typeof LAYERS)[]).map((k) => <button key={k} type="button" aria-pressed={layer === k} onClick={() => setLayer(k)}>{LAYERS[k].name}</button>)}
      </div>
      <div className="wx-hero wx-mapbox"><MapOfBih all={all} spot={at.spot} link={(v) => link({ p: 'item', v })} show={LAYERS[layer]} /></div>
      {!all && <Unavailable all={all} retry={retry} />}
    </>
  )
}

const AirPage = ({ link }: Ctx) => {
  const air = useAir()
  return (
    <>
      {air === undefined && <p className="wx-wait" role="status">Učitavanje mjerenja…</p>}
      {air === null && <p className="cv-notice" role="status">Podaci o zraku trenutno nisu dostupni.</p>}
      {air && (
        <table className="cv-table wx-air">
          <thead><tr><th scope="col">Grad</th><th scope="col">Indeks</th><th scope="col">Stanje</th><th scope="col" className="hide-s">PM2,5</th><th scope="col" className="hide-s">PM10</th></tr></thead>
          <tbody>
            {CITIES.map((c, i) => ({ c, a: air[i] })).sort((x, y) => y.a.aqi - x.a.aqi).map(({ c, a }) => (
              <tr key={c.slug}>
                <th scope="row"><a href={link({ p: 'item', v: c.slug })}>{c.name}</a></th>
                <td><b className="wx-dot" style={{ background: band(a.aqi)[2] }}>{Math.round(a.aqi)}</b></td>
                <td>{band(a.aqi)[1]}</td>
                <td className="hide-s">{a.pm25 === undefined ? '–' : `${Math.round(a.pm25)} µg/m³`}</td>
                <td className="hide-s">{a.pm10 === undefined ? '–' : `${Math.round(a.pm10)} µg/m³`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  )
}

const SunPage = () => {
  const w = useChosen()
  const m = moon(new Date())
  const date = (d: Date) => `${d.getDate()}. ${d.getMonth() + 1}. ${d.getFullYear()}.`
  return (
    <>
      <Picker w={w} />
      {!w.f ? <Waiting w={w} /> : (
        <>
          <SunMoon f={w.f} />
          <Card title={`Izlazak i zalazak: ${w.name}`}>
            <table className="cv-table">
              <thead><tr><th scope="col">Dan</th><th scope="col">Izlazak</th><th scope="col">Zalazak</th></tr></thead>
              <tbody>{w.f.days.map((d, i) => <tr key={d.date}><th scope="row">{dayName(d.date, i)} {+d.date.slice(8)}. {+d.date.slice(5, 7)}.</th><td>{clock(d.sunrise)}</td><td>{clock(d.sunset)}</td></tr>)}</tbody>
            </table>
          </Card>
          <Card title="Mjesečeve mijene">
            <p className="wx-lead">Trenutno: {m.name}, osvijetljeno {Math.round(m.lit * 100)}%. Sljedeći pun Mjesec oko {date(m.nextFull)}, a mlađak oko {date(m.nextNew)}</p>
          </Card>
        </>
      )}
    </>
  )
}

const CitiesPage = ({ c, grid }: Ctx) => <>{c.cats.map((cat) => <section key={cat} className="cv-section"><h2>{cat}</h2>{grid(c.items.filter((i) => i.cat === cat))}</section>)}</>

export const view: View = {
  Nav, Under, Home, Item: CityPage,
  pages: { 'po-satu': HourlyPage, 'deset-dana': TenDaysPage, karta: MapPage, 'kvalitet-zraka': AirPage, 'sunce-i-mjesec': SunPage, gradovi: CitiesPage },
}
