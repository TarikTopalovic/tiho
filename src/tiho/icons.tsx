// The help's icons: drawn on a 24-unit grid, one stroke width, round ends, so they read as one set.
const PATHS = {
  phone: 'M6.5 3.5h3l1.5 4.5-2.25 1.5a11.5 11.5 0 0 0 5.75 5.75L16 13l4.5 1.5v3a2 2 0 0 1-2 2A15.5 15.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2z',
  chevron: 'M9.5 6l6 6-6 6',
  back: 'M14.5 6l-6 6 6 6',
  close: 'M6.5 6.5l11 11M17.5 6.5l-11 11',
  globe: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM3.5 12h17M12 3.5c2.6 2.4 3.6 5.2 3.6 8.5s-1 6.1-3.6 8.5M12 3.5C9.4 5.9 8.4 8.7 8.4 12s1 6.1 3.6 8.5',
  lock: 'M7.5 10.5V8a4.5 4.5 0 0 1 9 0v2.5M5.5 10.5h13v10h-13z',
  camera: 'M3.5 8.5h3.5l1.75-2.5h6.5L17 8.5h3.5v11h-17zM12 16.75a3.25 3.25 0 1 0 0-6.5 3.25 3.25 0 0 0 0 6.5z',
  video: 'M3.5 6.5h12v11h-12zM15.500 10.500l5-3v9l-5-3',
  mic: 'M12 3.5a2.75 2.75 0 0 0-2.75 2.75v5.5a2.75 2.75 0 0 0 5.5 0v-5.5A2.75 2.75 0 0 0 12 3.5zM6 11.5a6 6 0 0 0 12 0M12 17.5v3',
  image: 'M3.5 5.5h17v13h-17zM3.5 15.5l4.5-4.5 4 4 2.5-2.5 6 6M15.5 9.5h.01',
  download: 'M12 3.5v11M7.5 10l4.5 4.5 4.5-4.5M4.5 19.5h15',
  share: 'M12 14.5v-11M7.5 8L12 3.5 16.5 8M5.5 12.5v7h13v-7',
  alert: 'M12 4l9 15.5H3zM12 10v4.5M12 17v.01',
  plus: 'M12 5v14M5 12h14',
  doc: 'M6.5 3.5h8l4 4v13h-12zM14 3.5V8h4.5M9.5 12.5h6M9.5 16h6',
  pin: 'M12 20.5s6.5-5.75 6.5-10.75a6.5 6.5 0 0 0-13 0c0 5 6.5 10.75 6.5 10.75zM12 12a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5z',
  home: 'M4 11l8-7 8 7M6.5 9v10.5h11V9M10 19.5v-5h4v5',
  shield: 'M12 3.5l7 2.75v5.25c0 4.4-2.9 7.6-7 9-4.1-1.4-7-4.6-7-9V6.25z',
}

/** One icon. Decorative: the button or link around it carries the name. `flip` mirrors it in right-to-left text. */
export function I({ n, flip, size = 20 }: { n: keyof typeof PATHS; flip?: boolean; size?: number }) {
  return (
    <svg className={flip ? 'icon flip' : 'icon'} viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
      <path d={PATHS[n]} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
