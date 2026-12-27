// Everything the boutique has on top of src/covers/boutique.ts: the extra items, what each item "is" (brand, colour,
// stock, rating), the looks, the size charts and the date helpers. Plain data and pure functions: the server loads
// this in Node, so no CSS, no JSX, no browser APIs.
import type { Cover } from '.'
import type { Block } from './types'
import type { Line } from './view'

type Item = Cover['items'][number]
const text = (title: string, ...p: string[]): Block => ({ type: 'text', title, text: p })
const faq = (title: string, items: [string, string][]): Block => ({ type: 'faq', title, items })
const steps = (title: string, items: [string, string][]): Block => ({ type: 'steps', title, items })
const table = (title: string, head: string[], rows: string[][], note?: string): Block => ({ type: 'table', title, head, rows, note })
const quotes = (title: string, items: [string, string, string?][]): Block => ({ type: 'quotes', title, items })

export type Extra = {
  brand: string
  type: string                                       // "vrsta": Čizme, Torbe, Šalovi ...
  colours: [name: string, hex: string, group: string][]
  rating: number; votes: number
  chart?: 'shoe' | 'wear' | 'glove' | 'sock' | 'belt'  // which size chart the dialog shows
  fit?: [smaller: number, right: number, larger: number] // percent of buyers: "manje" / "tačno" / "veće"
  stock?: Record<string, number>                     // pieces left per size; a size not listed has plenty, 0 is sold out
  left?: number                                      // pieces left of an item without sizes
  fresh?: boolean                                    // in "Novo"
  photos?: string[]                                  // more photos of the very same item
}
const C = (name: string, hex: string, group = name): [string, string, string] => [name, hex, group]
export const extra: Record<string, Extra> = {
  cizme: { brand: 'Kalup', type: 'Čizme', colours: [C('crna', '#1b1b1b')], rating: 4.7, votes: 41, chart: 'shoe', fit: [10, 78, 12], stock: { '36': 2, '38': 1, '41': 0 } },
  gleznjace: { brand: 'Kalup', type: 'Gležnjače', colours: [C('crna', '#1b1b1b')], rating: 4.5, votes: 28, chart: 'shoe', fit: [12, 80, 8], stock: { '36': 0, '40': 2 } },
  mokasine: { brand: 'Kalup', type: 'Mokasine', colours: [C('konjak', '#9a4f24', 'smeđa')], rating: 4.8, votes: 33, chart: 'shoe', fit: [6, 84, 10], stock: { '39': 1 } },
  'patike-bijele': { brand: 'Kalup', type: 'Patike', colours: [C('bijela', '#f4f4f2')], rating: 4.6, votes: 57, chart: 'shoe', fit: [4, 90, 6], stock: { '36': 2, '41': 0 } },
  oksfordice: { brand: 'Kalup', type: 'Cipele', colours: [C('konjak', '#9a4f24', 'smeđa')], rating: 4.8, votes: 16, chart: 'shoe', fit: [18, 74, 8], stock: { '44': 1 }, fresh: true },
  'torba-smeda': { brand: 'Sedlar', type: 'Torbe', colours: [C('svijetlosmeđa', '#c79a74', 'smeđa')], rating: 4.8, votes: 19, left: 4 },
  'torbica-rame': { brand: 'Sedlar', type: 'Torbe', colours: [C('konjak', '#9a4f24', 'smeđa')], rating: 4.9, votes: 24, left: 2 },
  'ruksak-platno': { brand: 'Sedlar', type: 'Ruksaci', colours: [C('oker', '#b8892b', 'smeđa')], rating: 4.5, votes: 11, left: 3, fresh: true },
  'kaput-prugica': { brand: 'Nit', type: 'Kaputi', colours: [C('crveno-bijela', '#b3262e', 'crvena')], rating: 4.6, votes: 17, chart: 'wear', fit: [14, 76, 10], stock: { XS: 0, XL: 1 }, fresh: true },
  'baloner-teget': { brand: 'LANA', type: 'Kaputi', colours: [C('teget', '#1f2a44', 'plava')], rating: 4.7, votes: 20, chart: 'wear', fit: [7, 81, 12], stock: { S: 2, XL: 0 }, fresh: true },
  dzemper: { brand: 'Konac', type: 'Džemperi', colours: [C('trešnja', '#8e1f3e', 'crvena')], rating: 4.7, votes: 36, chart: 'wear', fit: [5, 72, 23], stock: { XS: 2 } },
  'bluza-krem': { brand: 'Nit', type: 'Bluze', colours: [C('krem', '#e9dfcf', 'bež')], rating: 4.5, votes: 18, chart: 'wear', fit: [9, 81, 10], stock: { S: 1, XL: 0 }, fresh: true },
  'kimono-plavi': { brand: 'LANA', type: 'Jakne', colours: [C('indigo', '#4a63b8', 'plava')], rating: 4.6, votes: 12, chart: 'wear', fit: [6, 60, 34], stock: { XS: 0, M: 2 }, fresh: true },
  'haljina-snijeg': { brand: 'LANA', type: 'Haljine', colours: [C('bijela', '#f1efe9')], rating: 4.9, votes: 9, chart: 'wear', fit: [12, 80, 8], stock: { S: 0, M: 1 }, fresh: true },
  'suknja-plise': { brand: 'Nit', type: 'Suknje', colours: [C('sivozelena', '#a9b5a2', 'zelena')], rating: 4.4, votes: 14, chart: 'wear', fit: [8, 82, 10], stock: { L: 1 } },
  sesir: { brand: 'Filc', type: 'Šeširi', colours: [C('siva', '#7d7d7d')], rating: 4.5, votes: 12, left: 5 },
  'svileni-sal': { brand: 'Nit', type: 'Šalovi', colours: [C('šarena', '#c0583a', 'crvena')], rating: 4.6, votes: 21, left: 3 },
  rukavice: { brand: 'Sedlar', type: 'Rukavice', colours: [C('kestenjasta', '#7a3b2e', 'smeđa'), C('crna', '#1b1b1b')], rating: 4.7, votes: 26, chart: 'glove', fit: [14, 74, 12], stock: { '6,5': 1, '8,5': 0 } },
  'carape-vunene': { brand: 'Konac', type: 'Čarape', colours: [C('tamnosmeđa', '#4a3a30', 'smeđa')], rating: 4.6, votes: 63, chart: 'sock', fit: [5, 88, 7], stock: { '43–46': 0 } },
  kais: { brand: 'Sedlar', type: 'Kaiševi', colours: [C('crna', '#1b1b1b')], rating: 4.6, votes: 38, chart: 'belt', fit: [10, 80, 10], stock: { '115': 1 } },
  'novcanik-crni': { brand: 'Sedlar', type: 'Novčanici', colours: [C('crna', '#1b1b1b')], rating: 4.7, votes: 31, left: 7 },
  'sat-noc': { brand: 'Zrno', type: 'Satovi', colours: [C('tamnoplava', '#1f2f5c', 'plava')], rating: 4.4, votes: 15, left: 6 },
  'naocale-retro': { brand: 'Zrno', type: 'Naočale', colours: [C('crvena', '#a31f2c')], rating: 4.5, votes: 22, left: 9, fresh: true },
  'poklon-bon': { brand: 'LANA', type: 'Pokloni', colours: [C('smeđa koverta', '#a87c52', 'smeđa')], rating: 5, votes: 14 },
}

