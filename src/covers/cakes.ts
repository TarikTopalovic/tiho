import type { Cover, Item } from '.'
import type { Block } from './types'

const text = (title: string, ...p: string[]): Block => ({ type: 'text', title, text: p })
const faq = (title: string, items: [string, string][]): Block => ({ type: 'faq', title, items })
const table = (title: string, head: string[], rows: string[][], note?: string): Block => ({ type: 'table', title, head, rows, note })

const kg = (p: number) => ({ label: 'Veličina', values: [{ name: '1 kg' }, { name: '1,5 kg', add: p / 2 }, { name: '2 kg', add: p }, { name: '3 kg', add: p * 2 }] })
const fact = (price: string, order: string, allergens: string, keeps: string): [string, string][] => [['Cijena', price], ['Narudžba', order], ['Alergeni', allergens], ['Čuva se', keeps]]

const items: Item[] = [
  {
    slug: 'cokoladna-torta', img: 'cakes-cokolada', name: 'Čokoladna torta', cat: 'Torte', price: 28, desc: 'Čokoladni biskvit i ganache. Cijena je za 1 kg.',
    options: kg(28),
    facts: fact('28 KM po kg', 'najmanje 3 dana ranije', 'gluten, jaja, mlijeko', '3 dana u hladnjaku'),
    intro: 'Tri korica čokoladnog biskvita, krem od mliječne čokolade i preliv od tamne. Ovo je torta koju najviše naručuju za rođendane odraslih i za slavlja kad nije poznato šta ko voli. Nije jako slatka, a krem se ne topi čim izađe iz hladnjaka.',
    sections: [
      { title: 'Sastojci', items: ['brašno, šećer, jaja, kakao', 'mlijeko i maslac', 'mliječna čokolada za krem', 'tamna čokolada, 55 posto, za preliv'] },
      { title: 'Veličine', items: ['1 kg: 8 do 10 komada', '2 kg: 16 do 20 komada', '3 kg: dva sprata, 30 komada'], ordered: false },
    ],
    blocks: [
      text('Kako je pravim',
        'Biskvit pečem dan prije i ostavim da prenoći, jer svjež ne podnosi krem. Kora se sjedini s kremom tek kad se potpuno ohladi, a poslije toga torta ide u hladnjak na najmanje šest sati. Zbog toga je ne možemo napraviti za isti dan.',
        'Preliv od tamne čokolade ostavlja se da se stegne, ali ne do kraja. Kad se torta reže, nož je bolje malo zagrijati u vrućoj vodi, pa komad izlazi ravan.'),
      table('Veličine i cijene', ['Težina', 'Cijena', 'Komada'], [['1 kg', '28 KM', '8–10'], ['1,5 kg', '42 KM', '12–15'], ['2 kg', '56 KM', '16–20'], ['3 kg', '84 KM', '30']], 'Natpis i svijeće: natpis čokoladom 3 KM, svijeće nosite sami.'),
      faq('Pitanja', [
        ['Može li manje slatka?', 'Može. Recite pri narudžbi, krem pravim s manje šećera, a biskvit ostaje isti.'],
        ['Može li bez glutena?', 'Ne mogu garantovati. Kuhinja je ista za sve, a u njoj se stalno koristi brašno.'],
      ]),
    ],
    tip: 'Izvadite je iz hladnjaka pola sata prije posluživanja. Krem je tada mekan, a ne tvrd.',
  },
  {
    slug: 'vocna-torta', img: 'cakes-voce', name: 'Voćna torta', cat: 'Torte', price: 26, desc: 'Biskvit, krem od sira i sezonsko voće. Cijena je za 1 kg.',
    options: kg(26),
    facts: fact('26 KM po kg', 'najmanje 3 dana ranije', 'gluten, jaja, mlijeko', '2 dana u hladnjaku'),
    intro: 'Svijetli biskvit, krem od mascarponea i svježeg sira, i voće koje je u sezoni. Zimi je to jabuka i kruška u karamelu, u proljeće jagode, ljeti maline i breskve. Voće ne kupujem iz uvoza, pa torta u februaru izgleda drugačije nego u junu.',
    sections: [
      { title: 'Voće po sezonu', items: ['proljeće: jagode, od aprila do juna', 'ljeto: maline, borovnice, breskve', 'jesen: grožđe, šljive, kruške', 'zima: jabuke u karamelu, mandarine'] },
    ],
    blocks: [
      text('Zašto sezonsko',
        'Voće iz uvoza ima isti ukus tokom cijele godine, a to znači nikakav. Kad kažete da hoćete jagode u januaru, ja vam to ne mogu napraviti pošteno. Ponudit ću jabuku ili mandarinu, i torta će izgledati lijepo, a imat će ukus.',
        'Za veća slavlja u ljeto radim i tortu s više vrsta voća na jednoj površini. Sloj želea odozgo drži voće na mjestu pa se komad lijepo reže.'),
      faq('Pitanja', [
        ['Može li kombinacija voća po izboru?', 'Može dok je u sezoni. Napišite šta volite, a ja javim šta je moguće.'],
        ['Koliko izdrži?', 'Dva dana u hladnjaku. Nakon toga voće pusti sok i biskvit omekša previše.'],
      ]),
    ],
    tip: 'Voćne torte se ne vozaju daleko. Ako idete autom više od pola sata, ponesite hladnu torbu.',
  },
  {
    slug: 'sacher-torta', img: 'cakes-sacher', name: 'Sacher torta', cat: 'Torte', price: 30, desc: 'Čokoladni biskvit, marmelada od kajsije, glazura. Cijena je za 1 kg.',
    options: kg(30),
    facts: fact('30 KM po kg', 'najmanje 4 dana ranije', 'gluten, jaja, mlijeko, tragovi orašastih plodova', '5 dana u hladnjaku'),
    intro: 'Gust čokoladni biskvit, tanak sloj marmelade od kajsije i glazura od čokolade koja se stegne u tvrdu koru. Za razliku od većine drugih torti, ova je bolja nakon dva dana nego prvi dan. Zato je pečem uvijek unaprijed, za rođendane i za Bajram, kad se slatko služi uz kahvu.',
    sections: [
      { title: 'Šta ulazi', items: ['tamna čokolada, jaja, maslac', 'brašno i malo šećera u prahu', 'marmelada od kajsije, domaća', 'glazura od tamne čokolade'] },
    ],
    blocks: [
      text('O recepturi',
        'Pravim je po bečkoj recepturi, ali s manje šećera. Original je suh i služi se uz šlag, a ja biskvit pečem tako da ostane vlažniji, pa šlag nije neophodan. Marmeladu za tortu skuhamo u ljeto od kajsija s pijace, i držim u tegli cijelu godinu.',
        'Glazura mora da se nanese kad se biskvit potpuno ohladi, inače se skuplja. Zato torta traje nešto duže od ostalih, a ja najavljujem četiri dana.'),
      table('Cijene', ['Težina', 'Cijena', 'Komada'], [['1 kg', '30 KM', '8–10'], ['1,5 kg', '45 KM', '12–15'], ['2 kg', '60 KM', '16–20']]),
    ],
    tip: 'Služite je uz kafu, bez ičega. Ako volite šlag, neka bude sa strane.',
  },
  {
    slug: 'torta-s-orasima', img: 'cakes-orasi', name: 'Torta s orasima', cat: 'Torte', price: 27, desc: 'Orahov biskvit i krem od vanilije. Cijena je za 1 kg.',
    options: kg(27),
    facts: fact('27 KM po kg', 'najmanje 3 dana ranije', 'gluten, jaja, mlijeko, orasi', '4 dana u hladnjaku'),
    intro: 'Mljeveni orasi umjesto brašna u biskvitu, krem od vanilije i čokoladni preliv s polovinama oraha. Torta je gusta i brzo siti, pa komadi mogu biti manji nego kod drugih. Za kuću od osam osoba dovoljna je tortica od 1 kg.',
    sections: [
      { title: 'Šta ulazi', items: ['mljeveni orasi, 250 g po kg torte', 'jaja i šećer', 'krem od vanilije i maslaca', 'čokoladni preliv, orasi za ukras'] },
    ],
    blocks: [
      text('Orasi',
        'Orahe kupujem od jedne porodice iz Bužima, u jesen, u vrećama od 10 kg. Čuvam ih u zamrzivaču i mljevem tek kad ih trebam, jer mljeveni brzo užegnu. Ako vam je ukus torte malo gorak, nije do mene, nego do koštice, pa neke godine bude više, neke manje.',
        'Orasi su alergen. Ako u kući imate nekoga ko ih ne smije jesti, recite mi, pa ću napraviti verziju s keksom umjesto oraha, ali to nije ista torta.'),
      faq('Pitanja', [
        ['Mogu li uz bademe?', 'Mogu, ali cijena je veća za 2 KM po kg. Bademi su skuplji od oraha.'],
        ['Može li bez čokoladnog preliva?', 'Može, s bijelom glazurom. Napišite pri narudžbi.'],
      ]),
    ],
  },
  {
    slug: 'rafaelo-torta', img: 'cakes-rafaelo', name: 'Rafaelo torta', cat: 'Torte', price: 29, desc: 'Biskvit, krem od kokosa i bijele čokolade. Cijena je za 1 kg.',
    options: kg(29),
    facts: fact('29 KM po kg', 'najmanje 3 dana ranije', 'gluten, jaja, mlijeko, kokos, badem', '4 dana u hladnjaku'),
    intro: 'Bijeli krem od kokosa, bijele čokolade i mascarponea, biskvit s malo badema, a odozgo kokosovo brašno. Torta je lagana i hladna, pa je najviše naručuju za ljeto, za krštenja i za rođendane kad je napolju preko trideset stepeni.',
    sections: [
      { title: 'Šta ulazi', items: ['kokosovo brašno i kokosov krem', 'bijela čokolada, mascarpone', 'mljeveni bademi u biskvitu', 'kuglice kokosa za ukras'] },
    ],
    blocks: [
      text('Kokos i vrućina',
        'Krem sa kokosom se brzo omekša, pa je torta jedina koju ne ostavljam vani na stolu duže od sat vremena. Ako je slavlje u bašti, ponesite je u hladnoj torbi, a komad po komad vadite iz nje. Krem koji se otopi ne vraća se u staro stanje.',
        'Ime joj je iz poznate bombone, ali bombone u torti nema. Ukus kokosa i badema dolazi od pravih sastojaka, ne od kupljenih kuglica.'),
      table('Veličine', ['Težina', 'Cijena', 'Komada'], [['1 kg', '29 KM', '8–10'], ['2 kg', '58 KM', '16–20'], ['3 kg', '87 KM', '30']]),
    ],
    tip: 'Ako slavite u bašti, nosite je u hladnjaku do posljednjeg trenutka.',
  },
  {
    slug: 'djecija-rodjendanska-torta', img: 'cakes-djecija', name: 'Dječija rođendanska torta', cat: 'Za rođendane', price: 30, desc: 'Biskvit, krem od vanilije, ukras po želji. Cijena je za 1 kg.',
    options: kg(30),
    facts: fact('30 KM po kg, ukras 10–25 KM', 'najmanje 5 dana ranije', 'gluten, jaja, mlijeko, soja', '2 dana u hladnjaku'),
    intro: 'Dječije torte pravim s kremom od vanilije i mekim biskvitom, bez jakih ukusa. Ukras je šećerna masa, figurica ili slika po izboru, a cijenu određuje težina ukrasa. Najčešće se naručuje auto, lopta, princeza ili životinja, a uvijek mi je draže kad dijete samo nacrta šta hoće.',
    sections: [
      { title: 'Šta treba reći pri narudžbi', items: ['koliko dijete ima godina i ime', 'koliko djece i odraslih dolazi', 'šta dijete voli: auto, životinju, junaka iz crtića', 'da li neko ima alergiju na orahe ili jaja'] },
    ],
    blocks: [
      table('Ukras', ['Vrsta', 'Cijena', 'Napomena'], [['Natpis i svijeće', '3 KM', 'svijeće nosite sami'], ['Jedna figurica od šećerne mase', '10 KM', 'po slici'], ['Dvije do tri figurice', '20 KM', 'po slici'], ['Cijela scena', '25 KM', 'dogovor oko izgleda']], 'Likove iz crtanih filmova ne radim po licenci, nego u svom stilu.'),
      text('Torta za 8 djece',
        'Za osam djece računajte oko 1,5 kg, a ako dolaze i roditelji, 2 kg. Djeca jedu manje nego što mislimo, a odrasli uzimaju dva komada. Ako ostane, torta se može čuvati još jedan dan u hladnjaku, a poslije toga je bolje ne jesti.',
        'Naručuje se najmanje pet dana ranije jer ukrase pravim ručno, a šećerna masa treba da se osuši. Za složeniji ukras, sedam dana.'),
      faq('Pitanja', [
        ['Mogu li doći po fotografiju?', 'Možete donijeti crtež ili sliku. Ne radim od slike s interneta bez prilagođavanja, jer nikad nije isto.'],
        ['Radite li bez šećerne mase?', 'Radim. Ukras je tada sa šlagom i voćem, a to je jeftinije.'],
      ]),
    ],
    tip: 'Preuzmite je sat prije proslave i držite na hladnom. Šećerna masa na toploj sobi počne omekšavati.',
  },
  {
    slug: 'mafini-za-rodjendan', img: 'cakes-mafini', name: 'Mafini za rođendan', cat: 'Za rođendane', price: 2, desc: 'Mafini sa kremom, najmanje 12 komada. Cijena je po komadu.',
    facts: fact('2 KM po komadu', 'najmanje 3 dana ranije, od 12 komada', 'gluten, jaja, mlijeko', '2 dana u hladnjaku'),
    intro: 'Mafini sa kremom od maslaca i ukrasom, u kutiji od 12 komada. Dobri su za školu, vrtić i rođendane gdje se ne želi rezati torta. Svaki komad je pojedinačan pa nema svađe oko veličine.',
    sections: [
      { title: 'Okusi', items: ['vanilija sa krem sirom', 'čokolada', 'kokos', 'jagoda, u sezoni'] },
    ],
    blocks: [
      table('Pakovanje', ['Komada', 'Cijena'], [['12', '24 KM'], ['24', '48 KM'], ['36', '72 KM']], 'Kutija je uračunata u cijenu.'),
      text('Za vrtić i školu',
        'Mnogi vrtići ne dozvoljavaju slatkiše s orasima i kikirikijem, a ja mafine tako i pravim. Prije nego što naručite, pitajte učiteljicu ili tetu za pravila. Ako treba, napišem sastojke na kartici.',
        'Mafini se ne drže vani duže od dva sata. Preuzimate ih sat vremena prije događaja.'),
    ],
  },
  {
    slug: 'tufahije', img: 'cakes-tufahije', name: 'Tufahije', cat: 'Kolači', price: 2.5, desc: 'Jabuke punjene orasima, šlag. Cijena je po komadu.',
    facts: [['Cijena', '2,50 KM po komadu'], ['Narudžba', 'najmanje 2 dana ranije, od 6 komada'], ['Alergeni', 'orasi, mlijeko'], ['Čuva se', '2 dana u hladnjaku']],
    intro: 'Jabuke se oljušte i skuhaju u šećernom sirupu, napune se mljevenim orasima, a odozgo ide šlag. Tufahije su dio bosanske trpeze još od osmanskog doba, a kod nas se prave u jesen kad stignu prve zimske jabuke. Ostalo vrijeme radim i s kruškama.',
    sections: [
      { title: 'Šta ulazi', items: ['čvrste zimske jabuke, ne mekane', 'šećer, limun, malo ruma', 'mljeveni orasi i šećer za nadjev', 'šlag od slatke pavlake'] },
    ],
    blocks: [
      text('Jabuke',
        'Za tufahije treba čvrsta jabuka koja se ne raspadne u sirupu. Mekana, ona koja je dobra za jelo, kuha se do kaše. Ja uzimam idared ili zlatni delišes, a u jesen i jabuku s našeg Grmeča. Jabuka se kuha samo toliko da omekša, a sirup se preostao gusti i lije preko.',
        'Šlag ide sa strane, u posebnoj posudi, jer bi se do posluživanja otopio. Stavite ga tek pred goste.'),
      faq('Pitanja', [
        ['Služe li se tople ili hladne?', 'Hladne. Izvadite ih iz hladnjaka sat prije, ali ne duže.'],
        ['Mogu li bez ruma?', 'Mogu. Rum je tek kap u sirupu, ali ću ga izostaviti ako treba.'],
        ['Koliko komada za deset osoba?', 'Dvanaest, jer neko uzme dva.'],
      ]),
    ],
  },
  {
    slug: 'baklava-na-tepsiju', img: 'cakes-baklava', name: 'Baklava na tepsiju', cat: 'Kolači', price: 30, desc: 'Domaća baklava s orasima, cijela tepsija.',
    options: { label: 'Tepsija', values: [{ name: '25 × 35 cm, oko 30 komada' }, { name: '30 × 40 cm, oko 40 komada', add: 10 }, { name: '35 × 45 cm, oko 56 komada', add: 20 }] },
    facts: [['Cijena', 'od 30 KM po tepsiji'], ['Narudžba', 'najmanje 3 dana ranije'], ['Alergeni', 'gluten, orasi, mlijeko'], ['Čuva se', '7 dana, na sobnoj temperaturi']],
    intro: 'Baklavu radim za Bajram, svadbe, dženaze i jednostavno kad se skupi porodica. Kore razvlačim sama, dan prije, a filovanje je od mljevenih oraha, sa malo šećera i cimeta. Prelijevam je hladnim sirupom na toplu baklavu, kako me je učila svekrva.',
    sections: [
      { title: 'Šta ulazi', items: ['kore od brašna, jaja i vode, razvučene ručno', 'orasi, mljeveni krupno', 'maslac i malo ulja', 'sirup od šećera, vode i limuna'] },
    ],
    blocks: [
      table('Veličine', ['Tepsija', 'Komada', 'Cijena'], [['25 × 35 cm', 'oko 30', '30 KM'], ['30 × 40 cm', 'oko 40', '40 KM'], ['35 × 45 cm', 'oko 56', '50 KM']], 'Tepsija se vraća, ili platite posudu od aluminija, 3 KM.'),
      text('Sirup',
        'Najčešća greška kod baklave je vruć sirup na vruću baklavu. Tad se kore razmoče i baklava ne hrskavi. Ja prelijem hladnim sirupom odmah kad izvadim iz pećnice, i ostavljam da odstoji preko noći. Zato se može naručiti samo uz dva dana najave.',
        'Orahe mljevem krupno, da se osjete. Ako volite sitnije, recite pri narudžbi.'),
      faq('Pitanja', [
        ['Koliko traje?', 'Do sedam dana u hladnoj prostoriji, pokrivena. U hladnjak je ne stavljajte, jer očvrsne.'],
        ['Može li posna?', 'Može, s uljem umjesto maslaca. Ukus je malo drugačiji, a baklava suhlja.'],
      ]),
    ],
    tip: 'Rezati je treba prije posluživanja, a ne na hladno. Nož se zagrije u vrućoj vodi pa kore ne pucaju.',
  },
  {
    slug: 'kolaci-na-komad', img: 'cakes-komad', name: 'Kolači na komad', cat: 'Kolači', price: 1.5, desc: 'Šnite, kocke i kolutići, najmanje 12 komada. Cijena je po komadu.',
    facts: [['Cijena', '1,50 KM po komadu'], ['Narudžba', 'najmanje 2 dana ranije, od 12 komada'], ['Alergeni', 'gluten, jaja, mlijeko, orasi'], ['Čuva se', '3 dana u hladnjaku']],
    intro: 'Za one koji ne žele cijelu tortu: šnite sa čokoladom, kocke s orasima, kolutići s džemom. Prave se u tepsiji, režu se na komade i slažu u kutiju od 12, 24 ili 36. Dobri su za sastanke, za dženaze, za posjete i za kolače koji se dijele u kancelariji.',
    sections: [
      { title: 'Šta nudimo', items: ['boem šnita, sa čokoladom i kremom', 'kocke s orasima i vanilijom', 'kolutići s marmeladom', 'orasnice, u sezoni praznika'] },
    ],
    blocks: [
      text('Šta je u kutiji',
        'Pri narudžbi kažete koliko komada hoćete, a ja složim mješavinu: obično po trećinu svakog od tri kolača, ili sve isto, ako tako želite. Kolače režem tog jutra, pa su svježi.',
        'Boem šnita je najpopularnija i najbrže nestaje. Ako ste u gužvi, naručite sa dva dana najave. Za sve ostalo dovoljna su dva dana.'),
      table('Pakovanje', ['Komada', 'Cijena'], [['12', '18 KM'], ['24', '36 KM'], ['36', '54 KM']]),
    ],
  },
  {
    slug: 'posni-kolaci', img: 'cakes-posni', name: 'Posni kolači', cat: 'Posno', price: 1.2, desc: 'Kocke s jabukom i orasima, bez jaja i mlijeka. Cijena je po komadu.',
    facts: [['Cijena', '1,20 KM po komadu'], ['Narudžba', 'najmanje 2 dana ranije, od 12 komada'], ['Alergeni', 'gluten, orasi'], ['Čuva se', '4 dana, na hladnom']],
    intro: 'Kocke s jabukom, orasima i cimetom, bez jaja, mlijeka i maslaca. Pravim ih za one koji poste, za Božić i za Uskrs, ali ih jedu i oni kojima mlijeko ne prija. Umjesto jaja koristim razmućenu jabuku i malo sode.',
    sections: [
      { title: 'Šta ulazi', items: ['brašno, šećer, ulje', 'jabuka, rendana', 'orasi, mljeveni krupno', 'cimet, soda bikarbona'] },
    ],
    blocks: [
      text('Šta znači posno',
        'Posno je za nas bez jaja, mlijeka, maslaca i meda. Kad kažem da je kolač posan, mislim na sve četiri stvari. Ako vi poštujete neki stroži post, javite šta ne jedete pa ću provjeriti sastojke prije pečenja.',
        'Kolače pravim u posebnim posudama, ali kuhinja je ista za sve. Ako je neko u kući alergičan, ne mogu to garantovati.'),
      table('Pakovanje', ['Komada', 'Cijena'], [['12', '14 KM'], ['24', '29 KM'], ['36', '43 KM']]),
    ],
  },
  {
    slug: 'posna-jabukovaca', img: 'cakes-jabukovaca', name: 'Posna jabukovača', cat: 'Posno', price: 18, desc: 'Okrugla pita od jabuka, bez jaja i mlijeka. Cijena je za cijelu pitu.',
    facts: [['Cijena', '18 KM po tepsiji'], ['Veličina', 'okrugla, 26 cm'], ['Narudžba', 'najmanje 2 dana ranije'], ['Alergeni', 'gluten']],
    intro: 'Okrugla jabukovača od tankog tijesta, u kojem su kriške jabuka složene u krug. Tijesto je od ulja i vode, kao za posni hljeb, pa je lagano i brzo se jede. Jabuke su iz kvarta, od jedne gospođe koja ih prodaje na pijaci.',
    sections: [
      { title: 'Šta ulazi', items: ['brašno, ulje, voda, prašak za pecivo', 'jabuke, tanko narezane', 'šećer i cimet', 'marmelada od kajsije za premaz'] },
    ],
    blocks: [
      text('Pečenje',
        'Jabukovača se peče polako, na 180 stepeni, oko pedeset minuta. Kad izađe iz pećnice, premažem je toplom marmeladom, pa joj korica dobije sjaj.',
        'Dobra je i topla i hladna. Ja je jedem hladnu, sutradan, uz kafu.'),
      faq('Pitanja', [
        ['Može li veća?', 'Može. Dvije jabukovače su 36 KM. Peku se jedna po jedna, pa računajte dodatni dan.'],
        ['Koliko komada?', 'Osam do deset.'],
      ]),
    ],
  },
]

