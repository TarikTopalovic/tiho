import type { Block } from './types'
import { fromData } from './urls'
import { Climate } from './WeatherParts'

/** `comments`: the quotes are a post's comments, as the shells' sites show them (the name over the words, the site's own replies set in). */
export default function Blocks({ blocks, cover, comments }: { blocks?: Block[]; cover: string; comments?: boolean }) {
  return blocks?.map((b) => (
    <section key={b.title} className={`cv-section cv-b cv-b-${b.type}`}>
      <h2>{b.title}</h2>
      {b.type === 'text' && b.text.map((t) => <p key={t}>{t}</p>)}
      {b.type === 'facts' && <dl className="cv-rows">{b.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
      {b.type === 'climate' && <Climate b={b} />}
      {b.type === 'table' && <>
        <div className="cv-scroll" tabIndex={0} role="region" aria-label={b.title}>
          <table className="cv-table">
            <thead><tr>{b.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>{b.rows.map((r) => <tr key={r.join()}>{r.map((c, n) => (n ? <td key={n}>{c}</td> : <th key={n} scope="row">{c}</th>))}</tr>)}</tbody>
          </table>
        </div>
        {b.note && <p className="cv-count">{b.note}</p>}
      </>}
      {b.type === 'faq' && <div className="cv-faq">{b.items.map(([q, a]) => <details key={q} onToggle={(e) => { if (e.currentTarget.open) e.currentTarget.scrollIntoView({ block: 'nearest' }) }}><summary>{q}</summary><p>{a}</p></details>)}</div>}
      {b.type === 'steps' && <ol className="cv-how">{b.items.map(([t, x]) => <li key={t}><b>{t}</b><span>{x}</span></li>)}</ol>}
      {b.type === 'cards' && <>
        {b.intro && <p>{b.intro}</p>}
        <div className="cv-tiles">{b.items.map((i) => {
          const inner = <>{i.img && <img src={`/img/${i.img}.jpg`} alt="" loading="lazy" />}<b>{i.title}</b>{i.meta && <small>{i.meta}</small>}<span>{i.text}</span></>
          return i.href ? <a key={i.title} href={fromData(cover, i.href)}>{inner}</a> : <div key={i.title}>{inner}</div>
        })}</div>
      </>}
      {b.type === 'gallery' && <div className="cv-gallery">{b.items.map(([img, cap]) => <figure key={img + cap}><img src={`/img/${img}.jpg`} alt={cap} loading="lazy" /><figcaption>{cap}</figcaption></figure>)}</div>}
      {b.type === 'quotes' && (comments
        ? <ul className="cv-quotes cv-comments">{b.items.map(([who, text, meta]) => <li key={who + text} className={meta === 'odgovor' ? 'reply' : undefined}><b>{who}</b>{meta && meta !== 'odgovor' && <small>{meta}</small>}<p>{text}</p></li>)}</ul>
        : <ul className="cv-quotes">{b.items.map(([who, text, meta]) => <li key={who + text}><p>{text}</p><small>{who}{meta && ` · ${meta}`}</small></li>)}</ul>)}
    </section>
  ))
}
