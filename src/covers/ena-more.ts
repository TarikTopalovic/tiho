import type { Item } from '.'

// ENA's wider range: a piece of every kind, short on the page (what it is made of, the sizes), as a fashion house shows it.
const shoe = { label: 'Veličina', values: ['36', '37', '38', '39', '40', '41', '42', '43', '44'].map((name) => ({ name })) }
const wear = { label: 'Veličina', values: ['XS', 'S', 'M', 'L', 'XL'].map((name) => ({ name })) }
const one = { label: 'Veličina', values: [{ name: 'Jedna veličina' }] }
const p = (cat: string, slug: string, name: string, price: number, desc: string, made: string, fit: string, options: Item['options'], badge?: string): Item => ({
  slug, img: 'lana-' + slug, name, cat, price, desc, badge, options,
  facts: [['Materijal', made], ['Kroj', fit], ['Dostava', '2–4 radna dana']],
})

const HAVE = new Set(["baletanke", "blejzer", "bluza", "farmerke", "haljina", "kapa", "kardigan", "crvena-haljina", "kosulja", "koza-jakna", "kravata", "loaferi", "majica", "odijelo", "ogrlica", "patike", "polo", "pufer", "salonke", "tote", "vecernja", "visoke-cizme"])
const all: Item[] = [
  p('Odjeća', 'haljina', 'Mala crna haljina', 209, 'Krep, ravni kroj do koljena.', 'krep od viskoze', 'ravni, do koljena', wear, 'Novo'),
  p('Odjeća', 'vecernja', 'Večernja haljina', 399, 'Duga, satenska, s otvorenim leđima.', 'saten', 'dugi, struk naglašen', wear),
  p('Odjeća', 'bluza', 'Svilena bluza', 169, 'Mekana svila, sedefna dugmad.', '100% svila', 'malo širi', wear),
  p('Odjeća', 'kosulja', 'Bijela košulja', 109, 'Pamučni poplin, uski kroj.', '100% pamuk', 'uski', wear),
  p('Odjeća', 'blejzer', 'Blejzer na dva dugmeta', 279, 'Vuna, podstava od viskoze.', 'vuna i viskoza', 'ravni', wear, 'Bestseller'),
  p('Odjeća', 'trench', 'Trench kaput', 389, 'Klasični bež, pojas i dvoredno kopčanje.', 'gabarden pamuk', 'dvoredni, s pojasom', wear),
  p('Odjeća', 'pufer', 'Pufer jakna', 319, 'Pačje perje, kapuljača, lagana.', 'najlon, punjenje perje', 'široki', wear),
  p('Odjeća', 'koza-jakna', 'Kožna jakna', 489, 'Janjeća koža, rajsferšlus ukoso.', 'janjeća koža', 'kratki, uski', wear, 'Premium'),
  p('Odjeća', 'farmerke', 'Farmerke ravnog kroja', 139, 'Tamni denim, visok struk.', '98% pamuk, 2% elastin', 'ravni, visok struk', wear),
  p('Odjeća', 'suknja', 'Plisirana suknja', 149, 'Midi dužina, lagana i pokretna.', 'poliester', 'midi', wear),
  p('Odjeća', 'kardigan', 'Kardigan od kašmira', 329, 'Mekani kašmir, sedefna dugmad.', '100% kašmir', 'ravni', wear),
  p('Odjeća', 'crvena-haljina', 'Duga crvena haljina', 239, 'Ravan kroj do gležnja.', 'lan i viskoza', 'ravni', wear),
  p('Odjeća', 'odijelo', 'Muško odijelo', 629, 'Tamnoplava vuna, sako i pantalone.', 'vuna Super 110', 'moderni', wear),
  p('Odjeća', 'majica', 'Osnovna majica', 49, 'Debeli pamuk, ne izgubi oblik.', '100% organski pamuk', 'ravni', wear),
  p('Odjeća', 'hoodie', 'Hoodie', 119, 'Mekani unutra, kapuljača i džep.', 'pamuk i poliester', 'opušteni', wear),
  p('Odjeća', 'polo', 'Majica s dugmićima', 89, 'Mekani pamuk, dugi rukavi, krem boja.', '100% pamuk', 'ravni', wear),
  p('Obuća', 'salonke', 'Salonke na štiklu', 219, 'Lakirana koža, peta 9 cm.', 'lakirana koža', 'peta 9 cm', shoe, 'Novo'),
  p('Obuća', 'baletanke', 'Baletanke', 119, 'Mekana koža, gumeni đon.', 'koža', 'ravne', shoe),
  p('Obuća', 'sandale', 'Kožne sandale', 109, 'Tanki kaiševi, kožni đon.', 'koža', 'ravne', shoe),
  p('Obuća', 'loaferi', 'Loaferi', 189, 'Brušena koža, kožni đon.', 'koža', 'klasični', shoe),
  p('Obuća', 'visoke-cizme', 'Visoke čizme', 319, 'Do koljena, peta 5 cm.', 'koža', 'peta 5 cm', shoe),
  p('Obuća', 'patike', 'Platnene patike', 119, 'Crno platno, gumeni đon, bez vezica.', 'pamučno platno i guma', 'ravne', shoe),
  p('Torbe', 'tote', 'Tote torba', 239, 'Velika, za laptop i sve ostalo.', 'teleća koža', '40 × 32 cm', one),
  p('Torbe', 'clutch', 'Clutch torbica', 139, 'Za večer, s lančićem.', 'satenska koža', '24 × 13 cm', one),
  p('Dodaci', 'minduse', 'Minđuše', 79, 'Pozlaćeno srebro.', 'srebro, 18 k pozlata', 'viseće', one),
  p('Dodaci', 'ogrlica', 'Ogrlica', 109, 'Tanki lanac s privjeskom.', 'srebro, 18 k pozlata', '45 cm', one),
  p('Dodaci', 'kapa', 'Pletena kapa', 49, 'Merino vuna, rebrasti pletaj.', 'merino vuna', 'jedna veličina', one),
  p('Dodaci', 'kravata', 'Svilena kravata', 69, 'Ručno šivena, tamnoplava.', '100% svila', '7 cm', one),
]

/** Only the pieces that have a photo go on sale. */
export const moreItems = all.filter((i) => HAVE.has(i.slug))
