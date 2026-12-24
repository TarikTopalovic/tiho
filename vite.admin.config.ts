import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The NGO admin pages: their own build (admin/ -> dist-admin/), served by the server under /admin/. Never part of the
// cover or the help builds: the cover's dist/ must not hold anything about them.
export default defineConfig({
  root: 'admin',
  base: '/admin/',
  plugins: [react()],
  // no small file is turned into a data: address: the page's rules refuse those
  build: { outDir: '../dist-admin', emptyOutDir: true, assetsInlineLimit: 0 },
})
