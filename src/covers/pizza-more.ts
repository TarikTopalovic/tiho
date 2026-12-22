// What the pizzeria's own parts need beyond the shared Item type: new dishes, choices on a dish page, delivery
// zones, nutrition and allergens. Plain data (no CSS, no TSX): the data files stay loadable in plain Node.
import type { Cover } from '.'

type Item = Cover['items'][number]
export type Choice = { name: string; add?: number }
export type Group = { id: string; label: string; values: Choice[] }

export const sizes = { label: 'Veličina', values: [{ name: 'Mala, 26 cm' }, { name: 'Srednja, 32 cm', add: 4 }, { name: 'Porodična, 42 cm', add: 9 }] }
export const BUILDER = 'po-mjeri'

const dish = (slug: string, img: string, name: string, cat: string, price: number, desc: string, intro: string, more: Partial<Item> = {}): Item =>
  ({ slug, img, name, cat, price, desc, intro, ...more })
const parts = (items: string[]) => [{ title: 'Sastav', items }]

export const newItems: Item[] = [
  dish('porodicni-kombo', 'margherita', 'Porodični kombo', 'Kombo', 49, 'Dvije porodične, dvije limunade i dva tiramisua.',
    'Za veče kad se ne kuha, a za stolom ih je četvero ili petero. Obje pizze birate sami, a limunada i tiramisu idu uz njih bez dodatnog dogovaranja.',
    { old: 58, facts: [['Za', '4–5 osoba'], ['Ušteda', '9 KM'], ['Priprema', '25–30 min']], sections: [{ title: 'U kombu', items: ['2 porodične pizze po izboru (42 cm)', '2 limunade s mentom od 0,4 l', '2 tiramisua u čašici'] }] }),
  dish('kombo-za-dvoje', 'funghi', 'Kombo za dvoje', 'Kombo', 26, 'Porodična pizza, miješana salata i dva soka od bazge.',
    'Jedna velika pizza na sredini stola, zdjela salate i dva soka. Porodična za dvoje je taman, a ako ostane parče, ide u papir za sutra.',
    { old: 31, facts: [['Za', '2 osobe'], ['Ušteda', '5 KM'], ['Priprema', '20–25 min']], sections: [{ title: 'U kombu', items: ['porodična pizza po izboru (42 cm)', 'miješana salata', '2 soka od bazge od 0,3 l'] }] }),
  dish('rucak-za-jednog', 'diavola', 'Ručak za jednog', 'Kombo', 14, 'Mala pizza, sok od bazge i panna cotta.',
    'Pauza za ručak u jednoj narudžbi. Mala pizza se ispeče za minut i po, pa je ovo i najbrže što možemo spremiti uz desert.',
    { old: 18, facts: [['Za', '1 osobu'], ['Ušteda', '4 KM'], ['Priprema', '15 min']], sections: [{ title: 'U kombu', items: ['mala pizza po izboru (26 cm)', 'sok od bazge 0,3 l', 'panna cotta'] }] }),

  dish('bundeva', 'pizza-bundeva', 'Pizza s bundevom', 'Pizze', 12, 'Bijela: pečena bundeva, travnički sir, crveni luk, sjemenke.',
    'Zimska pizza bez pelata. Bundevu pečemo u istoj peći rano ujutro, dok se ona tek grije, pa je narežemo na kockice. Slatkoća bundeve i slan travnički sir dobro se slažu, a sjemenke daju hrskav zalogaj.',
    { badge: 'Novo', options: sizes, facts: [['Priprema', '15–20 min'], ['Sezona', 'novembar–februar'], ['Bez mesa', 'da']], sections: parts(['pečena bundeva', 'mozzarella', 'travnički sir', 'crveni luk', 'sjemenke bundeve', 'maslinovo ulje i ruzmarin']),
      tip: 'Ako volite slano-slatko, zamolite da preko gotove pizze ide kašičica meda.' }),
  dish(BUILDER, 'pizza-brasno', 'Pizza po tvojoj mjeri', 'Pizze', 8, 'Ti biraš sos, tijesto i do sedam dodataka.',
    'Krenite od tijesta, pelata i mozzarelle, pa dodajte šta volite. Slika pokazuje kako će dodaci biti raspoređeni, a cijena se računa dok birate.',
    { options: sizes, facts: [['Priprema', '15–20 min'], ['Dodataka', 'najviše 7']] }),

  dish('zelena-salata', 'pizza-salata', 'Zelena salata s limunom', 'Salate', 3, 'Zelena salata, limun, maslinovo ulje.',
    'Najjednostavnija stvar na meniju i najčešći prilog uz lazanje. Listove peremo i sušimo ujutro, a začinimo tek kad je naručite, da ne omekšaju.',
    { facts: [['Porcija', 'oko 150 g'], ['Bez mesa', 'da']], sections: parts(['zelena salata', 'svježi limunov sok', 'maslinovo ulje', 'so']) }),
  dish('mijesana-salata', 'pizza-mijesana', 'Miješana salata', 'Salate', 4, 'Paradajz, krastavac, paprika i kockice bijelog sira.',
    'Ljeti od domaćeg povrća s pijace, zimi od onoga što ima okus. Ako paradajz ne valja, umjesto njega ide kupus sa mrkvom i to vam kažemo prije nego što naplatimo.',
    { facts: [['Porcija', 'oko 220 g'], ['Bez mesa', 'da']], sections: parts(['paradajz', 'krastavac', 'paprika', 'crveni luk', 'bijeli sir u kockicama', 'maslinovo ulje i sirće']) }),
  dish('caprese', 'pizza-caprese', 'Caprese', 'Salate', 7, 'Fior di latte, paradajz, bosiljak.',
    'Ista mozzarella kao na pizzi, samo hladna. Režemo je na kolutove i slažemo s paradajzom, a ulje i so idu na kraju. Uz nju rado zatraže i komad hljeba.',
    { facts: [['Porcija', 'oko 250 g'], ['Bez mesa', 'da']], sections: parts(['fior di latte mozzarella', 'paradajz', 'svježi bosiljak', 'maslinovo ulje', 'so i biber']) }),

  dish('hljeb', 'pizza-hljeb', 'Domaći hljeb iz peći', 'Prilozi', 1.5, 'Od istog tijesta kao pizza, pečen po narudžbi.',
    'Loptica istog tijesta od kojeg pravimo pizze, pečena sama. Ima mjehure po rubu i hrskavu koru, a najbolji je topao, umočen u sos s dna tanjira.',
    { facts: [['Priprema', '5 min'], ['Komad', 'oko 120 g']], sections: parts(['brašno tip 00', 'voda', 'so', 'kvasac']) }),
  dish('focaccia', 'pizza-focaccia', 'Focaccia s ruzmarinom', 'Prilozi', 4, 'Maslinovo ulje, ruzmarin i krupna so.',
    'Deblja i mekša od pizze, s rupicama od prstiju u kojima ostane ulje. Izrežemo je na trake, pa se lako dijeli dok se čeka glavno jelo.',
    { badge: 'Novo', facts: [['Priprema', '10 min'], ['Za', '2–3 osobe']], sections: parts(['tijesto od 48 sati', 'maslinovo ulje', 'ruzmarin', 'krupna morska so']) }),
  dish('juha', 'pizza-juha', 'Juha od paradajza', 'Prilozi', 4, 'S krutonima od našeg tijesta, od decembra do februara.',
    'Pelat, luk, malo bijelog luka i bosiljak, kuhano četrdesetak minuta pa propasirano. Krutoni su od jučerašnjeg tijesta, pečeni s maslinovim uljem, i dolaze sa strane da ne omekšaju.',
    { badge: 'Novo', facts: [['Porcija', '0,3 l'], ['Sezona', 'decembar–februar']], sections: parts(['pelat', 'crveni i bijeli luk', 'bosiljak', 'maslinovo ulje', 'krutoni']) }),
  dish('ulje', 'pizza-ulje', 'Ulje s feferonima 2 dl', 'Prilozi', 4, 'Flašica ulja sa stola, za ponijeti.',
    'Isto ulje koje stoji na stolovima. Pravimo ga u manjim turama: suhe ljute paprike, ugrijano maslinovo ulje, režanj bijelog luka i tri dana na tamnom.',
    { facts: [['Sadržaj', '2 dl'], ['Rok', 'mjesec dana u hladnjaku']], sections: parts(['maslinovo ulje', 'suhe ljute paprike', 'bijeli luk']) }),

  dish('sok-bazga', 'pizza-bazga', 'Domaći sok od bazge', 'Pića', 3.5, 'Od cvijeta koji kuhamo u maju, 0,3 l.',
    'Cvijet bazge beremo u maju, potopimo ga s limunom i šećerom, pa sirup čuvamo do zime. Razblažujemo ga hladnom vodom kad ga naručite.',
    { facts: [['Količina', '0,3 l'], ['Traje', 'obično do februara']] }),
  dish('limunada', 'pizza-limunada', 'Limunada s mentom', 'Pića', 4, 'Cijeđeni limun i menta iz sanduka, 0,4 l.',
    'Cijedimo je po narudžbi, s mentom iz drvenih sanduka uz zid. Šećer stavljamo umjereno, a ako želite bez, samo recite.',
    { facts: [['Količina', '0,4 l']] }),
  dish('cola', 'pizza-kola', 'Coca-Cola', 'Pića', 3, 'Hladna, uz led i limun, 0,33 l.',
    'Služimo je hladnu, u čaši s ledom i krišku limuna ako tražite.', { facts: [['Količina', '0,33 l']] }),
  dish('kisela-voda', 'pizza-kisela', 'Kisela voda', 'Pića', 2.5, 'Gazirana mineralna voda, 0,25 l.',
    'Uz četiri sira i uz lazanje je ono što najčešće preporučimo.', { facts: [['Količina', '0,25 l']] }),
  dish('voda', 'pizza-voda', 'Voda', 'Pića', 3, 'Negazirana, za cijeli sto, 0,75 l.',
    'Flaša za sto, dovoljna za dvoje ili troje uz ručak.', { facts: [['Količina', '0,75 l']] }),
  dish('espresso', 'pizza-espresso', 'Espresso', 'Pića', 2, 'Kratka, jaka kafa.',
    'Isti espresso koristimo i za tiramisu. Kratak, s tankom pjenom, bez žurbe.', { facts: [['Količina', '30 ml']] }),
  dish('turska-kafa', 'pizza-kafa', 'Turska kafa', 'Pića', 2, 'U džezvi, s rahatlokumom ili kockom šećera.',
    'Kuhamo je u džezvi i donosimo s fildžanom i rahatlokumom. Ne žurite, talog se mora slegnuti.', { facts: [['Količina', 'džezva za jednu osobu']] }),
]