export const brands: Record<string, { place: string; text: string }> = {
  LANA: { place: 'Sarajevo', text: 'Vlastita kolekcija radnje LANA. Krojeve crta Amra, a šije se u dvije manje šivaonice u Zenici i Tešnju. Serije su male, najviše dvadesetak komada po modelu.' },
  Kalup: { place: 'Visoko', text: 'Obućarska radionica s osam zaposlenih. Cipele se šiju na drvenim kalupima, a koža dolazi iz obližnje štavionice. Svaki par prođe kroz ruke obućara prije pakovanja.' },
  Sedlar: { place: 'Sarajevo', text: 'Sedlarska radionica u kojoj majstor radi gotovo sam. Torbe, kaiševi, rukavice i novčanici šiju se ručno, a šavovi se prešivaju bez naplate u prve dvije godine.' },
  Nit: { place: 'Zenica', text: 'Mala konfekcija koja šije za nekoliko radnji u regiji. Tkanine su od evropskih tkaonica, a krojenje i šivenje rade se u Zenici.' },
  Konac: { place: 'Žepče', text: 'Pletionica koja radi na starim mašinama i dva ručna stana. Pleteni komadi se ispiru i peru prije slanja, pa ne gube oblik u prvom pranju.' },
  Filc: { place: 'Travnik', text: 'Radionica šešira u kojoj se filc oblikuje parom na drvenim kalupima. Šešir prolazi četiri faze: oblikovanje, sušenje, četkanje i obrub.' },
  Zrno: { place: 'Mostar', text: 'Mali uvoznik satova i naočala. Mehanizmi i stakla se kupuju od provjerenih proizvođača, a okviri i remeni sastavljaju se i podešavaju u Mostaru.' },
}

/** Each item seen from the shop: how many are left of a size (9 means plenty). */
export const stockOf = (slug: string, size: string) => extra[slug]?.stock?.[size] ?? 9
const sizeOf = (opt?: string) => opt?.split(', ').pop() ?? '' // an option reads "colour, size"
/** How many more of this can go into the basket: only the boutique has a stock per size. */
export const room = (cart: Line[], cover: string, slug: string, opt?: string) => cover !== 'boutique' ? Infinity
  : stockOf(slug, sizeOf(opt)) - cart.reduce((n, l) => n + (l.item.slug === slug && sizeOf(l.opt) === sizeOf(opt) ? l.qty : 0), 0)
/** The lowest number of pieces left (1 to 3), or 0 when there is plenty. */
export const lowest = (i: Item) => {
  const x = extra[i.slug]; if (!x) return 0
  const n = i.options ? Math.min(...i.options.values.map((v) => stockOf(i.slug, v.name)).filter((k) => k > 0)) : x.left ?? 9
  return n <= 3 ? n : 0
}
export const percent = (i: Item) => (i.old && i.price ? Math.round(100 - (100 * i.price) / i.old) : 0)
export const isNew = (i: Item) => !!extra[i.slug]?.fresh
export const FREE_FROM = 100

const wear = { label: 'Veličina', values: ['XS', 'S', 'M', 'L', 'XL'].map((name) => ({ name })) }
const care = 'Dostava 2–4 radna dana. Povrat u roku od 14 dana.'
const item = (i: Item): Item => ({ ...i, sections: [...(i.sections ?? []), { title: 'Dostava i povrat', items: [care] }] })

