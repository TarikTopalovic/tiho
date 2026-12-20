// The door into Tiho. The cover's search box hands every query here, and only the secret word opens the help.
// In a production build the help app is not part of the cover's code at all: it ships as one encrypted file
// whose key is derived from the word (vite.config.ts, scripts/seal.ts), so neither the word nor any help text
// can be read from the page source or the browser's developer tools.

type Sealed = { src: string; salt: string; iter: number }
declare const __TIHO__: Sealed | null // set by vite.config.ts in a build; null in dev
export type TihoModule = { mount: (el: HTMLElement, o: { onExit: () => void }) => () => void }
/** What a query turned out to be: the door word (the help app), an ordinary search, or 'unchecked' when the word
 *  could not be tested because the encrypted file did not load. */
export type Door = TihoModule | 'search' | 'unchecked'

export const norm = (s: string) => s.normalize('NFC').trim().toLowerCase()
const bytes = (b64: string) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))

let sealed: Promise<ArrayBuffer> | undefined
/** Loads the encrypted file like any other asset, early, so typing the word later sends no request of its own. */
export function prefetch() {
  if (!__TIHO__) return undefined
  return (sealed ??= fetch(__TIHO__.src).then((r) => {
    if (!r.ok) throw new Error(String(r.status))
    return r.arrayBuffer()
  }).catch((e) => { sealed = undefined; throw e })) // try again next time (offline, flaky network)
}

/** The help app for the right word, null for any other word. Throws when the file can't be loaded or run. */
async function unseal(word: string, s: Sealed): Promise<TihoModule | null> {
  const file = new Uint8Array(await prefetch()!.catch(() => prefetch()!)) // one retry: the first load may have failed
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(word), 'PBKDF2', false, ['deriveKey'])
  const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: bytes(s.salt), iterations: s.iter, hash: 'SHA-256' },
    base, { name: 'AES-GCM', length: 256 }, false, ['decrypt'])
  let zipped: ArrayBuffer
  try { zipped = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: file.slice(0, 12) }, key, file.slice(12)) }
  catch { return null } // AES-GCM refuses every key but the right one: this was an ordinary search
  const js = await new Response(new Blob([zipped]).stream().pipeThrough(new DecompressionStream('gzip'))).blob()
  const url = URL.createObjectURL(new Blob([js], { type: 'text/javascript' }))
  try { return await import(/* @vite-ignore */ url) } finally { URL.revokeObjectURL(url) }
}

/** Tests a query against the door. 'unchecked' must not become a search: a search puts the query in the address
 *  bar, the tab title and the browser history, the last places the word may ever appear. */
export async function tryDoor(input: string): Promise<Door> {
  const word = norm(input)
  if (!/^\S{4,40}$/u.test(word)) return 'search' // the word is one token: normal searches skip the key derivation
  if (__TIHO__) {
    try { return (await unseal(word, __TIHO__)) ?? 'search' } catch { return 'unchecked' }
  }
  if (import.meta.env.DEV) {
    const { door } = (await import('@tenant')).default
    return word === norm(door) ? import('./tiho') : 'search'
  }
  return 'search'
}

/** The word a partner site passed in with its Safe Door script (sdk/safe-door.js, docs/SAFE_DOOR_SPEC.md): "#door=<word>".
 *  Read once, when this file loads, and only inside a frame: on a page of its own the hash is just a hash. It is removed
 *  at once, so the word is never in the address bar, a reload or the history. While the word is being tried the cover
 *  stays hidden, so the partner's visitor does not see a recipe blog flash by inside the overlay. */
export const inFrame = window.top !== window
let partnerWord = (() => {
  const m = inFrame ? /^#door=(.+)$/.exec(location.hash) : null
  if (!m) return null
  history.replaceState(null, '', location.pathname + location.search)
  document.getElementById('root')!.hidden = true
  try { return decodeURIComponent(m[1]) } catch { return null }
})()
/** The partner's word, once; null after that (and in dev's double effects). */
export function takePartnerWord() {
  const w = partnerWord
  partnerWord = null
  return w
}

/** Hides the cover and shows Tiho beside it. `onClose` runs once, after Exit, Esc, Back, idle or an app switch. */
export function openTiho(tiho: TihoModule, onClose: () => void) {
  const cover = document.getElementById('root')!
  const el = document.createElement('div')
  document.body.append(el)
  cover.hidden = true
  let open = true
  const unmount = tiho.mount(el, {
    onExit: () => {
      if (!open) return
      open = false
      el.remove() // the help disappears in this same frame
      cover.hidden = false
      setTimeout(unmount) // React must not unmount a root from inside one of its own event handlers
      onClose()
    },
  })
}