/** The home page's menu, in order. A dish is listed once: new ones only under "Novo". */
export const MENU: { id: string; tab: string; title: string; note?: string; slugs: string[] }[] = [
  { id: 'akcije', tab: 'Akcije', title: 'Akcije i kombo meniji', slugs: ['porodicni-kombo', 'kombo-za-dvoje', 'rucak-za-jednog'] },
  { id: 'novo', tab: 'Novo', title: 'Novo na meniju', note: 'Zimska ponuda, od decembra.', slugs: ['bundeva', 'focaccia', 'juha'] },
  { id: 'klasicne', tab: 'Klasične pizze', title: 'Klasične pizze', note: 'Cijena je za malu (26 cm). Srednja +4 KM, porodična +9 KM.', slugs: ['margherita', 'pizza-mama', 'capricciosa', 'funghi', 'diavola', 'calzone'] },
  { id: 'posebne', tab: 'Posebne pizze', title: 'Posebne pizze', slugs: ['quattro-formaggi', 'vegetariana', 'basta', BUILDER] },
  { id: 'tjestenina', tab: 'Tjestenina', title: 'Tjestenina', slugs: ['lazanje', 'tagliatelle', 'gnocchi'] },
  { id: 'salate', tab: 'Salate', title: 'Salate', slugs: ['zelena-salata', 'mijesana-salata', 'caprese'] },
  { id: 'prilozi', tab: 'Prilozi', title: 'Prilozi', slugs: ['hljeb', 'ulje'] },
  { id: 'deserti', tab: 'Deserti', title: 'Deserti', slugs: ['tiramisu', 'pannacotta'] },
  { id: 'pica', tab: 'Pića', title: 'Pića', slugs: ['sok-bazga', 'limunada', 'cola', 'kisela-voda', 'voda', 'espresso', 'turska-kafa'] },
]

