import type { Cover, Item } from '.'

// "Šta Skuhati": a meal-idea helper. Type what is in the fridge and it picks the recipe that uses most of it, from its
// own small collection, here in the page: nothing typed is sent anywhere. Every recipe also has its own page.

/** A recipe, plus the word stems its ingredients are recognised by ("jaj" finds jaja, jaje, jajima). */
type Recipe = Item & { keys: string[] }

const r = (x: Omit<Recipe, 'sections' | 'facts'> & { time: string; level: string; serves: string; ing: string[]; steps: string[] }): Recipe => ({
  ...x, meta: `${x.time} · ${x.level}`,
  facts: [['Vrijeme', x.time], ['Težina', x.level], ['Porcije', x.serves]],
  sections: [{ title: 'Trebaš', items: x.ing }, { title: 'Priprema', ordered: true, items: x.steps }],
})

const RECIPES: Recipe[] = [
  r({ slug: 'kajgana-paradajz-sir', emoji: '🍳', name: 'Kajgana s paradajzom i sirom', cat: 'Doručak', time: '10 min', level: 'Lako', serves: '2',
    desc: 'Mekana kajgana, slatki paradajz i malo bijelog sira.', keys: ['jaj', 'sir', 'paradajz', 'luk'],
    intro: 'Kad je frižider skoro prazan, a jaja ima, ovo je doručak za deset minuta.',
    ing: ['4 jaja', '1 veći paradajz', '50 g bijelog sira', '1 mladi luk', 'so, biber, kašika ulja'],
    steps: ['Paradajz isjeci na kockice, luk na kolutiće.', 'Na ulju kratko proprži luk, pa dodaj paradajz i kuhaj 2 minute.', 'Umuti jaja sa soli i biberom i izlij u tavu.', 'Miješaj lagano na srednjoj vatri, a na kraju izmrvi sir preko.'] }),
  r({ slug: 'zobena-kasa-banana', emoji: '🥣', name: 'Zobena kaša s bananom', cat: 'Doručak', time: '5 min', level: 'Lako', serves: '1',
    desc: 'Topla kaša, banana i kašika meda.', keys: ['zob', 'ovs', 'banan', 'mlijek', 'med'],
    intro: 'Pet minuta, jedna šerpica i doručak koji drži do ručka.',
    ing: ['50 g zobenih pahuljica', '250 ml mlijeka ili vode', '1 banana', '1 kašičica meda', 'prstohvat cimeta'],
    steps: ['Pahuljice i mlijeko stavi da kuhaju.', 'Miješaj 3 do 4 minute dok se ne zgusne.', 'Dodaj pola banane izgnječene viljuškom.', 'Prelij medom, ostatak banane isjeci odozgo i pospi cimetom.'] }),
  r({ slug: 'tost-avokado-jaje', emoji: '🥑', name: 'Tost s avokadom i jajem', cat: 'Doručak', time: '10 min', level: 'Lako', serves: '1',
    desc: 'Hrskav hljeb, zgnječeni avokado i jaje na oko.', keys: ['hljeb', 'kruh', 'tost', 'avokad', 'jaj'],
    intro: 'Kad hoćeš nešto lijepo, a nemaš vremena.',
    ing: ['2 kriške hljeba', '1 zreo avokado', '2 jaja', 'limun, so, ljuta paprika'],
    steps: ['Ispeci hljeb u tosteru ili na suhoj tavi.', 'Avokado zgnječi s malo limuna i soli.', 'Ispeci jaja na oko.', 'Namaži avokado na hljeb, stavi jaje i pospi paprikom.'] }),
  r({ slug: 'piletina-riza-povrce', emoji: '🍗', name: 'Piletina s rižom i povrćem', cat: 'Ručak', time: '30 min', level: 'Lako', serves: '3',
    desc: 'Sve u jednoj tavi: piletina, riža, mrkva i grašak.', keys: ['pilet', 'piletin', 'pile', 'riž', 'mrkv', 'grašak', 'grasak', 'luk'],
    intro: 'Jedna tava, malo suđa, a ručak za cijelu porodicu.',
    ing: ['400 g pilećih prsa', '200 g riže', '1 mrkva', 'šolja graška', '1 glavica luka', '500 ml supe ili vode', 'so, biber, aleva paprika'],
    steps: ['Piletinu isjeci na kockice i proprži sa solju i paprikom.', 'Dodaj sitno isjeckan luk i mrkvu, pa pirjaj 3 minute.', 'Dodaj rižu, promiješaj, pa nalij supu.', 'Kuhaj poklopljeno 15 minuta, dodaj grašak i ostavi još 5 minuta.'] }),
  r({ slug: 'tjestenina-paradajz', emoji: '🍝', name: 'Tjestenina u paradajz sosu', cat: 'Ručak', time: '20 min', level: 'Lako', serves: '2',
    desc: 'Bijeli luk, paradajz iz konzerve i malo bosiljka.', keys: ['tjestenin', 'špaget', 'spaget', 'makaron', 'paradajz', 'pelat', 'bosiljak', 'luk'],
    intro: 'Dok se voda zakuha, sos je već gotov.',
    ing: ['250 g tjestenine', '1 konzerva pelata', '2 čena bijelog luka', '2 kašike maslinovog ulja', 'bosiljak, so, malo šećera'],
    steps: ['Stavi vodu da kuha i posoli je.', 'Na ulju kratko proprži bijeli luk, dodaj pelat, so i prstohvat šećera.', 'Kuhaj sos 10 minuta, dok se tjestenina kuha.', 'Ocijedi tjesteninu, umiješaj u sos i pospi bosiljkom.'] }),
  r({ slug: 'salata-tuna-grah', emoji: '🥗', name: 'Salata s tunom i grahom', cat: 'Ručak', time: '10 min', level: 'Lako', serves: '2',
    desc: 'Bez kuhanja: tuna, grah, crveni luk i limun.', keys: ['tun', 'grah', 'luk', 'limun', 'salat', 'zdrav'],
    intro: 'Zdrav ručak iz dvije konzerve, bez upaljene ringle.',
    ing: ['1 konzerva tune', '1 konzerva graha', '½ crvenog luka', 'sok pola limuna', 'maslinovo ulje, so, peršun'],
    steps: ['Grah ispari hladnom vodom i ocijedi.', 'Luk isjeci na tanke polumjesece.', 'Pomiješaj grah, tunu i luk.', 'Začini limunom, uljem, solju i peršunom.'] }),
  r({ slug: 'pecen-krompir-jogurt', emoji: '🥔', name: 'Pečeni krompir s jogurtom', cat: 'Ručak', time: '40 min', level: 'Lako', serves: '3',
    desc: 'Hrskave kriške krompira i hladan jogurt s bijelim lukom.', keys: ['krompir', 'jogurt', 'luk'],
    intro: 'Najjednostavniji ručak koji svi pojedu.',
    ing: ['1 kg krompira', '3 kašike ulja', '1 čaša jogurta', '1 čen bijelog luka', 'so, biber, ruzmarin'],
    steps: ['Rernu zagrij na 220 °C.', 'Krompir isjeci na kriške, pomiješaj s uljem, solju i ruzmarinom.', 'Peci 30 do 35 minuta, okreni jednom.', 'Jogurt pomiješaj s rendanim bijelim lukom i posluži uz krompir.'] }),
  r({ slug: 'omlet-spinat', emoji: '🥬', name: 'Omlet sa špinatom', cat: 'Večera', time: '10 min', level: 'Lako', serves: '1',
    desc: 'Lagana večera: jaja, šaka špinata i sir.', keys: ['jaj', 'špinat', 'spinat', 'sir', 'zdrav'],
    intro: 'Lagano, toplo i gotovo prije nego što se postavi sto.',
    ing: ['3 jaja', 'šaka špinata', '30 g sira', 'so, biber, malo maslaca'],
    steps: ['Na maslacu kratko prodinstaj špinat.', 'Umuti jaja sa soli i biberom i izlij preko.', 'Kad se donja strana stegne, pospi sir.', 'Preklopi omlet na pola i posluži.'] }),
  r({ slug: 'tortilja-piletina', emoji: '🌯', name: 'Tortilja s piletinom', cat: 'Večera', time: '20 min', level: 'Lako', serves: '2',
    desc: 'Piletina, paprika i jogurt sos u toploj tortilji.', keys: ['tortilj', 'pilet', 'piletin', 'paprik', 'jogurt', 'brz'],
    intro: 'Brza večera koja se jede rukama.',
    ing: ['2 tortilje', '250 g pilećih prsa', '1 paprika', '3 kašike jogurta', 'so, biber, kim'],
    steps: ['Piletinu i papriku isjeci na trake.', 'Ispeci ih na jakoj vatri 6 do 8 minuta, začini.', 'Zagrij tortilje na suhoj tavi.', 'Namaži jogurt, dodaj piletinu i papriku i zamotaj.'] }),
  r({ slug: 'juha-od-povrca', emoji: '🍲', name: 'Juha od povrća', cat: 'Večera', time: '30 min', level: 'Lako', serves: '4',
    desc: 'Mrkva, krompir i luk, sve u jednoj šerpi.', keys: ['mrkv', 'krompir', 'luk', 'celer', 'povrć', 'povrc', 'juh', 'čorb', 'zdrav'],
    intro: 'Topla juha od onoga što je ostalo u frižideru.',
    ing: ['2 mrkve', '2 krompira', '1 glavica luka', 'komad celera', '1 l vode', 'so, biber, peršun'],
    steps: ['Svo povrće isjeci na kockice.', 'Luk kratko proprži na kašici ulja.', 'Dodaj ostalo povrće i vodu i kuhaj 20 minuta.', 'Začini i pospi peršunom.'] }),
  r({ slug: 'palacinke-banana', emoji: '🥞', name: 'Palačinke od banane', cat: 'Slatko', time: '10 min', level: 'Lako', serves: '1',
    desc: 'Samo banana i dva jaja, bez brašna.', keys: ['banan', 'jaj', 'slatk', 'desert'],
    intro: 'Dva sastojka i deset minuta.',
    ing: ['1 zrela banana', '2 jaja', 'prstohvat cimeta', 'malo ulja za tavu'],
    steps: ['Bananu zgnječi viljuškom.', 'Umiješaj jaja i cimet.', 'Peci male palačinke na srednjoj vatri, po minutu sa svake strane.', 'Posluži s medom ili voćem.'] }),
  r({ slug: 'jogurt-med-orasi', emoji: '🍯', name: 'Jogurt s medom i orasima', cat: 'Slatko', time: '5 min', level: 'Lako', serves: '1',
    desc: 'Gust jogurt, med i prženi orasi.', keys: ['jogurt', 'med', 'orah', 'oras', 'slatk', 'desert', 'zdrav'],
    intro: 'Desert koji je ujedno i užina.',
    ing: ['200 g gustog jogurta', '1 kašika meda', 'šaka oraha', 'malo cimeta'],
    steps: ['Orahe kratko proprži na suhoj tavi.', 'Jogurt stavi u zdjelicu.', 'Prelij medom, pospi orasima i cimetom.'] }),
  r({ slug: 'cokoladni-kolac-solja', emoji: '🍫', name: 'Čokoladni kolač u šolji', cat: 'Slatko', time: '5 min', level: 'Lako', serves: '1',
    desc: 'U mikrovalnoj, za pet minuta.', keys: ['čokolad', 'cokolad', 'kakao', 'brašn', 'brasn', 'slatk', 'desert', 'kolač', 'kolac'],
    intro: 'Kad zatreba nešto slatko, odmah.',
    ing: ['4 kašike brašna', '2 kašike kakaa', '3 kašike šećera', '1 jaje', '3 kašike mlijeka', '2 kašike ulja'],
    steps: ['Sve sastojke umiješaj u većoj šolji.', 'Peci u mikrovalnoj 90 sekundi na najjače.', 'Ostavi minutu da se slegne.'] }),
]

