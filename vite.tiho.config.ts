import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Builds the help app (src/tiho) on its own: one ES module with React and its CSS inside, which the cover build
// (vite.config.ts) then encrypts. "npm run build" runs this first.
export default defineConfig({
  plugins: [react()],
  define: { 'process.env.NODE_ENV': '"production"' },
  build: {
    outDir: 'dist-tiho',
    emptyOutDir: true,
    copyPublicDir: false,
    lib: { entry: 'src/tiho/index.tsx', formats: ['es'], fileName: () => 'tiho.js' },
  },
})