export const COLLAGE: Record<string, string[]> = {
  'porodicni-kombo': ['margherita', 'capricciosa', 'tiramisu'],
  'kombo-za-dvoje': ['funghi', 'pizza-mijesana', 'pizza-bazga'],
  'rucak-za-jednog': ['diavola', 'pizza-pannacotta', 'pizza-bazga'],
}

// ---- choices on a dish page ----
// Pizza Mama is left out of combos and suggestions on purpose: it places the standing order (order: true), so it is
// only ever added by someone choosing it.
const comboPizzas: Choice[] = ['Margherita', 'Capricciosa', 'Funghi', 'Diavola', 'Vegetariana', 'Quattro formaggi', 'Bašta', 'Pizza s bundevom'].map((name) => ({ name }))
const slot = (id: string, label: string, first = 0): Group => ({ id, label, values: [...comboPizzas.slice(first), ...comboPizzas.slice(0, first)] })
const DOUGH: Group = { id: 'dough', label: 'Tijesto', values: [{ name: 'Klasično' }, { name: 'Tanko' }, { name: 'Jače pečeno' }, { name: 'Rub punjen travničkim sirom', add: 2 }] }
const GROUPS: Record<string, Group[]> = {
  'porodicni-kombo': [slot('p1', 'Prva porodična pizza'), slot('p2', 'Druga porodična pizza', 1)],
  'kombo-za-dvoje': [slot('p1', 'Porodična pizza')],
  'rucak-za-jednog': [slot('p1', 'Mala pizza')],
  pannacotta: [{ id: 'sauce', label: 'Preljev', values: [{ name: 'Karamela' }, { name: 'Pečene jabuke' }] }],
  limunada: [{ id: 'ice', label: 'Led', values: [{ name: 'S ledom' }, { name: 'Bez leda' }] }],
  'turska-kafa': [{ id: 'sugar', label: 'Uz kafu', values: [{ name: 'Rahatlokum' }, { name: 'Kocka šećera' }, { name: 'Bez slatkog' }] }],
}

