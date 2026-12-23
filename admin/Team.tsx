// Accounts (admins), the log of who did what (admins), and your own settings.
import { useCallback, useEffect, useState } from 'react'
import { ago, call, Icon, Page, Peek, Tag, when, type Me } from './ui'

type User = { id: number; email: string; name: string; org: string; role: 'admin' | 'ngo'; seen: number | null }
const ROLE = { admin: 'Tim', ngo: 'Organizacija' }
const WHY: Record<string, string> = { 400: 'Nije sačuvano. Lozinka mora imati bar 12 znakova, a e-mail mora biti ispravan.', 403: 'Trenutna lozinka nije tačna.', 409: 'Taj e-mail već ima račun.', 429: 'Previše pokušaja. Sačekajte deset minuta.' }
const why = (e: unknown) => WHY[(e as Error).message] ?? 'Nije sačuvano. Provjerite vezu.'
/** 16 letters and digits without the ones that look alike. */
const newPassword = () => { const abc = 'abcdefghjkmnpqrstuvwxyz23456789'; let s = ''; while (s.length < 16) for (const b of crypto.getRandomValues(new Uint8Array(32))) if (b < 248 && s.length < 16) s += abc[b % 31]; return s }

export function Team({ me }: { me: Me }) {
  const [users, setUsers] = useState<User[]>([])
  const [form, setForm] = useState<{ id?: number; email: string; name: string; org: string; role: string; password: string } | null>(null)
  const [err, setErr] = useState('')
  const load = useCallback(() => call<User[]>('GET', '/api/admin/users').then(setUsers).catch(() => {}), [])
  useEffect(() => { load() }, [load])
  const close = useCallback(() => setForm(null), [])
  async function save(e: React.FormEvent) {
    e.preventDefault()
    if (!form) return
    try {
      await call(form.id ? 'PUT' : 'POST', '/api/admin/users' + (form.id ? '/' + form.id : ''), { ...form, password: form.password || undefined })
      close(); load()
    } catch (x) { setErr(why(x)) }
  }
  const del = async (u: User) => { if (confirm(`Obrisati račun ${u.email}?`)) { await call('DELETE', '/api/admin/users/' + u.id).catch(() => {}); close(); load() } }
  const open = (f: typeof form) => { setErr(''); setForm(f) }
  return (
    <Page title="Tim" lead="Tim vidi prijave i zove policiju. Organizacije vide samo razgovore i svoje brojeve." tools={<button type="button" className="primary" onClick={() => open({ email: '', name: '', org: me.org, role: 'admin', password: newPassword() })}><Icon n="plus" />Dodaj osobu</button>}>
      <div className="list"><table className="db">
        <thead><tr><th>Ime</th><th>E-mail</th><th>Uloga</th><th>Organizacija</th><th>Zadnja prijava</th></tr></thead>
        <tbody>{users.map((u) => (
          <tr key={u.id} onClick={() => open({ ...u, password: '' })}>
            <th scope="row"><button type="button" className="row-title">{u.name || u.email}</button></th>
            <td>{u.email}</td><td><Tag c={u.role === 'admin' ? 'purple' : 'gray'}>{ROLE[u.role]}</Tag></td><td>{u.org}</td><td className="num">{u.seen ? ago(u.seen) : 'Nikad'}</td>
          </tr>
        ))}</tbody>
      </table></div>
      {form && (
        <Peek label="Račun" kind="window" onClose={close} tools={form.id && form.id !== me.id ? <button type="button" className="ghost" onClick={() => del(users.find((u) => u.id === form.id)!)}><Icon n="trash" />Obriši račun</button> : undefined}>
          <h2 className="peek-title">{form.id ? form.name || form.email : 'Nova osoba'}</h2>
          <form className="fields" onSubmit={save} aria-label="Račun">
            <label className="half">Ime<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label>
            <label className="half">E-mail<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} disabled={!!form.id} required /></label>
            <label className="half">Uloga<select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} disabled={form.id === me.id}><option value="admin">Tim: vidi prijave</option><option value="ngo">Organizacija: razgovori i brojevi</option></select></label>
            <label className="half">Organizacija<input value={form.org} onChange={(e) => setForm({ ...form, org: e.target.value })} required /></label>
            <label>{form.id ? 'Nova lozinka (prazno: ostaje ista)' : 'Početna lozinka'}<input value={form.password} minLength={12} autoComplete="off" onChange={(e) => setForm({ ...form, password: e.target.value })} required={!form.id} /></label>
            <p className="muted">Lozinku prenesite osobi lično ili telefonom. Poslije je ne možete ponovo vidjeti.</p>
            {err && <p className="err" role="alert">{err}</p>}
            <div className="actions"><button className="primary">Sačuvaj</button><button type="button" onClick={close}>Odustani</button></div>
          </form>
        </Peek>
      )}
    </Page>
  )
}

