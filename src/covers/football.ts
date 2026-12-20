import type { Cover } from '.'

export const football: Cover = {
  id: 'football', path: 'clanak', title: 'Dvanaesti igrač – blog o fudbalu iz BiH', icon: '⚽', brand: 'Dvanaesti igrač', tagline: 'Blog o fudbalu iz Bosne i Hercegovine',
  cats: ['Historija', 'Igrači', 'Pravila', 'Za djecu'], unit: ['članak', 'članka', 'članaka'],
  kicker: 'Iz historije', hero: 'Zmajevi u Brazilu: put do Svjetskog prvenstva 2014.', heroSlug: 'zmajevi-2014', cta: 'Pročitaj članak',
  heroText: 'Kako je reprezentacija Bosne i Hercegovine prvi put izborila veliko takmičenje i zašto se taj oktobar još pamti.',
  section: 'Najnoviji članci', search: 'Traži članak, igrača ili klub…',
  items: [
    {
      slug: 'zmajevi-2014', img: 'zmajevi', name: 'Zmajevi u Brazilu: Svjetsko prvenstvo 2014.', cat: 'Historija', meta: '6 min čitanja', by: 'Redakcija', date: '3. 12. 2026.',
      desc: 'Prvi nastup reprezentacije BiH na velikom takmičenju.',
      intro: 'Reprezentacija Bosne i Hercegovine prvi put je zaigrala na Svjetskom prvenstvu 2014. u Brazilu. Do tada su kvalifikacije za velika takmičenja bile priča o „zamalo”.',
      facts: [['Godina', '2014.'], ['Domaćin', 'Brazil'], ['Selektor', 'Safet Sušić']],
      sections: [
        { title: 'Put do Brazila', items: [
          'Kvalifikacije je odlučila posljednja kola u oktobru 2013. Reprezentacija je u svojoj grupi završila ispred Grčke i izborila direktan plasman.',
          'Selektor je bio Safet Sušić, nekadašnji igrač Sarajeva i Pariz Sen Žermena. Vodio je ekipu od 2009. godine.',
          'Uz Edina Džeku u napadu, važne uloge imali su Vedad Ibišević, Miralem Pjanić i golman Asmir Begović.',
        ] },
        { title: 'Na turniru', items: [
          'BiH je igrala u grupi s Argentinom, Iranom i Nigerijom.',
          'Protiv Argentine je izgubila 1:2, a gol je postigao Vedad Ibišević.',
          'Protiv Irana je pobijedila 3:1, što je bila prva pobjeda na svjetskom prvenstvu.',
          'Tim je ipak ostao bez prolaza u osminu finala, ali su navijači ostali ponosni.',
        ] },
      ],
      tip: 'Za više o igračima te generacije pročitaj članke o Edinu Džeki, Miralemu Pjaniću i Safetu Sušiću.',
    },
    {
      slug: 'klubovi-i-stadioni', img: 'stadion', name: 'Najstariji klubovi i stadioni u BiH', cat: 'Historija', meta: '5 min čitanja', by: 'Redakcija', date: '21. 11. 2026.',
      desc: 'Od Zrinjskog do Čelika: klubovi s decenijama tradicije i vjernim navijačima.',
      intro: 'Fudbal se u Bosni i Hercegovini igra više od jednog vijeka. Mnogi klubovi imaju vlastite navijačke tradicije koje se prenose s generacije na generaciju.',
      facts: [['Najstariji klub', 'Zrinjski (1905.)'], ['Derbi', 'Sarajevo – Željezničar']],
      sections: [
        { title: 'Neki klubovi i godine osnivanja', items: [
          'Zrinjski Mostar: 1905.',
          'Sloboda Tuzla: 1919.',
          'Željezničar Sarajevo: 1921.',
          'Velež Mostar: 1922.',
          'Borac Banja Luka: 1926.',
          'Čelik Zenica: 1945.',
          'FK Sarajevo: 1946.',
        ] },
        { title: 'Sarajevski derbi', items: [
          'Željezničar i FK Sarajevo su dva sarajevska kluba čiji je međusobni derbi jedan od najvećih na Balkanu.',
          'Navijači Željezničara zovu se Maniacs, a Sarajeva Horde zla.',
        ] },
      ],
      tip: 'Godine osnivanja uvijek provjeri na stranici samog kluba. Neki klubovi imaju više datuma, zbog preimenovanja i ratnih prekida.',
    },
    {
      slug: 'edin-dzeko', img: 'dzeko', name: 'Edin Džeko: napadač iz Sarajeva', cat: 'Igrači', meta: '5 min čitanja', by: 'Redakcija', date: '12. 11. 2026.',
      desc: 'Od Željezničara do Premier lige: karijera najboljeg strijelca reprezentacije.',
      intro: 'Edin Džeko rođen je 1986. u Sarajevu. Počeo je u omladinskoj školi Željezničara, a danas je najbolji strijelac u historiji reprezentacije BiH.',
      facts: [['Rođen', '17. 3. 1986.'], ['Pozicija', 'Napadač'], ['Reprezentacija', 'BiH']],
      sections: [
        { title: 'Karijera u kratkim crtama', items: [
          'Željezničar Sarajevo: početak karijere.',
          'Wolfsburg: prvak Njemačke 2009. i najbolji strijelac lige u sezoni 2009/10.',
          'Manchester City: prvak Engleske 2012. i 2014.',
          'Roma, Inter i Fenerbahče: karijera u Italiji i Turskoj.',
        ] },
        { title: 'Zašto ga navijači vole', items: [
          'Visok je, dobar u igri glavom i uvijek spreman da pomogne saigračima.',
          'Dugogodišnji je kapiten reprezentacije i primjer mladim igračima.',
        ] },
      ],
      tip: 'Mladi napadači mogu od Džeke naučiti jednu stvar: strpljenje u šesnaestercu i uvijek biti na pravom mjestu.',
    },
    {
      slug: 'miralem-pjanic', img: 'pjanic', name: 'Miralem Pjanić: igrač koji vidi igru', cat: 'Igrači', meta: '4 min čitanja', by: 'Redakcija', date: '30. 10. 2026.',
      desc: 'Kako je dječak iz Tuzle postao jedan od najboljih izvođača slobodnih udaraca.',
      intro: 'Miralem Pjanić rođen je 1990. u Tuzli. Kao vezni igrač poznat je po preciznim dodavanjima i slobodnim udarcima.',
      facts: [['Rođen', '2. 4. 1990.'], ['Pozicija', 'Vezni igrač'], ['Klubovi', 'Lyon, Roma, Juventus, Barcelona']],
      sections: [
        { title: 'Zašto je poseban', items: [
          'Ima odličan pregled igre i dodavanje koje otvara prostor saigračima.',
          'Poznat je po preciznim slobodnim udarcima.',
          'Igrao je u Francuskoj, Italiji i Španiji.',
        ] },
      ],
      tip: 'Slobodne udarce vježbaj tako da gađaš određeni dio gola, ne samo „negdje u gol”.',
    },
    {
      slug: 'safet-susic', img: 'susic', name: 'Safet Sušić: čarobnjak iz Sarajeva', cat: 'Igrači', meta: '4 min čitanja', by: 'Redakcija', date: '18. 10. 2026.',
      desc: 'Najpoznatiji bosanskohercegovački fudbaler prošlog vijeka i selektor reprezentacije.',
      intro: 'Safet Sušić rođen je 1955. u Zavidovićima. Igrao je za FK Sarajevo i Pariz Sen Žermen, gdje ga navijači pamte kao jednog od najboljih igrača kluba.',
      facts: [['Rođen', '13. 4. 1955.'], ['Klubovi', 'Sarajevo, Pariz Sen Žermen'], ['Kao trener', 'Selektor BiH 2009–2014']],
      sections: [
        { title: 'Igrač i trener', items: [
          'Za Sarajevo je igrao u sedamdesetim i početkom osamdesetih godina.',
          'U Parizu je proveo veći dio karijere i postao miljenik navijača.',
          'Kao selektor vodio je reprezentaciju na Svjetsko prvenstvo 2014.',
        ] },
      ],
      tip: 'Sušić je bio poznat po tehnici i dodavanju, a ne po snazi. Vježbaj dodavanje s unutrašnjom stranom stopala.',
    },
    {
      slug: 'osnovna-pravila', icon: 'whistle', name: 'Osnovna pravila fudbala', cat: 'Pravila', meta: '4 min čitanja', by: 'Redakcija', date: '5. 11. 2026.',
      desc: 'Teren, igrači, trajanje i bodovanje: sve što početnik treba znati.',
      intro: 'Fudbal ima malo osnovnih pravila, pa ga je lako početi igrati. Evo najvažnijih, onako kako ih objašnjavamo djeci na treningu.',
      facts: [['Igrača', '11 po timu'], ['Trajanje', '2 × 45 min'], ['Penal', '11 metara']],
      sections: [
        { title: 'Osnove', items: [
          'Utakmica se igra dva poluvremena po 45 minuta, s pauzom od oko 15 minuta.',
          'Svaki tim ima na terenu 11 igrača, a jedan od njih je golman.',
          'Pobjeđuje tim koji postigne više golova. Gol se računa kad cijela lopta pređe gol-liniju.',
          'Osim golmana u svom šesnaestercu, niko ne smije dirati loptu rukom.',
        ] },
        { title: 'Kako se igra nakon prekida', items: [
          'Aut: kad lopta pređe pobočnu liniju, igrač je ubacuje rukama iznad glave.',
          'Korner: kad lopta pređe gol-liniju poslije dodira odbrane.',
          'Udarac od gola: kad napadač pošalje loptu preko gol-linije.',
        ] },
      ],
      tip: 'Najbolji način da naučiš pravila je da gledaš utakmicu s nekim ko ih zna objasniti.',
    },
    {
      slug: 'ofsajd', icon: 'whistle', name: 'Ofsajd objašnjen jednostavno', cat: 'Pravila', meta: '3 min čitanja', by: 'Redakcija', date: '26. 10. 2026.',
      desc: 'Najčešće pitanje na tribinama, objašnjeno u tri koraka.',
      intro: 'Ofsajd je pravilo koje najviše zbunjuje početnike. Zapravo je jednostavno kad ga se razloži na korake.',
      facts: [['Pravilo', 'Ofsajd'], ['Zadužen', 'Pomoćni sudija']],
      sections: [
        { title: 'Tri koraka', ordered: true, items: [
          'Pogledaj trenutak kad saigrač doda loptu. Ono što se dešava poslije nije važno.',
          'Je li napadač u tom trenutku bliže gol-liniji od lopte i od pretposljednjeg protivničkog igrača?',
          'Ako jeste, a nalazi se u protivničkoj polovini, u ofsajdu je. Samo biti u ofsajdu nije prekršaj: kažnjava se tek kad se uključi u igru.',
        ] },
        { title: 'Kad nema ofsajda', items: [
          'Kad lopta stiže direktno iz auta, korner udarca ili udarca od gola.',
          'Kad je napadač u svojoj polovini terena.',
        ] },
      ],
      tip: 'Kad nisi siguran, posmatraj pomoćnog sudiju: podignuta zastavica znači da je primijećen ofsajd.',
    },
    {
      slug: 'zagrijavanje', icon: 'cone', name: 'Zagrijavanje prije treninga: vodič za roditelje', cat: 'Za djecu', meta: '4 min čitanja', by: 'Redakcija', date: '14. 11. 2026.',
      desc: 'Deset minuta koje čuvaju mišiće i dobro raspoloženje.',
      intro: 'Djeca često žele odmah da igraju, ali kratko zagrijavanje pomaže da trening bude ugodniji i sigurniji.',
      facts: [['Trajanje', '10 minuta'], ['Uzrast', '6–12 godina']],
      sections: [
        { title: 'Primjer zagrijavanja', ordered: true, items: [
          'Lagano trčanje oko terena, dva do tri minute.',
          'Krugovi rukama i ramenima, pa naginjanje u stranu.',
          'Poskoci, trčanje s podizanjem koljena i trčanje unazad.',
          'Igra „ne daj lopti da padne”: dodavanja u paru, bez zaustavljanja.',
        ] },
        { title: 'Roditelji, imajte na umu', items: [
          'Dijete treba imati vodu uz sebe.',
          'Obuća treba biti odgovarajuća za podlogu na kojoj se igra.',
          'Ako dijete osjeti bol, treba prestati i odmoriti se.',
        ] },
      ],
      tip: 'Zagrijavanje je najbolje kad liči na igru. Djeca ga tada rado rade.',
    },
    {
      slug: 'kontrola-lopte', icon: 'ball', name: 'Pet vježbi za kontrolu lopte kod kuće', cat: 'Za djecu', meta: '5 min čitanja', by: 'Redakcija', date: '2. 11. 2026.',
      desc: 'Za vježbu je dovoljna lopta i malo prostora u dvorištu.',
      intro: 'Kontrola lopte se uči ponavljanjem. Pet jednostavnih vježbi za mlade igrače, koje se mogu raditi i u dvorištu.',
      facts: [['Potrebno', 'Lopta i malo prostora'], ['Trajanje', '15 minuta']],
      sections: [
        { title: 'Vježbe', ordered: true, items: [
          'Dodavanje zidu: udaraj loptu u zid unutrašnjom stranom stopala i zaustavi je prije sljedećeg dodavanja.',
          'Vođenje lopte u slalomu: postavi pet čunjeva (ili plastičnih boca) i vodi loptu oko njih.',
          'Žongliranje: pokušaj izbaciti loptu nogom što više puta bez da dotakne tlo.',
          'Dodir i zaustavljanje: baci loptu uvis, pa je zaustavi jednim dodirom.',
          'Obje noge: svaku vježbu ponovi lijevom i desnom nogom.',
        ] },
      ],
      tip: 'Radije vježbaj petnaest minuta svaki dan nego sat vremena jednom sedmično.',
    },
  ],
  perks: ['Članci o fudbalu iz Bosne i Hercegovine', 'Pravila objašnjena jednostavno', 'Savjeti za mlade igrače'],
  about: { title: 'O nama', text: [
    'Dvanaesti igrač je blog nekoliko prijatelja koji uz fudbal odrastaju. Pišemo o historiji naših klubova, o igračima koje pamtimo i o pravilima igre.',
    'Imamo i savjete za najmlađe: kako se zagrijati, kako vježbati kod kuće i kako uživati u igri. Fudbal je najljepši kad je igra.',
  ] },
  footer: '© 2026 Dvanaesti igrač. Fotografije: Wikimedia Commons.',
}