const home: Block[] = [
  table('Koliko ranije naručiti', ['Šta', 'Najmanje unaprijed'], [['Torte', '3 dana'], ['Sacher torta', '4 dana'], ['Dječija torta s ukrasom', '5 dana'], ['Baklava', '3 dana'], ['Kolači na komad, tufahije', '2 dana'], ['Posni kolači', '2 dana']], 'Za Bajram, Božić i Novu godinu javite se sedam dana ranije.'),
  text('Alergeni',
    'Sve pravim u jednoj kućnoj kuhinji. U njoj se stalno koristi brašno, jaja, mlijeko i orasi, pa ne mogu garantovati da u nekom kolaču nema tragova. Alergene sam napisala kod svakog kolača, a ako imate alergiju, javite pri narudžbi.'),
]

const pages: Cover['pages'] = [
  {
    slug: 'narudzba-i-preuzimanje', title: 'Narudžba i preuzimanje', blocks: [
      text('Kako naručiti',
        'Narudžbe primam lično na adresi u radno vrijeme, ili preko poruke na Facebook stranici. Napišite šta želite, za koji datum i koliko ljudi dolazi. Odgovaram istog dana, a ako je torta jednostavna, odmah potvrdim cijenu.',
        'Ne tražim avans za torte do 2 kg. Za veće narudžbe, i za dječije torte s ukrasom, tražim 10 KM, koji se oduzima od cijene.'),
      table('Preuzimanje', ['Dan', 'Vrijeme'], [['Ponedjeljak–petak', '8–18 h'], ['Subota', '8–14 h'], ['Nedjelja', 'zatvoreno']], 'Ako vam treba za nedjelju, preuzmite u subotu.'),
    ],
  },
  {
    slug: 'dostava-u-bihacu', title: 'Dostava u Bihaću', blocks: [
      text('Dostava',
        'Torte dostavljam po Bihaću, od ponedjeljka do subote, u dogovoreno vrijeme. Dostava u gradu je 5 KM, a za naselja oko Bihaća, kao Zavalje ili Račić, cijena se dogovara.',
        'Vozim u hladnoj torbi, a tortu iznesem iz auta tek pred vratima. Ako ste na proslavi u bašti ili na kupalištu na Uni, javite unaprijed.'),
    ],
  },
  {
    slug: 'privatnost-i-kolacici', title: 'Privatnost i kolačići', blocks: [
      text('Privatnost',
        'Ovaj sajt ne traži vaše podatke i ne prikuplja ih. Kolačiće koristimo samo da se stranica ispravno prikaže.',
        'Narudžbe upisujemo u svesku: ime, datum i vrstu torte. Svesku čuvamo kod kuće i ne dijelimo je.'),
    ],
  },
]