export const more: Item[] = [
  item({ slug: 'bluza-krem', img: 'boutique-bluza', name: 'Bluza s tkanim uzorkom', cat: 'Odjeća', price: 69, old: 89, desc: 'Krem boja, utkani sitni uzorak.', options: wear,
    intro: 'Klasična bluza s kragnom i dugim rukavima, od mekane viskoze. Uzorak je utkan, a ne štampan: sitni polumjeseci vide se tek kad svjetlo padne pod uglom. Kroj je ravan i ide ispod sakoa, ali i preko tankog dolčevita.',
    facts: [['Materijal', 'viskoza i pamuk'], ['Rukav', 'dugi, s manžetom'], ['Dužina', '68 cm u veličini M'], ['Održavanje', 'pranje na 30 °C'], ['Šifra', 'LN-1230']],
    blocks: [
      text('Kako stoji', 'Ramena su malo spuštena, pa bluza ne steže ispod pazuha ni kad podignete ruke iznad glave. Uvučena u suknju ili hlače visokog struka pada ravno, a preko hlača na bokovima ne naglašava liniju tijela.', 'Kragna je mekana i ne stoji uspravno, pa se uz šal ne gužva. Dugmad su sedefaste boje, a rezervno dugme prišiveno je s unutrašnje strane donjeg ruba.'),
      table('Mjere bluze', ['Veličina', 'Grudi', 'Dužina', 'Rukav'], [['XS', '92 cm', '64 cm', '58 cm'], ['S', '98 cm', '66 cm', '59 cm'], ['M', '104 cm', '68 cm', '60 cm'], ['L', '110 cm', '70 cm', '61 cm'], ['XL', '118 cm', '72 cm', '62 cm']], 'Mjere same bluze položene na sto, ne tijela.'),
      steps('Pranje i peglanje', [['Pranje', 'Mašina na 30 °C, program za osjetljivo rublje, u vrećici za veš.'], ['Sušenje', 'Na vješalici, u hladu. Viskoza se ne cijedi uvrtanjem.'], ['Peglanje', 'Na srednjoj temperaturi, s lijeve strane, dok je blago vlažna.'], ['Čuvanje', 'Na vješalici sa širokim ramenom, da se ne stvore bore od ramena.']]),
      quotes('Šta kupci kažu', [['Emina K.', 'Nosim je na posao i na ručak kod svekrve, i svugdje je dobro došla.', 'novembar 2026.'], ['Selma J.', 'Uzorak se vidi tek izbliza, što mi je upravo trebalo.', 'decembar 2026.'], ['Lana Š.', 'Rukavi su mi taman, a nikad nisam našla bluzu koja nije kratka.', 'oktobar 2026.']]),
      faq('Prije kupovine', [['Prosijava li?', 'Krem boja je neprozirna, ali uz bijelo donje rublje se vidi. Uz nju nosite komad boje kože.'], ['Gužva li se?', 'Viskoza se gužva više od pamuka, pa je najbolje peglati dok je vlažna.'], ['Ima li drugu boju?', 'Za sada samo krem.']]),
    ] }),
  item({ slug: 'kimono-plavi', img: 'boutique-ogrtac', name: 'Kimono jakna Plava', cat: 'Odjeća', price: 79, desc: 'Lagana jakna na vezanje, indigo plava.', options: wear,
    intro: 'Lagana jakna u kroju japanske radne odjeće: bez dugmadi i bez patenta, veže se trakama sa strane. Rukavi su široki, a ovratnik se preklapa. Nosi se preko majice ili ispod kaputa kao dodatni sloj.',
    facts: [['Materijal', 'pamuk i lan'], ['Zatvaranje', 'vezice sa strane'], ['Rukav', 'široki, do zgloba'], ['Dužina', '78 cm u veličini M'], ['Šifra', 'LN-1260']],
    blocks: [
      text('Odakle ovaj kroj', 'Jakna je zamišljena po odjeći koju su u Japanu stoljećima nosili ljudi u radionicama i na poljima. Kroj je ravan i sastoji se od pravougaonih komada tkanine, pa je otpad pri krojenju gotovo nikakav. Zato je jeftin za pravljenje, a ne gubi ništa na udobnosti.', 'Kod nas je šivena od tanje tkanine, da bude ugodna i u prelaznim mjesecima. Boja je tamna indigo plava koja se s vremenom malo posvijetli na laktovima, kao na starim radnim jaknama.'),
      steps('Kako se veže', [['Preklop', 'Jednu stranu prebacite preko druge, do sredine grudi.'], ['Unutrašnja traka', 'Prva traka je prišivena s unutrašnje strane i veže se uz bok.'], ['Vanjska traka', 'Druga traka se veže u mašnu sa strane.'], ['Dužina veza', 'Trake se ne režu, a po potrebi ih podvrnite i prišijte.']]),
      table('Mjere jakne', ['Veličina', 'Širina na grudima', 'Dužina', 'Rukav'], [['XS', '56 cm', '74 cm', '52 cm'], ['S', '58 cm', '76 cm', '53 cm'], ['M', '60 cm', '78 cm', '54 cm'], ['L', '63 cm', '80 cm', '55 cm'], ['XL', '66 cm', '82 cm', '56 cm']], 'Mjereno položeno na stolu, pola obima.'),
      quotes('Mišljenja', [['Merima H.', 'Ispod kaputa grije taman koliko treba, a vani je dovoljna sama.', 'novembar 2026.'], ['Aida B.', 'Konačno jakna koju ne moram zakopčavati kad nosim torbu u rukama.', 'decembar 2026.'], ['Nejra D.', 'Rukavi su mi malo široki, pa ih zavrnem.', 'oktobar 2026.']]),
      faq('Sitnice', [['Pušta li boju?', 'Prvih nekoliko pranja malo. Perite je odvojeno i u hladnoj vodi.'], ['Kakvu veličinu uzeti?', 'Kroj je širok. Većina kupaca bira jednu veličinu manju nego inače.'], ['Može li se peglati?', 'Može, s lijeve strane na srednjoj temperaturi. Lan se najlakše pegla vlažan.']]),
    ] }),
  item({ slug: 'haljina-snijeg', img: 'boutique-haljina', name: 'Duga haljina Snijeg', cat: 'Odjeća', price: 169, desc: 'Žakard, dugi rukavi, kvadratni izrez.', options: wear,
    intro: 'Duga haljina od žakard tkanine s reljefnim sitnim uzorkom, s kvadratnim izrezom i dugim, uskim rukavima. Pada do gležnja, podstavljena je i ne prosijava. Zamišljena je za svečane prilike, a uz pletenu jaknu ide i na ručak kod rodbine.',
    facts: [['Materijal', 'žakard od pamuka i poliestera'], ['Postava', 'viskoza'], ['Dužina', '138 cm u veličini M'], ['Zatvaranje', 'skriveni patent na leđima'], ['Šifra', 'LN-1301']],
    blocks: [
      text('Za koje prilike', 'Haljina je bijela s toplim, blago krem tonom, pa se ne slaže s čisto bijelim dodacima. Uz nju najbolje stoje tamniji komadi: gležnjače, šal u boji vina i kožna torbica boje konjaka.', 'Za svadbu, svečani ručak, Bajram ili dodjelu diploma dovoljno je dodati šal i čvrstu cipelu. Neki je kupci nose kao gošće na vjenčanju, a u tom slučaju ponesite šal u boji, jer bijela ostaje boja mladenke. Za svaki dan je previše svečana i to ne krijemo.'),
      table('Mjere haljine', ['Veličina', 'Grudi', 'Struk', 'Dužina'], [['XS', '88 cm', '70 cm', '136 cm'], ['S', '94 cm', '76 cm', '137 cm'], ['M', '100 cm', '82 cm', '138 cm'], ['L', '108 cm', '90 cm', '139 cm'], ['XL', '116 cm', '98 cm', '140 cm']], 'Mjere haljine, ne tijela. Patent na leđima se otvara do pojasa.'),
      steps('Kako je čuvati', [['Vješanje', 'Na vješalici sa širokim ramenom, u platnenoj navlaci.'], ['Čišćenje', 'Hemijsko čišćenje jednom godišnje ili poslije većeg prljanja.'], ['Mrlje', 'Ne trljajte, tapkajte čistom bijelom krpom i odnesite na čišćenje isti dan.'], ['Peglanje', 'S lijeve strane, preko vlažne krpe, na pamučnom programu.']]),
      quotes('Utisci kupaca', [['Hana M.', 'Nosila sam je na vjenčanju sestre. Svi su pitali gdje je kupljena.', 'oktobar 2026.'], ['Aldina R.', 'Rukavi su uski, ali ne stežu. Postava se ne lijepi uz tijelo.', 'novembar 2026.'], ['Mirela T.', 'Tkanina je teža nego što izgleda na slici, a meni se to svidjelo.', 'decembar 2026.']]),
      faq('Kratko', [['Je li topla?', 'Uz tajice ili debele čarape i kaput da. Sama nije za zimu.'], ['Treba li skraćivanje?', 'Za visinu do 165 cm obično treba, a naš krojač to radi za 15 KM.'], ['Mogu li je nositi uz maramu?', 'Naravno, kvadratni izrez i dugi rukavi lijepo stoje uz maramu i šal.']]),
    ] }),
  item({ slug: 'suknja-plise', img: 'boutique-suknja', name: 'Plisirana suknja', cat: 'Odjeća', price: 99, old: 129, desc: 'Plisé do ispod koljena, tamna traka po rubu.', options: wear,
    intro: 'Široka plisirana suknja boje kamena, s tamnom bojenom trakom po donjem rubu. Nabori su utisnuti toplinom i drže oblik i poslije pranja. Pada do ispod koljena i lijepo se njiše pri hodu.',
    facts: [['Materijal', 'pamuk, ručno bojena traka'], ['Dužina', '72 cm'], ['Struk', 'gumica sa strane'], ['Šifra', 'LN-1315']],
    blocks: [
      text('Ručno bojena traka', 'Traka po donjem rubu rađena je tehnikom batika: vosak se nanese na tkaninu, pa se tkanina uroni u boju. Ono što je pokriveno voskom ostaje svijetlo, a ostalo upije boju. Zato nikoje dvije suknje nemaju potpuno isti uzorak, a mala odstupanja su znak ručnog rada, a ne greška.', 'Plisiranje se radi tako da se tkanina u naborima stavi među dva kartona i prođe kroz toplinu, pa se ohladi. Zbog toga nabor ostaje. Ako ga u pranju izgubite, vraća se parom i peglom kroz papir.'),
      steps('Pranje', [['Ručno', 'Mlaka voda do 30 °C, bez trljanja.'], ['Cijeđenje', 'Ne uvrćite, pritisnite uz peškir.'], ['Sušenje', 'Objesite za struk, nabori se sami poravnaju.'], ['Boja', 'Prvi put perite odvojeno, traka pušta boju.']]),
      table('Mjere suknje', ['Veličina', 'Struk', 'Dužina'], [['XS', '60–68 cm', '71 cm'], ['S', '66–74 cm', '71,5 cm'], ['M', '72–80 cm', '72 cm'], ['L', '78–88 cm', '72,5 cm'], ['XL', '86–96 cm', '73 cm']], 'Struk je rastegnuta gumica, pa mjera ima raspon.'),
      quotes('Šta kupci kažu', [['Zerina A.', 'Šara na rubu je prava mala umjetnina, i ne puštam je na pranje bez ruku.', 'septembar 2026.'], ['Dženana L.', 'Mislila sam da će plisé biti teško održavati, a nije.', 'novembar 2026.'], ['Sara P.', 'Uzela sam je na sniženju i nisam se pokajala.', 'decembar 2026.']]),
      faq('Pitanja', [['Hoće li se nabori izravnati?', 'Poslije mokrog pranja malo omekšaju. Vraćaju se parom iz lonca ili peglom kroz papir.'], ['Idu li čizme uz nju?', 'Da, čizme do pola lista, ili gležnjače s debljim čarapama.'], ['Je li providna?', 'Nije, ali pri jakom svjetlu preporučujemo podsuknju.']]),
    ] }),
  item({ slug: 'baloner-teget', img: 'boutique-baloner', name: 'Baloner Teget', cat: 'Odjeća', price: 189, desc: 'Dvoredni gabardin, pojas.', options: wear,
    intro: 'Dvoredni baloner od pamučnog gabardina teget boje, s pojasom i naramenicama na ramenima. Dužina je iznad koljena, a kroj dovoljno prostran da se ispod stavi džemper. Gabardin je gusto tkan, pa grije više nego što izgleda i izdrži sitnu kišu.',
    facts: [['Materijal', 'pamučni gabardin'], ['Postava', 'poliester'], ['Dužina', '98 cm u veličini M'], ['Dugmad', 'dvoredna, šest komada'], ['Šifra', 'LN-1342']],
    blocks: [
      text('Gabardin i kiša', 'Gabardin je gusto tkana tkanina s ukošenim rebrom, razvijena krajem devetnaestog stoljeća za odjeću koja treba da zadrži kišu napolju, a da ostane prozračna. Voda u početku klizi po površini, a poslije dužeg pljuska ipak prodire. Zato je naš baloner za kišu, a ne za potop.', 'Pojas se može vezati u čvor ili samo provući kroz omče i pustiti da visi. Naramenice na ramenima su ukras. Uz njega najbolje stoje tamne hlače ili duga suknja i čizme, a u hladnije dane deblji džemper ispod.'),
      table('Mjere balonera', ['Veličina', 'Grudi', 'Dužina', 'Rukav'], [['XS', '98 cm', '94 cm', '60 cm'], ['S', '104 cm', '96 cm', '61 cm'], ['M', '110 cm', '98 cm', '62 cm'], ['L', '116 cm', '100 cm', '63 cm'], ['XL', '124 cm', '102 cm', '64 cm']], 'Mjere samog balonera, ne tijela.'),
      steps('Njega', [['Četkanje', 'Mekom četkom poslije kiše, kad se osuši.'], ['Mrlje', 'Vlažna krpa bez sapuna.'], ['Čišćenje', 'Hemijsko, jednom godišnje.'], ['Čuvanje', 'Na vješalici, u platnenoj navlaci.']]),
      quotes('Utisci', [['Lejla D.', 'Dobro stoji i uz haljinu i uz hlače, a pojas se uvijek može zavezati drugačije.', 'novembar 2026.'], ['Amina Z.', 'Džepovi su duboki, stane i rukavice i ključevi.', 'decembar 2026.'], ['Ivana K.', 'Teget ide uz sve i ne vidi se svaka mrlja.', 'oktobar 2026.']]),
      faq('Prije kupovine', [['Je li dovoljno topao za zimu?', 'Sam ne. Uz debeli džemper i šal do nule, a ispod toga treba nešto toplije.'], ['Ima li kapuljaču?', 'Nema, ali uz šešir ili maramu sasvim dobro ide.'], ['Hoće li se gužvati?', 'Gabardin se gužva manje od pamučnog platna, a pregibi se brzo poravnaju na vješalici.']]),
    ] }),
  item({ slug: 'carape-vunene', img: 'boutique-carape', name: 'Duge vunene čarape', cat: 'Dodaci', price: 12, desc: 'Rebrasta pletenina, do ispod koljena.', options: { label: 'Veličina', values: ['35–38', '39–42', '43–46'].map((name) => ({ name })) },
    intro: 'Duge čarape od mješavine vune i pamuka, rebrasta pletenina. Dolaze do ispod koljena, a rub je od dvostruke pletenine pa ne klize. Nose se uz čizme, ispod hlača i po kući.',
    facts: [['Sastav', '60% vuna, 40% pamuk'], ['Dužina', '52 cm'], ['Boja', 'tamnosmeđa'], ['Šifra', 'LN-5410']],
    blocks: [
      text('Zašto vuna u čarapi', 'Vuna prima vlagu iz stopala, a da pri tome ne djeluje mokro. Zato noge ostaju tople i kad se znoje, što pamuk ne radi: pamuk upije vlagu i ostane hladan. Pamuk u mješavini daje čvrstinu, pa se čarapa ne rasteže u koljenu.'),
      steps('Pranje', [['Temperatura', 'Do 30 °C, program za vunu.'], ['Okretanje', 'Naopačke, da se pletenina ne ošiša.'], ['Sušenje', 'Položene, ne na radijatoru.'], ['Peta', 'Ako se stanji, prošijte je prije nego što nastane rupa.']]),
      quotes('Šta kupci kažu', [['Dina B.', 'Najtoplije čarape koje sam imala i ne grebu.', 'decembar 2026.'], ['Mersiha O.', 'Uzimam za cijelu porodicu, odnosno tri para svake zime.', 'januar 2026.'], ['Alma H.', 'Ne klize u čizmama, a rub ne stežu.', 'novembar 2026.']]),
      faq('Sitna pitanja', [['Greba li vuna?', 'Prvi put malo, poslije pranja manje. Osjetljivi mogu obući tanku pamučnu čarapu ispod.'], ['Prodaju li se pojedinačno?', 'Ne, uvijek u paru.'], ['Skuplja li se u pranju?', 'Na 30 °C ne, a na 60 °C da.']]),
    ] }),
  item({ slug: 'novcanik-crni', img: 'boutique-novcanik', name: 'Kožni novčanik', cat: 'Dodaci', price: 59, desc: 'Crna koža, osam pregrada za kartice.',
    intro: 'Novčanik na preklop od crne goveđe kože sa zrnastom površinom. Unutra je osam pregrada za kartice i dugi džep za novčanice. Tanak je i stane u unutrašnji džep sakoa ili u stražnji džep hlača bez ispupčenja.',
    facts: [['Materijal', 'goveđa koža'], ['Dimenzije', '11 × 9 cm, zatvoren'], ['Pregrade', '8 za kartice, 1 za novčanice'], ['Šifra', 'LN-5230']],
    blocks: [
      text('Zrnasta površina', 'Reljefna zrnasta površina dobija se utiskivanjem u kožu pod pritiskom i toplinom. Prednost je što se sitne ogrebotine na njoj ne vide. Mana: u udubljenjima se skuplja prašina, pa je povremeno prebrišite suhom mekom četkicom.'),
      steps('Da duže traje', [['Kartice', 'Više od osam rasteže pregrade.'], ['Vlaga', 'Ako pokisne, osušite ga na zraku.'], ['Mast', 'Jednom godišnje malo balzama za kožu.'], ['Računi', 'Čuvajte ih u džepu za novčanice, ne u pregradama.']]),
      quotes('Utisci', [['Kemal M.', 'Zamijenio sam njime stari, debeli, i džep hlača mi je opet ravan.', 'novembar 2026.'], ['Amela V.', 'Poklon za oca, tri mjeseca kasnije izgleda bolje nego novi.', 'decembar 2026.'], ['Haris S.', 'Mogla bi biti još jedna pregrada, ali se ne žalim.', 'oktobar 2026.']]),
      faq('Pitanja', [['Ima li džep za sitniš?', 'Nema. Sitnina se nosi u džepu, da novčanik ostane tanak.'], ['Mogu li dobiti inicijale?', 'Majstor utiskuje slova na torbice, a za novčanike to ne radimo.'], ['Je li pogodan za poklon?', 'Jeste. Dolazi u kartonskoj kutiji, a poklon-papir pakujemo bez doplate.']]),
    ] }),
  item({ slug: 'ruksak-platno', img: 'boutique-ruksak', name: 'Platneni ruksak', cat: 'Torbe', price: 119, old: 139, desc: 'Voštano platno, kožne kopče.',
    intro: 'Ruksak od gustog voštanog platna boje oker, s dvije kožne kopče na preklopu i podesivim naramenicama. Ima prostran glavni dio s džepom za laptop do trinaest inča i jedan vanjski džep s patentom.',
    facts: [['Materijal', 'pamučno platno, voštano'], ['Kopče', 'kožne, dvije'], ['Zapremina', '18 litara'], ['Laptop', 'do 13 inča'], ['Šifra', 'LN-3150']],
    blocks: [
      text('Voštano platno', 'Platno je premazano slojem voska koji odbija vodu. Kiša po njemu klizi kao po jakni, ali pljusak ipak prođe kroz šavove, pa osjetljive stvari pakujte u kesu. Vosak se s vremenom troši na pregibima i tamo boja posvijetli, što mnogi kupci smatraju ljepotom, a ne manom.'),
      table('Šta stane unutra', ['Predmet', 'Stane?'], [['laptop 13 inča', 'da, u zaseban džep'], ['bilježnica A4', 'da'], ['flaša 0,75 l', 'da, u vanjski džep'], ['kutija za ručak', 'da'], ['kišobran', 'da, preklopljen']]),
      steps('Njega', [['Prašina', 'Suha četka.'], ['Mrlja', 'Vlažna krpa, bez sapuna, jer sapun skida vosak.'], ['Obnova', 'Jednom godišnje malo voska za platno.'], ['Kopče', 'Kožu kopči namažite balzamom.']]),
      quotes('Šta kupci kažu', [['Armin T.', 'Nosim ga svaki dan u učionicu, naramenice se ne urezuju.', 'novembar 2026.'], ['Lamija C.', 'Kopče izgledaju lijepo, ali ih treba navići da se zatvaraju.', 'decembar 2026.'], ['Edin G.', 'Boja je ljepša uživo.', 'oktobar 2026.']]),
      faq('Prije kupovine', [['Je li vodootporan?', 'Otporan je na kišu, ne na potop. Za dugu kišu pakujte laptop u navlaku.'], ['Mogu li ga prati?', 'Ne u mašini. Vlažna krpa i mekana četka.'], ['Ima li reflektirajuće trake?', 'Nema.']]),
    ] }),
  item({ slug: 'oksfordice', img: 'boutique-cipele', name: 'Oksfordice s perforacijom', cat: 'Obuća', price: 179, desc: 'Konjak koža, perforirani vrh, kožni đon.', options: { label: 'Veličina', values: ['40', '41', '42', '43', '44'].map((name) => ({ name })) },
    intro: 'Klasične oksfordice sa zatvorenim vezanjem i perforiranim vrhom, od glatke kože boje konjaka. Đon je kožni, a na peti je gumeni umetak koji sprečava klizanje. Kalup je muški i uži, a uz džemper i traperice ide jednako dobro kao uz odijelo.',
    facts: [['Materijal gornjišta', 'glatka goveđa koža'], ['Postava', 'koža'], ['Đon', 'koža, s gumenim umetkom na peti'], ['Kalup', 'muški, uži'], ['Šifra', 'LN-2120']],
    blocks: [
      text('Čemu rupice', 'Perforacija na kožnim cipelama potiče iz Škotske i Irske, gdje su se takve cipele nosile po močvarnom zemljištu. Rupice su služile da voda otekne iz cipele. Danas su ukras, ali ime, brogue, ostalo je isto.', 'Kod nas su rupice probijene prije šivenja, a ne poslije, pa im se ivice ne razdvajaju.'),
      table('Dužina uloška', ['Broj', 'Uložak'], [['40', '25,7 cm'], ['41', '26,3 cm'], ['42', '27,0 cm'], ['43', '27,7 cm'], ['44', '28,3 cm']], 'Ostale brojeve imate u tablici veličina.'),
      steps('Prvi mjesec', [['Prvi dan', 'Obujte ih kod kuće sat vremena.'], ['Kalup', 'Poslije nošenja stavite kalup od cedrovine.'], ['Krema', 'Bezbojna krema jednom mjesečno.'], ['Rotacija', 'Ne nosite isti par dva dana zaredom.']]),
      quotes('Utisci kupaca', [['Mirza D.', 'Nosim ih na posao već treću sedmicu, a još ne žuljaju.', 'decembar 2026.'], ['Vedad O.', 'Koža je finija nego što sam očekivao za tu cijenu.', 'novembar 2026.'], ['Tarik N.', 'Prvi dan malo čvrste na peti, drugi dan već prave.', 'novembar 2026.']]),
      faq('Pitanja', [['Jesu li samo za muškarce?', 'Kalup je muški, ali ih nose i žene koje imaju duže i usko stopalo.'], ['Smiju li na kišu?', 'Kožni đon ne voli lokve, pa im poslije kiše dajte dva dana da se osuše.'], ['Može li gumeni đon?', 'Obućar ga lijepi za 25 KM.']]),
    ] }),
]

