// Texts of the help behind the door. Bosnian is the source language and English the fallback: the other languages
// are partial, merged over English, so a missing translation shows English instead of breaking the page.
// Phone numbers are not here but in ../directory.ts, so a number can never differ between languages.
import ar from './ar'
import bs from './bs'
import en from './en'
import fa from './fa'
import rom from './rom'
import ur from './ur'

export type Lang = 'bs' | 'en' | 'ar' | 'fa' | 'ur' | 'rom'
/** auto: translated by machine, not yet checked by a native speaker (the page says so). */
export const LANGS: { id: Lang; label: string; rtl?: boolean; auto?: boolean }[] = [
  { id: 'bs', label: 'Bosanski' },
  { id: 'en', label: 'English' },
  { id: 'ar', label: 'العربية', rtl: true, auto: true },
  { id: 'fa', label: 'دری / فارسی', rtl: true, auto: true },
  { id: 'ur', label: 'اردو', rtl: true, auto: true },
  { id: 'rom', label: 'Romani', auto: true },
]

export type Screen = 'signup' | 'home' | 'danger' | 'menu' | 'abuse' | 'risk' | 'rights' | 'plan' | 'leave' | 'phone' | 'diary' | 'contacts' | 'others' | 'friend'
  | 'statement' | 'settings' | 'sos' | 'chat' | 'ask'
/** The screens that are topics with a name of their own; the first ones are not. */
export type Topic = Exclude<Screen, 'signup' | 'home' | 'menu'>
export type Region = 'fbih' | 'rs' | 'bd'
export type Country = 'bih' | 'srb' | 'hrv' | 'cg'
export type Cat = 'urgent' | 'sos' | 'houses' | 'legal' | 'children' | 'lgbti'
type Pair = [title: string, sub: string]
type Section = { title: string; items: string[] }
type DiaryKey =
  | 'title' | 'notesTitle' | 'create' | 'createHint' | 'pin' | 'pin2' | 'pinShort' | 'pinMismatch' | 'make' | 'unlock' | 'open'
  | 'wrong' | 'working' | 'newEntry' | 'when' | 'kind' | 'what' | 'whatHint' | 'addPhotos' | 'takePhoto' | 'photoHint'
  | 'record' | 'stop' | 'recording' | 'voice' | 'recordHint' | 'micDenied' | 'save' | 'cancel' | 'empty' | 'del' | 'delAsk'
  | 'lock' | 'wipe' | 'wipeAsk' | 'count' | 'saving' | 'tipsTitle'
  | 'settings' | 'decoy' | 'decoyHint' | 'panic' | 'panicHint' | 'set' | 'remove' | 'isSet' | 'notSet' | 'newPin' | 'taken'
  | 'needDecoy' | 'removeAsk' | 'pinSet'
  | 'backup' | 'backupHint' | 'exportBtn' | 'shareBtn' | 'restore' | 'restoreAsk' | 'restoreBad' | 'restored' | 'forgot' | 'forgotAsk'
  | 'statement' | 'statementLead' | 'from' | 'to' | 'allKinds' | 'total' | 'entryNo' | 'fingerprint' | 'integrity' | 'made'
  | 'printBtn' | 'printNote' | 'audioNote' | 'photoNote'
  | 'stamp' | 'stampHint' | 'cloud' | 'cloudHint' | 'cloudMake' | 'cloudShares' | 'cloudSharesHint' | 'cloudCopy' | 'cloudCopied' | 'cloudDelete' | 'cloudDeleted'
  | 'cloudRecover' | 'cloudRecoverHint' | 'cloudPaste' | 'cloudGo' | 'cloudBad' | 'cloudFail' | 'cloudOk'
  | 'sortBy' | 'byDay' | 'byWeek' | 'byMonth' | 'exportAll' | 'exportOne' | 'exportTitle' | 'exportEverything' | 'exportDone' | 'zipBtn'
  | 'policeWhich' | 'policePick' | 'policeMail' | 'policeBtn' | 'policeNoMail' | 'policeAttach' | 'policeHint' | 'takeVideo' | 'videoNote' | 'tooBig'
  | 'evidence' | 'evidenceLead' | 'evidenceWarnTitle' | 'evidenceWarn' | 'evidenceGo' | 'evidenceCancel' | 'evidenceBusy' | 'evidenceDone' | 'evidenceFail'

