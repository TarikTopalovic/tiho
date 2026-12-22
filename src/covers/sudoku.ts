import type { Cover, Item } from '.'
import type { Block } from './types'

const text = (title: string, ...t: string[]): Block => ({ type: 'text', title, text: t })
const steps = (title: string, items: [string, string][]): Block => ({ type: 'steps', title, items })
const table = (title: string, head: string[], r: string[][], note?: string): Block => ({ type: 'table', title, head, rows: r, note })
const faq = (title: string, items: [string, string][]): Block => ({ type: 'faq', title, items })
const cards = (title: string, items: [string, string][]): Block => ({ type: 'cards', title, items: items.map(([t, x]) => ({ title: t, text: x })) })

const LEVELS = ['Lako', 'Srednje', 'Teško'], GIVENS = [38, 31, 26], TIME = ['10 do 20 minuta', '20 do 40 minuta', '45 do 90 minuta']

const intro = [
  'Prva za one koji sjede uz kafu bez žurbe. Većina brojeva je već upisana, pa se skoro svako polje može naći pogledom na red i kolonu. Ako ste dugo držali olovku u ruci, počnite ovdje.',
  'Dobra za vježbu čitanja kvadrata: prvo koji broj nedostaje, pa gdje može stati. Pojedinih polja ima više nego što izgleda, ali nijedno ne traži pogađanje.',
  'Ovu ćete najlakše riješiti ako broj po broj pregledate mrežu. Kad jednu cifru nađete u svih devet kvadrata, ostatak ide skoro sam od sebe. Obično se završi za petnaestak minuta.',
  'Četvrta lakša, namjerno pomalo mirna. Nema skrivenih zamki. Dobra je za one koji žele provjeriti da im je pažnja na brojevima, a ne na ekranu.',
  'Prva srednja. Zadanih brojeva je manje, pa se mora pamtiti koji su već otpali u redu. Na papiru bi se ispisivali mali kandidati, ovdje ih držite u glavi ili pored ekrana.',
  'Ova traži da jednu cifru pratite kroz cijelu mrežu: nađite gdje sve može stati osmica, pa će se mjesta sama smanjiti. Na tome se uči ono što igrači zovu skriveni pojedinac.',
  'Brojevi su zadani dosta ravnomjerno, pa nema jednog lakog ugla s kojeg biste krenuli. Rješava se u krugovima: prođete cijelu mrežu, upišete što se može, pa ponovo.',
  'Srednja koja se na kraju pretvori u lakšu. U prvoj trećini je sporo, a onda jedna cifra otključa red, taj red kolonu, i ide do kraja. Nemojte odustati na pola.',
  'Prva teška. Zadano je nešto više od četvrtine polja i nema mnogo očitih poteza. Treba strpljenja i par trikova koje ćete naći na stranici sa savjetima. Računajte na sat vremena.',
  'Teška koju je bolje početi tamo gdje je više zadanih brojeva i raditi prema ostatku. Kad ne ide, ostavite je. Sutra je pogled drugačiji.',
  'Ova teška traži da nađete par polja koja dijele ista dva moguća broja. Kad takav par uočite, ta dva broja otpadaju iz ostalih polja u istom redu, koloni ili kvadratu.',
  'Najzahtjevnija koju trenutno imamo. Zadano je svega nekoliko brojeva po kvadratu. Nemojte pogađati: ako ne vidite potez, vratite se i pregledajte redove ispočetka.',
]
const notes = [
  'Napravljena za prvo upoznavanje s igrom. Čitaoci nam javljaju da im ovakva treba desetak do petnaest minuta.',
  'Ako ne uspijete odmah, pogledajte kolone. Većina nas ima naviku gledati samo vodoravno.',
  'Uz kafu i bez sata. Ni mi ne mjerimo vrijeme.',
  'Za one koji se vraćaju igri poslije dužeg vremena. Ako se zaglavite, počnite ispočetka dugmetom ispod mreže.',
  'Pet minuta na početku je najsporije. Kad se otvori prvi red, ide brže.',
  'Najviše se griješi kad se upisuje napamet. Ako vam se ukaže podvučena cifra, negdje u istom redu, koloni ili kvadratu stoji ista.',
  'Za mnoge od nas ovo je bio prvi sudoku riješen bez gledanja u rješenje.',
  'Ako vam treba više od sat vremena, javite nam. Htjeli bismo znati gdje je prevelika razlika među nivoima.',
  'Ostavite mjesta za grešku. Dugme Provjeri koristite tek kad ste upisali desetak polja.',
  'Ako vam pomaže, mala slova kandidata zapišite na papir pored ekrana.',
  'Parove tražite u jednom redu, koloni ili kvadratu istovremeno, ne odvojeno.',
  'Probni rješavač joj je dao tri sata, s pauzama. Nemojte se obeshrabriti.',
]
const tips = [
  'Počnite od reda koji ima najviše zadanih brojeva.',
  'Brojite koliko se puta pojavljuje svaka cifra, pa tražite onu kojoj fali samo jedno mjesto.',
  'Ako se ne nađe nijedno polje, provjerite da niste previdjeli zadani broj u istom kvadratu.',
  'Ne žurite. Ova je za zagrijavanje.',
  'Pregledajte kolone, ne samo redove.',
  'Izaberite jedan broj i pratite ga kroz svih devet kvadrata prije nego pređete na drugi.',
  'Kad zapnete, pogledajte kvadrat s najviše brojeva.',
  'Ako se pojavi podvučena cifra, negdje u istom redu, koloni ili kvadratu stoji ista.',
  'Provjeravajte rjeđe nego što vam se čini potrebnim.',
  'Zapišite kandidate na papir, ako vam to odgovara.',
  'Kad nađete par, ta dva broja brišite iz ostalih polja u istom redu, koloni ili kvadratu.',
  'Pauza od deset minuta stvarno pomaže.',
]
const sections: NonNullable<Item['sections']>[] = [
  [{ title: 'Za početak', ordered: true, items: ['Pročitajte zadane brojeve u svakom redu.', 'Tražite cifru koja se već pojavljuje u šest ili više kvadrata.', 'Upisujte samo kad ste sigurni. Brisanje je jedan dodir.'] }],
  [{ title: 'Kako ići', ordered: true, items: ['Prvo prođite sve redove i kolone i upišite sve što je očito.', 'Zatim pratite jednu cifru kroz cijelu mrežu.', 'Kad zapnete, pogledajte kvadrat s najmanje praznih polja.'] }],
  [{ title: 'Kad ne ide', ordered: true, items: ['Odmaknite se od ekrana na minut.', 'Zapišite moguće cifre za polja u jednom redu.', 'Tražite dva polja s ista dva kandidata.', 'Ako podvučena cifra ostaje, vratite se do zadnjeg poteza u koji ste sigurni.'] }],
]

