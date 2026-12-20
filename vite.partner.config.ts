import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// The partner site (partner/): pages for NGOs, pharmacies, telecoms, developers and courts. It is a separate build in
// dist-partner/ and never part of the cover (dist/) or the help (dist-tiho/); the server will serve it later.
// Relative paths (base './'), so it works under any domain or folder. sdk/ is its public folder: /safe-door.js.
// "npm run build:partner", or "npm run dev:partner" to work on it.
const page = (name: string) => resolve('partner', name)

export default defineConfig({
  root: 'partner',
  base: './',
  publicDir: resolve('sdk'),
  build: {
    outDir: resolve('dist-partner'),
    emptyOutDir: true,
    rolldownOptions: {
      input: Object.fromEntries(['index', 'demo-portal', 'verify', 'kit/pharmacy', 'kit/cards', 'kit/telecom'].map((n) => [n, page(n + '.html')])),
    },
  },
})
