// What the recipe cover's own pages need beyond recipe.ts (keyed by slug), and the rescaling of ingredient lines.

export type Forms = [string, string, string] // 1 kašika, 2 kašike, 5 kašika
export const form = (n: number, [one, few, many]: Forms) =>
  !Number.isInteger(n) ? few : n % 10 === 1 && n % 100 !== 11 ? one : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? few : many

// Words that may follow a number in an ingredient line. An adjective is followed by more words to decline, a noun ends it.
const ADJ: Forms[] = [['ravna', 'ravne', 'ravnih'], ['puna', 'pune', 'punih'], ['srednja', 'srednje', 'srednjih'], ['čvrsta', 'čvrste', 'čvrstih'], ['kisela', 'kisele', 'kiselih'], ['veliki', 'velika', 'velikih'], ['vanilin', 'vanilin', 'vanilin']]
const NOUN: Forms[] = [['kašika', 'kašike', 'kašika'], ['kašičica', 'kašičice', 'kašičica'], ['glavica', 'glavice', 'glavica'], ['jaje', 'jaja', 'jaja'], ['mrkva', 'mrkve', 'mrkvi'], ['limun', 'limuna', 'limuna'], ['paradajz', 'paradajza', 'paradajza'], ['paprika', 'paprike', 'paprika'], ['korijen', 'korijena', 'korijena'], ['komad', 'komada', 'komada'], ['žumance', 'žumanca', 'žumanaca'], ['čehno', 'čehna', 'čehna'], ['list', 'lista', 'listova'], ['zrno', 'zrna', 'zrna'], ['jabuka', 'jabuke', 'jabuka'], ['cvat', 'cvata', 'cvatova'], ['višnja', 'višnje', 'višanja'], ['prašak', 'praška', 'praškova'], ['šećer', 'šećera', 'šećera']]
const FRACTION: Record<string, string> = { '0.25': '¼', '0.5': '½', '0.75': '¾' }

export function amount(v: number, step = 0.25) {
  if (v >= 100) return String(Math.round(v / 5) * 5)
  if (v >= 10) return String(Math.round(v))
  const q = Math.max(step, Math.round(v / step) * step)
  const whole = Math.floor(q)
  return q === whole ? String(q) : (whole || '') + FRACTION[String(q - whole)]
}

const value = (s: string) => (s === '½' || s === 'pola' ? 0.5 : Number(s.replace(',', '.')))

/** An ingredient line for f times the servings: every quantity is multiplied, percentages and names like T-400 are not. */
export function scale(line: string, f: number): string {
  if (f === 1) return line
  let out = ''
  let from = 0
  for (const m of line.matchAll(/(?<![\p{L}\d,.-])(\d+(?:,\d+)?|½|pola(?= \p{L}))(?!\d|,\d)(?!\s*(?:posto|%|cm|°))/gu)) {
    const after = line.slice(m.index + m[0].length)
    const next = /^\s*(\p{L}+)/u.exec(after)?.[1] ?? ''
    const eggs = /^(jaj|žumanc)/.test(next)
    const n = eggs ? Math.max(1, Math.round(value(m[0]) * f)) : value(m[0]) * f
    const shown = amount(n, /^(l|kg|kašik|kašičic)/.test(next) ? 0.25 : 0.5)
    const count = shown.includes('¼') || shown.includes('½') || shown.includes('¾') ? 0.5 : Number(shown)
    out += line.slice(from, m.index) + shown
    from = m.index + m[0].length
    // "sok pola limuna" keeps its case after scaling; a line that starts with "pola" is declined like any number
    if (m[0] === 'pola' && m.index > 0) continue
    for (let w; (w = /^(\s+)(\p{L}+)/u.exec(line.slice(from))); ) {
      const adj = ADJ.find((a) => a.includes(w[2]))
      const hit = adj ?? NOUN.find((x) => x.includes(w[2]))
      if (!hit) break
      out += w[1] + form(count, hit)
      from += w[0].length
      if (!adj) break
    }
  }
  return out + line.slice(from)
}

