// Everything in the diary, or in one of its periods, as ordinary files anyone can open: a folder per day, week or month with
// the photos, videos and recordings as they were taken, and one page that shows it all in order with the fingerprint of
// each file. For the police or a lawyer. It is NOT encrypted: the screen says so before it is made (Export.tsx).
import { fmtDate } from './i18n'
import type { By } from './period'
import { group } from './period'
import type { Entry, Media } from './vault'
import { mediaOf } from './vault'
import type { ZipFile } from './zip'

export type Packed = ZipFile & { type: string }

const EXT: Record<string, string> = { jpeg: 'jpg', quicktime: 'mov', 'svg+xml': 'svg', mpeg: 'mp3' }
export function fileName(e: Entry, m: Media, n: number) {
  const sub = m.type.split('/')[1]?.split(';')[0] || 'bin'
  const what = m.type.startsWith('video/') ? 'video' : m.type.startsWith('audio/') ? 'snimak' : 'slika'
  return `${fmtDate(e.at).replace(/(\d+)\.(\d+)\.(\d+)\. (\d+):(\d+)/, '$3-$2-$1 $4.$5')} ${what} ${n}.${m.type === 'audio/mp4' ? 'm4a' : EXT[sub] ?? sub}`
}
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`)

/** `flat`: all files beside each other, for sending them one by one; otherwise a folder per period. */
export async function pack(entries: Entry[], by: By, blobOf: (m: Media) => Promise<Blob>, flat = false): Promise<Packed[]> {
  const files: Packed[] = [], used = new Set<string>()
  let body = '', no = 0
  // The page is in Bosnian whatever language the help is in: it is written for the police here.
  for (const p of group([...entries].sort((a, b) => a.at.localeCompare(b.at)), by, 'bs')) {
    body += `<h2>${esc(p.label)}</h2>`
    for (const e of p.entries) {
      body += `<article><h3>Zapis ${++no}: ${fmtDate(e.at)}, ${esc(e.kind)}</h3><p>${esc(e.text)}</p>`
      let n = 0
      for (const m of mediaOf(e)) {
        let name = ''
        do name = (flat ? '' : p.key + '/') + fileName(e, m, ++n); while (used.has(name)) // two entries in the same minute
        used.add(name)
        files.push({ name, data: new Uint8Array(await (await blobOf(m)).arrayBuffer()), at: new Date(e.at), type: m.type })
        const src = esc(name.split('/').map(encodeURIComponent).join('/'))
        body += (m.type.startsWith('image/') ? `<img src="${src}" alt="">` : m.type.startsWith('video/') ? `<video controls src="${src}"></video>` : `<audio controls src="${src}"></audio>`)
          + `<small>${esc(name)}<br>SHA-256: ${m.sha256 ?? '-'}</small>`
      }
      if (e.stamp) body += `<small>Vremenski žig: ${esc(e.stamp.tsa)}, ${fmtDate(e.stamp.time)}</small>`
      body += '</article>'
    }
  }
  const page = `<!doctype html><html lang="bs"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Izvještaj</title><style>body{max-width:760px;margin:24px auto;padding:0 16px;font:16px/1.5 system-ui,sans-serif}article{padding:12px 0;border-top:1px solid #ccc}p{white-space:pre-wrap}img,video{display:block;max-width:100%;max-height:80vh;margin-top:12px}small{display:block;overflow-wrap:anywhere;color:#555}</style><h1>Izvještaj</h1><p>Napravljeno ${fmtDate(new Date().toISOString())}. Zapisa: ${entries.length}. Otisak (SHA-256) je izračunat kad je fajl spremljen: ako se fajl promijeni, promijeni se i otisak.</p>${body}</html>`
  return [{ name: 'izvjestaj.html', data: new TextEncoder().encode(page), type: 'text/html' }, ...files]
}
