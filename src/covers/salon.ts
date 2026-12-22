import type { Cover, Item } from '.'
import type { Block } from './types'

const text = (title: string, ...p: string[]): Block => ({ type: 'text', title, text: p })
const faq = (title: string, items: [string, string][]): Block => ({ type: 'faq', title, items })
const table = (title: string, head: string[], rows: string[][], note?: string): Block => ({ type: 'table', title, head, rows, note })
const gallery = (title: string, items: [string, string][]): Block => ({ type: 'gallery', title, items })
const facts = (title: string, rows: [string, string][]): Block => ({ type: 'facts', title, rows })

const length = (a: number, b: number) => ({ label: 'Dužina kose', values: [{ name: 'Kratka' }, { name: 'Do ramena', add: a }, { name: 'Ispod ramena', add: b }] })

const items: Item[] = [
  {
    slug: 'zensko-sisanje', img: 'salon-skare', name: 'Žensko šišanje', cat: 'Šišanje i feniranje', price: 20, desc: 'Pranje, šišanje i sušenje.',
    options: length(0, 5),
    facts: [['Trajanje', '40–50 min'], ['U cijeni', 'pranje, šišanje, sušenje'], ['Termin', 'dogovara se u salonu'], ['Ispod ramena', '5 KM više']],
    intro: 'Šišanje počinje razgovorom, ne makazama. Pitamo kako se kosa ponaša kad je operete kod kuće, jer frizura koja izgleda dobro samo u salonu nije frizura. Koristimo ravne makaze za liniju, a za volumen na vrhu tanke, ali ih ne vadimo ako nisu potrebne.',
    sections: [
      { title: 'Šta radimo', items: ['pranje i kratka masaža glave', 'šišanje na mokru kosu', 'korekcija na suho, kad se kosa osuši', 'sušenje i oblikovanje'] },
      { title: 'Šta donesite', items: ['fotografiju frizure koja vam se sviđa, ako je imate', 'kosu koja nije vezana jače od sat vremena prije dolaska'], ordered: false },
    ],
    blocks: [
      text('Kako biramo dužinu',
        'Većina žena traži „samo da se malo skrati”. Za nas to znači dva do tri prsta, ne pet. Prije prvog reza pokažemo prstima koliko ćemo odrezati, pa tek onda režemo. Prekratko se desi u svakom salonu, a ne može se vratiti, pa radije režemo oprezno.',
        'Ako kosu puštate, dolazite svakih osam do deset sedmica na sređivanje krajeva. To traje petnaestak minuta i računamo ga kao šišanje bez sušenja, 12 KM.'),
      faq('Česta pitanja', [
        ['Mogu li doći s neopranom kosom?', 'Možete, ali je mi svakako perimo. Šišanje na mokru kosu je tačnije.'],
        ['Šišate li i kovrdžavu kosu?', 'Da, ali kovrdžavu režemo na suho, u kovrdžama, i to traje desetak minuta duže. Recite pri dolasku.'],
        ['Šta ako mi se ne sviđa rezultat?', 'Vratite se u roku od sedam dana i ispravit ćemo bez doplate.'],
      ]),
    ],
    tip: 'Ako dolazite poslije posla, izbjegnite petak u 17 sati. Tad su četiri stolice popunjene i čeka se.',
  },
  {
    slug: 'musko-sisanje', img: 'salon-muski', name: 'Muško šišanje', cat: 'Šišanje i feniranje', price: 12, desc: 'Mašinica, makaze i oblikovanje brade.',
    facts: [['Trajanje', '25–30 min'], ['Brada', 'oblikovanje 5 KM'], ['Pranje', 'uključeno'], ['Bez narudžbe', 'radnim danom prije podne']],
    intro: 'Muško šišanje radimo u dvije stolice uz prozor, a radnim danom do podne često ne trebate ni zakazivati. Mašinicu koristimo za strane i potiljak, a vrh režemo makazama, jer mašinica na vrhu ostavlja prugu koja se vidi tek kad kosa malo naraste.',
    sections: [{ title: 'Šta radimo', items: ['šišanje mašinicom i makazama', 'brijanje vrata i oko ušiju', 'oblikovanje brade za 5 KM', 'pranje i sušenje'] }],
    blocks: [
      table('Cjenovnik', ['Usluga', 'Cijena'], [['Šišanje', '12 KM'], ['Šišanje i brada', '17 KM'], ['Samo brada', '5 KM'], ['Šišanje na jedan broj', '8 KM']], 'Šišanje na jedan broj znači cijela glava istom dužinom, bez korekcije.'),
      text('Stalne mušterije',
        'Većina muškaraca kod nas dolazi svake treće ili četvrte sedmice, bez razmišljanja. Zapamtimo broj mašinice i stranu razdjeljka, pa kad dođete ne morate objašnjavati iznova. Ako ste prvi put, nacrtajte rukom linije na vratu i iznad ušiju, to nam kaže više nego tri rečenice.'),
    ],
  },
  {
    slug: 'sisanje-za-djecu', img: 'salon-cesalj', name: 'Šišanje za djecu', cat: 'Šišanje i feniranje', price: 10, desc: 'Za djecu do 12 godina.',
    facts: [['Uzrast', 'do 12 godina'], ['Trajanje', '20–25 min'], ['Roditelj', 'može sjediti pored'], ['Podizač na stolici', 'imamo']],
    intro: 'Djeca do dvanaest godina plaćaju 10 KM, bez obzira da li je šišanje kratko ili dugo. Najveći dio posla nije šišanje nego razgovor, pa dajemo vremena. Ako dijete ne želi sjesti, ne tjeramo ga. Dođite drugi put, nikome se ne žuri.',
    sections: [
      { title: 'Kako to ide', items: ['dijete sjedne na podizač, a roditelj pored', 'kosa se ovlaži sprejom, ne pere se', 'šišanje makazama, mašinicu koristimo samo ako dijete želi', 'na kraju češljanje i mali gel, ako je školarac i traži'], ordered: true },
    ],
    blocks: [
      faq('Pitanja roditelja', [
        ['Imate li termin za više djece odjednom?', 'Imamo. Dođite prije podne, kad je salon prazan, pa sjednu jedno za drugim.'],
        ['Šta ako se dijete plaši mašinice?', 'Pokažemo mu je, upalimo je na ruci, pa tek onda blizu glave. Ako ne ide, režemo makazama.'],
        ['Šišate li bebe?', 'Prvo šišanje, kad je dijete već prohodalo, radimo uz roditelja u krilu. Za to ne naplaćujemo.'],
      ]),
    ],
    tip: 'Ponesite dijete poslije doručka, ne prije spavanja. Umorno dijete teško sjedi.',
  },
  {
    slug: 'feniranje', img: 'salon-feniranje', name: 'Feniranje', cat: 'Šišanje i feniranje', price: 15, desc: 'Pranje i oblikovanje fenom i četkom.',
    options: length(5, 10),
    facts: [['Trajanje', '30–50 min'], ['U cijeni', 'pranje, sušenje, oblikovanje'], ['Kratka kosa', '15 KM'], ['Ispod ramena', '25 KM']],
    intro: 'Feniranje je za dane kad nema vremena da se kosa uredi kod kuće: sastanak, krštenje, rođendan. Peremo je, sušimo okruglom četkom i oblikujemo. Frizura traje dva do tri dana ako je ne pokvasite, a poslije toga se kosa vrati svom izgledu.',
    sections: [{ title: 'Šta ulazi', items: ['pranje šamponom za vašu kosu', 'maska ili regenerator, ako treba', 'sušenje fenom i okruglom četkom', 'oblikovanje peglom ili uvijačem, po želji'] }],
    blocks: [
      table('Po dužini kose', ['Dužina', 'Cijena', 'Vrijeme'], [['Kratka', '15 KM', '30 min'], ['Do ramena', '20 KM', '40 min'], ['Ispod ramena', '25 KM', '50 min']]),
      text('Koliko traje frizura',
        'Zavisi od kose. Ravna i teška kosa drži oblik tri dana, tanka i fina jedan dan. Vlažno vrijeme, što u Sarajevu znači skoro svaka jesen, skrati to za pola. Za dužu trajnost možemo dodati malo pjene prije sušenja, ali je ne guramo, jer pjena na tankoj kosi ostavi osjećaj slijepljenosti.'),
    ],
    tip: 'Ako idete na vjenčanje, dođite sat i po prije polaska. Auto i kapa mogu poremetiti frizuru, pa ostavite vremena za korekciju.',
  },
  {
    slug: 'farbanje', img: 'salon-boja', name: 'Farbanje', cat: 'Boja', price: 45, desc: 'Jedna boja na cijeloj kosi.',
    options: length(10, 20),
    facts: [['Trajanje', '90–120 min'], ['Cijena', 'od 45 KM, zavisno od dužine'], ['Boje', 'profesionalne, bez amonijaka po želji'], ['Probni uzorak', 'besplatan, na pramenu']],
    intro: 'Farbanje cijele kose jednom bojom radimo od korijena do vrha. Prije nego što počnemo, pokažemo vam kartu boja i napravimo mali pramen iza uha, da vidite kako boja stoji na vašoj kosi, a ne na kartonu. Tamna kosa koja se posvjetljuje traži dva dolaska, to ćemo reći unaprijed.',
    sections: [
      { title: 'Kako teče', items: ['razgovor o boji i pregled kose', 'miješanje boje, na vašem stolu', 'nanošenje, od korijena prema vrhovima', 'čekanje, 30 do 40 minuta', 'ispiranje, maska i sušenje'], ordered: true },
    ],
    blocks: [
      text('Šta pitamo prije',
        'Pitamo kad ste zadnji put farbali, kojom bojom i da li je bila iz kutije ili iz salona. To nam je najvažnije. Kutijaste boje se lijepe uz kosu drugačije i često daju čudne tonove kad se preko njih nanese svijetla. Ako ste farbali prije nekoliko sedmica, korijen ćemo posebno tretirati.',
        'Ako ste ikad imali crvenilo ili svrab od boje, recite odmah. Napravimo probu na koži iza uha, dva dana prije, i ništa ne naplaćujemo.'),
      faq('Česta pitanja', [
        ['Koliko često treba farbati?', 'Korijen izraste za oko četiri do šest sedmica. Ko želi da se ne vidi izrast, dolazi nakon mjesec dana.'],
        ['Može li svijetlo preko tamnog u jednom danu?', 'Može nekoliko tonova, ne sve. Ako tražite plavu na crnoj kosi, računajte dva termina.'],
        ['Farbate li kosu u trudnoći?', 'Radimo, ali neka to odluči vaša doktorica, ne mi.'],
      ]),
    ],
    tip: 'Kosu ne perite dan-dva prije farbanja. Masnoća na tjemenu štiti kožu od boje.',
  },
  {
    slug: 'farbanje-izrasta', img: 'salon-izrast', name: 'Farbanje izrasta', cat: 'Boja', price: 35, desc: 'Samo korijen, do tri prsta.',
    facts: [['Trajanje', '75–90 min'], ['Šta se farba', 'korijen, do tri prsta'], ['Cijena', '35 KM'], ['Dužina kose', 'ne utiče na cijenu']],
    intro: 'Izrast je dio kose uz tjeme koji je narastao od zadnjeg farbanja, i vidi se kao pruga. Farbamo samo taj dio, a ostatak dužine samo osvježimo ako treba. Zato je jeftinije i brže od punog farbanja i ne ovisi o tome da li imate kratku ili dugu kosu.',
    sections: [{ title: 'Kad ima smisla', items: ['kad je prošlo četiri do šest sedmica od zadnjeg farbanja', 'kad je boja ista kao prije', 'kad ne želite mijenjati nijansu'] }],
    blocks: [
      text('Kad se ne isplati',
        'Ako je izrast duži od šest-sedam prstiju, ili ako ste prije farbanja mijenjali boju, bolje je da uradimo cijelu dužinu. Rekli bismo vam to odmah na prvom pregledu, ne tek kad smo počeli. Isto vrijedi ako je kosa na vrhovima suha ili ispucala, jer takvi vrhovi povuku previše boje.'),
      table('Poređenje', ['', 'Izrast', 'Cijela dužina'], [['Cijena', '35 KM', 'od 45 KM'], ['Vrijeme', '75–90 min', '90–120 min'], ['Šta se mijenja', 'samo korijen', 'cijela kosa']]),
    ],
  },
  {
    slug: 'pramenovi', img: 'salon-pramenovi', name: 'Pramenovi', cat: 'Boja', price: 70, desc: 'Posvjetljivanje pojedinih pramenova.',
    options: length(10, 20),
    facts: [['Trajanje', '2,5–3,5 h'], ['Cijena', 'od 70 KM'], ['Tehnike', 'kapa, folija, rukom'], ['Tonirati poslije', '15 KM']],
    intro: 'Pramenovi su posvjetljivanje dijela kose, ne cijele. Radimo kroz kapu, foliju ili slobodnom rukom, zavisi od dužine i od toga koliko prirodan izgled želite. Za kratku kosu kapa je brža i jeftinija, a za dugu folija daje ravnomjerniji rezultat.',
    sections: [
      { title: 'Šta ulazi', items: ['razgovor o tonu i širini pramenova', 'posvjetljivanje, 30 do 50 minuta', 'ispiranje i toniranje, ako treba', 'maska i sušenje'] },
    ],
    blocks: [
      table('Tehnike', ['Tehnika', 'Za koga', 'Trajanje'], [['Kapa', 'kratka kosa', '2 h'], ['Folija', 'srednja i duga kosa', '3 h'], ['Rukom', 'blagi prelaz', '2,5 h']]),
      text('Šta očekivati',
        'Posvjetljena kosa je uvijek malo suhlja od neposvjetljene, jer se boja iz nje izvlači. Zato poslije pramenova preporučujemo masku jednom sedmično i ne pegla se svaki dan. Ako kosa već ima puno oštećenja, reći ćemo vam da pričekate.',
        'Toniranje, kad se žućkasti ton poželi ukloniti, radimo odmah poslije ispiranja za 15 KM. Traje dvadesetak minuta i nije obavezno.'),
    ],
    tip: 'Ponesite fotografiju, ali ne sa ekrana pod jakim svjetlom. Boja se na ekranu uvijek vidi svjetlije.',
  },
  {
    slug: 'njega-i-maska', img: 'salon-njega', name: 'Njega i maska', cat: 'Njega', price: 25, desc: 'Dubinska maska s toplotom, 30 minuta.',
    facts: [['Trajanje', '30–40 min'], ['Maska', 'stoji 15–20 min pod toplotom'], ['Preporuka', 'svakih 3–4 sedmice'], ['Uz farbanje', '15 KM umjesto 25 KM']],
    intro: 'Maska je za kosu koja je suha, ispucala ili je neko vrijeme bila farbana. Operemo je, nanesemo masku i stavimo pod sušilo, da toplota otvori ljuspice i maska uđe dublje. Poslije toga kosa je mekša, a češljanje lakše. Rezultat traje do iduće dvije-tri sedmice.',
    sections: [
      { title: 'Kako teče', items: ['pranje šamponom, bez regeneratora', 'nanošenje maske na vlažnu kosu', 'sušilo, 15 do 20 minuta', 'ispiranje mlakom vodom i sušenje'], ordered: true },
    ],
    blocks: [
      text('Kućna njega između dolazaka',
        'Maska iz salona ne zamjenjuje kućnu njegu, samo je dopunjava. Preporučujemo da kosu perite mlakom vodom, jer vruća isušuje, i da nakon pranja ne trljate peškirom nego je lagano ocijedite. Od proizvoda vam zapravo trebaju tri stvari: šampon, regenerator i nešto što se ne ispire za vrhove.',
        'Ne prodajemo kompletne serije proizvoda niti vas tjeramo da kupujete. Ako vam nešto treba, kažemo šta, a kupite gdje vam je jeftinije.'),
      faq('Pitanja', [
        ['Može li uz šišanje?', 'Može, uz šišanje je 20 KM umjesto 25 KM, jer pranje ide jednom.'],
        ['Koliko često?', 'Ko farba, svake tri do četiri sedmice. Ko ne farba, dovoljno je jednom u dva mjeseca.'],
      ]),
    ],
  },
  {
    slug: 'keratinski-tretman', img: 'salon-keratin', name: 'Keratinski tretman', cat: 'Njega', price: 120, desc: 'Ispravljanje i zaglađivanje kose, do tri mjeseca.',
    options: length(20, 40),
    facts: [['Trajanje', '2,5–3 h'], ['Trajanje efekta', '2–3 mjeseca'], ['Poslije', '72 sata bez vode i vezivanja'], ['Cijena', 'od 120 KM']],
    intro: 'Keratinski tretman zagladi kosu i smanji kovrdžanje na nekoliko mjeseci. Ne pretvara kovrdžavu kosu u ravnu, nego je omekša i olabavi. Traje dosta dugo i košta više od ostalih usluga, pa vam pri dolasku objasnimo šta možete očekivati od vaše kose.',
    sections: [
      { title: 'Kako teče', items: ['pranje dubinskim šamponom', 'nanošenje tretmana na sušeću kosu', 'sušenje fenom', 'pegla na visokoj temperaturi, pramen po pramen', 'ispiranje ili pranje poslije 3 dana, zavisno od proizvoda'], ordered: true },
      { title: 'Prva tri dana', items: ['kosa se ne pere', 'ne veže se gumicom ni šnalom', 'ne vezuje se iza uha', 'ne ide se na kišu bez kape'] },
    ],
    blocks: [
      text('Šta tretman ne radi',
        'Ne daje volumen, ne zgušnjava tanku kosu i ne popravlja oštećene vrhove. Prerezane vrhove treba odrezati prije, pa često preporučimo šišanje sedam do deset dana ranije. Tretman će sa vremenom izblijediti, ne nestane naglo.',
        'Na kosi koja je jako posvjetljena radimo tek poslije konzultacije, a negdje ćemo reći da je bolje ne raditi.'),
      faq('Pitanja', [
        ['Može li prije farbanje?', 'Farbanje radimo prije, tretman poslije. Nikad obrnuto.'],
        ['Ima li miris?', 'Ima, tokom pegle se osjeti. Provjetrimo prostoriju, ali dođite spremni.'],
        ['Koliko košta održavanje?', 'Poseban šampon bez sulfata, koji kupite gdje želite, i maska jednom u dvije sedmice.'],
      ]),
    ],
    tip: 'Dolazite sa kosom koja nije vezana dan prije. Vez ostavlja trag koji se na tretmanu vidi.',
  },
  {
    slug: 'manikir', img: 'salon-manikir', name: 'Manikir', cat: 'Njega', price: 20, desc: 'Oblikovanje noktiju i lak, 40 minuta.',
    facts: [['Trajanje', '40–50 min'], ['U cijeni', 'oblikovanje, kožice, lak'], ['Gel lak', '30 KM'], ['Skidanje starog laka', '5 KM']],
    intro: 'Manikir je oblikovanje noktiju, uređivanje kožica i klasičan lak. Gel lak radimo posebno i duže traje, ali se skida u salonu, ne kod kuće. Ruke operemo i namažemo kremom na kraju, a lak se suši oko deset minuta na stolu.',
    sections: [{ title: 'Šta radimo', items: ['skidanje starog laka', 'rezanje i piljenje noktiju u oblik koji tražite', 'omekšavanje i uređivanje kožica', 'masaža ruku kremom', 'lak ili gel lak'] }],
    blocks: [
      table('Cjenovnik', ['Usluga', 'Cijena'], [['Manikir s lakom', '20 KM'], ['Manikir s gel lakom', '30 KM'], ['Samo lak', '10 KM'], ['Skidanje gel laka', '8 KM']]),
      text('Gel lak',
        'Gel lak drži dvije do tri sedmice bez da se okrzne. Ne skidajte ga sami noktom, jer se uz njega odlijepi i gornji sloj nokta, pa nokat postane tanak i lomljiv. Dođite da vam ga skinemo, 8 KM, pa onda odmorite nokte nekoliko dana ako želite.'),
    ],
  },
  {
    slug: 'svecana-frizura', img: 'salon-svecana', name: 'Svečana frizura', cat: 'Svečano', price: 40, desc: 'Podignuta ili spuštena, za vjenčanje i maturu.',
    options: length(10, 20),
    facts: [['Trajanje', '60–90 min'], ['Cijena', 'od 40 KM'], ['Termin', 'najmanje sedam dana unaprijed'], ['Probna frizura', '30 KM']],
    intro: 'Podignuta frizura, valovi, punđa ili pletenice za vjenčanje, maturu, krštenje. Radimo je na suhoj, čistoj kosi, a ne na tek opranoj, jer svježe oprana kosa je previše mekana da drži ukosnice. Zato vas zamolimo da kosu operete dan prije, a ne isto jutro.',
    sections: [
      { title: 'Šta donijeti', items: ['fotografiju frizure', 'ukosnice ili ukras za kosu, ako ga imate', 'veo ili kapu, ako ih nosite', 'širok kaput ili haljinu koja se otkopčava naprijed'] },
    ],
    blocks: [
      table('Po vrsti', ['Frizura', 'Cijena', 'Vrijeme'], [['Spuštena, valovi', '40 KM', '60 min'], ['Polupodignuta', '50 KM', '70 min'], ['Podignuta, punđa', '60 KM', '80 min'], ['Pletenice', '55 KM', '75 min']]),
      text('Kad dolazite',
        'Dogovorite termin najmanje sedam dana ranije, a u maju, junu i septembru, kad su vjenčanja i mature, dvije-tri sedmice. Subotom ujutro imamo najviše gostiju, pa ako vam je vrijeme važno, dolazite petkom poslijepodne.',
        'Ako vas je više, na primjer mlada i mame, javite se zajedno, pa ćemo rasporediti stolice tako da ne čekate.'),
    ],
    tip: 'Ako je ceremonija u 14 sati, dođite u 11. Frizura traje dugo, a vi ćete htjeti sat da se obučete.',
  },
  {
    slug: 'probna-frizura', img: 'salon-probna', name: 'Probna frizura', cat: 'Svečano', price: 30, desc: 'Probajte frizuru prije velikog dana.',
    facts: [['Trajanje', '60 min'], ['Cijena', '30 KM'], ['Kad', '2–4 sedmice prije'], ['Ako rezervirate svečanu frizuru', 'oduzima se 10 KM']],
    intro: 'Probna frizura je isto što i svečana, samo bez žurbe i bez pritiska. Isprobamo dvije varijante, vi se slikate, pa kod kuće odlučite. Na dan događaja onda znamo šta radimo i koliko to traje.',
    sections: [{ title: 'Šta dobijete', items: ['dvije varijante na istoj glavi', 'procjenu koliko vremena treba na dan', 'savjet za ukrase i boju ukosnica', 'bilješku u salonu, pa pamtimo šta ste izabrali'] }],
    blocks: [
      text('Zašto probati',
        'Frizura iz časopisa ne izgleda jednako na svakoj kosi. Tanka kosa ne drži jak volumen, kovrdžava ne drži glatku liniju, a svijetla se bolje vidi nego tamna. Probna nam to pokaže bez rizika. Ako vam se ništa ne sviđa, bolje je da to saznate tri sedmice prije, a ne u subotu ujutro.',
        'Ako rezervišete svečanu frizuru na isti dan, probna je 20 KM, a ne 30 KM.'),
      faq('Pitanja', [
        ['Moram li doći s fotografijom?', 'Ne moramo imati fotografiju, ali jeste lakše. Nacrtajte, ako ne možete naći.'],
        ['Može li se probati isti dan kad i šišanje?', 'Može, ali bolje je prvo šišanje, pa tek onda probna, da kosa bude u konačnom obliku.'],
      ]),
    ],
  },
]

