// The phone numbers the help shows: each organisation keeps its own, an admin keeps all of them.
import { useCallback, useEffect, useState } from 'react'
import { call, day, Empty, Face, Icon, Page, Peek, Tag, today, type Me } from './ui'

export type Line = { id: number; country: string; cat: string; key: string; num: string; name: Record<string, string>; note: Record<string, string>; checked_on: string; org: string }
const CATS: Record<string, string> = { urgent: 'Hitno', sos: 'SOS linija', houses: 'Sigurna kuća', legal: 'Pravna pomoć', children: 'Djeca', lgbti: 'LGBTI' }
const COUNTRIES: Record<string, string> = { bih: 'BiH', srb: 'Srbija', hrv: 'Hrvatska', cg: 'Crna Gora' }
const STALE_DAYS = 90
export const stale = (l: Line, now = Date.now()) => now - Date.parse(l.checked_on) > STALE_DAYS * 86_400_000
const blank = (org: string): Omit<Line, 'id'> => ({ country: 'bih', cat: 'sos', key: '', num: '', name: { bs: '', en: '' }, note: { bs: '', en: '' }, checked_on: today(), org })

export default function Lines({ me, lines, reload }: { me: Me; lines: Line[]; reload: () => void }) {
  const [form, setForm] = useState<(Omit<Line, 'id'> & { id?: number }) | null>(null)
  const [err, setErr] = useState('')
  useEffect(() => { reload() }, [reload])
  const close = useCallback(() => setForm(null), [])
  const edit = (l: Omit<Line, 'id'> & { id?: number }) => { setForm(l); setErr('') }

  async function save(e: React.FormEvent) {
    e.preventDefault()
    if (!form) return
    setErr('')
    try {
      await call(form.id ? 'PUT' : 'POST', form.id ? `/api/admin/lines/${form.id}` : '/api/admin/lines', form)
      setForm(null)
      reload()
    } catch { setErr('Nije sačuvano. Provjerite broj (cifre, razmaci i +), naziv i ključ (samo slova i cifre).') }
  }
  const checked = (l: Line) => call('PUT', `/api/admin/lines/${l.id}`, { ...l, checked_on: today() }).then(reload)
  const del = (l: Line) => confirm(`Obrisati ${l.num}?`) && call('DELETE', `/api/admin/lines/${l.id}`).then(reload, () => alert('Nije obrisano. Ugrađene i hitne brojeve mijenja samo administrator.'))
  const set = (k: 'name' | 'note', lang: string, v: string) => setForm((f) => f && { ...f, [k]: { ...f[k], [lang]: v } })

  return (
    <Page title="Brojevi" lead="Brojevi koje osoba vidi u pomoći. Svaki provjerite pozivom bar jednom u tri mjeseca." tools={<button type="button" className="primary" onClick={() => edit(blank(me.org))}><Icon n="plus" />Dodaj broj</button>}>
      {lines.length ? (
        <div className="list"><table className="db lines">
          <thead><tr><th>Naziv</th><th>Broj i vrsta</th><th>Organizacija</th><th>Provjeren</th><th><span className="sr">Radnje</span></th></tr></thead>
          <tbody>
            {lines.map((l) => (
              <tr key={l.id}>
                <th scope="row"><span className="person"><Face icon="phone" tone="none" /><span className="two"><span>{l.name.bs || l.name.en}</span><small>{l.note.bs || l.note.en || 'Bez napomene'}</small></span></span></th>
                <td className="num"><span className="two"><b>{l.num}</b><small><Tag c={l.cat === 'urgent' ? 'red' : 'blue'}>{CATS[l.cat]}</Tag></small></span></td>
                <td><span className="two"><span>{l.org}</span><small>{COUNTRIES[l.country]}</small></span></td>
                <td><Tag c={stale(l) ? 'red' : 'green'}>{day(l.checked_on)}</Tag></td>
                <td className="row-tools">
                  <button type="button" onClick={() => checked(l)}><Icon n="check" />Provjeren danas</button>
                  <button type="button" className="ghost sq" aria-label="Uredi" title="Uredi" onClick={() => edit(l)}><Icon n="pen" /></button>
                  <button type="button" className="ghost sq" aria-label="Obriši" title="Obriši" onClick={() => del(l)}><Icon n="trash" /></button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot><tr><td colSpan={3}><b>Ukupno: {lines.length}</b></td><td colSpan={2}>{lines.filter((l) => stale(l)).length ? <span className="late">Za provjeru: {lines.filter((l) => stale(l)).length}</span> : 'Svi su provjereni u zadnja tri mjeseca'}</td></tr></tfoot>
        </table></div>
      ) : <Empty icon="phone">Još nema brojeva. Pomoć zato prikazuje brojeve koji su ugrađeni u nju.</Empty>}
      {form && (
        <Peek label="Broj" kind="window" onClose={close} head={<h2 className="peek-title">{form.id ? 'Uredi broj' : 'Novi broj'}</h2>}>
          <form className="fields" onSubmit={save} aria-label="Broj telefona">
            <label>Naziv (bosanski)<input value={form.name.bs ?? ''} onChange={(e) => set('name', 'bs', e.target.value)} /></label>
            <label className="half">Broj<input inputMode="tel" value={form.num} onChange={(e) => setForm({ ...form, num: e.target.value })} required /></label>
            <label className="half">Vrsta<select value={form.cat} onChange={(e) => setForm({ ...form, cat: e.target.value })}>{Object.entries(CATS).filter(([k]) => k !== 'urgent' || me.role === 'admin').map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></label>
            <label className="half">Država<select value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })}>{Object.entries(COUNTRIES).map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></label>
            <label className="half">Provjeren dana<input type="date" value={form.checked_on} onChange={(e) => setForm({ ...form, checked_on: e.target.value })} /></label>
            {me.role === 'admin' && <label className="half">Organizacija<input value={form.org} onChange={(e) => setForm({ ...form, org: e.target.value })} /></label>}
            <label>Napomena (bosanski)<input value={form.note.bs ?? ''} onChange={(e) => set('note', 'bs', e.target.value)} /></label>
            <label>Naziv (engleski)<input value={form.name.en ?? ''} onChange={(e) => set('name', 'en', e.target.value)} /></label>
            <label>Napomena (engleski)<input value={form.note.en ?? ''} onChange={(e) => set('note', 'en', e.target.value)} /></label>
            <label>Ključ (samo ako mijenja ugrađeni broj, npr. sosFbih)<input value={form.key} onChange={(e) => setForm({ ...form, key: e.target.value })} /></label>
            {err && <p className="err" role="alert">{err}</p>}
            <div className="actions"><button className="primary">Sačuvaj</button><button type="button" onClick={close}>Odustani</button></div>
          </form>
        </Peek>
      )}
    </Page>
  )
}
