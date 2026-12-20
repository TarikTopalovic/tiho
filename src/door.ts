// The door into Tiho. The cover's search box hands every query here, and only the secret word opens the help.
// In a production build the help app is not part of the cover's code at all: it ships as one encrypted file
// whose key is derived from the word (vite.config.ts, scripts/seal.ts), so neither the word nor any help text
// can be read from the page source or the browser's developer tools.

type Sealed = { src: string; salt: string; iter: number }
declare const __TIHO__: Sealed | null // set by vite.config.ts in a build; null in dev
export type TihoModule = { mount: (el: HTMLElement, o: { onExit: () => void }) => () => void }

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

async function unseal(word: string, s: Sealed): Promise<TihoModule | null> {
  const file = new Uint8Array(await prefetch()!)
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

/** The help app if `input` is the door word, otherwise null (it was an ordinary search). */
export async function tryDoor(input: string): Promise<TihoModule | null> {
  const word = norm(input)
  if (!/^\S{4,40}$/u.test(word)) return null // the word is one token: normal searches skip the key derivation
  if (__TIHO__) return unseal(word, __TIHO__).catch(() => null)
  if (import.meta.env.DEV) {
    const { door } = (await import('../tenants/tiho.json')).default
    return word === norm(door) ? import('./tiho') : null
  }
  return null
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