const home: Block[] = [
  text('Kako do termina',
    'Termine dogovaramo u salonu, lično, a ne preko poruka ni telefona. Tako vidimo kosu, pitamo šta vam treba i procijenimo koliko vremena će trebati. Ko dođe bez termina, uzme se ako ima mjesta, a radnim danom prije podne obično ima.',
    'Za farbanje, pramenove i keratin dolazite prvo na razgovor, a termin se onda zakaže za nekoliko dana.'),
  gallery('Salon', [['salon-stolice', 'Stolice i sušila uz zid'], ['salon-ogledala', 'Umivaonici i ogledala']]),
]

const pages: Cover['pages'] = [
  {
    slug: 'termini-i-otkazivanje', title: 'Termini i otkazivanje', blocks: [
      text('Termini',
        'Termine dogovaramo lično u salonu u radno vrijeme. Za šišanje i feniranje obično može ista sedmica, za farbanje i pramenove treba tri do pet dana, za svečane frizure najmanje sedam.',
        'Ne tražimo avans. Molimo samo da nas obavijestite ako ne možete doći, kad god to saznate, da termin pređe nekome ko čeka.'),
      facts('Kratko', [['Zakazivanje', 'lično, u salonu'], ['Kašnjenje do 15 minuta', 'radimo, ali skraćeno'], ['Otkazivanje', 'što ranije, bez naplate'], ['Plaćanje', 'gotovina ili kartica']]),
    ],
  },
  {
    slug: 'privatnost-i-kolacici', title: 'Privatnost i kolačići', blocks: [
      text('Privatnost',
        'Ovaj sajt ne traži vaše podatke i ne prikuplja ih. Kolačiće koristimo samo da se stranica pravilno prikaže i da se zapamti jezik, ništa više.',
        'Pri dolasku u salon upisujemo ime i vrstu usluge u svesku, da bismo znali šta ste radili prošli put. Svesku čuvamo u salonu i ne dijelimo je.'),
    ],
  },
]

