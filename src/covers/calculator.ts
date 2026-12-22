import type { Cover, Item } from '.'
import type { Block } from './types'
import { STUFF, addPdv, discount, eurToKm, fmt, kmToEur, loan, measure, type StuffKey } from './calcMath'

const text = (title: string, ...t: string[]): Block => ({ type: 'text', title, text: t })
const faq = (title: string, items: [string, string][]): Block => ({ type: 'faq', title, items })
const table = (title: string, head: string[], rows: string[][], note?: string): Block => ({ type: 'table', title, head, rows, note })
const how = (...items: string[]) => [{ title: 'Kako se računa', items, ordered: true }]

const items: Item[] = [
  {
    slug: 'km-u-eure', name: 'KM u eure i nazad', cat: 'Kalkulatori', calc: 'km', icon: 'puzzle',
    desc: 'Konvertibilne marke u eure i eure u marke po stalnom kursu.',
    intro: 'Kurs je kod nas određen unaprijed: jedan euro je 1,95583 konvertibilne marke i ne mijenja se iz dana u dan. Zato ovdje nema dnevnog kursa. Upišite iznos, izaberite smjer i rezultat se računa dok kucate. Mjenjačnice na šalteru računaju svoj kupovni i prodajni kurs, pa gotovina nikad ne ispadne baš ovako.',
    facts: [['Kurs', '1 EUR = 1,95583 KM'], ['Obrnuto', '1 KM = ' + fmt(kmToEur(1), 5) + ' EUR'], ['Zaokruživanje', 'na dvije decimale'], ['Kurs vrijedi od', '1. januara 1999.']],
    sections: how(
      'Eure pomnožite sa 1,95583 i dobijete marke.',
      'Marke podijelite sa 1,95583 i dobijete eure.',
      'Rezultat se zaokružuje na dvije decimale, to jest na feninge i centi.',
      'Banka ili mjenjačnica uzima svoju maržu, pa za gotovinu računajte da će biti nešto manje.',
    ),
    blocks: [
      table('Primjeri', ['Iznos', 'Eura u marke', 'Marki u eure'], [1, 5, 10, 20, 50, 100, 500, 1000].map((n) => [fmt(n, 0), fmt(eurToKm(n)), fmt(kmToEur(n))]),
        'Prva kolona je iznos, druga i treća pokazuju šta on vrijedi u drugoj valuti.'),
      faq('Pitanja', [
        ['Zašto je kurs tako čudan broj?', 'Marka je prvo bila vezana za njemačku marku, jedan prema jedan, a kad je uveden euro, preuzet je kurs po kojem je njemačka marka zamijenjena eurom. Otud 1,95583.'],
        ['Hoće li mi banka dati isti kurs?', 'Za bezgotovinske uplate često jeste ili je vrlo blizu. Za gotovinu i kartice u inostranstvu banke dodaju proviziju, pa pogledajte njihovu tabelu.'],
        ['Koliko decimala ima kurs?', 'Pet, 1,95583. Na računu se krajnji iznos zaokružuje na dvije.'],
      ]),
    ],
  },
  {
    slug: 'pdv', name: 'PDV 17 %', cat: 'Kalkulatori', calc: 'pdv', icon: 'puzzle',
    desc: 'Dodajte PDV na cijenu ili ga izdvojite iz iznosa sa računa.',
    intro: 'PDV u Bosni i Hercegovini je 17 posto na većinu robe i usluga. Kalkulator radi u oba smjera: ako imate cijenu bez poreza, dobijete cijenu sa porezom, a ako imate iznos sa računa, dobijete koliko od toga je PDV. Nama je ovo najčešće potrebno kad se fakture ne slažu s onim što piše na polici.',
    facts: [['Stopa', '17 %'], ['Cijena sa PDV-om', 'cijena bez PDV-a × 1,17'], ['Cijena bez PDV-a', 'iznos sa PDV-om ÷ 1,17'], ['Iznos PDV-a u računu', '17 od svakih 117 KM']],
    sections: how(
      'Za dodavanje: iznos bez PDV-a pomnožite sa 1,17. Razlika je PDV.',
      'Za izdvajanje: iznos sa PDV-om podijelite sa 1,17. Razlika je PDV.',
      'Nemojte iznos sa PDV-om množiti sa 0,17: to je porez računat na već uvećanu cijenu, pa ispadne previše.',
    ),
    blocks: [
      table('Primjeri', ['Bez PDV-a', 'PDV', 'Sa PDV-om'], [10, 25, 50, 100, 250, 1000].map((n) => { const r = addPdv(n); return [fmt(r.net), fmt(r.pdv), fmt(r.gross)] }),
        'Obrnut smjer čitajte zdesna nalijevo: ' + fmt(addPdv(100).gross) + ' KM sa PDV-om je ' + fmt(100) + ' KM bez njega.'),
      faq('Pitanja', [
        ['Zašto PDV nije 17 posto od iznosa na računu?', 'Zato što je 17 posto računato na cijenu bez poreza. Kad se već doda, porez je 17 od 117, to jest oko 14,5 posto iznosa na računu.'],
        ['Da li se zaokružuje po stavci ili na kraju?', 'Zavisi od načina na koji kasa ili program računa. Ovdje računamo jedan iznos, pa za račun sa više stavki može ispasti razlika od jednog fenika.'],
        ['Važi li 17 posto za sve?', 'Ne za baš sve, neke stvari su oslobođene ili imaju posebna pravila. Ako se radi o fakturi za firmu, pitajte knjigovođu.'],
      ]),
    ],
  },
  {
    slug: 'popust-i-postoci', name: 'Popust i postoci', cat: 'Kalkulatori', calc: 'popust', icon: 'puzzle',
    desc: 'Cijena poslije popusta, postotak od iznosa i koliko je posto jedno od drugog.',
    intro: 'Tri računa koja se najčešće traže uz postotke. Prvi je cijena sa popustom, drugi koliko je određeni postotak od nekog iznosa, a treći koliko posto jedan broj čini od drugog. Izaberite šta vam treba i upišite dva broja.',
    facts: [['Popust', 'cijena × (1 − postotak ÷ 100)'], ['Postotak od iznosa', 'iznos × postotak ÷ 100'], ['Udio', 'dio ÷ cjelina × 100'], ['Zaokruživanje', 'na dvije decimale']],
    sections: how(
      'Za popust: cijenu pomnožite sa postotkom i podijelite sa 100. To je ušteda. Oduzmite je od cijene.',
      'Za postotak od iznosa: iznos pomnožite postotkom i podijelite sa 100.',
      'Za udio: dio podijelite cjelinom i pomnožite sa 100.',
    ),
    blocks: [
      table('Primjeri sa popustom', ['Cijena', 'Popust', 'Ušteda', 'Za platiti'], ([[80, 10], [80, 25], [150, 20], [240, 30], [1200, 15], [49.9, 50]] as [number, number][]).map(([p, d]) => { const r = discount(p, d); return [fmt(p), fmt(d, 0) + ' %', fmt(r.saving), fmt(r.final)] })),
      faq('Pitanja', [
        ['Ako je popust 30 posto pa još 10 posto, je li to 40?', 'Nije. Drugi popust se računa na već sniženu cijenu. Na 100 KM prvo ostane 70, pa 10 posto od toga, i platite 63 KM. Ukupan popust je 37 posto.'],
        ['Cijena je skočila sa 50 na 60 KM. Koliko je to posto?', 'Dvadeset. Razlika je 10, a 10 od 50 je 20 posto. Obrnuto, sa 60 na 50 pad je manji, oko 16,7 posto, jer se računa od veće cijene.'],
        ['Može li popust biti preko 100 posto?', 'Ne. Pri 100 posto cijena je nula.'],
      ]),
    ],
  },
  {
    slug: 'kredit', name: 'Kredit i mjesečna rata', cat: 'Kalkulatori', calc: 'kredit', icon: 'puzzle',
    desc: 'Rata, ukupan iznos i kamata za kredit sa istom ratom svakog mjeseca.',
    intro: 'Upišite koliko posuđujete, godišnju kamatu iz ponude i na koliko mjeseci. Dobijete mjesečnu ratu, koliko ćete ukupno vratiti i koliko je od toga kamata. Ispod je tabela prvih šest mjeseci, da se vidi koliko od rate ide na kamatu, a koliko na glavnicu. Rata je ista svakog mjeseca.',
    facts: [['Vrsta', 'jednake mjesečne rate'], ['Kamata', 'nominalna, godišnja'], ['Rok', 'do 600 mjeseci'], ['Ne uračunava', 'naknadu za obradu, osiguranje i druge troškove']],
    sections: how(
      'Godišnju kamatu podijelite sa 12 i sa 100, to je mjesečna kamata.',
      'Rata = iznos × k ÷ (1 − (1 + k) na minus n), gdje je k mjesečna kamata, a n broj mjeseci.',
      'Svakog mjeseca prvo se plati kamata na ostatak duga, a ostatak rate smanjuje glavnicu.',
      'Ukupan iznos je rata puta broj mjeseci, a kamata je razlika u odnosu na posuđeni iznos.',
    ),
    blocks: [
      table('Primjeri', ['Iznos', 'Kamata', 'Rok', 'Rata', 'Kamata ukupno'], ([[5000, 5, 24], [10000, 6, 60], [15000, 7.5, 84], [20000, 4.5, 120], [3000, 0, 12]] as [number, number, number][]).map(([a, r, m]) => { const l = loan(a, r, m); return [fmt(a, 0), fmt(r, 1) + ' %', m + ' mj.', fmt(l.pay), fmt(l.interest)] }),
        'Primjeri su računati samo sa kamatom iz kolone, bez ikakvih troškova.'),
      faq('Pitanja', [
        ['Zašto rata na početku skoro sva ode na kamatu?', 'Zato što se kamata računa na cijeli preostali dug, a on je na početku najveći. Kako dug pada, kamata je sve manja, a veći dio rate smanjuje glavnicu.'],
        ['Je li ovo isto što i efektivna kamata?', 'Nije. Ovo je račun sa nominalnom kamatom. Efektivna je viša jer uključuje troškove, a o njoj pišemo u posebnom tekstu.'],
        ['Mogu li platiti ranije?', 'Možete, ali uslove određuje ugovor. Neke banke naplate naknadu za prijevremeno otplaćivanje, pa to pitajte prije potpisa.'],
      ]),
    ],
  },
  {
    slug: 'kuhinjske-mjere', name: 'Kuhinjske mjere', cat: 'Kalkulatori', calc: 'mjere', icon: 'puzzle',
    desc: 'Šolje, kašike i kašičice u grame i mililitre za pet najčešćih namirnica.',
    intro: 'Stari recepti kažu šolja brašna ili kašika ulja i pretpostavljaju da znate koliko je to. Ovdje je prevod u grame i mililitre za brašno, šećer, ulje, mlijeko i rižu. Brojke su okvirne: brašno iz vreće i prosijano nisu iste težine, a nikom šolja nije jednaka.',
    facts: [['Šolja', '250 ml'], ['Kašika', '15 ml'], ['Kašičica', '5 ml'], ['Brašno', '53 g u 100 ml'], ['Šećer', '85 g u 100 ml']],
    sections: how(
      'Mjeru pomnožite njenom zapreminom: šolja je 250 ml, kašika 15, kašičica 5.',
      'Zapreminu pomnožite težinom jednog mililitra te namirnice, na primjer brašno 0,53 g.',
      'Rezultat se zaokružuje na cijeli gram.',
    ),
    blocks: [
      table('Šta stane u jednu mjeru', ['Namirnica', 'Šolja', 'Kašika', 'Kašičica'], (Object.keys(STUFF) as StuffKey[]).map((s) => [STUFF[s].name, ...(['solja', 'kasika', 'kasicica'] as const).map((k) => fmt(measure(1, k, s).g, 0) + ' g')]),
        'Šolja od 250 ml je veća od obične šoljice za čaj, pa pazite koju vaš recept ima na umu.'),
      faq('Pitanja', [
        ['Zašto brašna stane manje nego šećera?', 'Brašno je lakše i prozračnije. Isti volumen šećera ima gotovo dvostruko veću težinu.'],
        ['Je li kašika sa brijegom ista kao ravna?', 'Nije. Kašika sa brijegom drži otprilike dvostruko više. Ovdje računamo ravnu.'],
        ['Mogu li vjerovati ovoj tabeli za kolače?', 'Za kolače je bolja vaga, jer se oni vole zamjeriti. Za čorbu, palačinke i kuhanu rižu mjere su sasvim dovoljne.'],
      ]),
    ],
  },
  {
    slug: 'kako-se-racuna-pdv', name: 'Kako se računa PDV', cat: 'Objašnjenja', icon: 'puzzle', by: 'Admir K.', date: '9. 3. 2026.',
    desc: 'Zašto 117 podijeljeno sa 1,17 daje 100, a ne 117 minus 17 posto.',
    intro: 'PDV se na računu vidi kao jedan red, a računa se na dva načina, zavisno od toga polazite li od cijene bez poreza ili sa porezom. Većina grešaka dolazi od miješanja ta dva načina.',
    facts: [['Stopa', '17 %'], ['Uvedeno', '2006.']],
    sections: [{ title: 'Dva smjera', ordered: false, items: [
      'Od cijene bez poreza: pomnožite sa 1,17. Cijena 100 KM postane 117 KM.',
      'Od cijene sa porezom: podijelite sa 1,17. Cijena 117 KM je 100 KM bez PDV-a.',
      'PDV u cijeni od 117 KM je 17 KM, ali kad pokušate izračunati 17 posto od 117, dobijete 19,89 KM. To je pogrešno, jer 17 posto se odnosi na 100, ne na 117.',
    ] }],
    blocks: [
      text('Primjer sa police', 'Stolica košta 58,50 KM sa PDV-om. Cijena bez PDV-a je 58,50 podijeljeno sa 1,17, dakle 50 KM, a PDV je 8,50 KM. Kad kupac firma traži račun, u fakturi se te dvije brojke pišu odvojeno.', 'Stopa je ista za većinu robe i ne mijenja se od općine do općine ni od entiteta do entiteta. PDV je u cijeloj zemlji jedinstven od 2006.'),
    ],
  },
  {
    slug: 'efektivna-kamatna-stopa', name: 'Šta je efektivna kamatna stopa', cat: 'Objašnjenja', icon: 'puzzle', by: 'Selma D.', date: '2. 12. 2025.',
    desc: 'Zašto kredit od 6 posto kamate košta više od 6 posto godišnje.',
    intro: 'Na ponudi banke obično stoje dvije kamate. Nominalna je ona iz razgovora na šalteru, a efektivna je ona koja se računa kad se dodaju svi troškovi. Za poređenje dvije ponude gleda se ova druga.',
    facts: [['Nominalna', 'samo kamata'], ['Efektivna', 'kamata i troškovi']],
    sections: [{ title: 'Šta ulazi u račun', ordered: false, items: [
      'Naknada za obradu kredita, koja se često plati odmah.',
      'Osiguranje, ako ga banka traži kao uslov.',
      'Vođenje računa ili paketa, ako je vezano za kredit.',
      'Sama kamata, onako kako se obračunava kroz otplatu.',
    ] }],
    blocks: [
      text('Prosta slika', 'Zamislite da posudite 10.000 KM po šest posto, a banka odmah zadrži 200 KM na ime obrade. U ruke dobijete 9.800, a vraćate kao da ste dobili 10.000. Vi plaćate više nego što piše uz kamatu, i efektivna kamatna stopa pokazuje koliko više.', 'Efektivna je uvijek jednaka nominalnoj ili veća od nje. Što su veći troškovi i što je kraći rok, to je razlika veća, jer se isti troškovi raspoređuju na manje mjeseci.'),
      faq('Kako je koristiti', [
        ['Koju brojku porediti kad uzimam kredit?', 'Efektivnu. Banke je obično navode u ponudi, i na njoj se vidi stvarna cijena. Dvije banke sa istom nominalnom kamatom mogu imati dosta različitu efektivnu.'],
        ['Zašto kalkulator ovdje ne računa efektivnu?', 'Jer za nju treba znati sve troškove iz konkretne ponude. Ovaj kalkulator pokazuje ratu na osnovu nominalne kamate, a ostalo pročitajte iz ugovora.'],
      ]),
    ],
  },
  {
    slug: 'zasto-je-km-vezana-za-euro', name: 'Zašto je KM vezana za euro', cat: 'Objašnjenja', icon: 'puzzle', by: 'Admir K.', date: '18. 9. 2025.',
    desc: 'Kratko o valutnom odboru i kursu 1,95583.',
    intro: 'Konvertibilna marka nije kao valute koje rastu i padaju iz dana u dan. Kurs prema euru je isti već više od dvadeset godina, a razlog je način na koji je naša centralna banka uređena.',
    facts: [['Kurs', '1 EUR = 1,95583 KM'], ['Uređenje', 'valutni odbor'], ['Centralna banka', 'osnovana 1997.']],
    sections: [{ title: 'Kako to radi', ordered: false, items: [
      'Centralna banka BiH štampa i izdaje marke samo koliko ima stranih sredstava kojima ih može pokriti.',
      'Zbog toga može svakome zamijeniti marke za eure po stalnom kursu.',
      'Ne može sama odlučiti da štampa više novca, pa kurs ostaje stalan.',
    ] }],
    blocks: [
      text('Kratak historijat', 'Marka je uvedena 1998. i bila je vezana za njemačku marku, jedan prema jedan. Kad je 1999. uveden euro, kurs je preračunat po stopi po kojoj je njemačka marka zamijenjena, pa je ostalo 1,95583.', 'Iz toga slijedi i nedostatak: država ne može sama mijenjati kurs da bi pomogla izvozu. Uz to, kamate i cijene više zavise od evrozone nego od domaćih odluka. Zato se o ovom uređenju povremeno raspravlja, ali se već godinama ne mijenja.'),
      faq('Za svakodnevnu upotrebu', [
        ['Mogu li računati da će kurs ostati isti?', 'Za cijene u prodavnici i planiranje do kraja godine, da. Ako se jednog dana nešto promijeni, to će biti javna odluka, ne iznenađenje preko noći.'],
        ['Zašto u mjenjačnici kurs ipak nije 1,95583?', 'Mjenjačnica kupuje jeftinije, a prodaje skuplje. Ta razlika je njena zarada.'],
      ]),
    ],
  },
  {
    slug: 'kako-radi-popust', name: 'Kako radi popust i zašto 30 + 10 nije 40', cat: 'Objašnjenja', icon: 'puzzle', by: 'Selma D.', date: '3. 6. 2025.',
    desc: 'Tri zamke sa postocima koje se vide svake sezone sniženja.',
    intro: 'Kad se u izlogu pojave dva popusta, prvi instinkt je da ih saberemo. Račun ne ide tako, i razlika na većim iznosima je vidljiva.',
    facts: [['Zamka 1', 'dva popusta se ne sabiraju'], ['Zamka 2', 'postotak raste i pada različito']],
    sections: [{ title: 'Tri primjera', ordered: false, items: [
      'Jakna košta 200 KM. Popust 30 posto je 140 KM. Još 10 posto na to je 126 KM. Ukupan popust je 37 posto, ne 40.',
      'Cijena je narasla za 25 posto sa 80 na 100 KM. Da se vrati na 80, mora pasti 20 posto, ne 25.',
      'Popust kaže do 50 posto. To znači da je samo na pojedinim artiklima toliko, a na većini je manje.',
    ] }],
    blocks: [
      text('Jednostavno pravilo', 'Svaki popust računa se na cijenu koja je trenutno na etiketi. Ako postoji drugi popust, on dolazi poslije prvog, a ne zajedno s njim. Kad ste u nedoumici, uzmite kalkulator iznad i izračunajte svaki korak posebno.'),
    ],
  },
  {
    slug: 'sta-je-kasika-u-kuhinji', name: 'Šta je kašika, a šta šolja', cat: 'Objašnjenja', icon: 'puzzle', by: 'Admir K.', date: '14. 1. 2025.',
    desc: 'Zašto isti recept kod tetke i u knjizi ne ispadne isti.',
    intro: 'Šolja iz stare knjige recepata i šolja iz vašeg ormarića nisu iste veličine. Isto vrijedi za kašiku, a kod kašičice nije bolje. Pogledajmo odakle razlike dolaze.',
    facts: [['Šolja ovdje', '250 ml'], ['Kašika ovdje', '15 ml'], ['Kašičica ovdje', '5 ml']],
    sections: [{ title: 'Odakle razlike', ordered: false, items: [
      'Šolja za kafu drži oko 100 ml, šolja za čaj 200 do 300 ml.',
      'Kašika za juhu je veća od kašike za kafu, a recepti rijetko kažu koju misle.',
      'Brašno se nabija ili sipa, i u istoj šolji bude jedna četvrtina razlike.',
    ] }],
    blocks: [
      text('Naš dogovor', 'Za kalkulator smo uzeli mjere koje se danas najčešće koriste: šolja od 250 ml, kašika od 15 ml, kašičica od 5 ml. Ako recept dolazi od nane i piše šolja, probajte sa vlastitom, pa prilagodite. Nama je jednom pogačica ispala dobra tek na treći put.', 'Kad je potrebna tačnost, kupite kuhinjsku vagu. Košta nekoliko maraka i riješi sva ova pitanja.'),
    ],
  },
]

