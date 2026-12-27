// The calculator on a calculator page (Item.calc). Numbers are typed with a comma or a dot and shown as 1.234,56.
import { useId, useState, type ReactNode } from 'react'
import {
  EUR_KM, SPOONS, STUFF, addPdv, discount, eurToKm, fmt, kmToEur, loan, measure, parseNum, percentOf, share, takeOutPdv,
  type SpoonKey, type StuffKey,
} from './calcMath'

type Kind = 'km' | 'pdv' | 'popust' | 'kredit' | 'mjere'

function Num({ label, value, set }: { label: string; value: string; set: (v: string) => void }) {
  const id = useId()
  return (
    <div className="calc-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} type="text" inputMode="decimal" autoComplete="off" value={value} onChange={(e) => set(e.target.value)} />
    </div>
  )
}

function Pick<T extends string>({ label, value, set, options }: { label: string; value: T; set: (v: T) => void; options: [T, string][] }) {
  const id = useId()
  return (
    <div className="calc-field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => set(e.target.value as T)}>
        {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    </div>
  )
}

const Out = ({ rows }: { rows: [string, string][] }) => (
  <dl className="calc-out" aria-live="polite">
    {rows.map(([k, v], i) => <div key={k} className={i === 0 ? 'calc-main' : undefined}><dt>{k}</dt><dd>{v}</dd></div>)}
  </dl>
)
const Hint = ({ children }: { children: ReactNode }) => <p className="calc-hint" aria-live="polite">{children}</p>
const ok = (...n: number[]) => n.every((x) => Number.isFinite(x) && x >= 0)

function Km() {
  const [v, setV] = useState('100')
  const [dir, setDir] = useState<'eur' | 'km'>('eur')
  const n = parseNum(v)
  return (
    <>
      <Num label="Iznos" value={v} set={setV} />
      <Pick label="Smjer" value={dir} set={setDir} options={[['eur', 'Eura u marke'], ['km', 'Marke u eure']]} />
      {ok(n)
        ? <Out rows={dir === 'eur' ? [[fmt(n) + ' EUR je', fmt(eurToKm(n)) + ' KM']] : [[fmt(n) + ' KM je', fmt(kmToEur(n)) + ' EUR']]} />
        : <Hint>Upišite iznos, na primjer 1.234,56.</Hint>}
      <p className="calc-note">Kurs: 1 EUR = {fmt(EUR_KM, 5)} KM</p>
    </>
  )
}

function Pdv() {
  const [v, setV] = useState('100')
  const [mode, setMode] = useState<'add' | 'out'>('add')
  const n = parseNum(v)
  const r = mode === 'add' ? addPdv(n) : takeOutPdv(n)
  return (
    <>
      <Num label={mode === 'add' ? 'Iznos bez PDV-a (KM)' : 'Iznos sa PDV-om (KM)'} value={v} set={setV} />
      <Pick label="Šta računamo" value={mode} set={setMode} options={[['add', 'Dodaj PDV od 17 %'], ['out', 'Izdvoji PDV iz iznosa']]} />
      {ok(n)
        ? <Out rows={mode === 'add'
          ? [['Sa PDV-om', fmt(r.gross) + ' KM'], ['PDV', fmt(r.pdv) + ' KM'], ['Bez PDV-a', fmt(r.net) + ' KM']]
          : [['Bez PDV-a', fmt(r.net) + ' KM'], ['PDV u iznosu', fmt(r.pdv) + ' KM'], ['Sa PDV-om', fmt(r.gross) + ' KM']]} />
        : <Hint>Upišite iznos, na primjer 117.</Hint>}
    </>
  )
}

function Popust() {
  const [mode, setMode] = useState<'cijena' | 'dio' | 'udio'>('cijena')
  const [a, setA] = useState('80')
  const [b, setB] = useState('20')
  const x = parseNum(a), y = parseNum(b)
  const labels = { cijena: ['Cijena (KM)', 'Popust (%)'], dio: ['Postotak (%)', 'Od iznosa'], udio: ['Dio', 'Cjelina'] }[mode]
  let out: [string, string][] | null = null
  if (ok(x, y)) {
    if (mode === 'cijena') { if (y <= 100) { const d = discount(x, y); out = [['Za platiti', fmt(d.final) + ' KM'], ['Ušteda', fmt(d.saving) + ' KM']] } }
    else if (mode === 'dio') out = [[fmt(x) + ' % od ' + fmt(y) + ' je', fmt(percentOf(x, y))]]
    else if (y > 0) out = [[fmt(x) + ' je', fmt(share(x, y)) + ' % od ' + fmt(y)]]
  }
  return (
    <>
      <Pick label="Šta računamo" value={mode} set={setMode} options={[['cijena', 'Cijena sa popustom'], ['dio', 'Koliko je postotak od iznosa'], ['udio', 'Koliko posto je dio od cjeline']]} />
      <Num label={labels[0]} value={a} set={setA} />
      <Num label={labels[1]} value={b} set={setB} />
      {out ? <Out rows={out} /> : <Hint>{mode === 'cijena' ? 'Upišite cijenu i popust od 0 do 100 %.' : 'Upišite dva broja (cjelina ne može biti nula).'}</Hint>}
    </>
  )
}

const first = (n: number) => (n === 1 ? 'Prvi mjesec' : n < 5 ? `Prva ${n} mjeseca` : `Prvih ${n} mjeseci`)

function Kredit() {
  const [amount, setAmount] = useState('10.000')
  const [rate, setRate] = useState('6')
  const [months, setMonths] = useState('60')
  const a = parseNum(amount), r = parseNum(rate), m = parseNum(months)
  const good = a > 0 && r >= 0 && r <= 100 && Number.isInteger(m) && m >= 1 && m <= 600
  const l = good ? loan(a, r, m) : null
  return (
    <>
      <Num label="Iznos kredita (KM)" value={amount} set={setAmount} />
      <Num label="Kamata godišnje (%)" value={rate} set={setRate} />
      <Num label="Rok (mjeseci)" value={months} set={setMonths} />
      {l ? (
        <>
          <Out rows={[['Mjesečna rata', fmt(l.pay) + ' KM'], ['Ukupno vraćate', fmt(l.total) + ' KM'], ['Od toga kamata', fmt(l.interest) + ' KM']]} />
          <div className="calc-scroll" role="region" tabIndex={0} aria-label={first(l.rows.length)}>
            <table className="calc-table">
              <caption>{first(l.rows.length)}</caption>
              <thead><tr><th scope="col">Mjesec</th><th scope="col">Kamata</th><th scope="col">Glavnica</th><th scope="col">Ostaje</th></tr></thead>
              <tbody>
                {l.rows.map((x) => <tr key={x.month}><th scope="row">{x.month}</th><td>{fmt(x.interest)}</td><td>{fmt(x.principal)}</td><td>{fmt(x.balance)}</td></tr>)}
              </tbody>
            </table>
          </div>
        </>
      ) : <Hint>Iznos mora biti veći od nule, kamata između 0 i 100, a rok cijeli broj mjeseci do 600.</Hint>}
    </>
  )
}

function Mjere() {
  const [count, setCount] = useState('1')
  const [spoon, setSpoon] = useState<SpoonKey>('solja')
  const [stuff, setStuff] = useState<StuffKey>('brasno')
  const n = parseNum(count)
  const r = measure(n, spoon, stuff)
  return (
    <>
      <Num label="Koliko" value={count} set={setCount} />
      <Pick label="Mjera" value={spoon} set={setSpoon} options={(Object.keys(SPOONS) as SpoonKey[]).map((k) => [k, SPOONS[k].name])} />
      <Pick label="Namirnica" value={stuff} set={setStuff} options={(Object.keys(STUFF) as StuffKey[]).map((k) => [k, STUFF[k].name])} />
      {ok(n)
        ? <Out rows={[['Težina', fmt(r.g, 0) + ' g'], ['Zapremina', fmt(r.ml, 0) + ' ml']]} />
        : <Hint>Upišite broj, na primjer 0,5.</Hint>}
      <p className="calc-note">Računamo šolju od 250 ml, kašiku od 15 ml i kašičicu od 5 ml. Težina je okvirna.</p>
    </>
  )
}

const TOOLS = { km: Km, pdv: Pdv, popust: Popust, kredit: Kredit, mjere: Mjere }

export default function CalcTool({ kind }: { kind: Kind }) {
  const Tool = TOOLS[kind]
  return <form className="calc" onSubmit={(e) => e.preventDefault()}><Tool /></form>
}
