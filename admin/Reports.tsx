// Reports: a Notion-like database of what people sent, as a table, a board or a map, and the panel where the team works on one.
import { useCallback, useEffect, useState } from 'react'
import { BORDER, H, project, W } from '../src/covers/bih'
import { police, TOWNS, type Near } from './places'
import { ago, call, Empty, Icon, Page, Peek, Pick, Tag, when, type Colour, type Me } from './ui'

export type Report = { id: number; created: number; updated: number; status: string; urgency: string; assignee: number | null; text: string; place: string; contact: string; name: string; how: string; lat: number | null; lon: number | null; accuracy: number | null; photos: number }
type Note = { id: number; kind: string; text: string; user: string | null; at: number }
type Full = Report & { notes: Note[] }

const STATUS: [string, string, Colour][] = [['new', 'Nova', 'red'], ['progress', 'U radu', 'yellow'], ['police', 'Kod policije', 'blue'], ['done', 'Završena', 'green']]
const URGENCY: [string, string, Colour][] = [['now', 'Odmah', 'red'], ['today', 'Danas', 'orange'], ['later', 'Nije hitno', 'gray']]
const HOW: Record<string, [string, Colour]> = { message: ['Samo poruka', 'orange'], call: ['Smije se zvati', 'green'], none: ['Ne javljati se', 'red'] }
const of = (list: [string, string, Colour][], v: string) => list.find((x) => x[0] === v) ?? list[0]
const Status = ({ r }: { r: Report }) => <Tag c={of(STATUS, r.status)[2]}>{of(STATUS, r.status)[1]}</Tag>
const Urgency = ({ r }: { r: Report }) => <Tag c={of(URGENCY, r.urgency)[2]}>{of(URGENCY, r.urgency)[1]}</Tag>
export const titleOf = (r: Report) => r.name || r.text || `Prijava ${r.id}`
const placeOf = (r: Report) => { const p = police(r); return r.place || (p ? `${p.town}${p.km ? `, ${p.km} km` : ''}` : r.lat !== null ? 'Izvan BiH' : 'Bez lokacije') }

type Member = { id: number; name: string; role: string }