const PIZZA_EXTRAS: Choice[] = [
  { name: 'dupla mozzarella', add: 2.5 }, { name: 'travnički sir', add: 2 }, { name: 'gorgonzola', add: 2 }, { name: 'pileća šunka', add: 2 },
  { name: 'ljuta goveđa kobasica', add: 2.5 }, { name: 'šampinjoni', add: 1.5 }, { name: 'masline', add: 1.5 }, { name: 'kuhano jaje', add: 1 },
]
const PASTA_EXTRAS: Choice[] = [{ name: 'dodatni parmezan', add: 1 }, { name: 'domaći hljeb iz peći', add: 1.5 }]
const SALAD_EXTRAS: Choice[] = [{ name: 'kuhano jaje', add: 1 }, { name: 'travnički sir', add: 2 }, { name: 'pileća šunka', add: 2 }]

const REMOVE: Record<string, string[]> = {
  margherita: ['mozzarella', 'bosiljak', 'maslinovo ulje'],
  'pizza-mama': ['pileća šunka', 'šampinjoni', 'kuhano jaje', 'mozzarella'],
  capricciosa: ['pileća šunka', 'šampinjoni', 'artičoke', 'masline'],
  'quattro-formaggi': ['gorgonzola', 'parmezan', 'travnički sir'],
  diavola: ['feferoni', 'goveđa kobasica', 'origano'],
  funghi: ['mozzarella', 'šampinjoni', 'origano'],
  calzone: ['pileća šunka', 'rikota', 'pelat odozgo'],
  vegetariana: ['tikvice', 'paprika', 'šampinjoni', 'paradajz', 'mozzarella'],
  basta: ['rukola', 'paradajz', 'parmezan', 'šampinjoni', 'limunova korica'],
  bundeva: ['crveni luk', 'sjemenke bundeve', 'travnički sir'],
  'mijesana-salata': ['crveni luk', 'paprika', 'bijeli sir'],
  caprese: ['bosiljak', 'biber'],
}

export function configFor(i: Item): { groups: Group[]; extras: Choice[]; removals: string[] } {
  const pie = i.cat === 'Pizze'
  return {
    groups: [...(i.options ? [{ id: 'size', label: i.options.label, values: i.options.values }] : []), ...(pie && i.slug !== 'calzone' ? [DOUGH] : []), ...(GROUPS[i.slug] ?? [])],
    extras: pie ? PIZZA_EXTRAS : i.cat === 'Tjestenina' ? PASTA_EXTRAS : i.cat === 'Salate' ? SALAD_EXTRAS : [],
    removals: REMOVE[i.slug] ?? [],
  }
}