const plain = (s: string) => s.toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[\u0300-\u036f]/g, '')

/** The recipes for a list of ingredients, best first: the most ingredients recognised, then the quickest. A recipe
 *  that matches nothing is never "the answer": `found` says whether anything matched at all. */
export function ideas(query: string): { list: Item[]; found: boolean; have: string[] } {
  const words = plain(query).split(/[^a-z]+/).filter((w) => w.length > 2)
  const score = (x: Recipe) => x.keys.filter((k) => words.some((w) => w.startsWith(plain(k)) || plain(k).startsWith(w))).length
  const scored = RECIPES.map((x) => ({ x, s: score(x) })).filter((y) => y.s > 0).sort((a, b) => b.s - a.s || parseInt(a.x.meta!) - parseInt(b.x.meta!))
  if (scored.length) return { list: scored.map((y) => y.x), found: true, have: words }
  return { list: [...RECIPES].sort(() => Math.random() - .5), found: false, have: words }
}

/** The recipes of one category, in a fresh order each time. */
export const ofCat = (cat: string) => RECIPES.filter((x) => x.cat === cat).sort(() => Math.random() - .5)
export const anyRecipe = () => RECIPES[Math.floor(Math.random() * RECIPES.length)]

export const kuhar: Cover = {
  id: 'kuhar', path: 'skuhaj', title: 'Šta Skuhati - Brze ideje za obrok', icon: '🍎', brand: 'Šta Skuhati', tagline: 'Brze ideje za obrok',
  cats: ['Doručak', 'Ručak', 'Večera', 'Slatko'], unit: ['ideja', 'ideje', 'ideja'],
  kicker: 'Brzi recept', hero: 'Šta imaš u frižideru?', heroText: 'Upiši sastojke i dobij brzu ideju za obrok.', heroSlug: 'kajgana-paradajz-sir', cta: 'Daj mi ideju',
  section: 'Sve ideje', search: 'npr. jaja, sir, paradajz', items: RECIPES,
  about: { title: 'O nama', text: [
    'Šta Skuhati je mali pomoćnik za svaki dan: upišeš šta imaš, a on predloži jelo koje možeš skuhati odmah. Recepti su kratki, sastojci obični, a koraka je najviše pet.',
    'Ništa od onoga što upišeš ne šaljemo nikome: prijedlog se pravi ovdje, u tvom pregledniku.',
  ] },
  footer: '© 2026 Šta Skuhati',
  catText: { Doručak: 'Doručci za pet do deset minuta.', Ručak: 'Ručkovi iz jedne tave ili jedne šerpe.', Večera: 'Lagane i brze večere.', Slatko: 'Kad zatreba nešto slatko.' },
}
