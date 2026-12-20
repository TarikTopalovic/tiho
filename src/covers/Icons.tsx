// Every picture on the weather, horoscope, puzzle and football covers is drawn here as SVG, so those covers need no photo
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
  // zodiac
  ovan: <path d="M12 21V10M12 10C12 6 10 4 7.5 4S3.5 6 3.5 8.5 5 12 7 12M12 10c0-4 2-6 4.5-6s4 2 4 4.5S19 12 17 12" />,
  bik: <><circle cx="12" cy="15" r="5" /><path d="M5 4c0 4 3 6 7 6s7-2 7-6" /></>,
  blizanci: <path d="M8 6v12M16 6v12M4 4c4 2 12 2 16 0M4 20c4-2 12-2 16 0" />,
  rak: <><circle cx="7.5" cy="9" r="2.5" /><circle cx="16.5" cy="15" r="2.5" /><path d="M10 9c4 0 7-1 9-3.5M14 15c-4 0-7 1-9 3.5" /></>,
  lav: <><circle cx="8" cy="15" r="3.5" /><path d="M11.5 15c0-7-.5-10 3-10.5s5.5 2 4.5 5-3 4-3 7.5c0 2 1 3 2.5 3" /></>,
  djevica: <path d="M4 5v13M4 8c0-3.5 5-3.5 5 0v10M9 8c0-3.5 5-3.5 5 0v10M14 8c0-3.5 5-3.5 5 1v6c0 3-2 5-5 5M12.5 15.5c1 3 3 5 5 5" />,
  vaga: <path d="M3 19h18M4 14h4.5a5 5 0 1 1 7 0H20" />,
  skorpija: <path d="M4 5v13M4 8c0-3.5 5-3.5 5 0v10M9 8c0-3.5 5-3.5 5 0v10c0 2.5 1.5 3 4 3M16.5 18.5l2.5 2.5-2.5 2.5" />,
  strijelac: <path d="M5 19L19 5M10 5h9v9M7.5 11.5l5 5" />,
  jarac: <path d="M3.5 5c2.5 0 3.5 3 3.5 6v6M7 11c0-3 2-6 4-6s3 2 3 5v7c0 2 2 4 4 4s3-1.5 3-3.5-1.5-3-3-3-3.5 1.5-3.5 3.5" />,
  vodolija: <path d="M3 9l3-3 3 3 3-3 3 3 3-3 3 3M3 17l3-3 3 3 3-3 3 3 3-3 3 3" />,
  ribe: <path d="M6 3c4 3 4 15 0 18M18 3c-4 3-4 15 0 18M4 12h16" />,
  // football
  ball: <><circle cx="12" cy="12" r="9" /><path d="M12 8l3.6 2.6-1.4 4.2H9.8l-1.4-4.2zM12 8V3.2M15.6 10.6l4.6-1.5M14.2 14.8l2.8 3.9M9.8 14.8l-2.8 3.9M8.4 10.6L3.8 9.1" /></>,
  whistle: <><circle cx="8" cy="15" r="5" /><path d="M13 12l8-3v5l-6 1M8 15V9" /></>,
  trophy: <path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5M12 14v4M8 21h8M9.5 18h5" />,
  cone: <path d="M12 3l6 16H6zM9.4 11h5.2M7.7 15.5h8.6M3.5 21h17" />,
  // word search
  puzzle: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 3v18M15 3v18M3 9h18M3 15h18" /><path d="M5.5 5.5l4 4M9.5 9.5l5 5" strokeWidth="2.6" /></>,
}

export default function Icon({ name, size = 24 }: { name: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {art[name]}
    </svg>
  )
}