export const calculator: Cover = {
  id: 'calculator', path: 'kalkulator', title: 'Računaj – svakodnevni kalkulatori', brand: 'Računaj', tagline: 'Kalkulatori za svakodnevne račune',
  shell: 'tool', mark: ['R', '#1f6f5c', '#fff'],
  cats: ['Kalkulatori', 'Objašnjenja'], unit: ['stranica', 'stranice', 'stranica'],
  hero: { slug: 'km-u-eure', title: 'Marke u eure i eure u marke', text: 'Kurs je stalan, 1,95583, pa dovoljno je upisati iznos.', cta: 'Izračunaj' },
  section: 'Sve stranice', search: 'Traži kalkulator ili objašnjenje…',
  items,
  home: [
    { type: 'facts', title: 'Brojke koje se ne mijenjaju', rows: [['1 euro', '1,95583 KM'], ['PDV', '17 %'], ['Šolja', '250 ml'], ['Kašika', '15 ml']] },
    text('Kako koristimo brojeve', 'Sve se računa u vašem pregledniku, na vašem telefonu ili računaru. Možete pisati sa zarezom ili sa tačkom, razmaci ne smetaju. Rezultate prikazujemo kako se kod nas piše, na primjer 1.234,56.'),
  ],
  pages: [
    { slug: 'napomena-o-racunima', title: 'Napomena o računima', blocks: [
      text('Šta ovdje dobijete', 'Kalkulatori daju okvirnu računicu. Banke, prodavnice i knjigovođe mogu zaokruživati drugačije ili imati dodatne troškove koje ovdje ne poznajemo.', 'Prije potpisa ugovora ili kupovine veće stvari provjerite iznos sa onim koji vam daju na šalteru.'),
    ] },
    { slug: 'privatnost-i-kolacici', title: 'Privatnost i kolačići', blocks: [
      text('Šta pamtimo', 'Brojke koje upišete ostaju u vašem pregledniku i ne šaljemo ih nikome. Ne tražimo nalog i ne pravimo profil posjetioca.'),
    ] },
  ],
  catText: {
    Kalkulatori: 'Pet kalkulatora za račune koji se pojave u kući: marke i euro, PDV, popusti, kredit i kuhinjske mjere. Za svaki je napisano kako se računa, uz tabelu primjera i nekoliko pitanja koja nam stalno stižu.',
    Objašnjenja: 'Kratki tekstovi o onome što stoji iza brojki: PDV, kamate, kurs i popusti. Pišemo ih jednostavno, onako kako bismo ih objasnili komšiji preko ograde.',
  },
  about: { title: 'O nama', text: [
    'Računaj je mala stranica s kalkulatorima za svakodnevne račune: marke u eure, PDV, popust, kredit i kuhinjske mjere. Bez prijave i bez reklama, samo upišete broj i dobijete odgovor.',
    'Počelo je tako što nam je rođak stalno slao poruke pitanjem koliko je 117 KM bez PDV-a. Prvo smo mu napravili tabelicu, zatim jednu stranicu, a poslije su se javili i drugi sa svojim računima.',
    'Svaki kalkulator ima opis kako se računa, jer smatramo da je bolje znati odakle broj dolazi nego mu slijepo vjerovati. Uz to dodajemo i primjere, pa možete provjeriti da li se slažemo s vama.',
    'Nismo banka ni knjigovodstvo. Brojke su okvirne, a konačni iznos uvijek je onaj koji piše u ugovoru ili na računu.',
  ] },
  footer: '© 2026 Računaj. Sva prava zadržana.',
}
