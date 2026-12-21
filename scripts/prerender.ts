// Writes one HTML file per cover page into the built site, so every address is a real page with its own content.
import react from '@vitejs/plugin-react'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'vite'
import { OUT } from './tenant.ts'

const vite = await createServer({ configFile: false, plugins: [react()], appType: 'custom', optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, hmr: false, ws: false }, define: { __TIHO__: 'null' } })
const { pages } = await vite.ssrLoadModule('/src/prerender.tsx')
const shell = readFileSync(`${OUT}/index.html`, 'utf8')
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
const list: { at: string; title: string; icon: string; html: string }[] = pages()
for (const p of list) {
  const icon = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><text y="52" font-size="52">${p.icon}</text></svg>`)
  mkdirSync(OUT + p.at, { recursive: true })
  writeFileSync(OUT + p.at + 'index.html', shell
    .replace(/<title>.*<\/title>/, () => `<title>${esc(p.title)}</title>`)
    .replace('href="data:,"', () => `href="${icon}"`)
    .replace('<div id="root"></div>', () => `<div id="root">${p.html}</div>`))
}
await vite.close()
console.log(`${list.length} pages written`)