/** Changes to the older items: what they sell in, a sale price. */
export const patch: Record<string, (i: Item) => Item> = {
  kais: (i) => ({ ...i, options: { label: 'Dužina', values: ['85', '95', '105', '115'].map((name) => ({ name })) } }),
  dzemper: (i) => ({ ...i, old: 109, badge: '−18%' }),
}

/** "Cijeli izgled": a few items that go together. */
export const looks = [
  { slug: 'gradska-zima', name: 'Gradska zima', text: 'Teget baloner, džemper boje trešnje, crne čizme i kestenjaste rukavice.', items: ['baloner-teget', 'dzemper', 'cizme', 'rukavice'] },
  { slug: 'kancelarija', name: 'Kancelarija', text: 'Bluza utkanog uzorka, plisirana suknja, mokasine i mala torbica u boji konjaka.', items: ['bluza-krem', 'suknja-plise', 'mokasine', 'torbica-rame'] },
  { slug: 'svecani-dan', name: 'Svečani dan', text: 'Duga haljina, gležnjače, svileni šal i torbica preko ramena.', items: ['haljina-snijeg', 'gleznjace', 'svileni-sal', 'torbica-rame'] },
  { slug: 'vikend', name: 'Vikend', text: 'Kimono jakna, bijele patike, platneni ruksak i duge vunene čarape.', items: ['kimono-plavi', 'patike-bijele', 'ruksak-platno', 'carape-vunene'] },
]
export const top10 = ['cizme', 'mokasine', 'kaput-prugica', 'torbica-rame', 'dzemper', 'patike-bijele', 'baloner-teget', 'rukavice', 'haljina-snijeg', 'carape-vunene']
export const winter = ['kaput-prugica', 'baloner-teget', 'dzemper', 'cizme', 'rukavice', 'sesir', 'carape-vunene', 'svileni-sal']
/** Where a category belongs in the main nav; the bags are accessories there. */
export const tiles: [name: string, img: string][] = [['Novo', 'boutique-haljina'], ['Odjeća', 'boutique-baloner'], ['Obuća', 'boots'], ['Torbe', 'boutique-shopper'], ['Dodaci', 'hat'], ['Sniženje', 'boutique-suknja']]

