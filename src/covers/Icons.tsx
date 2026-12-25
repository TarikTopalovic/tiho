// Every picture on the weather, puzzle and football covers is drawn here as SVG, so those covers need no photo
// files (the football blog's few photos are the exception, see credits.json). Strokes use currentColor, so each cover
// colours them through its own CSS.
const cloud = 'M7.5 19a4.5 4.5 0 0 1-.4-8.98A6 6 0 0 1 18.4 10.4 4.3 4.3 0 0 1 17.5 19z'
const sun = (cx: number, cy: number, r: number) => (
  <>
    <circle cx={cx} cy={cy} r={r} />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
      <path key={a} transform={`rotate(${a} ${cx} ${cy})`} d={`M${cx} ${cy - r - 2.5}v-2`} />
    ))}
  </>
)

const art: Record<string, React.ReactNode> = {
  // weather (also used for the forecast codes)
  sunny: sun(12, 12, 4.5),
  partly: <>{sun(8, 8, 3)}<path d="M9 20a4 4 0 0 1-.3-7.98A5.4 5.4 0 0 1 19 13.2 3.9 3.9 0 0 1 18.2 20z" /></>,
  cloudy: <path d={cloud} />,
  rain: <><path d="M7.5 15a4.5 4.5 0 0 1-.4-8.98A6 6 0 0 1 18.4 6.4 4.3 4.3 0 0 1 17.5 15z" /><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3" /></>,
  snow: <><path d="M7.5 15a4.5 4.5 0 0 1-.4-8.98A6 6 0 0 1 18.4 6.4 4.3 4.3 0 0 1 17.5 15z" /><path d="M8 18v3M6.5 19.5h3M12 18v3M10.5 19.5h3M16 18v3M14.5 19.5h3" /></>,
  storm: <><path d="M7.5 15a4.5 4.5 0 0 1-.4-8.98A6 6 0 0 1 18.4 6.4 4.3 4.3 0 0 1 17.5 15z" /><path d="M12.5 12l-2.5 4h3l-2 5" /></>,
  fog: <><path d="M7.5 13a4.5 4.5 0 0 1-.4-8.98A6 6 0 0 1 18.4 4.4 4.3 4.3 0 0 1 17.5 13z" /><path d="M4 16h16M6 19.5h12" /></>,
  // football
  ball: <><circle cx="12" cy="12" r="9" /><path d="M12 8l3.6 2.6-1.4 4.2H9.8l-1.4-4.2zM12 8V3.2M15.6 10.6l4.6-1.5M14.2 14.8l2.8 3.9M9.8 14.8l-2.8 3.9M8.4 10.6L3.8 9.1" /></>,
  whistle: <><circle cx="8" cy="15" r="5" /><path d="M13 12l8-3v5l-6 1M8 15V9" /></>,
  trophy: <path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5M12 14v4M8 21h8M9.5 18h5" />,
  cone: <path d="M12 3l6 16H6zM9.4 11h5.2M7.7 15.5h8.6M3.5 21h17" />,
  // meal ideas (Šta Skuhati): fine line drawings of each dish
  pan: <><circle cx="10" cy="12" r="7" /><circle cx="10" cy="12" r="2.4" /><path d="M15.2 16.8l5.3 4.2" /></>,
  bowl: <path d="M3 11h18a9 7.5 0 0 1-18 0zM8.5 20.5h7M15.5 3.5l-3.5 7" />,
  toast: <><path d="M6 21V10.5A3.5 3.5 0 0 1 6.5 4h11A3.5 3.5 0 0 1 18 10.5V21z" /><ellipse cx="12" cy="14" rx="3" ry="3.6" /></>,
  drumstick: <path d="M13 14c-3-3-1.5-9 3-10s6.5 4 4 8-5 4.5-7 2zM13 14l-5 5M6.2 17.3a1.7 1.7 0 1 0 2.5 2.5" />,
  pasta: <><ellipse cx="12" cy="16" rx="9" ry="4" /><path d="M7.5 15c1.2-2 3-2 4.5 0s3.3 2 4.5 0M14 3v9M12 3v3.5a2 2 0 0 0 4 0V3" /></>,
  salad: <path d="M3 12h18a9 8 0 0 1-18 0zM7 12c0-3 2-5.5 4.5-5.5M11.5 12c0-4 2.2-7.5 6-7.5M9 12c1-2 3-2.6 4.6-2" />,
  potato: <><path d="M5 9c2-5 10-6.5 14-2.5s2 11-4 12S3 14 5 9z" /><path d="M9 10.5h.01M14 9h.01M11.5 14.5h.01M16 13.5h.01" /></>,
  leaf: <path d="M5 19C5 10 10 5 20 4c-1 10-6 15-15 15zM5 19l8.5-8.5" />,
  wrap: <path d="M4 17L15 6a3 3 0 0 1 4.2 4.2L8.2 21.2zM7.2 14.2l4.3 4.3M10.4 11l4.3 4.3" />,
  pot: <path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 6.5c0-1.2 1.2-1.2 1.2-2.5M14 6.5c0-1.2 1.2-1.2 1.2-2.5" />,
  stack: <path d="M5 8h14a2 2 0 0 1 0 4H5a2 2 0 0 1 0-4zM5 12h14a2 2 0 0 1 0 4H5a2 2 0 0 1 0-4zM3 20h18M12 8V5" />,
  jar: <path d="M7 8h10v10a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3zM8 4.5h8V8H8zM7 13h10" />,
  mug: <path d="M5 9h11v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 11h1.5a2 2 0 0 1 0 4H16M8.5 6.5c0-1.2 1.2-1.2 1.2-2.5M12 6.5c0-1.2 1.2-1.2 1.2-2.5" />,
  blender: <path d="M7 3h10l-1.5 11h-7zM8.5 14h7l1 3.5a1.5 1.5 0 0 1-1.4 2H8.9a1.5 1.5 0 0 1-1.4-2zM12 17h.01M9.5 7h4" />,
  glass: <path d="M7 4h10l-1.6 15.2a1.8 1.8 0 0 1-1.8 1.6h-3.2a1.8 1.8 0 0 1-1.8-1.6zM7.6 9.5h8.8M13.5 4l2.5-2" />,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.6 2.5 3.8 5.5 3.8 9s-1.2 6.5-3.8 9M12 3C9.4 5.5 8.2 8.5 8.2 12s1.2 6.5 3.8 9" /></>,
  // word search
  puzzle: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 3v18M15 3v18M3 9h18M3 15h18" /><path d="M5.5 5.5l4 4M9.5 9.5l5 5" strokeWidth="2.6" /></>,
}

export default function Icon({ name, size = 24 }: { name: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M0 0h24v24H0z" stroke="none" />{/* every icon measures the same, whatever its shape */}
      {art[name]}
    </svg>
  )
}
