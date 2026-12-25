import { useCallback, useEffect, useState } from 'react'
import Cover from './Cover'
import { favicon, isShell, pickCover } from './covers'
import Site from './covers/shells/Site'
import { openTiho, prefetch, takePartnerWord, tellParent, tryDoor } from './door'

export default function App() {
  const [cover, setCover] = useState(() => pickCover(location.pathname))

  // The tab icon always belongs to the cover (the cover sets the title), also while the help is open.
  useEffect(() => { document.querySelector<HTMLLinkElement>('link[rel=icon]')!.href = favicon(cover) }, [cover])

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
      tellParent() // the partner's overlay closes with the help
    })
    return 'open' as const
  }, [])

  // Opened by a partner site's Safe Door script: its trusted parent sends the word (src/door.ts).
  useEffect(() => {
    takePartnerWord().then((word) => {
      if (word) onDoor(word).then((r) => { if (r !== 'open') document.getElementById('root')!.hidden = false }) // not the word: just the cover
    })
  }, [onDoor])

  return isShell(cover) ? <Site key={cover.id} c={cover} onDoor={onDoor} /> : <Cover key={cover.id} c={cover} onDoor={onDoor} />
}
