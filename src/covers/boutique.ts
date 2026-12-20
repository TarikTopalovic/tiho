import type { Cover } from '.'

const shoe = { label: 'Veličina', values: ['36', '37', '38', '39', '40', '41'].map((name) => ({ name })) }
const wear = { label: 'Veličina', values: ['XS', 'S', 'M', 'L', 'XL'].map((name) => ({ name })) }
const care = 'Dostava 2–4 radna dana. Povrat u roku od 14 dana.'

export const boutique: Cover = {
  id: 'boutique', path: 'proizvod', title: 'LANA – obuća, torbe i dodaci', icon: '👜', brand: 'LANA', tagline: 'Obuća · Torbe · Dodaci',
  strip: 'Jesensko sniženje: do −30% na odabrane modele',
  cats: ['Obuća', 'Torbe', 'Odjeća', 'Dodaci'], unit: ['proizvod', 'proizvoda', 'proizvoda'],
  kicker: 'Jesen / Zima 2026', hero: 'Nova kolekcija je stigla', heroSlug: 'cizme', cta: 'Pogledaj kolekciju',
  heroText: 'Kožne čizme, tople torbe i šalovi u bojama jeseni. Besplatna dostava iznad 100 KM.',
  section: 'Izdvojeno', search: 'Traži proizvod…',
  items: [
    { slug: 'cizme', img: 'boots', name: 'Čizme na vezanje', cat: 'Obuća', price: 129, old: 169, badge: '−24%', desc: 'Crna koža, stabilna peta 5 cm.', options: shoe,
      intro: 'Čizme od mekane goveđe kože s pertlama i kopčama. Unutrašnjost je postavljena, a đon ne kliže.',
      facts: [['Materijal', 'goveđa koža'], ['Boja', 'crna'], ['Peta', '5 cm'], ['Šifra', 'LN-2041']], sections: [{ title: 'Dostava i povrat', items: [care] }] },
    { slug: 'torba-smeda', img: 'handbag', name: 'Kožna torba Smeđa', cat: 'Torbe', price: 189, desc: 'Ručni rad, prirodna koža.',
      intro: 'Torba za svaki dan, šivena ručno od prirodno štavljene kože. S godinama dobija lijepu patinu.',
      facts: [['Materijal', 'prirodna koža'], ['Dimenzije', '30 × 24 × 10 cm'], ['Šifra', 'LN-3107']], sections: [{ title: 'Dostava i povrat', items: [care] }] },
    { slug: 'kaput-prugica', img: 'coat', name: 'Kaput Prugica', cat: 'Odjeća', price: 249, badge: 'Novo', desc: 'Vuna, crveno-bijele pruge.', options: wear,
      intro: 'Retro kaput od vunene mješavine s okruglom kopčom. Kroj je ravan i ide preko džempera.',
      facts: [['Materijal', '70% vuna, 30% poliamid'], ['Održavanje', 'hemijsko čišćenje'], ['Šifra', 'LN-1188']], sections: [{ title: 'Dostava i povrat', items: [care] }] },
    { slug: 'patike-bijele', img: 'sneakers', name: 'Patike Bijele', cat: 'Obuća', price: 99, desc: 'Platno, gumeni đon.', options: shoe,
      intro: 'Klasične platnene patike koje idu uz sve. Mogu se prati na 30 °C.',
      facts: [['Materijal', 'pamučno platno'], ['Đon', 'guma'], ['Šifra', 'LN-2210']], sections: [{ title: 'Dostava i povrat', items: [care] }] },
    { slug: 'sesir', img: 'hat', name: 'Šešir od filca', cat: 'Dodaci', price: 79, desc: 'Siva vuna, tamna traka.',
      intro: 'Šešir od vunenog filca s tamnom trakom. Drži oblik i nakon kiše.',
      facts: [['Materijal', '100% vuna'], ['Obim', '57 cm'], ['Šifra', 'LN-5003']], sections: [{ title: 'Dostava i povrat', items: [care] }] },
    { slug: 'svileni-sal', img: 'scarf', name: 'Svileni šal', cat: 'Dodaci', price: 45, old: 59, badge: '−24%', desc: 'Ručno štampan uzorak.',
      intro: 'Lagani šal od svile s ručno štampanim uzorkom. Može kao marama ili oko ručke torbe.',
      facts: [['Materijal', '100% svila'], ['Dimenzije', '180 × 45 cm'], ['Šifra', 'LN-5120']], sections: [{ title: 'Dostava i povrat', items: [care] }] },
    { slug: 'poklon-bon', img: 'scarf', name: 'Poklon bon 20 KM', cat: 'Dodaci', price: 20, desc: 'Vrijedi u svim našim prodavnicama.', order: true,
      intro: 'Poklon bon za sve koji ne znaju šta odabrati. Vrijedi godinu dana od dana kupovine.',
      facts: [['Vrijednost', '20 KM'], ['Vrijedi', '12 mjeseci'], ['Šifra', 'LN-9020']], sections: [{ title: 'Dostava i povrat', items: [care] }] },
    { slug: 'sat-noc', img: 'watch', name: 'Sat Noć', cat: 'Dodaci', price: 159, desc: 'Tamnoplavi brojčanik, kožni remen.',
      intro: 'Sat s tamnoplavim brojčanikom i kožnim remenom. Kućište je od nehrđajućeg čelika.',
      facts: [['Kućište', '38 mm, čelik'], ['Remen', 'koža'], ['Garancija', '2 godine'], ['Šifra', 'LN-6031']], sections: [{ title: 'Dostava i povrat', items: [care] }] },
    { slug: 'naocale-retro', img: 'sunglasses', name: 'Naočale Retro', cat: 'Dodaci', price: 59, badge: 'Novo', desc: 'Crveni okvir, UV400.',
      intro: 'Naočale s crvenim okvirom i staklima koja štite od UV zraka (UV400). Dolaze u tvrdoj kutiji.',
      facts: [['Zaštita', 'UV400'], ['Okvir', 'acetat'], ['Šifra', 'LN-6110']], sections: [{ title: 'Dostava i povrat', items: [care] }] },
  ],
  perks: ['Besplatna dostava iznad 100 KM', 'Povrat u roku od 14 dana', 'Plaćanje pouzećem'],
  about: { title: 'O nama', text: [
    'LANA je mala porodična radnja koja od 2015. bira obuću, torbe i dodatke koji traju više od jedne sezone.',
    'Svaki komad prije prodaje sami isprobamo. Ako vam nešto ne odgovara, vraćate ga u roku od 14 dana bez objašnjenja.',
  ] },
  shop: { add: 'Dodaj u korpu', added: 'Dodano u korpu', closed: 'Webshop je trenutno u pripremi i naručivanje još nije moguće. Hvala na strpljenju.', done: 'Narudžba je primljena. Dostava za 30-45 min.' },
  footer: '© 2026 LANA. Cijene su u KM, s PDV-om.',
}