const PORTIONS: Forms = ['porcija', 'porcije', 'porcija']
const PIECES: Forms = ['komad', 'komada', 'komada']
// What one recipe makes: [how much, the stepper's step, the unit]. The rest: the "Porcije" fact and whole portions.
export const YIELD: Record<string, [number, number, Forms]> = {
  somun: [4, 1, ['somun', 'somuna', 'somuna']], ustipci: [25, 5, ['uštipak', 'uštipka', 'uštipaka']], tufahije: [6, 1, ['tufahija', 'tufahije', 'tufahija']],
  baklava: [30, 5, PIECES], hurmasice: [30, 5, PIECES], 'bosanska-kahva': [4, 1, ['fildžan', 'fildžana', 'fildžana']], 'sok-od-zove': [2.5, 0.5, ['litar', 'litra', 'litara']],
  'caj-od-kamilice': [2, 1, ['šolja', 'šolje', 'šolja']],
}
export const yieldOf = (slug: string, portions: string): [number, number, Forms] => YIELD[slug] ?? [Number(portions) || 6, 1, PORTIONS]

// The ingredient list in groups: [heading, how many lines], in the order of the lines in recipe.ts.
export const GROUPS: Record<string, [string, number][]> = {
  zeljanica: [['Kore', 1], ['Fil', 5], ['Za pečenje i zalijevanje', 3]],
  burek: [['Kore', 1], ['Fil', 4], ['Za pečenje', 2]],
  krompirusa: [['Kore', 1], ['Fil', 5], ['Preljev', 1]],
  sirnica: [['Kore', 1], ['Fil', 5], ['Za pečenje i preljev', 2]],
  sarma: [['Listovi', 1], ['Fil', 5], ['U lonac', 3]],
  'sogan-dolma': [['Luk', 1], ['Fil', 4], ['Sos i preljev', 4]],
  'posna-sarma': [['Listovi', 1], ['Fil', 6], ['Uz jelo', 1]],
  'begova-corba': [['Za supu', 7], ['Za zapršku i legir', 4], ['Začini', 2]],
  'bosanski-lonac': [['Meso', 1], ['Povrće', 8], ['Začini i voda', 2]],
  somun: [['Tijesto', 5], ['Za premazivanje i posip', 2]],
  ustipci: [['Tijesto', 6], ['Za prženje', 1]],
  tufahije: [['Jabuke i agda', 4], ['Fil i ukras', 4]],
  baklava: [['Za baklavu', 3], ['Agda', 1]],
  hurmasice: [['Tijesto', 7], ['Agda', 1]],
  'bosanska-kahva': [['Za kahvu', 2], ['Uz kahvu', 3]],
}

// Photos beside single steps: { step number from 0: [image in public/img, caption] }.
export const STEP_PHOTOS: Record<string, Record<number, [string, string]>> = {
  zeljanica: { 0: ['recipe-spinat', 'Listovi špinata prije pranja i sjeckanja'] },
  burek: { 0: ['recipe-luk', 'Luk sjeckan nožem, ne u sjeckalici'], 1: ['recipe-meso', 'Junetina, jednom mljevena'] },
  krompirusa: { 1: ['recipe-luk', 'Sitno nasjeckan luk'] },
  sarma: { 0: ['recipe-kupus', 'Kiseli kupus iz bačve'], 2: ['recipe-luk', 'Luk za fil'], 3: ['recipe-meso', 'Meso za fil'] },
  'sogan-dolma': { 3: ['recipe-meso', 'Mljevena junetina za fil'], 5: ['recipe-luk', 'Ostatak luka ide na dno šerpe'] },
  'posna-sarma': { 1: ['recipe-riza', 'Riža prije dinstanja'] },
  'begova-corba': { 2: ['recipe-bamija', 'Suha bamija, sjeckana'] },
  somun: { 2: ['recipe-tijesto', 'Tijesto koje je naraslo'] },
  ustipci: { 2: ['recipe-tijesto', 'Naraslo tijesto, mekano i ljepljivo'], 5: ['recipe-med', 'Vruć uštipak uz med'] },
  tufahije: { 4: ['recipe-orasi', 'Orasi za fil'] },
  baklava: { 3: ['recipe-orasi', 'Orasi, ne sitnije mljeveni od griza'], 5: ['recipe-tepsija', 'Baklava izrezana do dna tepsije'] },
  hurmasice: { 4: ['recipe-orasi', 'Po pola oraha u svaku'] },
  'bosanska-kahva': { 0: ['recipe-dzezva', 'Džezva u kojoj se kuha'] },
  'caj-od-kamilice': { 0: ['recipe-cvat', 'Cvijet kamilice, za sušenje'] },
}

