/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import { seal } from './scripts/seal.ts'

const tenant = JSON.parse(readFileSync('tenants/tiho.json', 'utf8')) as { door: string }

// Encrypts the help app (built first by vite.tiho.config.ts) with a key derived from the door word and ships it
// as one opaque asset. The cover learns only where that file is, its salt and the iteration count (__TIHO__).
function sealTiho(): Plugin {
  let sealed: ReturnType<typeof seal>
  return {
    name: 'seal-tiho',
    apply: 'build',
    config() {
      sealed = seal(readFileSync('dist-tiho/tiho.js'), tenant.door)
      return { define: { __TIHO__: JSON.stringify(sealed.info) } }
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: sealed.fileName, source: sealed.bytes })
    },
  }
}

export default defineConfig({
  plugins: [react(), sealTiho()],
  define: { __TIHO__: 'null' }, // dev and unit tests: the door imports src/tiho directly
  build: {
    rolldownOptions: {
      // neutral file names, so nothing in the page source hints at what a file holds
      output: { entryFileNames: 'assets/[hash].js', chunkFileNames: 'assets/[hash].js', assetFileNames: 'assets/[hash][extname]' },
    },
  },
  test: { include: ['tests/**/*.test.ts'] },
})