export const cakes: Cover = {
  id: 'cakes', path: 'torta', title: 'Torte Aida – domaće torte po narudžbi, Bihać', brand: 'Torte Aida', tagline: 'Domaće torte i kolači po narudžbi, Bihać',
  shell: 'local', mark: ['A', '#5b3a29', '#fff3e0', true], place: 'Dozvoli lokaciju da vidimo je li tvoja ulica u zoni dostave u Bihaću.',
  cats: ['Torte', 'Kolači', 'Za rođendane', 'Posno'], unit: ['kolač', 'kolača', 'kolača'],
  hero: { slug: 'rafaelo-torta', title: 'Torte po narudžbi, iz kuhinje u Bihaću', text: 'Naručuje se tri dana ranije, a torta se preuzima ili dostavlja na dan slavlja.', cta: 'Cjenovnik' },
  section: 'Cjenovnik', search: 'Traži kolač…', items, home, pages,
  catText: {
    Torte: 'Pet torti koje pravim cijele godine. Cijena je za kilogram, a najmanja torta je 1 kg. Naručuje se najmanje tri dana ranije, jer se biskvit peče dan prije, a krem mora odstajati u hladnjaku. Voćna se mijenja s godišnjim dobom.',
    Kolači: 'Tufahije, baklava i kolači na komad. Tufahije i kolači na komad naručuju se od 6, odnosno 12 komada. Baklava se prodaje po tepsiji, u tri veličine. Sve je domaće, ručno rađeno, bez gotovih smjesa.',
    'Za rođendane': 'Dječija torta s ukrasom i mafini za proslave u vrtićima i školama. Za ukrasnu tortu treba pet dana, za mafine tri. Recite koliko djece i odraslih dolazi, pa ću preporučiti težinu.',
    Posno: 'Kolači bez jaja, mlijeka, maslaca i meda, za one koji poste. Kuhinja je ista za sve, pa ne mogu garantovati da u njima nema tragova, a alergene napisala sam kod svakog kolača.',
  },
  info: {
    address: 'Bosanska 22, 77000 Bihać',
    hours: [['Ponedjeljak–petak', '8–18 h'], ['Subota', '8–14 h'], ['Nedjelja', 'zatvoreno']],
    lines: ['Dostava po Bihaću 5 KM', 'Plaćanje gotovinom pri preuzimanju', 'Narudžbe lično ili preko poruke na Facebooku'],
  },
  about: { title: 'O nama', text: [
    'Torte Aida je kućna poslastičarnica u Bihaću. Pravim torte i kolače po narudžbi, za rođendane, krštenja, Bajram i svadbe, u kuhinji kod kuće. Radim sama, a subotom mi pomaže kćerka.',
    'Počela sam 2017., kad su komšinice počele tražiti da im ispečem tortu za dječiji rođendan. Prvih godina sve je išlo preko preporuka, pa se i danas većina narudžbi dogovara iz kvarta. Pećnicu sam promijenila dva puta, stol za rad jednom, a recepte nikad.',
    'Voće kupujem na pijaci i od ljudi iz okoline, a orahe od jedne porodice iz Bužima. Ne koristim gotove smjese ni gotove krem prahove. Ako vam nešto treba što ne pravim, reći ću vam i preporučiti nekoga.',
    'Sve se naručuje unaprijed, jer ništa ne pečem na zalihu. Zato se ne može dobiti torta za isti dan, kao u pekari.',
  ] },
  footer: '© 2026 Torte Aida, Bihać. Cijene su u KM.',
}