export type Sel = { pick: Record<string, number>; extras: string[]; without: string[]; note: string }
export const EMPTY: Sel = { pick: {}, extras: [], without: [], note: '' }

/** The line a choice makes in the basket. The plain choice gives the same line as the quick "+" on the menu. */
export function optFor(i: Item, sel: Sel = EMPTY): Choice | undefined {
  const { groups, extras, removals } = configFor(i)
  const said: string[] = []
  let add = 0
  for (const g of groups) {
    const n = sel.pick[g.id] ?? 0
    const v = g.values[n]
    add += v.add ?? 0
    // size and the pizzas of a combo are always written; anything else only when it is not the usual
    if (g.id === 'size' || g.id.startsWith('p')) said.push(v.name)
    else if (n) said.push(v.name.toLowerCase())
  }
  const more = extras.filter((e) => sel.extras.includes(e.name))
  add += more.reduce((s, e) => s + (e.add ?? 0), 0)
  if (more.length) said.push('+ ' + more.map((e) => e.name).join(', '))
  const less = removals.filter((r) => sel.without.includes(r))
  if (less.length) said.push('bez: ' + less.join(', '))
  if (sel.note.trim()) said.push('napomena: ' + sel.note.trim())
  return said.length || add ? { name: said.join(' · '), add } : undefined
}

export const OFTEN: Record<string, string[]> = {
  Kombo: ['focaccia', 'ulje', 'espresso', 'kisela-voda'],
  Pizze: ['sok-bazga', 'mijesana-salata', 'tiramisu', 'ulje'],
  Tjestenina: ['hljeb', 'zelena-salata', 'kisela-voda', 'pannacotta'],
  Salate: ['hljeb', 'focaccia', 'limunada', 'juha'],
  Prilozi: ['margherita', 'sok-bazga', 'zelena-salata', 'tiramisu'],
  Deserti: ['espresso', 'turska-kafa', 'sok-bazga', 'voda'],
  Pića: ['margherita', 'focaccia', 'tiramisu', 'pannacotta'],
}

// ---- allergens and nutrition ----
export const ALLERGENS = ['gluten', 'mlijeko', 'jaja', 'celer'] as const
export type Allergen = (typeof ALLERGENS)[number]
const GM: Allergen[] = ['gluten', 'mlijeko']
export const CONTAINS: Record<string, Allergen[]> = {
  'porodicni-kombo': ['gluten', 'mlijeko', 'jaja'], 'kombo-za-dvoje': GM, 'rucak-za-jednog': GM,
  margherita: GM, 'pizza-mama': ['gluten', 'mlijeko', 'jaja'], capricciosa: GM, 'quattro-formaggi': GM, diavola: GM, funghi: GM, calzone: GM, vegetariana: GM, basta: GM, bundeva: GM, [BUILDER]: GM,
  lazanje: ['gluten', 'mlijeko', 'jaja', 'celer'], tagliatelle: ['gluten', 'mlijeko', 'jaja', 'celer'], gnocchi: ['gluten', 'mlijeko', 'jaja'],
  'zelena-salata': [], 'mijesana-salata': ['mlijeko'], caprese: ['mlijeko'], hljeb: ['gluten'], focaccia: ['gluten'], juha: ['gluten', 'celer'], ulje: [],
  tiramisu: ['gluten', 'mlijeko', 'jaja'], pannacotta: ['mlijeko'],
  'sok-bazga': [], limunada: [], cola: [], 'kisela-voda': [], voda: [], espresso: [], 'turska-kafa': [],
}