export const salon: Cover = {
  id: 'salon', path: 'frizura', title: 'Salon Zora – frizerski salon, Grbavica', brand: 'Salon Zora', tagline: 'Frizerski salon u Grbavici',
  shell: 'local', mark: ['Z', '#7a2e4a', '#ffffff', true],
  cats: ['Šišanje i feniranje', 'Boja', 'Njega', 'Svečano'], unit: ['usluga', 'usluge', 'usluga'],
  hero: { slug: 'musko-sisanje', title: 'Radimo i bez termina', text: 'Radnim danom do podne obično ima slobodnih stolica za šišanje.', cta: 'Cjenovnik' },
  section: 'Cjenovnik', search: 'Traži uslugu…', items, home, pages,
  catText: {
    'Šišanje i feniranje': 'Šišanje, sušenje i oblikovanje. Cijene vrijede za kosu do ramena, a duža kosa je 5 do 10 KM skuplja jer traži više vremena. Pranje je uvijek uključeno, ne naplaćuje se posebno.',
    Boja: 'Farbanje, izrast i pramenovi. Prije svake boje pogledamo kosu i pokažemo kartu, a probni pramen iza uha je besplatan. Tamna kosa koja se posvjetljuje traži dva dolaska i to kažemo unaprijed.',
    Njega: 'Maska, keratin i manikir. Maska je za suhu kosu, keratin za kovrdžavu koju želite smiriti, manikir je klasičan lak ili gel lak. Svaka od ovih usluga traje duže nego što se čini, pa dođite s vremenom.',
    Svečano: 'Frizure za vjenčanja, mature i krštenja. Radimo ih na suhoj kosi, a termin treba najmanje sedam dana unaprijed, u sezoni dvije-tri sedmice. Probna frizura se preporučuje, a 10 KM od nje se oduzima od svečane.',
  },
  info: {
    address: 'Zagrebačka 31, Grbavica, 71000 Sarajevo',
    hours: [['Ponedjeljak–petak', '9–19 h'], ['Subota', '9–15 h'], ['Nedjelja', 'zatvoreno']],
    lines: ['Termini se dogovaraju lično u salonu', 'Plaćanje gotovinom i karticom', 'Parking ispred zgrade'],
  },
  about: { title: 'O nama', text: [
    'Salon Zora je mali kvartovski salon u Grbavici sa četiri stolice. Radimo od 2008. godine, a u ovom prostoru od 2014. Većina gošća su stalne, iz zgrada oko nas.',
    'Počeli smo u iznajmljenom prostoru u Novom Sarajevu, s dvije stolice i jednim sušilom koje je dobijeno od prijateljice. Kad se vlasnica zgrade odlučila prodati, preselili smo u Grbavicu i na stare stolice stavili novu presvlaku. Stolice i sušila koja vidite na fotografijama su iz tog vremena.',
    'Radimo u dvije smjene, ujutro i poslijepodne. U salonu je pet žena i jedan frizer, a svaka od nas radi sve usluge osim keratina i pramenova, koje rade dvije najiskusnije.',
    'Cijene mijenjamo jednom godišnje, u januaru, i objavimo ih na vratima i ovdje. Ne tražimo da kupujete proizvode. Ako vam nešto treba, preporučimo gdje je jeftinije.',
    'Ako vam šta nije bilo dobro, javite se u roku od sedam dana i ispravit ćemo, bez naplate.',
  ] },
  footer: '© 2026 Salon Zora, Sarajevo. Cijene su u KM i vrijede do idućeg cjenovnika.',
}