const DID: Record<string, string> = {
  login: 'Prijava u panel', logout: 'Odjava', password: 'Promjena svoje lozinke', 'report.open': 'Otvorena prijava', 'report.status': 'Status prijave', 'report.call': 'Pozvana policija', 'report.delete': 'Obrisana prijava',
  'chat.claim': 'Preuzet razgovor', 'line.create': 'Dodan broj', 'line.update': 'Izmijenjen broj', 'line.checked': 'Provjeren broj', 'line.delete': 'Obrisan broj', 'user.create': 'Dodana osoba', 'user.update': 'Izmijenjen račun', 'user.password': 'Nova lozinka za račun', 'user.delete': 'Obrisan račun',
}
const STATES: Record<string, string> = { new: 'nova', progress: 'u radu', police: 'kod policije', done: 'završena' }
export function Log() {
  const [rows, setRows] = useState<{ id: number; user: string | null; action: string; target: string; at: number }[]>([])
  useEffect(() => { call<typeof rows>('GET', '/api/admin/audit').then(setRows).catch(() => {}) }, [])
  return (
    <Page title="Dnevnik rada" lead="Ko je šta otvorio ili promijenio, zadnjih 200 zapisa. Zapisi se čuvaju godinu dana i ne mogu se mijenjati.">
      <div className="list"><table className="db">
        <thead><tr><th>Radnja</th><th>Na čemu</th><th>Ko</th><th>Kada</th></tr></thead>
        <tbody>{rows.map((r) => <tr key={r.id}><th scope="row">{DID[r.action] ?? r.action}</th><td>{r.target.replace(/ (new|progress|police|done)$/, (_, s) => ', ' + STATES[s])}</td><td>{r.user ?? 'Obrisan račun'}</td><td className="num">{when(r.at)}</td></tr>)}</tbody>
      </table></div>
    </Page>
  )
}

export function Settings({ me, sound, onSound, onOut }: { me: Me; sound: boolean; onSound: (on: boolean) => void; onOut: () => void }) {
  const [old, setOld] = useState('')
  const [password, setPassword] = useState('')
  const [said, setSaid] = useState('')
  async function save(e: React.FormEvent) {
    e.preventDefault()
    try { await call('POST', '/api/admin/password', { old, password }); setOld(''); setPassword(''); setSaid('Lozinka je promijenjena. Drugi uređaji su odjavljeni.') } catch (x) { setSaid(why(x)) }
  }
  return (
    <Page title="Postavke">
      <div className="cols">
        <div className="col">
          <section className={me.role === 'admin' ? 'box' : 'box fill'}>
            <h2>Vaš račun</h2>
            <dl className="props"><dt>Ime</dt><dd>{me.name}</dd><dt>E-mail</dt><dd>{me.email}</dd><dt>Uloga</dt><dd><Tag c={me.role === 'admin' ? 'purple' : 'gray'}>{ROLE[me.role]}</Tag></dd></dl>
            <div className="actions"><button type="button" onClick={onOut}><Icon n="out" />Odjavi se</button></div>
          </section>
          {me.role === 'admin' && <section className="box fill"><h2>Zvuk</h2><label className="switch"><input type="checkbox" checked={sound} onChange={(e) => onSound(e.target.checked)} />Zvučni signal kad stigne hitna prijava</label></section>}
        </div>
        <div className="col">
          <section className="box fill">
            <h2>Promjena lozinke</h2>
            <form className="fields" onSubmit={save} aria-label="Promjena lozinke">
              <label>Trenutna lozinka<input type="password" autoComplete="current-password" value={old} onChange={(e) => setOld(e.target.value)} required /></label>
              <label>Nova lozinka (bar 12 znakova)<input type="password" autoComplete="new-password" minLength={12} value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
              <p role="status">{said}</p>
              <div className="actions"><button className="primary">Promijeni lozinku</button></div>
            </form>
          </section>
        </div>
        <div className="col">
          <section className="box fill">
            <h2>Sigurnost</h2>
            <details open><summary>Na ovom uređaju</summary><ul>
              <li>Na zajedničkom uređaju se uvijek odjavite. Inače prijava traje 12 sati.</li>
              <li>Panel ne ostavljajte otvoren tamo gdje ga drugi mogu vidjeti.</li>
              <li>Ključevi razgovora ostaju u ovom pregledniku. Ako obrišete njegove podatke, preuzete razgovore više ne možete otvoriti.</li>
            </ul></details>
            <details open><summary>Lozinka</summary><ul>
              <li>Ne šaljite je porukom ni e-mailom.</li>
              <li>Kad je promijenite, vaši drugi uređaji se odjave.</li>
            </ul></details>
            <details open><summary>Ko šta vidi</summary><ul>
              <li>Tim vidi prijave i zove policiju. Organizacije vide samo razgovore i svoje brojeve.</li>
              <li>Ko je šta otvorio ili promijenio piše u dnevniku rada, godinu dana.</li>
            </ul></details>
          </section>
        </div>
      </div>
    </Page>
  )
}