// per 100 g (or 100 ml): kcal, fat, of which saturated, carbohydrate, of which sugar, protein, salt; then what one portion is
type Food = [number, number, number, number, number, number, number, string, number]
const FOOD: Record<string, Food> = {
  margherita: [235, 8, 3.8, 30, 2.6, 10, 1.3, 'parče srednje', 72], 'pizza-mama': [240, 9.5, 4, 27, 2.3, 12, 1.5, 'parče srednje', 85],
  capricciosa: [225, 8.8, 3.6, 26, 2.5, 10.5, 1.7, 'parče srednje', 85], 'quattro-formaggi': [285, 13.5, 7.8, 28, 1.8, 13, 1.8, 'parče srednje', 70],
  diavola: [268, 12, 4.9, 28, 2.4, 12, 2, 'parče srednje', 75], funghi: [215, 7.5, 3.4, 28, 2.5, 9.5, 1.2, 'parče srednje', 80],
  calzone: [250, 10.5, 5.2, 27, 2, 12, 1.5, 'cijeli calzone', 430], vegetariana: [205, 7.2, 3.1, 27, 3.2, 8.5, 1.1, 'parče srednje', 88],
  basta: [220, 8.6, 4, 26, 2.9, 10, 1.3, 'parče srednje', 90], bundeva: [230, 9, 4.2, 29, 3.8, 9, 1.2, 'parče srednje', 80],
  [BUILDER]: [235, 8, 3.8, 30, 2.6, 10, 1.3, 'parče srednje, bez dodataka', 70],
  lazanje: [165, 8.5, 4, 13, 3, 9, 0.9, 'porcija', 420], tagliatelle: [175, 6, 2.2, 21, 2.5, 9, 0.8, 'porcija', 350], gnocchi: [150, 3.8, 1.8, 24, 2.8, 4.5, 0.9, 'porcija', 300],
  'zelena-salata': [45, 3.5, 0.5, 2.5, 1.5, 1, 0.4, 'porcija', 150], 'mijesana-salata': [60, 4, 0.6, 4.5, 3.2, 1.2, 0.5, 'porcija', 220], caprese: [170, 13, 6.5, 3.5, 3, 9.5, 0.7, 'porcija', 250],
  hljeb: [265, 2.5, 0.4, 51, 2, 9, 1.4, 'komad', 120], focaccia: [300, 9.5, 1.4, 45, 1.8, 8, 1.8, 'porcija', 180], juha: [55, 2.2, 0.4, 7.5, 4, 1.4, 0.7, 'porcija', 300], ulje: [820, 91, 13, 1, 0.5, 0.2, 0, 'kašičica', 10],
  tiramisu: [290, 18, 11, 25, 18, 5.5, 0.2, 'čašica', 160], pannacotta: [250, 18, 11.5, 18, 17, 3.5, 0.1, 'porcija', 130],
  'sok-bazga': [32, 0, 0, 8, 8, 0, 0, 'čaša', 300], limunada: [35, 0, 0, 8.5, 8, 0.1, 0, 'čaša', 400], cola: [42, 0, 0, 10.6, 10.6, 0, 0, 'boca', 330],
}

/** The nutrition table of a dish: rows of [name, per 100 g, per portion], or null when there is nothing to say. */
export function nutrition(slug: string): { head: string[]; rows: string[][] } | null {
  const f = FOOD[slug]
  if (!f) return null
  const [kcal, fat, sat, carb, sugar, prot, salt, what, g] = f
  const n = (v: number, unit: string) => String(Math.round(v * 10) / 10).replace('.', ',') + ' ' + unit
  const row = (name: string, v: number, unit = 'g') => [name, n(v, unit), n((v * g) / 100, unit)]
  const ml = /čaša|boca/.test(what) ? 'ml' : 'g'
  return {
    head: ['Hranjiva vrijednost', 'na 100 ' + ml, what + ' (' + g + ' ' + ml + ')'],
    rows: [['Energija', Math.round(kcal) + ' kcal', Math.round((kcal * g) / 100) + ' kcal'], row('Masti', fat), row('od toga zasićene', sat), row('Ugljikohidrati', carb), row('od toga šećeri', sugar), row('Proteini', prot), row('So', salt)],
  }
}

// ---- delivery ----
export type Zone = { name: string; zone: 'A' | 'B' | 'C' | 'D'; time: string; min: number }
export const ZONE_FEE: Record<Zone['zone'], { fee: number; free?: number }> = { A: { fee: 2, free: 25 }, B: { fee: 2, free: 30 }, C: { fee: 3, free: 40 }, D: { fee: 4 } }
const z = (name: string, zone: Zone['zone'], time: string, min: number): Zone => ({ name, zone, time, min })
export const ZONES: Zone[] = [
  z('Centar i Trg slobode', 'A', '25–30 min', 10), z('Stupine', 'A', '30 min', 12), z('Sjenjak', 'A', '30–35 min', 12),
  z('Slatina', 'B', '30–35 min', 12), z('Brčanska Malta', 'B', '35 min', 15), z('Batva i Solina', 'B', '35–40 min', 15),
  z('Irac i Miladije', 'C', '40 min', 18), z('Pecara i Mosnik', 'C', '40–45 min', 20),
  z('Kula', 'D', '45–55 min', 20), z('Tušanj', 'D', '45 min', 20),
]
/** What holds until a neighbourhood is chosen. */
export const ANY_ZONE = { time: '30–40 min', fee: 2, free: 30 as number | undefined, min: 10 }
export const PICKUP_TIME = '20 min'

