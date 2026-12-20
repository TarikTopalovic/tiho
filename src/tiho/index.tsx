// Entry of the help app behind the door. The cover (src/door.ts) loads this module only after the secret word is
// typed and mounts it in its own root beside the hidden cover. A production build ships it as a separate,
// encrypted bundle with its own copy of React (vite.tiho.config.ts), so none of this is in the cover's code.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Tiho from './Tiho'
import css from './tiho.css?inline'

/** Shows Tiho in `el` and returns the function that removes it again. */
export function mount(el: HTMLElement, { onExit }: { onExit: () => void }) {
  const style = document.createElement('style')
  style.textContent = css
  document.head.append(style)
  const root = createRoot(el)
  root.render(<StrictMode><Tiho onExit={onExit} /></StrictMode>)
  return () => { root.unmount(); style.remove() }
}