const items: Item[] = Array.from({ length: 12 }, (_, i) => {
  const l = Math.floor(i / 4), n = (i % 4) + 1, cat = LEVELS[l]
  return {
    slug: `${['lako', 'srednje', 'tesko'][l]}-${n}`, name: `${cat} ${n}`, cat, icon: 'puzzle', meta: `9 × 9 · ${cat.toLowerCase()}`,
    desc: `Sudoku, ${cat.toLowerCase()}. Zadano je oko ${GIVENS[l]} brojeva, ostale upišite sami.`,
    intro: intro[i], tip: tips[i], sections: sections[l],
    facts: [['Mreža', '9 × 9'], ['Težina', cat], ['Zadanih brojeva', `oko ${GIVENS[l]}`], ['Obično traje', TIME[l]]],
    blocks: [text('Bilješka uz ovu mrežu', notes[i])],
    sudoku: { level: (l + 1) as 1 | 2 | 3, seed: 4100 + i * 53 },
  }
})

const home: Block[] = [
  table('Koliko će vam trebati', ['Težina', 'Zadanih brojeva', 'Obično traje'], [
    ['Lako', 'oko 38', '10 do 20 minuta'], ['Srednje', 'oko 31', '20 do 40 minuta'], ['Teško', 'oko 26', '45 do 90 minuta'],
  ], 'Procjene po onome što nam javljaju čitaoci. Sata na ekranu nema.'),
  text('Kako radimo', 'Svaku mrežu pravi program iz zadanog broja, pa je ista na svakom telefonu i računaru. Prije objave provjerimo da ima tačno jedno rješenje, jer nijedna mreža s dva rješenja ne zaslužuje vaše vrijeme.', 'Ništa se ne pamti. Kad zatvorite stranicu, mreža je opet prazna kao na početku.'),
]