// ---- size charts: the same numbers as the guide page, written once ----
export const footMax = (n: number) => Math.round((n * 2 / 3 - 1.5) * 10) / 10
export const insole = (n: number) => Math.round((footMax(n) + 0.5) * 10) / 10
const cm = (n: number) => n.toFixed(1).replace('.', ',') + ' cm'
export const shoeRows = (from = 36, to = 44) => Array.from({ length: to - from + 1 }, (_, k) => { const n = from + k; return [String(n), 'do ' + cm(footMax(n)), cm(insole(n))] })
export const wearHead = ['Veličina', 'Grudi', 'Struk', 'Bokovi']
export const wearChart: string[][] = [['XS', '80–84', '62–66', '88–92'], ['S', '85–90', '67–72', '93–97'], ['M', '91–97', '73–79', '98–103'], ['L', '98–105', '80–87', '104–110'], ['XL', '106–114', '88–96', '111–118']]
export const gloveChart: string[][] = [['6,5', '16,5–17 cm'], ['7', '18–18,5 cm'], ['7,5', '19–19,5 cm'], ['8', '20–20,5 cm'], ['8,5', '21–22 cm']]
export const beltChart: string[][] = [['70–80 cm', '85 cm'], ['80–90 cm', '95 cm'], ['90–100 cm', '105 cm'], ['100–110 cm', '115 cm']]
export const sockChart: string[][] = [['35–38', 'do ' + cm(footMax(38))], ['39–42', 'do ' + cm(footMax(42))], ['43–46', 'do ' + cm(footMax(46))]]
/** The shoe size for a foot length in cm (the first number whose longest foot is at least this long), or '' when out of range. */
export const shoeFor = (foot: number) => { if (foot <= footMax(35)) return ''; for (let n = 36; n <= 44; n++) if (foot <= footMax(n)) return String(n); return '' }
export const wearFor = (chest: number) => (chest < parseInt(wearChart[0][1]) ? '' : wearChart.find((r) => chest <= Number(r[1].split('–')[1]))?.[0] ?? '')

