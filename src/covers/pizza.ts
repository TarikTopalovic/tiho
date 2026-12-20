import type { Cover } from '.'

const sizes = { label: 'Veličina', values: [{ name: 'Mala, 26 cm' }, { name: 'Srednja, 32 cm', add: 4 }, { name: 'Porodična, 42 cm', add: 9 }] }
const pie = (slug: string, img: Cover['items'][number]['img'], name: string, price: number, desc: string, sastav: string[], extra?: Partial<Cover['items'][number]>) => ({
  slug, img, name, cat: 'Pizze', price, desc, options: sizes,
  intro: 'Tijesto odmara 48 sati, a pizza se peče 90 sekundi u krušnoj peći na bukovim drvima.',
  facts: [['Alergeni', 'gluten, mlijeko'], ['Priprema', '15–20 min']] as [string, string][],
  sections: [{ title: 'Sastav', items: sastav }], ...extra,
})

export const pizza: Cover = {
  id: 'pizza', path: 'jelo', title: 'Pizzeria Bašta – pizza iz krušne peći', icon: '🍕', brand: 'Pizzeria Bašta', tagline: 'Pizza iz krušne peći',
  strip: 'Utorkom i četvrtkom: dvije velike pizze, treća gratis',
  cats: ['Pizze', 'Tjestenina', 'Deserti'], unit: ['jelo', 'jela', 'jela'],
  kicker: 'Ponuda dana', hero: 'Dvije pizze, treća gratis', heroSlug: 'margherita', cta: 'Pogledaj ponudu',
  heroText: 'Svaki utorak i četvrtak. Tijesto odmara 48 sati, a peć gori na bukovim drvima.',
  section: 'Najtraženije', search: 'Traži jelo…',
  items: [
    pie('margherita', 'margherita', 'Margherita', 9, 'Pelat, mozzarella, bosiljak.', ['San Marzano pelat', 'fior di latte mozzarella', 'svježi bosiljak', 'maslinovo ulje'], { badge: 'Najprodavanije' }),
    pie('pizza-mama', 'capricciosa', 'Pizza Mama', 12, 'Pileća šunka, šampinjoni, mozzarella, kuhano jaje.', ['pelat', 'mozzarella', 'pileća šunka', 'šampinjoni', 'kuhano jaje'], { order: true }),
    pie('capricciosa', 'capricciosa', 'Capricciosa', 12, 'Šunka, gljive, artičoke, masline.', ['pelat', 'mozzarella', 'pileća šunka', 'šampinjoni', 'artičoke', 'masline']),
    pie('quattro-formaggi', 'formaggi', 'Quattro formaggi', 13, 'Mozzarella, gorgonzola, parmezan, travnički sir.', ['mozzarella', 'gorgonzola', 'parmezan', 'travnički sir', 'bez pelata']),
    pie('diavola', 'diavola', 'Diavola', 12, 'Ljuta kobasica, feferoni, pelat.', ['pelat', 'mozzarella', 'ljuta goveđa kobasica', 'feferoni', 'origano'], { badge: 'Ljuto' }),
    pie('funghi', 'funghi', 'Funghi', 10, 'Šampinjoni, mozzarella, origano.', ['pelat', 'mozzarella', 'šampinjoni', 'origano']),
    pie('calzone', 'calzone', 'Calzone', 12, 'Zatvorena pizza sa šunkom i sirom.', ['pileća šunka', 'mozzarella', 'rikota', 'pelat odozgo'], { options: undefined }),
    {
      slug: 'lazanje', img: 'lasagne', name: 'Lazanje', cat: 'Tjestenina', price: 11, desc: 'Bolonjez, bešamel, pečeno u zemljanoj posudi.',
      intro: 'Domaće listove tjestenine slažemo s junećim bolonjezom i bešamelom pa pečemo u zemljanoj posudi.',
      facts: [['Alergeni', 'gluten, mlijeko, jaja'], ['Priprema', '20 min']], sections: [{ title: 'Sastav', items: ['domaća tjestenina', 'juneći bolonjez', 'bešamel', 'parmezan'] }],
    },
    {
      slug: 'tiramisu', img: 'tiramisu', name: 'Tiramisu', cat: 'Deserti', price: 5, desc: 'Mascarpone, espresso, kakao.',
      intro: 'Pravimo ga svako jutro. Bez alkohola.',
      facts: [['Alergeni', 'gluten, mlijeko, jaja']], sections: [{ title: 'Sastav', items: ['mascarpone', 'piškote', 'espresso', 'kakao'] }],
    },
  ],
  perks: ['Dostava po gradu 30–45 min', 'Krušna peć na bukova drva', 'Otvoreno svaki dan 10–23 h'],
  list: { title: 'Pića', rows: [['Domaći sok od bazge 0,3 l', '3,50 KM'], ['Coca-Cola 0,33 l', '3,00 KM'], ['Kisela voda 0,25 l', '2,50 KM'], ['Espresso', '2,00 KM'], ['Turska kafa', '2,00 KM']] },
  about: { title: 'O nama', text: [
    'Pizzeria Bašta radi od 2011. godine. Tijesto pravimo svaki dan od italijanskog brašna tip 00 i ostavljamo ga da odmara 48 sati.',
    'Sir je s lokalnih farmi, a pelat stiže iz Italije. Peć je na bukova drva, pa svaka pizza ima malo dima i hrskave rubove.',
  ] },
  shop: { add: 'Dodaj u korpu', added: 'Dodano u korpu', closed: 'Online narudžbe su privremeno isključene zbog nadogradnje sistema. Hvala na strpljenju.', done: 'Narudžba je primljena. Dostava za 30-45 min.' },
  footer: '© 2026 Pizzeria Bašta. Cijene su u KM, s PDV-om.',
}
