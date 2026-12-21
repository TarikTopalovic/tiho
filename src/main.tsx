import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import './index.css'
import App from './App.tsx'

// Offline support (public/sw.js): only in a build, so development always shows the latest files. The first page load
// happens before the worker is in charge, so it would never reach the worker's cache: the page saves the start page and
// the files it has just loaded itself (the browser's own cache answers, so this is no new download), and one visit is enough.
const saveVisit = () => caches.open('v2').then((c) => c.addAll(['/', location.pathname, ...performance.getEntriesByType('resource').map((r) => r.name).filter((u) => u.startsWith(location.origin + '/'))])) // 'v2': the worker's cache name
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  addEventListener('load', () => { navigator.serviceWorker.register('/sw.js').then(() => navigator.serviceWorker.ready).then(saveVisit).catch(() => {}) })
}

// flushSync: the live page replaces the prerendered one before 'load', so a search typed after that is never lost.
const root = createRoot(document.getElementById('root')!)
flushSync(() => root.render(
  <StrictMode>
    <App />
  </StrictMode>,
))
