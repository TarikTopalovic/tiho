// partner/kit/cards.html: eight recipe cards per A4. The secret word is only ever a tea ingredient in the text; the
// card says where to search for it. Built from DOM nodes and textContent, so a domain or word with odd characters
// cannot inject HTML. The QR code encodes the cover's address (a small MIT library, qrcode-generator).
import qrcode from 'qrcode-generator'

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T
const SVG = 'http://www.w3.org/2000/svg'

/** "https://Domena.ba/x " -> "domena.ba": what a person might paste into the box. */
export const cleanDomain = (s: string) => s.trim().replace(/^[a-z]+:\/\//i, '').replace(/[/?#].*$/, '').toLowerCase()

/** The QR code as an SVG with a white quiet zone around it. */
export function qrSvg(url: string) {
  const q = qrcode(0, 'M') // type 0: the smallest version that fits
  q.addData(url)
  q.make()
  const n = q.getModuleCount()
  let d = ''
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`
  const s = document.createElementNS(SVG, 'svg')
  s.setAttribute('viewBox', `-3 -3 ${n + 6} ${n + 6}`)
  s.setAttribute('class', 'qr')
  s.setAttribute('role', 'img')
  s.setAttribute('aria-label', 'QR kod: ' + url)
  s.setAttribute('shape-rendering', 'crispEdges')
  const bg = document.createElementNS(SVG, 'rect')
  for (const [k, v] of Object.entries({ x: -3, y: -3, width: n + 6, height: n + 6, fill: '#fff' })) bg.setAttribute(k, String(v))
  const p = document.createElementNS(SVG, 'path')
  p.setAttribute('d', d)
  s.append(bg, p)
  return s
}

/** Text with {word} where the secret word goes, which is shown in bold. */
function line(tag: 'p' | 'li', text: string, word: string) {
  const e = document.createElement(tag)
  text.split('{word}').forEach((part, i) => {
    if (i) { const b = document.createElement('b'); b.textContent = word; e.append(b) }
    e.append(part)
  })
  return e
}
const list = (tag: 'ul' | 'ol', rows: string[], word: string) => { const l = document.createElement(tag); l.append(...rows.map((r) => line('li', r, word))); return l }

export function card(domain: string, word: string) {
  const box = document.createElement('div')
  box.className = 'rcard'
  const body = document.createElement('div')
  const h = document.createElement('h2')
  h.textContent = 'Čaj za miran san'
  body.append(h, line('p', 'Stari domaći recept, topao i blag. Dovoljno je pet minuta.', word),
    list('ul', ['1 kašika suhog cvijeta: {word}', '2 dl vruće (ne ključale) vode', 'kašičica meda, po želji'], word),
    list('ol', ['Cvijet ({word}) stavi u šolju i prelij vodom.', 'Poklopi tanjirićem i ostavi 10 minuta.', 'Procijedi, zasladi medom i pij polako.'], word),
    line('p', 'Savjet: čuvaj {word} u staklenoj tegli, na suhom i tamnom mjestu.', word))
  const foot = line('p', `Još domaćih recepata: ${domain} · traži: {word}`, word)
  foot.className = 'foot'
  box.append(body, qrSvg('https://' + domain + '/'), foot)
  return box
}

function render() {
  const domain = cleanDomain($<HTMLInputElement>('domena').value) || 'domaca-kuhinja.example'
  const word = $<HTMLInputElement>('rijec').value.trim() || 'kamilica'
  $('kartice').replaceChildren(...Array.from({ length: 8 }, () => card(domain, word)))
}
for (const id of ['domena', 'rijec']) $(id).addEventListener('input', render)
$('stampaj').addEventListener('click', () => print())
const args = new URLSearchParams(location.search) // ?domain=...&word=... fills the form, for a link an NGO shares with its own pharmacies
if (args.get('domain')) $<HTMLInputElement>('domena').value = args.get('domain')!
if (args.get('word')) $<HTMLInputElement>('rijec').value = args.get('word')!
render()