// ---- dates: written out here, Bosnian names, no toLocaleDateString ----
const DAY = ['ned', 'pon', 'uto', 'sri', 'čet', 'pet', 'sub']
const DAY_ACC = ['nedjelju', 'ponedjeljak', 'utorak', 'srijedu', 'četvrtak', 'petak', 'subotu']
const MONTH_GEN = ['januara', 'februara', 'marta', 'aprila', 'maja', 'juna', 'jula', 'augusta', 'septembra', 'oktobra', 'novembra', 'decembra']
/** n working days on (Saturday and Sunday do not count; ponytail: public holidays are not known here). */
export const addWork = (d: Date, n: number) => { const x = new Date(d); while (n > 0) { x.setDate(x.getDate() + 1); if (x.getDay() % 6) n-- } return x }
/** The day an order placed now is picked up by the courier: after 14 h and at the weekend, the next working day. */
export const orderDay = (d: Date) => (d.getHours() >= 14 || d.getDay() % 6 === 0 ? addWork(d, 1) : d)
export const short = (d: Date) => DAY[d.getDay()] + ' ' + d.getDate() + '.' + (d.getMonth() + 1) + '.'
export const long = (d: Date) => 'u ' + DAY_ACC[d.getDay()] + ', ' + d.getDate() + '. ' + MONTH_GEN[d.getMonth()]

