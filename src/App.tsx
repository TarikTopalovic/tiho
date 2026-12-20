import { useCallback, useEffect, useState } from 'react'
import Cover from './Cover'
import { pickCover } from './covers'
import { inFrame, openTiho, prefetch, takePartnerWord, tryDoor } from './door'

export default function App() {
  const [cover, setCover] = useState(() => pickCover(location.hash))

  // The tab icon always belongs to the cover (the cover sets the title), also while the help is open.
  useEffect(() => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><text y="52" font-size="52">${cover.icon}</text></svg>`
    document.querySelector<HTMLLinkElement>('link[rel=icon]')!.href = 'data:image/svg+xml,' + encodeURIComponent(svg)
  }, [cover])

  // Load the encrypted help file a moment after the page, like any other asset, so that typing the word later
  // sends no network request of its own.
  useEffect(() => {
    const t = setTimeout(() => prefetch()?.catch(() => {}), 1500)
    return () => clearTimeout(t)
  }, [])

  const onDoor = useCallback(async (q: string) => {
    const door = await tryDoor(q)
    if (typeof door === 'string') return door
    scrollTo(0, 0)
    openTiho(door, () => {
      setCover(pickCover()); history.replaceState(null, '', '/'); scrollTo(0, 0)
      if (inFrame) parent.postMessage('bye', '*') // the partner's overlay closes with the help (a neutral word that tells nothing)
    })
    return 'open' as const
  }, [])

  // Opened by a partner site's Safe Door script: the word arrives in the address, once (src/door.ts).
  useEffect(() => {
    const word = takePartnerWord()
    if (!word) return
    onDoor(word).then((r) => { if (r !== 'open') document.getElementById('root')!.hidden = false }) // not the word: just the cover
  }, [onDoor])

  return <Cover key={cover.id} c={cover} onDoor={onDoor} />
}
