// The long parts of a page (guides, price tables, questions, reviews, galleries), written as data in each cover's file.
export type Block =
  | { type: 'text'; title: string; text: string[] }
  | { type: 'facts'; title: string; rows: [string, string][] }
  | { type: 'table'; title: string; head: string[]; rows: string[][]; note?: string }
  | { type: 'faq'; title: string; items: [string, string][] }                        // question, answer
  | { type: 'steps'; title: string; items: [string, string][] }                      // step name, what happens
  | { type: 'cards'; title: string; intro?: string; items: { title: string; text: string; img?: string; meta?: string; href?: string }[] }
  | { type: 'gallery'; title: string; items: [string, string][] }                    // image name in public/img, caption
  | { type: 'quotes'; title: string; items: [string, string, string?][] }            // who, what they wrote, date or place

export default function Blocks({ blocks }: { blocks?: Block[] }) {
  return blocks?.map((b) => (
    <section key={b.title} className={`cv-section cv-b cv-b-${b.type}`}>
      <h2>{b.title}</h2>
      {b.type === 'text' && b.text.map((t) => <p key={t}>{t}</p>)}
      {b.type === 'facts' && <dl className="cv-rows">{b.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
      {b.type === 'table' && <>
        <div className="cv-scroll" tabIndex={0} role="region" aria-label={b.title}>
          <table className="cv-table">
            <thead><tr>{b.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>{b.rows.map((r) => <tr key={r.join()}>{r.map((c, n) => (n ? <td key={n}>{c}</td> : <th key={n} scope="row">{c}</th>))}</tr>)}</tbody>
          </table>
        </div>
        {b.note && <p className="cv-count">{b.note}</p>}
      </>}
      {b.type === 'faq' && <div className="cv-faq">{b.items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>}
      {b.type === 'steps' && <ol className="cv-how">{b.items.map(([t, x]) => <li key={t}><b>{t}</b><span>{x}</span></li>)}</ol>}
      {b.type === 'cards' && <>
        {b.intro && <p>{b.intro}</p>}
        <div className="cv-tiles">{b.items.map((i) => {
          const inner = <>{i.img && <img src={`/img/${i.img}.jpg`} alt="" loading="lazy" />}<b>{i.title}</b>{i.meta && <small>{i.meta}</small>}<span>{i.text}</span></>
          return i.href ? <a key={i.title} href={i.href}>{inner}</a> : <div key={i.title}>{inner}</div>
        })}</div>
      </>}
      {b.type === 'gallery' && <div className="cv-gallery">{b.items.map(([img, cap]) => <figure key={img + cap}><img src={`/img/${img}.jpg`} alt={cap} loading="lazy" /><figcaption>{cap}</figcaption></figure>)}</div>}
      {b.type === 'quotes' && <ul className="cv-quotes">{b.items.map(([who, text, meta]) => <li key={who + text}><p>{text}</p><small>{who}{meta && ` · ${meta}`}</small></li>)}</ul>}
    </section>
  ))
}