export default function Reports({ list, reload, open, id, me }: { list: Report[] | null; reload: () => void; open: (id?: number) => void; id?: number; me: Me }) {
  const [view, setView] = useState<'table' | 'board' | 'map'>('table')
  const [q, setQ] = useState('')
  const [done, setDone] = useState(false)
  const [members, setMembers] = useState<Member[]>([])
  useEffect(() => { call<Member[]>('GET', '/api/admin/users').then((u) => setMembers(u.filter((x) => x.role === 'admin'))).catch(() => {}) }, [])
  const close = useCallback(() => open(), [open])

  const rank = (r: Report) => (r.status === 'done' ? 9 : 0) + (r.status === 'new' ? 0 : 3) + ['now', 'today', 'later'].indexOf(r.urgency)
  const rows = (list ?? [])
    .filter((r) => (done || r.status !== 'done') && [r.name, r.text, r.place, r.contact].join(' ').toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => rank(a) - rank(b) || (a.status === 'done' ? b.created - a.created : a.created - b.created)) // who waits longest comes first
  const who = (r: Report) => members.find((m) => m.id === r.assignee)?.name
  const Title = ({ r }: { r: Report }) => <button type="button" className="row-title" onClick={() => open(r.id)}>{titleOf(r)}</button>

  return (
    <Page emoji="📥" title="Prijave" lead="Sve što neko pošalje kroz „prijavu na novosti”. Nove i hitne su na vrhu.">
      <div className="views">
        <div className="tabs" role="group" aria-label="Prikaz">
          {([['table', 'Tabela'], ['board', 'Ploča'], ['map', 'Karta']] as const).map(([k, name]) => <button key={k} type="button" aria-pressed={view === k} onClick={() => setView(k)}><Icon n={k} />{name}</button>)}
        </div>
        <label className="find"><Icon n="search" /><input type="search" placeholder="Traži" aria-label="Traži u prijavama" value={q} onChange={(e) => setQ(e.target.value)} /></label>
        <label className="switch"><input type="checkbox" checked={done} onChange={(e) => setDone(e.target.checked)} />Prikaži završene</label>
      </div>
      {list && !rows.length && view !== 'board' && <Empty>{list.length ? 'Nijedna prijava ne odgovara.' : 'Još nema prijava. Kad neko pošalje obrazac, prijava se pojavi ovdje za nekoliko sekundi.'}</Empty>}

      {view === 'table' && !!rows.length && (
        <table className="db">
          <thead><tr><th>Prijava</th><th>Hitnost</th><th>Status</th><th>Mjesto</th><th>Javljanje</th><th>Zaduženi</th><th>Stiglo</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className={r.status === 'new' ? 'unread' : ''} onClick={() => open(r.id)}>
                <th scope="row"><Title r={r} /></th>
                <td><Urgency r={r} /></td>
                <td><Status r={r} /></td>
                <td className="cut" title={placeOf(r)}>{placeOf(r)}</td>
                <td><Tag c={HOW[r.how][1]}>{HOW[r.how][0]}</Tag></td>
                <td className="cut">{who(r) ?? <span className="muted">Niko</span>}</td>
                <td className="num">{ago(r.created)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {view === 'board' && (
        <div className="board">
          {STATUS.filter(([k]) => done || k !== 'done').map(([k, name, c]) => {
            const mine = rows.filter((r) => r.status === k)
            return (
              <section key={k} className={'lane ' + c}>
                <h2><Tag c={c}>{name}</Tag><span className="muted">{mine.length}</span></h2>
                {mine.map((r) => <button type="button" key={r.id} className="note-card" onClick={() => open(r.id)}><b>{titleOf(r)}</b><Urgency r={r} /><span className="muted">{placeOf(r)}</span><span className="muted">{ago(r.created)}</span></button>)}
              </section>
            )
          })}
        </div>
      )}
      {view === 'map' && !!rows.length && (
        <div className="mapview">
          <Bih pins={rows.filter((r) => r.lat !== null)} onPin={open} />
          <div className="maplist">{rows.map((r) => <button type="button" key={r.id} className="line" onClick={() => open(r.id)}><span className="grow"><span className="cut">{titleOf(r)}</span><span className="muted cut">{placeOf(r)}{r.lat === null ? ', bez tačne lokacije' : ''}</span></span><Urgency r={r} /></button>)}</div>
        </div>
      )}
      {id !== undefined && <One key={id} id={id} members={members} me={me} onClose={close} reload={reload} />}
    </Page>
  )
}

/** BiH drawn from the bundled outline: no map service ever learns where a person is. */
function Bih({ pins, onPin }: { pins: Report[]; onPin?: (id: number) => void }) {
  return (
    <div className="bih" style={{ aspectRatio: `${W} / ${H}` }}>
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <path d={BORDER} />
        {TOWNS.filter((t) => ['Sarajevo', 'Banja Luka', 'Mostar', 'Tuzla', 'Zenica', 'Bihać', 'Trebinje', 'Bijeljina', 'Goražde', 'Livno', 'Doboj'].includes(t.name)).map((t) => { const [x, y] = project(t.lat, t.lon); return <g key={t.name} className={['Doboj', 'Goražde', 'Livno', 'Zenica'].includes(t.name) ? 'minor' : ''}><circle cx={x} cy={y} r="5" /><text x={x > 880 ? x - 24 : x + 24} y={y + 10} textAnchor={x > 880 ? 'end' : 'start'}>{t.name}</text></g> })}
      </svg>
      {pins.map((r) => {
        const [x, y] = project(r.lat!, r.lon!)
        if (x < 0 || y < 0 || x > W || y > H) return null
        const style = { left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }
        return onPin ? <button key={r.id} type="button" className={'pin ' + of(URGENCY, r.urgency)[2]} style={style} aria-label={`${titleOf(r)}, ${placeOf(r)}`} onClick={() => onPin(r.id)} /> : <span key={r.id} className={'pin ' + of(URGENCY, r.urgency)[2]} style={style} />
      })}
    </div>
  )
}

const forPolice = (r: Full, near: Near | null) => [
  'Prijava nasilja u porodici',
  `Primljeno: ${when(r.created)}`,
  r.name && `Ime: ${r.name}`,
  r.place && `Adresa: ${r.place}`,
  r.lat !== null && `Lokacija telefona: ${r.lat}, ${r.lon}${r.accuracy !== null ? ` (tačnost ${Math.round(r.accuracy)} m)` : ''}`,
  near && `Najbliži grad: ${near.town}`,
  r.text && `Šta je osoba napisala: ${r.text}`,
  r.contact && `Kontakt: ${r.contact} (${r.how === 'message' ? 'samo poruka, ne zvati' : HOW[r.how][0].toLowerCase()})`,
].filter(Boolean).join('\n')

function One({ id, members, me, onClose, reload }: { id: number; members: Member[]; me: Me; onClose: () => void; reload: () => void }) {
  const [r, setR] = useState<Full | null>(null)
  const [gone, setGone] = useState(false)
  const [text, setText] = useState('')
  const [said, setSaid] = useState('')
  const load = useCallback(() => call<Full>('GET', `/api/admin/reports/${id}`).then(setR, () => setGone(true)), [id])
  useEffect(() => { load() }, [load])
  const after = async (p: Promise<unknown>, ok = '') => { try { await p; setSaid(ok) } catch { setSaid('Nije sačuvano. Provjerite vezu i pokušajte ponovo.') } await load(); reload() }
  const put = (b: object) => after(call('PUT', `/api/admin/reports/${id}`, b))
  const near = r && police(r)
  async function called(whom: string) {
    await after(call('POST', `/api/admin/reports/${id}/notes`, { kind: 'call', text: whom }))
    await put({ status: 'police', ...(r!.assignee === null ? { assignee: me.id } : {}) })
  }
  async function copy() { try { await navigator.clipboard.writeText(forPolice(r!, near)); setSaid('Podaci su kopirani.') } catch { setSaid('Kopiranje nije uspjelo.') } }
  async function remove() { if (confirm('Obrisati ovu prijavu zauvijek?')) { await call('DELETE', `/api/admin/reports/${id}`).catch(() => {}); reload(); onClose() } }

  return (
    <Peek label={`Prijava ${id}`} onClose={onClose} tools={r && <button type="button" className="ghost" onClick={remove}><Icon n="trash" />Obriši</button>}>
      {gone && <Empty>Ova prijava više ne postoji.</Empty>}
      {r && (
        <>
          <h2 className="peek-title">{r.name || `Prijava ${r.id}`}</h2>
          <dl className="props">
            <dt>Status</dt><dd><Pick label="Status" value={r.status} options={STATUS.map(([v, n]) => [v, n])} colour={of(STATUS, r.status)[2]} onPick={(status) => put({ status })} /></dd>
            <dt>Hitnost</dt><dd><Pick label="Hitnost" value={r.urgency} options={URGENCY.map(([v, n]) => [v, n])} colour={of(URGENCY, r.urgency)[2]} onPick={(urgency) => put({ urgency })} /></dd>
            <dt>Zadužena osoba</dt><dd><Pick label="Zadužena osoba" value={String(r.assignee ?? '')} options={[['', 'Niko'], ...members.map((m) => [String(m.id), m.name] as [string, string])]} colour="gray" onPick={(v) => put({ assignee: v ? +v : null })} /></dd>
            <dt>Stiglo</dt><dd>{when(r.created)} <span className="muted">({ago(r.created)})</span></dd>
            <dt>Kontakt</dt><dd>{r.contact || <span className="muted">Nije ostavljen</span>}</dd>
            <dt>Javljanje</dt><dd><Tag c={HOW[r.how][1]}>{HOW[r.how][0]}</Tag>{r.how === 'message' && 'Ne zvati'}</dd>
            <dt>Adresa</dt><dd>{r.place || <span className="muted">Nije upisana</span>}</dd>
          </dl>

          <section className="callout" aria-label="Policija">
            <span className="callout-emoji" aria-hidden="true">🚓</span>
            <div>
              {near ? (
                <>
                  <h3>{near.unit.name}</h3>
                  <p>Najbliži grad je {near.town}{near.km ? `, ${near.km} km od osobe` : ''}.{near.also ? ` Lokacija je blizu granice, moguće je nadležna i ${near.also.name}${near.also.phone ? ` (${near.also.phone})` : ''}.` : ''}</p>
                </>
              ) : <h3>{r.lat !== null ? 'Lokacija je izvan BiH' : 'Ne zna se koja je policija najbliža'}</h3>}
              <p className="muted">Broj 122 spaja s policijom tamo gdje ste vi, a ne tamo gdje je osoba.{near && <> Broj ispod je {near.unit.kind}, <a href={near.unit.source!} target="_blank" rel="noreferrer">sa zvanične stranice</a>. Ako se ne javljaju, tražite od 122 da vas spoje.</>}</p>
              <div className="actions">
                {near?.unit.phone && <a className="button red" href={`tel:${near.unit.phone.replace(/[^+0-9]/g, '')}`}><Icon n="phone" />{near.unit.phone}</a>}
                <button type="button" onClick={copy}><Icon n="copy" />Kopiraj podatke</button>
                <button type="button" onClick={() => called(near ? `${near.unit.name}, ${near.unit.phone}` : '122')}><Icon n="check" />Policija je pozvana</button>
              </div>
              <p role="status" className="said">{said}</p>
            </div>
          </section>

          {r.text && <section><h3>Šta je osoba napisala</h3><p className="quote">{r.text}</p></section>}
          {!!r.photos && <section><h3>Slike</h3><div className="shots">{Array.from({ length: r.photos }, (_, n) => <a key={n} href={`/api/admin/reports/${r.id}/photos/${n}`} target="_blank" rel="noreferrer"><img src={`/api/admin/reports/${r.id}/photos/${n}`} alt={`Slika ${n + 1}`} /></a>)}</div></section>}
          {r.lat !== null && (
            <section>
              <h3>Lokacija</h3>
              <p><code>{r.lat.toFixed(5)}, {r.lon!.toFixed(5)}</code>{r.accuracy !== null && <span className="muted"> tačnost {Math.round(r.accuracy)} m</span>}</p>
              <Bih pins={[r]} />
              <a className="button" href={`https://www.google.com/maps?q=${r.lat},${r.lon}`} target="_blank" rel="noreferrer"><Icon n="link" />Otvori na Google karti</a>
              <p className="muted">Google tada vidi ovu lokaciju. Karta iznad je ne šalje nikome.</p>
            </section>
          )}

          <section>
            <h3>Bilješke</h3>
            <ul className="trail">{r.notes.map((n) => <li key={n.id} className={n.kind === 'note' ? 'said-by' : ''}><b>{n.user ?? 'Obrisan račun'}</b> <span className="muted">{when(n.at)}</span><br />{line(n)}</li>)}</ul>
            <form className="comment" onSubmit={(e) => { e.preventDefault(); if (text.trim()) after(call('POST', `/api/admin/reports/${id}/notes`, { text })).then(() => setText('')) }}>
              <label><span className="sr">Nova bilješka</span><textarea rows={2} placeholder="Dodaj bilješku za tim" value={text} onChange={(e) => setText(e.target.value)} /></label>
              <button className="primary" disabled={!text.trim()}>Sačuvaj bilješku</button>
            </form>
          </section>
        </>
      )}
    </Peek>
  )
}
function line(n: Note) {
  if (n.kind === 'status') return <>status: <Tag c={of(STATUS, n.text)[2]}>{of(STATUS, n.text)[1]}</Tag></>
  if (n.kind === 'urgency') return <>hitnost: <Tag c={of(URGENCY, n.text)[2]}>{of(URGENCY, n.text)[1]}</Tag></>
  if (n.kind === 'assignee') return n.text ? <>zadužena osoba: {n.text}</> : <>niko više nije zadužen</>
  if (n.kind === 'call') return <>pozvana policija: {n.text}</>
  return n.text
}