export const SERVE: Record<string, string> = {
  zeljanica: 'Iznesi je u tepsiji i reži od sredine prema rubu. Uz nju ide čaša hladnog jogurta ili kiselog mlijeka, a ko voli, kašika pavlake preko vrućeg komada.',
  burek: 'Služi se vruć, deset minuta nakon pečenja, da kore ne omekšaju i ne izgore usta. Uz burek ide jogurt, a za veliko društvo i tanjir ukiseljene paprike.',
  krompirusa: 'Uz jogurt je cijela večera. Ako ostane, sutradan je nosimo na posao i jedemo hladnu, s kiselim krastavcima.',
  sirnica: 'Najljepša je mlaka, kad se preljev upije. Iseci je na kvadrate i ponudi uz nju kisele paprike ili svjež paradajz.',
  sarma: 'Po tri do četiri sarme na tanjir, uz malo soka iz lonca i pire krompir ili svježi somun. Druga porcija je dozvoljena.',
  'sogan-dolma': 'Služi se u dubokom tanjiru, sa sosom i preljevom od kiselog mlijeka. Uz nju stavi somun, jer će svako htjeti pokupiti sos.',
  'posna-sarma': 'Toplu služi s pire krompirom, a hladnu s nekoliko kapi limuna i malo ulja preko. Lijepo se nosi na izlet.',
  'begova-corba': 'Služi se vrlo topla, kao prvo jelo, uz kriške limuna i svježi peršun na stolu, da svako začini po svom ukusu.',
  'bosanski-lonac': 'Lonac ide na sto, na dasku, i svako grabi svoju porciju od dna do vrha. Uz njega dobro dođe svjež hljeb i salata od kupusa.',
  somun: 'Jede se isti dan, najbolje topao, uz ćevape, sir i kajmak ili samo s maslacem. Ako ga zamotaš u čistu krpu, ostat će mekan do večere.',
  ustipci: 'Na stol ih stavi dok su topli, uz kajmak i bijeli sir za slano, ili med i džem od šljiva za slatko.',
  tufahije: 'Svaka tufahija u svojoj zdjelici, prelivena s dvije kašike agde, sa šlagom i višnjom na vrhu. Ohladi ih dva sata prije služenja.',
  baklava: 'Sobne temperature, ne ravno iz frižidera. Uz nju ide kahva ili šerbe, a jedan komad po tanjiriću je sasvim pristojan početak.',
  hurmasice: 'Služe se hladne, kad upiju agdu. Uz njih ide kahva, a djeci čaša mlijeka.',
  'caj-od-kamilice': 'Pije se topao, ne vreo. Med dodaj kad se malo ohladi, a uz šolju stavi krišku limuna i nekoliko keksa.',
  'bosanska-kahva': 'Na tacni: džezva, fildžani, šećer u kockama, rahat lokum i čaša vode. Voda se pije prije kahve.',
  'sok-od-zove': 'Dio sirupa na pet dijelova hladne vode, s kockama leda i listom mente. Za goste dodaj u bokal i nekoliko kriški limuna.',
}

