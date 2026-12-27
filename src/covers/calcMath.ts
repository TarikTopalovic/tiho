// The arithmetic of the calculator cover (CalcTool.tsx). Pure functions, no DOM.

/** 1 EUR in KM, fixed by law (currency board since 1999). */
export const EUR_KM = 1.95583
export const PDV_RATE = 0.17

/** Reads what a person types: "1.234,5", "1234,5" and "1234.5" are all 1234.5. Not a number gives NaN.
 *  A lone dot with three digits after it ("10.000") is a thousands dot, as people here write it; "0.125" stays a decimal. */
export function parseNum(input: string): number {
  const n = read(input)
  return n <= 1e12 ? n : NaN // past this the digits stop being real
}
function read(input: string): number {
  const s = input.replace(/[\s\u00a0]/g, '')
  if (!/^[\d.,]+$/.test(s) || !/\d/.test(s)) return NaN
  const at = Math.max(s.lastIndexOf(','), s.lastIndexOf('.'))
  if (at < 0) return Number(s)
  const sep = s[at]
  if (s.split(sep).length > 2) return new RegExp(`^\\d{1,3}(\\${sep}\\d{3})+$`).test(s) ? Number(s.replace(/[.,]/g, '')) : NaN // 1.234.567: only thousands
  const frac = s.slice(at + 1)
  const int = s.slice(0, at).replace(/[.,]/g, '')
  if (/[.,]/.test(frac)) return NaN
  if (sep === '.' && frac.length === 3 && /^[1-9]\d{0,2}$/.test(int)) return Number(int + frac)
  return Number(int + '.' + frac)
}

/** 1.234,56: dot between thousands, comma before the decimals. */
export function fmt(n: number, decimals = 2): string {
  if (!Number.isFinite(n)) return ''
  const k = 10 ** decimals
  const r = Math.round(Math.abs(n) * k + 1e-7) / k
  const [int, frac] = r.toFixed(decimals).split('.')
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return (n < 0 && r > 0 ? '-' : '') + grouped + (frac ? ',' + frac : '')
}

export const eurToKm = (eur: number) => eur * EUR_KM
export const kmToEur = (km: number) => km / EUR_KM

/** PDV on a price without it. */
export const addPdv = (net: number) => ({ net, pdv: net * PDV_RATE, gross: net * (1 + PDV_RATE) })
/** PDV taken out of a price that already has it. */
export const takeOutPdv = (gross: number) => ({ net: gross / (1 + PDV_RATE), pdv: gross - gross / (1 + PDV_RATE), gross })

/** Price after a discount of pct percent. */
export const discount = (price: number, pct: number) => ({ saving: (price * pct) / 100, final: price * (1 - pct / 100) })
/** pct percent of base. */
export const percentOf = (pct: number, base: number) => (base * pct) / 100
/** How many percent a is of b. */
export const share = (a: number, b: number) => (a / b) * 100

export type Row = { month: number; interest: number; principal: number; balance: number }
/** Annuity loan: the same instalment every month. yearlyPct is the nominal yearly interest. */
export function loan(amount: number, yearlyPct: number, months: number, show = 6) {
  const r = yearlyPct / 1200
  const pay = r === 0 ? amount / months : (amount * r) / -Math.expm1(-months * Math.log1p(r))
  const rows: Row[] = []
  let balance = amount
  for (let month = 1; month <= Math.min(show, months); month++) {
    const interest = balance * r
    const principal = pay - interest
    balance = Math.max(0, balance - principal)
    rows.push({ month, interest, principal, balance })
  }
  return { pay, total: pay * months, interest: pay * months - amount, rows }
}

// Kitchen measures. Volumes are the usual home ones; grams per ml are rough, they change with how a thing is packed.
export const SPOONS = { solja: { name: 'šolja', ml: 250 }, kasika: { name: 'kašika', ml: 15 }, kasicica: { name: 'kašičica', ml: 5 } } as const
export const STUFF = {
  brasno: { name: 'brašno', gPerMl: 0.53 }, secer: { name: 'šećer', gPerMl: 0.85 }, ulje: { name: 'ulje', gPerMl: 0.92 },
  mlijeko: { name: 'mlijeko', gPerMl: 1.03 }, riza: { name: 'riža', gPerMl: 0.85 },
} as const
export type SpoonKey = keyof typeof SPOONS
export type StuffKey = keyof typeof STUFF

export function measure(count: number, spoon: SpoonKey, stuff: StuffKey) {
  const ml = count * SPOONS[spoon].ml
  return { ml, g: ml * STUFF[stuff].gPerMl }
}
