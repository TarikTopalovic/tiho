/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import { seal } from './scripts/seal.ts'
import { OUT, TENANT, tenant } from './scripts/tenant.ts'

// Encrypts the help app (built first by vite.tiho.config.ts) with a key derived from the door word and ships it
// as one opaque asset. The cover learns only where that file is, its salt and the iteration count (__TIHO__).
function sealTiho(): Plugin {
  let sealed: ReturnType<typeof seal>
  return {
    name: 'seal-tiho',
    apply: 'build',
    config() {
      sealed = seal(readFileSync(`${OUT}-tiho/tiho.js`), tenant.door)
      return { define: { __TIHO__: JSON.stringify(sealed.info) } }
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: sealed.fileName, source: sealed.bytes })
    },
  }
}

export default defineConfig({
  plugins: [react(), sealTiho()],
  // dev and unit tests: the door imports src/tiho directly, so the help's __API__ must exist here too. No cover code may
  // read it: e2e/door.spec.ts checks the built cover files for the server's address.
  define: { __TIHO__: 'null', __API__: JSON.stringify(process.env.TIHO_API ?? tenant.api ?? ''), __SMS__: JSON.stringify(!!process.env.TIHO_API || !!tenant.sms), __COUNTRY__: JSON.stringify(tenant.country), __PARTNERS__: JSON.stringify(tenant.partners) }, // origins, not secret
  // dev only: src/door.ts imports the door word from the tenant file of this build (dead code in a build)
  resolve: { alias: { '@tenant': resolve(`tenants/${TENANT}.json`) } },
  server: { proxy: { '/api': 'http://localhost:8787' } }, // npm run server
  build: {
    outDir: OUT,
    rolldownOptions: {
      // neutral file names, so nothing in the page source hints at what a file holds
      output: { entryFileNames: 'assets/[hash].js', chunkFileNames: 'assets/[hash].js', assetFileNames: 'assets/[hash][extname]' },
    },
  },
  test: { include: ['tests/**/*.test.ts'] },
})