export type Text = {
  ui: { exit: string; exitHint: string; back: string; menu: string; lang: string; call: string; checked: string; auto: string; next: string; or: string; home: string }
  signup: Record<'title' | 'lead' | 'name' | 'nameHint' | 'contact' | 'how' | 'message' | 'call' | 'none' | 'place' | 'placeHint' | 'placeWhy' | 
    'locate' | 'locating' | 'located' | 'locateFail' | 'remove' | 'need' | 'needHint' | 'when' | 'now' | 'today' | 'later' | 'nowHint' | 
    'photo' | 'photoBad' | 'send' | 'sending' | 'empty' | 'fail' | 'many' | 'sentTitle' | 'seen' | 'unseen' | 'sent' | 'sentQuiet' | 'urgent' | 'back' | 
    'more' | 'account', string>
  home: { safe: string; lead: string; q: string; yes: string; yesHint: string; no: string; noHint: string; quick: string }
  danger: { lead: string; tips: string[] }
  groups: { help: string; understand: string; protect: string; others: string }
  items: Record<Topic, Pair>
  abuse: { lead: string; forms: Section[]; any: string; none: string; note: string }
  risk: { lead: string; qs: string[]; yes: string; no: string; any: string; none: string; source: string }
  rights: { lead: string; regions: Record<Region, { name: string; points: string[]; law: string }>; note: string }
  plan: { lead: string; groups: Section[]; note: string }
  leave: { lead: string; sections: Section[] }
  phone: { lead: string; warnTitle: string; warn: string[]; sections: Section[]; source: string }
  others: { lead: string; sections: (Section & { lines: string[] })[] }
  friend: { lead: string; doTitle: string; do: string[]; dontTitle: string; dont: string[] }
  sos: {
    lead: string; how: string; name: string; number: string; numberHint: string; message: string; messageDefault: string
    location: string; locationHint: string; save: string; saved: string; test: string; testSent: string; testFail: string; bad: string
    smsNote: string; remove: string; removed: string; timerTitle: string; timerLead: string; timerMessage: string; minutes: string; arm: string
    armed: string; imOk: string; cancelled: string; timerFail: string; needSaved: string; okFail: string; alreadySent: string
  }
  chat: {
    lead: string; e2e: string; start: string; working: string; waiting: string; waitingHint: string; safety: string; safetyHint: string
    placeholder: string; send: string; del: string; delAsk: string; error: string; you: string; counselor: string; ended: string; tampered: string
  }
  ask: { lead: string; examples: string[]; placeholder: string; send: string; thinking: string; notLegal: string; error: string }
  contacts: { lead: string; country: string; afterCall: string; housesNote: string; countries: Record<Country, string>; cats: Record<Cat, string> }
  dir: Record<string, Pair>
  d: Record<DiaryKey, string>
  tips: string[]
  kinds: string[]
  decoyKinds: string[]
  decoyNotes: string[]
}

export type Partial2<T> = { [K in keyof T]?: T[K] extends unknown[] ? T[K] : T[K] extends object ? Partial2<T[K]> : T[K] }
/** `over` on top of `base`: objects merge key by key, lists and strings are replaced whole. */
function merge<T>(base: T, over: Partial2<T>): T {
  const out = { ...base } as Record<string, unknown>
  for (const [k, v] of Object.entries(over)) {
    const b = (base as Record<string, unknown>)[k]
    out[k] = v && typeof v === 'object' && !Array.isArray(v) && b && typeof b === 'object' ? merge(b, v as Partial2<typeof b>) : v
  }
  return out as T
}

const p2 = (n: number) => String(n).padStart(2, '0')
/** "12.11.2026. 21:30" in local time, the way dates are written in BiH; every language uses it, so a printed diary
 *  reads the same whichever language it was made in. */
export function fmtDate(at: string) {
  const d = new Date(at)
  return `${p2(d.getDate())}.${p2(d.getMonth() + 1)}.${d.getFullYear()}. ${p2(d.getHours())}:${p2(d.getMinutes())}`
}
/** The local calendar day of a timestamp, as a date input writes it (2026-11-12). */
export function localDay(at: string) {
  const d = new Date(at)
  return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`
}

export const T: Record<Lang, Text> = { bs, en, ar: merge(en, ar), fa: merge(en, fa), ur: merge(en, ur), rom: merge(en, rom) }
