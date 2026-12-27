// Šta Skuhati, Hanan's meal-idea helper: one big box for ingredients on the home page that answers right there, three
// ideas to tap, categories that each give a recipe at once, and a "Brzi recept" pill in the header. The box is the door
// too: it asks ctx.door first, and any other words get an answer on the page, with no new address and no history entry.
/* oxlint-disable react/only-export-components -- a view hands its parts over as one object (view.ts), like every cover's */
import { useEffect, useState } from 'react'
import Icon from './Icons'
import { anyRecipe, ideas, ofCat } from './kuhar'
import { Pic } from './Special'
import type { Ctx, View } from './view'
import './calm.css'

type Idea = ReturnType<typeof ideas> & { at: number; asked: string }
const QUICK = 'brzi-recept' // the header's pill asks the home page for a recipe
const reveal = () => requestAnimationFrame(() => document.getElementById('ap-idea')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }))
// Each category card carries a photo of one of its own dishes, darkened at the bottom so the words stay readable.
const BENTO: [string, string, string, string][] = [['Doručak za 5 min', 'Doručak', 'tost-avokado-jaje', 'Jaja, kaša, tost'], ['Zdravi ručak', 'Ručak', 'piletina-riza-povrce', 'Jedna tava, malo suđa'], ['Brza večera', 'Večera', 'tortilja-piletina', 'Gotovo za 20 minuta'], ['Blender & sport', 'Blender & sport', 'zeleni-smoothie', 'Šejkovi i smoothieji za trening'], ['Iz svijeta', 'Iz svijeta', 'shakshuka', 'Carbonara, shakshuka, tacos…']]

function Home({ c, find, grid, link, door }: Ctx) {
  const [q, setQ] = useState('')
  const [idea, setIdea] = useState<Idea | null>(null)
  const show = (r: ReturnType<typeof ideas>, asked: string) => { setIdea({ ...r, at: 0, asked }); reveal() }
  useEffect(() => {
    const quick = () => { setIdea({ list: [anyRecipe()], found: true, have: [], at: 0, asked: '' }); reveal() }
    addEventListener(QUICK, quick)
    return () => removeEventListener(QUICK, quick)
  }, [])
  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const v = q.trim()
    if (!v) return
    // Also when the door could not be checked ('unchecked'): the answer stays on the page, nothing reaches the address bar.
    if ((await door(v)) === 'open') { setQ(''); setIdea(null) } else show(ideas(v), v)
  }
  const cur = idea?.list[idea.at]
  const photo = (slug: string) => { const it = find(slug); return it?.img ? `/img/${it.img}.jpg` : undefined }
  return (
    <>
      <h1 className="sr-only">{c.brand}</h1>
      <section className="ap-find">
        <h2 className="ap-h1">{c.hero}</h2>
        <p className="ap-lead">{c.heroText}</p>
        <form className="cv-search ap-search" role="search" method="dialog" onSubmit={submit}>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={c.search} aria-label={c.search} autoComplete="off" enterKeyHint="search" />
          <button type="submit" aria-label="Traži">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m20 20-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </form>
        <div className="ap-chips">
          {['Jaja, sir, paradajz', 'Piletina i riža', 'Proteinski šejk', 'Nešto slatko za 10 min'].map((x) => (
            <button type="button" key={x} onClick={() => { setQ(x); show(ideas(x), x) }}>{x}</button>
          ))}
        </div>
        <div className="ap-plates" aria-hidden="true">
          {['americke-palacinke', 'grcka-salata', 'carbonara', 'shakshuka', 'zeleni-smoothie', 'guacamole-tacos', 'humus'].map((slug) => photo(slug) && <img key={slug} src={photo(slug)} alt="" />)}
        </div>
      </section>
      {cur && idea && (
        <section className="ap-idea" id="ap-idea" aria-live="polite">
          <p className="ap-idea-note">{idea.asked ? (idea.found ? `Za „${idea.asked}” predlažemo:` : `Nismo našli jelo baš za „${idea.asked}”, ali probaj ovo:`) : 'Brzi recept:'}</p>
          <div className="ap-idea-card">
            <span className="ap-idea-art">{cur.img ? <img src={`/img/${cur.img}.jpg`} alt="" /> : <Pic i={cur} size={112} />}</span>
            <div className="ap-idea-body">
              <span className="cv-kicker">{cur.cat} · {cur.meta}</span>
              <h3>{cur.name}</h3>
              <p className="cv-lead">{cur.intro}</p>
              <div className="ap-idea-cols">
                <div><b>Trebaš</b><ul>{cur.sections![0].items.map((x) => <li key={x}>{x}</li>)}</ul></div>
                <div><b>Priprema</b><ol>{cur.sections![1].items.map((x) => <li key={x}>{x}</li>)}</ol></div>
              </div>
              <div className="ap-ctas">
                <a className="cv-cta" href={link({ p: 'item', v: cur.slug })}>Otvori recept</a>
                {idea.list.length > 1 && <button type="button" className="ap-more" onClick={() => setIdea({ ...idea, at: (idea.at + 1) % idea.list.length })}>Druga ideja ›</button>}
              </div>
            </div>
          </div>
        </section>
      )}
      <section className="ap-bento" aria-label="Kategorije">
        {BENTO.map(([title, cat, slug, sub]) => (
          <button type="button" key={cat} className={photo(slug) ? 'has-photo' : ''} onClick={() => show({ list: ofCat(cat), found: true, have: [] }, '')}>
            {photo(slug) ? <img className="ap-bento-photo" src={photo(slug)} alt="" loading="lazy" /> : <span className="ap-bento-icon"><Icon name={find(slug)?.icon ?? 'pan'} size={40} /></span>}
            <b>{title}</b><span>{sub}</span>
          </button>
        ))}
      </section>
      <section className="cv-section ap-section"><h2>{c.section}</h2>{grid(c.items)}</section>
      <section className="ap-about"><h2>{c.about.title}</h2><p>{c.about.text[1]}</p><a className="ap-more" href={link({ p: 'about' })}>Pročitaj više ›</a></section>
    </>
  )
}

// "Brzi recept". On the home page the recipe shows right there. Elsewhere it is a link, and the recipe is picked when it
// is clicked: the page in the browser must match the one the build wrote, so nothing random is drawn.
function Tools({ c, route, link }: Ctx) {
  if (route.p === 'home') return <button type="button" className="ap-pill" onClick={() => dispatchEvent(new Event(QUICK))}>Brzi recept</button>
  return <a className="ap-pill" href={link({ p: 'item', v: c.heroSlug })} onClick={(e) => { e.currentTarget.href = link({ p: 'item', v: anyRecipe().slug }) }}>Brzi recept</a>
}

export const view: View = { Home, Tools, ownSearch: true, className: 'c-calm', keepTitle: true }