const pages: { slug: string; title: string; blocks: Block[] }[] = [
  { slug: 'pravila', title: 'Pravila', blocks: [
    text('Šta je sudoku', 'Mreža ima devet redova i devet kolona, podijeljenih u devet kvadrata od po tri puta tri polja. Neka polja su već popunjena. Ostala treba popuniti ciframa od 1 do 9.'),
    steps('Tri pravila', [
      ['Red', 'U svakom redu se svaka cifra pojavljuje tačno jednom.'],
      ['Kolona', 'Isto vrijedi za svaku kolonu.'],
      ['Kvadrat', 'Isto vrijedi za svaki od devet kvadrata. Nema računanja, samo raspoređivanje.'],
    ]),
    faq('Kratko o ekranu', [
      ['Kako upisati broj?', 'Dodirnite polje, pa broj ispod mreže. Na računaru koristite strelice za kretanje i tipke od 1 do 9. Backspace briše.'],
      ['Šta znači podvučena cifra?', 'Ista cifra već stoji u istom redu, koloni ili kvadratu.'],
      ['Šta radi dugme Provjeri?', 'Označi sve upisane cifre koje nisu tačne. Praznih polja se ne dotiče.'],
    ]),
  ] },
  { slug: 'savjeti-za-rjesavanje', title: 'Savjeti za rješavanje', blocks: [
    text('Prije svega', 'Sudoku se ne rješava pogađanjem. Svako polje ima razlog, a razlog se nađe kad se dovoljno dugo gleda red, kolona i kvadrat. Ako morate pogađati, negdje ste nešto previdjeli.'),
    cards('Tri tehnike za početak', [
      ['Jedina cifra', 'Polje u kojem otpadaju svih osam cifara osim jedne. Najlakše se vidi u redu sa osam zadanih brojeva.'],
      ['Jedino mjesto', 'Cifra koja u redu, koloni ili kvadratu može stati samo na jedno polje. Prvo je tražite u kvadratu s najviše brojeva.'],
      ['Par', 'Dva polja u istom redu s ista dva moguća broja. Ti brojevi otpadaju iz ostalih polja tog reda.'],
    ]),
    table('Koju tehniku za koju težinu', ['Težina', 'Dovoljno je'], [['Lako', 'jedina cifra, jedino mjesto'], ['Srednje', 'jedino mjesto, praćenje jedne cifre kroz mrežu'], ['Teško', 'parovi i trojke, i dosta strpljenja']]),
  ] },
]

export const sudoku: Cover = {
  id: 'sudoku', path: 'sudoku', title: 'Kockica – sudoku za svaki dan', brand: 'Kockica', tagline: 'Sudoku za svaki dan',
  cats: LEVELS, unit: ['sudoku', 'sudokua', 'sudokua'],
  shell: 'tool', mark: ['K', '#1f5f8b', '#fff'],
  hero: { slug: 'lako-1', title: 'Sudoku dana: lako', text: 'Većina brojeva je već upisana. Za ovu ti treba petnaestak minuta.', cta: 'Igraj' },
  section: 'Svi sudoku', search: 'Traži sudoku…',
  items, home, pages,
  catText: {
    Lako: 'Četiri mreže za one koji tek počinju ili se vraćaju poslije pauze. Zadano je oko 38 brojeva, pa se većina polja nađe pogledom na red i kolonu.',
    Srednje: 'Zadano je oko 31 broj. Tu se već mora pratiti jedna cifra kroz cijelu mrežu, ali nijedna mreža ne traži pogađanje. Dvadesetak do četrdesetak minuta.',
    Teško: 'Oko 26 zadanih brojeva i malo očitih poteza. Treba strpljenja, a ponekad i odmora. Ako se zaglavite, pogledajte savjete.',
  },
  about: { title: 'O nama', text: [
    'Kockica je mala stranica za one koji vole sudoku uz kafu. Imamo dvanaest mreža u tri težine i ništa više od toga.',
    'Počelo je tako što je jedan od nas godinama rješavao sudoku u novinama i ljutio se kad bi mreža imala dva rješenja. Zato svaku našu provjeri program prije nego što je objavimo.',
    'Stranicu vodi nas dvoje uz pomoć prijatelja koji probno rješavaju. Jedan od njih tvrdi da mu nijedna teška ne treba duže od pola sata. Ne vjerujemo mu.',
    'Nema reklama, naloga ni bodova. Ne pamtimo ni vaše rezultate: kad zatvorite stranicu, mreža je prazna kao na početku.',
  ] },
  footer: '© 2026 Kockica. Sva prava zadržana.',
}
