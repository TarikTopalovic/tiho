import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'

const tenant = JSON.parse(readFileSync('tenants/tiho.json', 'utf8')) as { api?: string }

// Builds the help app (src/tiho) on its own: one ES module with React and its CSS inside, which the cover build
// (vite.config.ts) then encrypts. "npm run build" runs this first.
export default defineConfig({
  plugins: [react()],
  // __API__: the server's address, only ever inside this (encrypted) bundle. TIHO_API overrides it, e.g. for e2e tests.
  define: { 'process.env.NODE_ENV': '"production"', __API__: JSON.stringify(process.env.TIHO_API ?? tenant.api ?? '') },
  build: {
    outDir: 'dist-tiho',
    emptyOutDir: true,
    copyPublicDir: false,
    lib: { entry: 'src/tiho/index.tsx', formats: ['es'], fileName: () => 'tiho.js' },
  },
})