// ---- new pages (their working parts are in pizza.view.tsx) ----
export const newPages: NonNullable<Cover['pages']> = [
  { slug: 'napravi-pizzu', title: 'Napravi svoju pizzu', blocks: [
    { type: 'faq', title: 'O pizzi po tvojoj mjeri', items: [
      ['Zašto najviše sedam dodataka?', 'Više od toga tijesto ne izdrži. Sredina ostane mokra, a okusi se izgube jedan u drugom.'],
      ['Može li pola-pola?', 'Može na porodičnoj: za svaki dodatak birate cijelu pizzu, lijevu ili desnu polovinu. Malu i srednju ne dijelimo.'],
      ['Da li slika odgovara pravoj pizzi?', 'Pokazuje šta ide gdje. Prava pizza nikad nije tako uredna, jer je svaku slaže čovjek.'],
      ['Mijenja li se cijena po veličini?', 'Veličina ima svoju doplatu, a dodaci koštaju isto na svakoj.'],
    ] },
    { type: 'text', title: 'Savjet iz kuhinje', text: ['Tri dodatka su obično taman: jedan slan, jedan svjež i jedan po vašem hiru. Rukolu i cherry paradajz dodajemo kad pizza izađe iz peći, a jaje kuhano, na kraju.', 'Ako se dvoumite između bijelog i crvenog sosa, gorgonzola i bundeva više vole bijeli, a kobasica i masline crveni.'] },
  ] },
  { slug: 'akcije', title: 'Akcije', blocks: [
    { type: 'table', title: 'Uslovi akcija', head: ['Akcija', 'Kada vrijedi', 'Uslov'], rows: [
      ['Treća pizza gratis', 'utorak i četvrtak', 'uz dvije porodične, gratis je najjeftinija'],
      ['Studentski popust 10%', 'ponedjeljak i srijeda 12–16 h', 'samo u lokalu, na pizze'],
      ['Jedanaesta porodična gratis', 'svaki dan', 'narudžba dan ranije'],
      ['Hljeb uz preuzimanje', 'svaki dan', 'uz porodičnu pizzu koju sami preuzmete'],
    ], note: 'Akcije i popusti se ne sabiraju: biramo za vas povoljniju.' },
    { type: 'faq', title: 'Pitanja o akcijama', items: [
      ['Vrijede li kombo meniji u dostavi?', 'Vrijede. Dostava se na njih obračunava kao i na ostale narudžbe.'],
      ['Mogu li u kombu zamijeniti piće?', 'Možete za drugo iste ili niže cijene. Napišite to u napomeni.'],
      ['Vrijedi li akcija utorkom na praznik?', 'Vrijedi, osim prvog dana oba Bajrama i 1. januara.'],
    ] },
  ] },
  { slug: 'dostava-zone', title: 'Zone dostave', blocks: [
    { type: 'text', title: 'Kako računamo vrijeme', text: ['Vrijeme se broji od potvrde narudžbe do ulaza zgrade. Petkom i subotom od 19 do 21 h računajte na desetak minuta više, a zimi, kad zaledi, zone C i D znamo zatvoriti na to veče.', 'Ako vašeg naselja nema na spisku, napišite ga u napomeni. Za zonu D dostava se dogovara i nema praga za besplatnu.'] },
  ] },
]

export const MORE_CAT_TEXT: Record<string, string> = {
  Kombo: 'Tri menija koja gosti najčešće sami slože, pa smo im dali cijenu. Pizzu u svakom birate sami, a ostalo dolazi uz nju.',
  Salate: 'Tri salate, bez preljeva iz bočice. Ulje, limun i so, a povrće s pijace koliko god sezona dozvoli.',
  Prilozi: 'Ono što ide uz glavno jelo ili prije njega: hljeb i focaccia iz peći, zimska juha i naše ulje s feferonima.',
  Pića: 'Sok od bazge i limunada su naši, a kafu kuhamo na dva načina: espresso na aparatu i tursku u džezvi.',
}
