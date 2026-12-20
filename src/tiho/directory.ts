// Every help number, once, for all languages (names and notes are in i18n/<lang>.ts under "dir").
// Where each number was checked, and when: docs/SOURCES.md. Re-check them before every release.
import type { Cat, Country, Region } from './i18n'

/** `text` (name, note) is set for a line that came from the server: its texts are the organisation's own, per language. */
export type Line = { num: string; key: string; cat: Cat; region?: Region; text?: [string, string] }
/** A line as the server's /api/directory sends it. */
export type Remote = { key: string; num: string; cat: Cat; name: Record<string, string>; note: Record<string, string> }

export const CHECKED = '2026-12-20'

export const LINES: Record<Country, Line[]> = {
  bih: [
    { num: '122', key: 'police', cat: 'urgent' },
    { num: '124', key: 'ambulance', cat: 'urgent' },
    { num: '1265', key: 'sosFbih', cat: 'sos', region: 'fbih' },
    { num: '1264', key: 'sosRs', cat: 'sos', region: 'rs' },
    { num: '033 222 000', key: 'fldSos', cat: 'sos', region: 'fbih' },
    { num: '033 222 000', key: 'houseSarajevo', cat: 'houses', region: 'fbih' },
    { num: '032 463 920', key: 'houseZenica', cat: 'houses', region: 'fbih' },
    { num: '035 224 310', key: 'houseTuzla', cat: 'houses', region: 'fbih' },
    { num: '037 220 855', key: 'houseBihac', cat: 'houses', region: 'fbih' },
    { num: '036 550 339', key: 'houseMostar', cat: 'houses', region: 'fbih' },
    { num: '051 462 146', key: 'houseBanjaLuka', cat: 'houses', region: 'rs' },
    { num: '066 810 800', key: 'houseBijeljina', cat: 'houses', region: 'rs' },
    { num: '033 789 105', key: 'vasaPrava', cat: 'legal' },
    { num: '033 275 660', key: 'legalAidKs', cat: 'legal', region: 'fbih' },
    { num: '033 570 560', key: 'fldWomen', cat: 'legal', region: 'fbih' },
    { num: '032 463 920', key: 'medicaLegal', cat: 'legal', region: 'fbih' },
    { num: '051 233 570', key: 'legalAidRs', cat: 'legal', region: 'rs' },
    { num: '051 462 146', key: 'uzLegal', cat: 'legal', region: 'rs' },
    { num: '080 05 03 05', key: 'plaviTelefon', cat: 'children' },
    { num: '033 551 000', key: 'soc', cat: 'lgbti' },
    { num: '062 123 561', key: 'socLegal', cat: 'lgbti' },
  ],
  srb: [
    { num: '192', key: 'police', cat: 'urgent' },
    { num: '194', key: 'ambulance', cat: 'urgent' },
    { num: '0800 100 600', key: 'srbPolice', cat: 'sos' },
    { num: '0800 100 007', key: 'azc', cat: 'sos' },
    { num: '0800 123 456', key: 'nadel', cat: 'children' },
  ],
  hrv: [
    { num: '112', key: 'eu112', cat: 'urgent' },
    { num: '192', key: 'police', cat: 'urgent' },
    { num: '194', key: 'ambulance', cat: 'urgent' },
    { num: '0800 655 222', key: 'zps', cat: 'sos' },
    { num: '116 006', key: 'victims', cat: 'sos' },
    { num: '116 111', key: 'hrabri', cat: 'children' },
  ],
  cg: [
    { num: '122', key: 'police', cat: 'urgent' },
    { num: '124', key: 'ambulance', cat: 'urgent' },
    { num: '080 111 111', key: 'cgSos', cat: 'sos' },
    { num: '116 111', key: 'cgChild', cat: 'children' },
  ],
}

/** The server's lines over the bundled ones: a server line with a bundled line's key replaces it (a new number, a new
 *  text), any other is added at the end. The bundled lines stay the fallback when the server cannot be reached. */
export function mergeLines(bundled: Line[], remote: Remote[], lang: string): Line[] {
  const pick = (o: Record<string, string>) => o[lang] ?? o.bs ?? o.en ?? ''
  const out = [...bundled]
  for (const r of remote) {
    const l: Line = { key: r.key, num: r.num, cat: r.cat, text: [pick(r.name), pick(r.note)] }
    const at = out.findIndex((b) => b.key === r.key)
    if (at < 0) out.push(l)
    else out[at] = { ...out[at], ...l }
  }
  return out
}

/** The line for a key in BiH, for the journey screens that link a few numbers. */
export const line = (key: string) => LINES.bih.find((l) => l.key === key)!