// The A to Z of ingredients, in the order of the Bosnian alphabet. A recipe is listed when `find` matches its ingredient lines.
export const INGREDIENTS: { id: string; name: string; find: RegExp; tip: string; img?: string }[] = [
  { id: 'bamija', name: 'Bamija', find: /bamij/i, img: 'recipe-bamija', tip: 'Suha se prodaje na niti ili sjeckana. Prije kuhanja je prelij vrućom vodom s malo limuna, da ne bude sluzava.' },
  { id: 'brasno', name: 'Brašno', find: /brašn/i, img: 'recipe-jufka', tip: 'Za tijesta s kvascem tip 400 ili 500, za jufku glatko s više glutena. Drži ga u zatvorenoj posudi, daleko od šporeta.' },
  { id: 'curekot', name: 'Čurekot', find: /čurekot/i, tip: 'Crni kim za posipanje somuna. Kratko ga protrljaj među dlanovima prije posipanja, da pusti miris.' },
  { id: 'jabuke', name: 'Jabuke', find: /jabuk/i, tip: 'Za tufahije uzmi čvrste i kiselkaste, koje se u agdi ne raspadaju: ajdared ili grani smit.' },
  { id: 'jaja', name: 'Jaja', find: /jaj|žuman/i, tip: 'Sobne temperature se lakše umute. Izvadi ih iz frižidera pola sata prije nego počneš.' },
  { id: 'kahva', name: 'Kahva', find: /kahve|kahva/i, img: 'recipe-dzezva', tip: 'Kupuj manje pakete sitno mljevene i drži je u limenoj kutiji. Otvorena brzo gubi miris.' },
  { id: 'kajmak', name: 'Kajmak', find: /kajmak/i, tip: 'Mladi kajmak je blag i mekan, stari je slaniji. Za pite je bolji mladi.' },
  { id: 'cvijet-kamilice', name: 'Cvijet kamilice', find: /kamilic/i, img: 'recipe-cvat', tip: 'Cvijet se bere po suhom vremenu i suši u hladu, raširen na papiru. U staklenki traje do sljedećeg ljeta.' },
  { id: 'kupus', name: 'Kupus', find: /kupus/i, img: 'recipe-kupus', tip: 'Za sarmu kiseli, za lonac svjež. Kušaj list prije motanja: ako je preslan, potopi ga sat vremena, ali ne duže.' },
  { id: 'kore', name: 'Kore i jufke', find: /\bkor[ae]\b|jufk/i, img: 'recipe-jufka', tip: 'Kupovne kore drži pod vlažnom krpom dok radiš, a otvoreno pakovanje potroši za dva dana.' },
  { id: 'krompir', name: 'Krompir', find: /krompir/i, tip: 'Za pite i lonce brašnjavi, za salate čvrsti. Ne drži ga na svjetlu jer pozeleni.' },
  { id: 'limun', name: 'Limun', find: /limun/i, tip: 'Prije cijeđenja ga provaljaj dlanom po stolu. Za sirup uzmi neprskan, jer ide i kora.' },
  { id: 'luk', name: 'Luk', find: /\bluk/i, img: 'recipe-luk', tip: 'Oštar nož i prohladna glavica znače manje suza. Sjeckaj nožem kad luk ide u fil.' },
  { id: 'maslac', name: 'Maslac', find: /maslac/i, tip: 'Za baklavu ga otopi i skini bijelu pjenu. Takav ne gori i kolač duže ostaje svjež.' },
  { id: 'med', name: 'Med', find: /\bmed[ae]?\b/i, img: 'recipe-med', tip: 'Ne stavljaj ga u vrelu tekućinu. Kristaliziran med nije pokvaren, ugrij teglu u toploj vodi.' },
  { id: 'meso', name: 'Junetina i teletina', find: /junet|juneć|teleć|suhog mesa/i, img: 'recipe-meso', tip: 'Za fil traži plećku, jednom mljevenu, s malo masnoće. Potroši je isti dan.' },
  { id: 'mrkva', name: 'Mrkva', find: /mrkv/i, tip: 'Mlađa je slađa i ne treba je guliti, dovoljno je oribati četkom.' },
  { id: 'orasi', name: 'Orasi', find: /orah|orasi/i, img: 'recipe-orasi', tip: 'Kupuj ih u komadima i melji pred upotrebu. Zimu najbolje prežive u zamrzivaču.' },
  { id: 'paradajz', name: 'Paradajz', find: /paradajz/i, tip: 'Zimi je bolji dobar pire iz tegle nego blijed svjež plod.' },
  { id: 'pavlaka', name: 'Pavlaka', find: /pavlak/i, tip: 'Kisela ide u filove i preljeve, slatka za šlag. Za kuhanje je prvo razmuti s malo vruće tekućine.' },
  { id: 'persun', name: 'Peršun', find: /peršun/i, tip: 'Svežanj stavi u čašu vode i pokrij kesom, u frižideru traje sedmicu.' },
  { id: 'piletina', name: 'Piletina', find: /pileć/i, tip: 'Za čorbu uzmi meso s kostima. Od prsa samih supa ispadne slaba.' },
  { id: 'riza', name: 'Riža', find: /riž|riže/i, img: 'recipe-riza', tip: 'Za sarmu i dolmu okruglo zrno. Operi je dok voda ne bude bistra.' },
  { id: 'sir', name: 'Sir', find: /\bsir|sira/i, tip: 'Svježi sir s pijace probaj prije kupovine: za pitu treba biti suh i blago kiseo.' },
  { id: 'secer', name: 'Šećer', find: /šećer/i, tip: 'Za agdu ga otopi prije nego voda proključa i više ne miješaj, da se ne uhvate kristali.' },
  { id: 'spinat', name: 'Špinat', find: /špinat/i, img: 'recipe-spinat', tip: 'Mladi proljetni ne treba blanširati. Peri ga u više voda, pijesak se krije uz korijen.' },
  { id: 'zova', name: 'Zova', find: /zov[ae]/i, img: 'recipe-zova', tip: 'Beri cvatove daleko od ceste, sunčanim prijepodnevom. Ne peri ih, samo protresi.' },
]