export const morePages: NonNullable<Cover['pages']> = [
  { slug: 'lista-zelja', title: 'Lista želja', blocks: [
    text('Kako radi lista želja', 'Srce na svakoj kartici i na stranici proizvoda stavlja komad na vašu listu. Lista se čuva na ovom uređaju, u pregledniku, i vidljiva je samo vama. Ne trebate račun i ne šaljemo vam ništa poslije.', 'Ako obrišete podatke preglednika ili otvorite stranicu na drugom telefonu, lista će biti prazna. Srce ne rezerviše komad: on ostaje na polici dok ga neko ne kupi, pa ako vam je stalo do broja, nemojte predugo čekati.'),
    faq('Pitanja o listi', [['Mogu li podijeliti listu?', 'Za sada ne. Možete pokazati ekran u radnji i mi ćemo probati sve što ste označili.'], ['Rezerviše li srce komad?', 'Ne. Rezervaciju radimo u radnji, na tri dana.'], ['Gdje se čuva lista?', 'Samo u vašem pregledniku, na ovom uređaju.'], ['Kako uklanjam komad?', 'Ponovo pritisnite srce.']]),
  ] },
  { slug: 'tablica-velicina', title: 'Tablica veličina', blocks: [
    table('Obuća', ['Broj', 'Stopalo', 'Uložak'], shoeRows(), 'Dužina stopala mjeri se od pete do vrha najdužeg prsta. Uložak je dužina cipele iznutra.'),
    table('Odjeća', wearHead, wearChart, 'Mjere tijela u centimetrima. Između dvije veličine uzmite veću, a za džemper ili kaput onu koja vam ostavlja mjesta za sloj ispod.'),
    table('Rukavice', ['Veličina', 'Obim dlana'], gloveChart, 'Obim se mjeri oko dlana ispod prstiju, bez palca.'),
    table('Čarape', ['Veličina', 'Stopalo'], sockChart),
    table('Kaiševi', ['Obim struka preko odjeće', 'Dužina kaiša'], beltChart, 'Dužina se mjeri od kopče do srednje rupe.'),
    steps('Kako se izmjeriti', [['Stopalo', 'Stanite na papir, petom uz zid, i označite vrh najdužeg prsta. Mjerite popodne.'], ['Grudi', 'Metar oko najšireg dijela, ispod pazuha, ne previše zategnut.'], ['Struk', 'Na najužem dijelu, obično iznad pupka.'], ['Bokovi', 'Oko najšireg dijela, uz noge skupljene.']]),
    faq('Kad se dvoumite', [['Šta ako sam između dvije veličine?', 'Uzmite veću. Veći komad se može suziti, a manji ne.'], ['Vrijede li mjere za sve modele?', 'Za većinu. Na stranici svakog modela piše pada li veće ili manje od oznake.'], ['Mogu li mijenjati veličinu?', 'Da, u roku od 14 dana, besplatno u radnji.']]),
  ] },
  { slug: 'dostava-i-povrat', title: 'Dostava i povrat', blocks: [
    table('Rokovi i cijene dostave', ['Gdje', 'Rok', 'Cijena'], [['Sarajevo i Zenica', '1–2 radna dana', '7 KM'], ['ostatak Federacije', '2–3 radna dana', '7 KM'], ['RS i Brčko', '2–4 radna dana', '8 KM'], ['iznad 100 KM', 'isti rokovi', 'besplatno']], 'Brza dostava, sljedeći radni dan u Sarajevu i Zenici za narudžbe do 12 h, košta 12 KM.'),
    steps('Povrat u četiri koraka', [['1. Javite se', 'U radnji ili preko stranice, u roku od 14 dana od prijema.'], ['2. Spakujte', 'Komad mora biti nenošen vani, s etiketom i računom.'], ['3. Vratite', 'U bilo koju radnju ili kurirom, a trošak slanja snosite vi.'], ['4. Novac', 'U radnji odmah, a za pošiljku u roku od sedam dana od prijema.']]),
    faq('Najčešće', [['Ko plaća povrat?', 'Pri zamjeni u radnji niko. Pri slanju kurirom plaćate vi, osim ako je greška naša.'], ['Mogu li zamijeniti veličinu?', 'Da, ako je imamo na stanju. Ako nemamo, vraćamo novac ili dajemo bon.'], ['Šta ako stigne oštećeno?', 'Slikajte paket prije otvaranja i javite isti dan. Šaljemo zamjenu čim kurir prihvati reklamaciju.']]),
    text('Detaljnije', 'Cijelu priču o slanju, preuzimanju u radnji i reklamacijama imate na stranicama Dostava i preuzimanje i Povrat i zamjena, u podnožju svake stranice.'),
  ] },
]
