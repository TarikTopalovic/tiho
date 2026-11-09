import { useState } from 'react'
import { SECRET, credits, type Cover as C } from './covers'

const norm = (s: string) => s.trim().toLowerCase()

export default function Cover({ c, onSecret }: { c: C; onSecret: () => void }) {
  const [q, setQ] = useState('')
  const [toast, setToast] = useState('')
  const [credit, setCredit] = useState(false)
  const shown = c.items.filter((i) => (i.name + ' ' + i.desc).toLowerCase().includes(norm(q)))
  const say = () => { setToast(c.toast); setTimeout(() => setToast(''), 2400) }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (norm(q) === SECRET) { setQ(''); onSecret() } // the only door into Tiho
  }

  return (
    <div className={`cover c-${c.id}`}>
      <header className="cv-head">
        <div className="cv-bar">
          <span className="cv-brand">{c.brand}</span>
          <span className="cv-tag">{c.tagline}</span>
        </div>
        <nav className="cv-nav">{c.nav.map((n) => <button key={n} type="button" onClick={say}>{n}</button>)}</nav>
        <form className="cv-search" role="search" onSubmit={submit}>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={c.search} aria-label={c.search} autoComplete="off" />
          <button type="submit" aria-label="Traži">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m20 20-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </form>
      </header>

      <main className="cv-main">
        {!q && (
          <section className="cv-hero">
            <img src={`/img/${c.items[0].img}.jpg`} alt="" />
            <div className="cv-hero-text">
              <span className="cv-kicker">{c.kicker}</span>
              <h1>{c.hero}</h1>
              <p>{c.heroText}</p>
              <button type="button" className="cv-cta" onClick={say}>{c.cta}</button>
            </div>
          </section>
        )}
        <section className="cv-section">
          <h2>{q ? `Rezultati za „${q}”` : c.section}</h2>
          {shown.length === 0 && <p className="cv-none">Nema rezultata. Probaj drugu riječ.</p>}
          <div className="cv-grid">
            {shown.map((i) => (
              <button type="button" className="cv-card" key={i.img} onClick={say}>
                <img src={`/img/${i.img}.jpg`} alt={i.name} loading="lazy" />
                <span className="cv-card-body">
                  <span className="cv-card-name">{i.name}</span>
                  <span className="cv-card-meta">{i.meta}</span>
                  <span className="cv-card-desc">{i.desc}</span>
                </span>
              </button>
            ))}
          </div>
        </section>
      </main>

      <footer className="cv-foot">
        <span>{c.footer}</span>
        <button type="button" onClick={() => setCredit(!credit)}>Fotografije: Wikimedia Commons</button>
        {credit && (
          <ul className="cv-credits">
            {c.items.map((i) => { const k = credits[i.img]; return <li key={i.img}><a href={k.url} rel="noreferrer noopener" target="_blank">{i.name}</a>: {k.author}, {k.license}</li> })}
          </ul>
        )}
      </footer>
      {toast && <div className="cv-toast" role="status">{toast}</div>}
    </div>
  )
}
