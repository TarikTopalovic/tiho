// partner/verify.html: drop an evidence file, see which entries pass. All in the browser (the page's CSP forbids network
// requests); the checking itself is src/tiho/evidence.ts, the same code that built the file. Text from the file is only
// ever put in with textContent, never as HTML, so a hostile file cannot run anything here.
import { fromB64, verifyBundle, type EntryReport, type Problem, type Report } from '../src/tiho/evidence'

const $ = (id: string) => document.getElementById(id)!
const SVG = 'http://www.w3.org/2000/svg'

/** A drawn tick or cross (not an emoji, so it looks the same everywhere and prints). The words beside it say the same. */
function mark(ok: boolean, size = 22) {
  const s = document.createElementNS(SVG, 'svg')
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('width', String(size)); s.setAttribute('height', String(size))
  s.setAttribute('aria-hidden', 'true'); s.setAttribute('class', 'mark'); s.setAttribute('focusable', 'false')
  const c = document.createElementNS(SVG, 'circle')
  c.setAttribute('cx', '12'); c.setAttribute('cy', '12'); c.setAttribute('r', '10.5'); c.setAttribute('fill', ok ? '#1e6b3a' : '#b3261e')
  const p = document.createElementNS(SVG, 'path')
  p.setAttribute('d', ok ? 'M7 12.5l3.2 3.2L17 8.8' : 'M8 8l8 8M16 8l-8 8')
  p.setAttribute('fill', 'none'); p.setAttribute('stroke', '#fff'); p.setAttribute('stroke-width', '2.4'); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round')
  s.append(c, p)
  return s
}
function el<K extends keyof HTMLElementTagNameMap>(tag: K, text = '', cls = '') {
  const e = document.createElement(tag)
  e.textContent = text
  if (cls) e.className = cls
  return e
}

const PROBLEMS: Record<Problem, string> = {
  'entry-changed': 'Tekst zapisa se razlikuje od onoga što je potpisano.',
  'stamp-mismatch': 'Vremenski žig je napravljen nad drugim sadržajem, ne nad ovim zapisom.',
  'entry-missing': 'Zapis koji piše u potpisanom spisku nedostaje u fajlu.',
  'not-in-manifest': 'Zapis je dodan poslije potpisa: nije na potpisanom spisku.',
  'file-missing': 'Slika ili snimak nedostaje u fajlu.',
  'file-changed': 'Slika ili snimak je promijenjen (otisak se ne slaže).',
  'file-unlisted': 'Zapis navodi sliku ili snimak koji nije na potpisanom spisku.',
  'stamp-differs': 'Vremenski pečat uz zapis se razlikuje od potpisanog.',
}
const date = (iso: string) => (Number.isNaN(Date.parse(iso)) ? iso : new Date(iso).toLocaleString('bs-BA'))

function stampLink(en: EntryReport) {
  const bytes = fromB64(en.stamp!.token)
  const a = el('a', 'Preuzmi pečat (.tsr)')
  a.href = URL.createObjectURL(new Blob([bytes as BlobPart], { type: 'application/timestamp-reply' }))
  a.download = `pecat-${en.id.slice(0, 8)}.tsr`
  return a
}

function entryView(en: EntryReport, n: number) {
  const box = el('article', '', 'entry ' + (en.ok ? 'pass' : 'fail'))
  const h = el('h3')
  h.append(mark(en.ok), `Zapis ${n}: ${en.ok ? 'prošao' : 'pao'}`)
  box.append(h, el('p', `${date(en.at)}${en.kind ? ' · ' + en.kind : ''}`))
  if (en.sha256) { const p = el('p', 'SHA-256 zapisa: '); p.append(el('code', en.sha256)); box.append(p) }
  for (const pr of en.problems) box.append(el('p', PROBLEMS[pr], 'problem'))
  if (en.files.length) {
    const ul = el('ul')
    for (const f of en.files) {
      const li = el('li')
      li.append(mark(f.ok, 16), `${f.type.startsWith('audio/') ? 'Snimak' : 'Slika'} ${f.name || f.id.slice(0, 8)}: ${f.ok ? 'otisak se slaže' : 'otisak se NE slaže'}`)
      ul.append(li)
    }
    box.append(ul)
  }
  if (en.stamp) {
    const p = el('p', `Vremenski pečat: ${date(en.stamp.time)} · ${en.stamp.tsa} `)
    try { p.append(stampLink(en)) } catch { p.append('(pečat nije ispravno zapisan)') }
    box.append(p)
  }
  return box
}

function show(r: Report) {
  const out = $('rezultat')
  out.replaceChildren()
  if (r.error) {
    const b = el('div', '', 'banner fail')
    b.append(mark(false, 32), 'Ovo nije fajl s dokazima iz Tiho dnevnika, ili je oštećen.')
    out.append(b)
    return
  }
  const bad = r.entries.filter((e) => !e.ok).length
  const b = el('div', '', 'banner ' + (r.ok ? 'pass' : 'fail'))
  b.append(mark(r.ok, 32), r.ok ? 'Sve je u redu: potpis važi i nijedan zapis nije mijenjan.' : !r.signature ? 'Potpis ne važi: spisak otisaka je mijenjan.' : `${bad} od ${r.entries.length} zapisa nije prošlo provjeru.`)
  out.append(b)
  const sig = el('p'); sig.append(mark(r.signature, 18), ` Potpis spiska: ${r.signature ? 'važi' : 'NE važi'}`)
  const key = el('p', 'Otisak ključa uređaja: '); key.append(el('code', r.key))
  out.append(sig, key, el('p', `Fajl napravljen: ${date(r.made)} · zapisa: ${r.entries.length}`))
  r.entries.forEach((e, i) => out.append(entryView(e, i + 1)))
}

async function check(file: File) {
  $('status').textContent = 'Provjeravam…'
  let r: Report
  try { r = await verifyBundle(JSON.parse(await file.text())) } catch { r = await verifyBundle(null) }
  $('status').textContent = ''
  show(r)
}

const input = $('fajl') as HTMLInputElement
input.addEventListener('change', () => { if (input.files?.[0]) check(input.files[0]) })
const drop = $('drop')
for (const t of ['dragover', 'dragenter']) drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add('over') })
for (const t of ['dragleave', 'drop']) drop.addEventListener(t, () => drop.classList.remove('over'))
drop.addEventListener('drop', (e) => { e.preventDefault(); const f = (e as DragEvent).dataTransfer?.files[0]; if (f) check(f) })