// Themed collections: the home page shows them as cards, the "Inspiracija" page in full.
export const COLLECTIONS: { id: string; title: string; text: string; img: string; slugs: string[] }[] = [
  { id: 'zimski-rucak', title: 'Zimski ručak na kašiku', text: 'Lonci koji se krčkaju dok napolju pada snijeg.', img: 'recipe-lonac', slugs: ['begova-corba', 'bosanski-lonac', 'sarma', 'sogan-dolma', 'posna-sarma'] },
  { id: 'bajramska-sofra', title: 'Bajramska sofra', text: 'Ono što se sprema dan ranije, da se za Bajram samo služi.', img: 'baklava', slugs: ['baklava', 'hurmasice', 'tufahije', 'sarma', 'sogan-dolma', 'sok-od-zove'] },
  { id: 'prazan-frizider', title: 'Kad je frižider prazan', text: 'Brašno, krompir, riža i malo dobre volje.', img: 'recipe-krompirusa', slugs: ['krompirusa', 'ustipci', 'somun', 'posna-sarma'] },
  { id: 'uz-kahvu', title: 'Uz kahvu', text: 'Kad neko najavi da će svratiti samo na pet minuta.', img: 'recipe-kahva', slugs: ['bosanska-kahva', 'hurmasice', 'tufahije', 'baklava', 'ustipci'] },
  { id: 'bez-mesa', title: 'Bez mesa', text: 'Pite, peciva i sarma koja nikome ne fali.', img: 'zeljanica', slugs: ['zeljanica', 'sirnica', 'krompirusa', 'posna-sarma', 'ustipci', 'somun'] },
  { id: 'brzo', title: 'Gotovo za sat i nešto', text: 'Za dane kad nema vremena, a kuća je gladna.', img: 'recipe-sirnica', slugs: ['caj-od-kamilice', 'bosanska-kahva', 'hurmasice', 'tufahije', 'sirnica', 'krompirusa'] },
]

export const DAYS = ['Ponedjeljak', 'Utorak', 'Srijeda', 'Četvrtak', 'Petak', 'Subota', 'Nedjelja']
export const MEALS = ['Doručak', 'Ručak', 'Večera']
/** The week plan: per day [breakfast, lunch, dinner]. */
export const WEEK: [string, string, string][] = [
  ['somun', 'bosanski-lonac', 'krompirusa'],
  ['ustipci', 'posna-sarma', 'zeljanica'],
  ['sirnica', 'begova-corba', 'burek'],
  ['somun', 'sarma', 'sirnica'],
  ['ustipci', 'posna-sarma', 'krompirusa'],
  ['sirnica', 'sogan-dolma', 'zeljanica'],
  ['ustipci', 'begova-corba', 'burek'],
]
