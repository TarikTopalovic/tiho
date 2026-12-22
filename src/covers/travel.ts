import type { Cover } from '.'

export const travel: Cover = {
  id: 'travel', path: 'izlet', title: 'Izlet BiH – portal o jednodnevnim i vikend izletima', brand: 'Izlet BiH', tagline: 'Jednodnevni i vikend izleti po Bosni i Hercegovini',
  shell: 'portal', mark: ['Iz', '#1d6b73', '#fff'],
  cats: ['Priroda', 'Gradovi', 'Planine', 'Za djecu'], unit: ['članak', 'članka', 'članaka'],
  hero: { slug: 'kravice', title: 'Kravice, ljetni izlet na Trebižatu', text: 'Vodopad visok oko dvadeset pet metara, desetak kilometara od Ljubuškog, s hladnom vodom za kupanje.', cta: 'Pročitaj članak' },
  section: 'Najnovije s puta', search: 'Traži mjesto ili izlet…',
  items: [
    {
      slug: 'kravice', img: 'travel-kravice', name: 'Kravice na Trebižatu', cat: 'Priroda', meta: '6 min čitanja', by: 'Adnan S.', date: '9. 12. 2026.',
      desc: 'Vodopad u obliku potkovice, hladna voda i jedan dan bez žurbe.',
      intro: 'Kravice su vodopad na rijeci Trebižat, desetak kilometara od Ljubuškog i nešto manje od sata vožnje od Mostara. Visoke su oko 25 metara, a široke oko 120, pa se dobro vide i s ograde i s jezera ispod. Najbolje ih je obići ljeti, kad se može kupati, ali i u proljeće, kad je vode najviše.',
      facts: [['Rijeka', 'Trebižat'], ['Visina', 'oko 25 m'], ['Širina', 'oko 120 m'], ['Najbliži grad', 'Ljubuški'], ['Ulaznica i parking', 'provjerite prije polaska'], ['Radno vrijeme', 'provjerite prije polaska']],
      sections: [
        { title: 'Šta nam je trebalo', items: ['kupaći i peškir, ali i patike za kamenje (voda je hladna, a dno klizavo)', 'vodootporna torba za telefon i dokumente', 'voda i nešto za jelo, iako uz jezero ima ugostiteljskih objekata', 'sunčane naočale i kapa, jer hlada ima samo uz šumu'] },
        { title: 'Kako smo se rasporedili', ordered: true, items: [
          'Stigli smo prije devet, dok nije bilo gužve na stazi i dok je jezero mirno.',
          'Prvo smo se spustili stazom do vode i obišli vodopad sa strane.',
          'Pred podne smo se kupali u plićaku ispod vodopada.',
          'Poslije ručka smo se popeli do vidikovca, odakle se vidi cijela potkovica.',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Gužva i sezona', text: [
          'Vikendom u julu i avgustu je pun parking i puno ljudi u vodi. Ako možete, dođite radnim danom ili rano ujutro. Mi smo u maju, na prvom toplom danu, imali jezero gotovo za sebe, ali je voda bila ledena.',
          'Po kiši i poslije nje staza je blatnjava i klizava, pa ponesite obuću s dobrim đonom. Ako je proljeće bilo kišno, vodopad izgleda moćnije, ali kupanje je ponekad ograničeno, pa pitajte na ulazu.',
        ] },
        { type: 'quotes', title: 'Komentari', items: [
          ['Ines B.', 'Bili smo prošlog ljeta s djecom od 5 i 8 godina. Staza je malo strma, ali su izdržali. Najviše su voljeli plićak.', '15. 12. 2026.'],
          ['Izlet BiH', 'Hvala, korisno. Mlađoj djeci dobro dođu sandale za vodu, kamenje je oštro.', 'odgovor'],
          ['Mirza T.', 'Može li se doći autobusom iz Mostara?', '17. 12. 2026.'],
          ['Izlet BiH', 'Redovne linije do samog vodopada nismo našli. Provjerite raspored na autobusnoj stanici ili razmislite o autu ili organizovanom prevozu.', 'odgovor'],
        ] },
      ],
      tip: 'Povezati Kravice s Počiteljem ili Blagajem je dobar plan za dva dana, jer su sva tri mjesta u istoj regiji.',
    },
    {
      slug: 'una-strbacki-buk', img: 'travel-una', name: 'Una kod Bihaća i Štrbački buk', cat: 'Priroda', meta: '7 min čitanja', by: 'Lejla M.', date: '21. 11. 2026.',
      desc: 'Najveći slap u nacionalnom parku, uz drvene staze i staru stanicu.',
      intro: 'Nacionalni park Una osnovan je 2008. godine i prostire se uz rijeku Unu, poznatu po bistroj vodi. Štrbački buk je najpoznatiji slap, visok oko 24 metra, južno od Bihaća, na putu prema Martin Brodu. Voda je izuzetno bistra, a boja ovisi o dobu godine i svjetlu.',
      facts: [['Park', 'Nacionalni park Una'], ['Osnovan', '2008. godine'], ['Štrbački buk', 'oko 24 m'], ['Grad', 'Bihać'], ['Ulaznica', 'provjerite prije polaska'], ['Radno vrijeme', 'provjerite prije polaska']],
      sections: [
        { title: 'Šta obići', items: ['Štrbački buk i drvene staze oko njega', 'staru željezničku stanicu kod slapa', 'Martin Brod i Veliki buk, ako imate cijeli dan', 'obalu Une u Bihaću, za mirnu šetnju'] },
        { title: 'Naš raspored', ordered: true, items: [
          'Ujutro smo u Bihaću popili kafu i prošetali uz rijeku.',
          'Do Štrbačkog buka smo stigli prije podne, kad je svjetlo na slapu najljepše.',
          'Obišli smo staze uz slap i nekoliko vidikovaca.',
          'Poslije podne smo nastavili do Martin Broda.',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Kupanje i rafting', text: [
          'Una je hladna i brza, pa je kupanje ograničeno na označena mjesta. Pravila se mijenjaju po sezoni, pa pitajte u parku. Rafting je moguć, a ponuda zavisi od vodostaja i organizatora, pa se prijavite unaprijed.',
          'Za djecu i starije osobe preporučujemo staze na drvenim mostovima, jer su bez strmih dijelova. Ipak, drvo je mokro i klizavo, pa nosite cipele s dobrim đonom.',
        ] },
        { type: 'quotes', title: 'Komentari', items: [
          ['Dino K.', 'Bio sam krajem oktobra, magla nad vodom i skoro nikoga. Slap je u jesen puno veći nego ljeti.', '26. 11. 2026.'],
          ['Izlet BiH', 'Slažemo se, jesen i proljeće su lijepe. Samo provjerite da li je neki dio staze zatvoren.', 'odgovor'],
          ['Alma Š.', 'Je li mjesto prikladno za kolica?', '1. 12. 2026.'],
          ['Izlet BiH', 'Dio staza je ravan, ali ima i stepenica. Prije polaska pitajte upravu parka koji su dijelovi prohodni.', 'odgovor'],
        ] },
      ],
      tip: 'Ponesite nešto toplo čak i ljeti. Uz slap je osjetno hladnije nego na parkingu.',
    },
    {
      slug: 'stolac', img: 'travel-stolac', name: 'Stolac, Bregava i stećci', cat: 'Gradovi', meta: '6 min čitanja', by: 'Sanela K.', date: '30. 10. 2026.',
      desc: 'Mali grad na rijeci Bregavi, četrdesetak kilometara od Mostara.',
      intro: 'Stolac leži na rijeci Bregavi, četrdesetak kilometara od Mostara. Grad je teško stradao u ratu, a dio starog dijela je obnovljen, pa se razlika vidi. Zato se isplati ići polako: uz rijeku, kroz čaršiju i do nekropole, a ne jednim brzim krugom.',
      facts: [['Rijeka', 'Bregava'], ['Radimlja', 'nekropola stećaka, nekoliko kilometara od grada'], ['Svjetska baština', 'stećci, od 2016. godine'], ['Od Mostara', 'oko 40 km'], ['Ulaz na lokalitete', 'provjerite prije polaska']],
      sections: [
        { title: 'Šta obići', items: ['šetnju uz Bregavu', 'Vidoški grad, tvrđavu iznad grada', 'nekropolu stećaka Radimlja', 'Daorson kod Ošanjića, ostatke ilirskog grada Daorsona iz helenističkog razdoblja'] },
      ],
      blocks: [
        { type: 'text', title: 'Stećci', text: [
          'Stećci su srednjovjekovni nadgrobni spomenici, karakteristični za današnju BiH i okolne zemlje. Na Radimlji ih ima više od stotinu, a neki imaju urezane likove, motive lova i jahača. Mi smo prošli između njih bez žurbe, a za objašnjenje smo našli table pored ulaza.',
          'U UNESCO-ovu listu svjetske baštine upisani su 2016. godine kao grupa lokaliteta iz više država. Radimlja je jedan od njih.',
        ] },
        { type: 'gallery', title: 'Bregava u gradu', items: [['travel-bregava', 'Bregava kroz Stolac, s drvećem uz obalu']] },
      ],
      tip: 'Kombinujte Stolac s Počiteljem i Blagajem. Svi su u dolini Neretve i okolini Mostara.',
    },
    {
      slug: 'konjic-i-boracko-jezero', img: 'travel-konjic', name: 'Konjic i Boračko jezero', cat: 'Za djecu', meta: '5 min čitanja', by: 'Tarik H.', date: '14. 9. 2026.',
      desc: 'Kameni most na Neretvi i jezero s plićakom, pogodno za porodice.',
      intro: 'Konjic je poznat po starom kamenom mostu na Neretvi iz 1682. godine, obnavljanom nakon Drugog svjetskog rata, i po drvorezbarstvu. Do Boračkog jezera ima oko dvadesetak kilometara vožnje. Jezero je ledničkog porijekla, okruženo šumom, s plićakom uz obalu koji djeca vole.',
      facts: [['Rijeka', 'Neretva'], ['Stari most', 'iz 1682. godine'], ['Boračko jezero', 'ledničko jezero, oko 20 km od Konjica'], ['Zanat', 'konjičko drvorezbarstvo'], ['Parking i ulaz', 'provjerite prije polaska']],
      sections: [
        { title: 'Plan za porodicu', ordered: true, items: [
          'Ujutro prošetajte čaršijom i pređite stari most.',
          'Do jezera krenite prije podne, da nađete mjesto uz obalu.',
          'Poslije kupanja prošetajte do kraja obale, gdje je mirnije.',
          'Na povratku svratite do neke od radionica drvoreza, ako je otvorena.',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Šta s djecom', text: [
          'Plićak uz obalu je pogodan za mlađu djecu, ali voda se brzo produbljuje, pa ih držite blizu. Dno je kamenito, a voda hladna i u julu, zato su dobre sandale i dječji peškiri.',
          'Starijoj djeci je zanimljiv i bunker ARK D-0 kod Konjica, koji je pripremljen za državni vrh bivše Jugoslavije. Obilazak se obično najavljuje unaprijed, pa provjerite uslove.',
        ] },
        { type: 'gallery', title: 'Jezero', items: [['travel-boracko', 'Boračko jezero, pogled s obale']] },
        { type: 'quotes', title: 'Komentari', items: [
          ['Amra Š.', 'Bile smo prošlog avgusta s dvije curice. Gužve je bilo, ali jezero je veliko i svako nađe svoje mjesto.', '20. 9. 2026.'],
          ['Izlet BiH', 'Hvala. Za gužvu je najbolje doći ranije, ili radnim danom.', 'odgovor'],
        ] },
      ],
      tip: 'Ponesite vlastiti hlad (suncobran ili ćebe), jer uz obalu hlada ima malo.',
    },
    {
      slug: 'lukomir-na-bjelasnici', img: 'travel-lukomir', name: 'Lukomir na Bjelašnici', cat: 'Planine', meta: '7 min čitanja', by: 'Dario P.', date: '2. 8. 2026.',
      desc: 'Najviše selo u zemlji, kamene kuće i kanjon Rakitnice.',
      intro: 'Lukomir je selo na oko 1.500 metara nadmorske visine, iznad kanjona Rakitnice, na Bjelašnici. Kuće su od kamena, s krovovima od drvene šindre, a vidik se otvara tek kad izađete iz zadnje krivine. Mi smo išli u avgustu, kad je selo najživlje, a zimi je često teško dostupno.',
      facts: [['Planina', 'Bjelašnica'], ['Visina', 'oko 1.500 m'], ['Opština', 'Konjic'], ['Zadnji dio puta', 'makadam, provjerite stanje'], ['Smještaj i hrana', 'provjerite prije polaska']],
      sections: [
        { title: 'Šta ponijeti', items: ['planinarske cipele ili čvrste patike', 'vodu, jer u selu ne možete računati na prodavnicu', 'jaknu, čak i u avgustu', 'kartu ili preuzetu stazu, jer signal nije pouzdan'] },
        { title: 'Šta smo radili', ordered: true, items: [
          'Vozili smo se do sela i parkirali na ulazu.',
          'Prošli smo između kuća i izašli na rub kanjona.',
          'Sjeli smo na travu i odmarali pola sata uz pogled.',
          'Vratili smo se istim putem, prije mraka.',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Pješice ili autom', text: [
          'Pješačka tura od Umoljana do Lukomira traje nekoliko sati i pogodna je za one koji su navikli na hodanje. Pitajte planinare u Sarajevu o stanju staze, jer se markacije povremeno brišu.',
          'Autom ide makadamom, uz oprez i dobre gume. Ako je padala kiša, put može biti klizav, pa razmislite o terenskom vozilu ili prevozu s ljudima iz tog kraja.',
        ] },
        { type: 'text', title: 'Poštujte selo', text: ['Selo je naseljeno i žive ljudi koji se bave stočarstvom. Ne ulazite u dvorišta bez dozvole i ne fotografišite ljude bez pitanja. Smeće vratite sa sobom.'] },
      ],
      tip: 'Krenite rano. U poslijepodnevnim satima, nakon dugog puta, vrijeme za povratak brzo ističe.',
    },
    {
      slug: 'prokosko-jezero', img: 'travel-prokosko', name: 'Prokoško jezero na Vranici', cat: 'Planine', meta: '6 min čitanja', by: 'Nermin B.', date: '11. 7. 2026.',
      desc: 'Ledničko jezero na oko 1.600 metara i katun s drvenim kolibama.',
      intro: 'Prokoško jezero je ledničko jezero na planini Vranici, iznad Fojnice, na visini od oko 1.600 metara. Pored njega je katun, sezonsko naselje s drvenim kolibama, a oko jezera pašu konji i krave. Zadnji dio puta je makadam, pa ga treba voziti polako.',
      facts: [['Planina', 'Vranica'], ['Visina', 'oko 1.600 m'], ['Polazište', 'Fojnica'], ['Pristup', 'makadam, pažljivo'], ['Sezona', 'ljeto, do prvog snijega'], ['Noćenje i kampovanje', 'provjerite prije polaska']],
      sections: [
        { title: 'Šta ponijeti', items: ['jakna i kapa, jer je i ljeti hladno', 'planinarske cipele, ako se planira hodanje oko jezera', 'dovoljno vode i hrane', 'vreća za smeće, jer tamo nema kontejnera'] },
        { title: 'Plan dana', ordered: true, items: [
          'Iz Fojnice smo krenuli rano, prije devet.',
          'Vožnja makadamom nam je trajala duže nego što je pokazivala mapa.',
          'Na jezeru smo sjeli uz obalu i prošetali oko njega.',
          'Vratili smo se prije kasnog popodneva, da nas ne uhvati magla.',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Vrijeme na planini', text: [
          'Na ovoj visini vrijeme se mijenja za pola sata. Jutro može biti vedro, a popodne magla ili grmljavina. Ako se nebo naoblači, ne ostajte na otvorenom.',
          'Ljeti pored jezera ima ljudi koji se kupaju, ali voda je vrlo hladna. Mi smo samo umočili noge.',
        ] },
      ],
      tip: 'Ako nemate terensko vozilo, provjerite stanje puta u Fojnici prije nego što krenete.',
    },
    {
      slug: 'travnik', img: 'travel-travnik', name: 'Travnik, grad vezira', cat: 'Gradovi', meta: '6 min čitanja', by: 'Sanela K.', date: '6. 6. 2026.',
      desc: 'Stari grad, Plava voda i ćevapi, putem prema Jajcu.',
      intro: 'Travnik je od 1699. do 1850. godine bio sjedište bosanskih vezira, pa se u gradu osjeti tradicija i stara arhitektura. U Travniku je rođen i Ivo Andrić, a njegova rodna kuća je danas muzej. Grad je dobar za prekid na putu između Sarajeva i Jajca.',
      facts: [['Sjedište vezira', '1699. do 1850.'], ['Poznata ličnost', 'Ivo Andrić, rođen u Travniku'], ['Stari grad', 'tvrđava iznad čaršije'], ['Izvor', 'Plava voda'], ['Muzeji i ulaz', 'provjerite prije polaska']],
      sections: [
        { title: 'Šta obići', items: ['Stari grad i vidik na dolinu', 'Šarenu džamiju i čaršiju', 'rodnu kuću Ive Andrića', 'Plavu vodu, izvor i restorane uz vodu'] },
        { title: 'Naš raspored', ordered: true, items: [
          'Parkirali smo kod čaršije i prošli pješice do Starog grada.',
          'Spustili smo se do Plave vode i ručali uz izvor.',
          'Poslije ručka smo obišli rodnu kuću, a zatim nastavili prema Jajcu.',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Šta jesti', text: ['U Travniku se u svakoj većoj ćevabdžinici nude ćevapi u lepinji, a mnogi uz njih traže kajmak. Mi smo probali jedne i druge, razlike su male, pa nemamo omiljenu adresu. Traže se i sir s obližnjeg Vlašića i domaće pite, ali ponuda zavisi od dana.'] },
        { type: 'quotes', title: 'Komentari', items: [
          ['Zlatan K.', 'Bili smo ljetos usred sedmice, popodne je u čaršiji skoro pusto. Bolje doći prijepodne.', '12. 6. 2026.'],
          ['Izlet BiH', 'Hvala, korisna napomena.', 'odgovor'],
        ] },
      ],
      tip: 'Travnik i Jajce su udaljeni oko pedesetak kilometara, pa su dobri za isti dan.',
    },
    {
      slug: 'trebevic', img: 'travel-trebevic', name: 'Trebević iznad Sarajeva', cat: 'Planine', meta: '6 min čitanja', by: 'Dario P.', date: '19. 4. 2026.',
      desc: 'Žičara, šetnje po šumi i staza s Olimpijade 1984.',
      intro: 'Trebević se diže iznad Sarajeva do oko 1.627 metara. Žičara je 2018. ponovo počela voziti, pa je planina opet na dohvat ruke. Gore je šuma, nekoliko staza i ostaci olimpijske bob-staze iz 1984. godine, danas prekrivene grafitima.',
      facts: [['Visina vrha', 'oko 1.627 m'], ['Žičara', 'ponovo radi od 2018.'], ['Olimpijska staza', 'iz 1984. godine'], ['Cijena karte i vozni red', 'provjerite prije polaska'], ['Polazište', 'Bistrik, Sarajevo']],
      sections: [
        { title: 'Plan', ordered: true, items: [
          'Žičarom iz Bistrika do gornje stanice, bez parkiranja u užem centru.',
          'Odatle šetnja po šumskoj stazi, bez velikog uspona.',
          'Obilazak bob-staze, uz oprez zbog oštećenog betona.',
          'Povratak žičarom ili pješice, ako imate vremena i obuću.',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Bob-staza', text: ['Staza je građena za Zimske olimpijske igre 1984. godine, a u ratu je korištena kao vojni položaj. Danas je prekrivena grafitima i dio je šetnje. Beton je mjestimično oštećen, pa pazite na djecu i na obuću.'] },
      ],
      tip: 'Kad je u gradu vruće, na Trebeviću je obično nekoliko stepeni hladnije. Ponesite jaknu.',
    },
    {
      slug: 'pocitelj', img: 'travel-pocitelj', name: 'Počitelj, grad u kamenu', cat: 'Gradovi', meta: '5 min čitanja', by: 'Emina H.', date: '12. 10. 2025.',
      desc: 'Osmansko naselje na Neretvi, strmim stepenicama do tvrđave.',
      intro: 'Počitelj je utvrđeno naselje na Neretvi, oko trideset kilometara južno od Mostara. Proglašen je nacionalnim spomenikom BiH, a kuće, džamija i sahat-kula leže na padini ispod tvrđave. Ulice su od kaldrme i strme, pa su potrebne dobre cipele.',
      facts: [['Rijeka', 'Neretva'], ['Od Mostara', 'oko 30 km'], ['Hadži Alijina džamija', 'iz 1563. godine'], ['Status', 'nacionalni spomenik BiH'], ['Parking i ulaz', 'provjerite prije polaska']],
      sections: [
        { title: 'Šta obići', items: ['Hadži Alijinu džamiju', 'sahat-kulu', 'medresu i kamene kuće uz stazu', 'tvrđavu na vrhu, s pogledom na Neretvu'] },
      ],
      blocks: [
        { type: 'text', title: 'Uspon', text: ['Do tvrđave vodi uska staza s mnogo stepenica. Ljeti je gore žarko i skoro bez hlada, pa dođite ujutro ili pred večer. Mi smo išli u oktobru i uspon smo odradili za desetak minuta, uz pauzu za slikanje.'] },
        { type: 'faq', title: 'Pitanja', items: [
          ['Je li za kolica?', 'Nije. Ulice su strme i kaldrmisane, a ima mnogo stepenica.'],
          ['Koliko vremena treba?', 'Za mirnu šetnju bez žurbe dovoljna su dva sata, plus vrijeme za jelo.'],
        ] },
      ],
      tip: 'U Počitelju ima nekoliko restorana s terasom iznad rijeke. Dobro je doći prije podne da dobijete stol.',
    },
    {
      slug: 'blagaj-i-vrelo-bune', img: 'travel-blagaj', name: 'Blagaj i vrelo Bune', cat: 'Priroda', meta: '5 min čitanja', by: 'Emina H.', date: '3. 5. 2025.',
      desc: 'Izvor ispod stijene, derviška tekija i stara tvrđava iznad.',
      intro: 'Blagaj je oko dvanaest kilometara od Mostara, a Buna izvire iz pećine ispod visoke stijene. Pored vrela je derviška tekija iz 16. stoljeća, stari kameni objekat uz samu vodu. Na brdu iznad Blagaja nalazi se Stjepan-grad, utvrda iz 15. stoljeća.',
      facts: [['Od Mostara', 'oko 12 km'], ['Rijeka', 'Buna, duga oko 9 km do Neretve'], ['Tekija', 'iz 16. stoljeća'], ['Stjepan-grad', 'utvrda iz 15. stoljeća'], ['Ulaznica u tekiju', 'provjerite prije polaska'], ['Radno vrijeme', 'provjerite prije polaska']],
      sections: [
        { title: 'Šta obići', items: ['vrelo Bune i tekiju', 'stare kuće uz rijeku', 'Stjepan-grad na brdu, ako vam je ostalo snage', 'riblje restorane uz rijeku, za ručak'] },
      ],
      blocks: [
        { type: 'text', title: 'Vrelo i tekija', text: ['Vrelo Bune je jedno od jačih krških izvora u Evropi. Voda izlazi iz pećine ispod stijene i odmah čini rijeku. Tekija je sagrađena uz stijenu, a ulazi se bez obuće, pa ponesite čarape. Prije polaska provjerite pravila ponašanja i odjeće, jer je to i dalje vjerski objekat.'] },
        { type: 'quotes', title: 'Komentari', items: [
          ['Sabina H.', 'Preporučujem da dođete prije deset. Poslije podne dođu autobusi i gužva je velika.', '9. 5. 2025.'],
        ] },
      ],
      tip: 'Ako ste već u Mostaru, Blagaj je kratak izlet i lako se kombinuje sa Počiteljem.',
    },
    {
      slug: 'jajce-i-plivska-jezera', img: 'travel-jajce', name: 'Jajce i Plivska jezera', cat: 'Za djecu', meta: '7 min čitanja', by: 'Tarik H.', date: '17. 8. 2024.',
      desc: 'Vodopad usred grada, katakombe, tvrđava i drveni mlinovi.',
      intro: 'Jajce je grad u kojem se rijeka Pliva uliva u Vrbas preko vodopada visokog oko 17 metara, usred grada. Bio je sjedište posljednjih bosanskih kraljeva, a 1943. u njemu je održano drugo zasjedanje AVNOJ-a. Za djecu je dobro jer se sve vidi na malom prostoru: vodopad, tvrđava, katakombe i, nekoliko kilometara dalje, jezera s drvenim mlinovima.',
      facts: [['Vodopad Pliva', 'oko 17 m'], ['Od Banje Luke', 'oko 70 km'], ['Plivska jezera', 'nekoliko kilometara od grada'], ['Katakombe i muzej', 'provjerite prije polaska'], ['Ulaz u tvrđavu', 'provjerite prije polaska']],
      sections: [
        { title: 'Šta smo radili s djecom', ordered: true, items: [
          'Počeli smo vodopadom, koji se vidi sa mosta i sa donje terase.',
          'Popeli smo se do tvrđave i obišli zidine.',
          'Katakombe su im bile najzanimljivije, jer su mračne i hladne.',
          'Poslijepodne smo otišli na Plivska jezera, gdje smo gledali drvene mlinove i hranili patke.',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Plivska jezera', text: ['Veliko i Malo Plivsko jezero nalaze se nekoliko kilometara od Jajca. Kod Malog jezera su Mlinčići, drveni mlinovi na rijeci. Ljeti se na jezeru voze čamci, a uz obalu je ugostiteljskih objekata. Kupanje i pravila zavise od sezone, pa pitajte na licu mjesta.'] },
        { type: 'gallery', title: 'Jezera', items: [['travel-plivska', 'Kaskade kod restorana Slapovi na Plivskom jezeru']] },
        { type: 'quotes', title: 'Komentari', items: [
          ['Ajla P.', 'Bili smo s dvogodišnjakom. Vodopad i mlinovi su super, ali za katakombe je malo mali.', '24. 8. 2024.'],
          ['Izlet BiH', 'Slažemo se. Katakombe imaju stepenice i polumrak, pa su bolje za djecu od četiri-pet godina.', 'odgovor'],
        ] },
      ],
      tip: 'Do donje terase vodopada vode stepenice, pa mlađu djecu držite za ruku.',
    },
    {
      slug: 'visoko', img: 'travel-visoko', name: 'Visoko i brdo Visočica', cat: 'Gradovi', meta: '6 min čitanja', by: 'Adnan S.', date: '20. 5. 2023.',
      desc: 'Srednjovjekovni Visoki, čaršija i priča oko Visočice.',
      intro: 'Visoko leži na rijeci Bosni, tridesetak kilometara od Sarajeva. U srednjem vijeku je tu bio Visoki, važno sjedište bosanskih vladara, a Stari grad je danas zaštićeni spomenik. Posebna priča je brdo Visočica, oko kojeg se od 2005. godine vode rasprave.',
      facts: [['Rijeka', 'Bosna'], ['Od Sarajeva', 'oko 30 km'], ['Stari grad Visoki', 'zaštićeni spomenik BiH'], ['Park Ravne i tuneli', 'provjerite prije polaska'], ['Čaršija', 'može se obići za sat-dva']],
      sections: [
        { title: 'Šta obići', items: ['čaršiju i staru džamiju Tabhana', 'Stari grad Visoki', 'šetnju do vidikovca na Visočici', 'park Ravne'] },
      ],
      blocks: [
        { type: 'text', title: 'Visočica i piramide', text: [
          'Od 2005. godine brdo Visočica se u medijima naziva Bosanskom piramidom Sunca, što je tvrdnja Semira Osmanagića. Arheolozi i geolozi izvan Visokog ne potvrđuju da je to građevina i većina stručnjaka brdo smatra prirodnim.',
          'Ako idete, idite zbog šetnje i pogleda na grad. O ostalom prosudite sami, a zaključke pitajte stručnjake.',
        ] },
        { type: 'text', title: 'Tabhana', text: ['Naziv Tabhana potiče od riječi za kožarsku radionicu. Visoko je stoljećima bilo poznato po kožarskom zanatu, a ime je ostalo u gradskoj četvrti.'] },
      ],
      tip: 'Visoko je kratak izlet iz Sarajeva, pa ga možete kombinovati s Travnikom u istom danu.',
    },
  ],
  about: { title: 'O portalu', text: [
    'Izlet BiH je mali portal o jednodnevnim i vikend izletima po Bosni i Hercegovini. Pišemo o mjestima koja smo sami obišli, s onim što nam je trebalo kad smo prvi put išli.',
    'Portal vodi nekoliko prijatelja koji putuju vikendom i s ponekim danom godišnjeg odmora. Nismo turistička agencija i ne prodajemo aranžmane.',
    'Cijene ulaznica i radno vrijeme ne navodimo kao činjenice, jer se mijenjaju. Uz svaki članak stoji da to provjerite prije polaska, kod uprave parka, turističke zajednice ili na licu mjesta.',
    'Ako primijetite netačan podatak ili stariju informaciju, ostavite komentar ispod članka. Ispravljamo ono što možemo provjeriti.',
  ] },
  footer: '© 2026 Izlet BiH',
  pages: [
    { slug: 'privatnost', title: 'Privatnost i kolačići', blocks: [
      { type: 'text', title: 'Privatnost', text: ['Portal ne traži registraciju. Komentare objavljujemo s imenom koje upišete, a ne prikupljamo druge lične podatke.', 'Koristimo samo osnovne kolačiće potrebne za prikaz stranice.'] },
    ] },
    { slug: 'uslovi', title: 'Uslovi korištenja', blocks: [
      { type: 'text', title: 'Uslovi', text: ['Tekstovi i fotografije su namijenjeni za lično čitanje. Fotografije pod otvorenim licencama potpisane su imenom autora na dnu stranice.', 'Informacije o putu, cijenama i radnom vremenu su orijentacione. Prije polaska provjerite aktuelno stanje i prilagodite se vremenu i svojoj kondiciji.'] },
    ] },
    { slug: 'ispravke', title: 'Ispravke i prijedlozi', blocks: [
      { type: 'text', title: 'Ispravke', text: ['Ako ste naišli na netačan podatak, napišite komentar ispod članka s onim što ste vidjeli i kad. Provjerit ćemo i ispraviti.', 'Prijedloge za nova mjesta također ostavite u komentaru, pa ćemo ih uvrstiti kad stignemo da ih obiđemo.'] },
    ] },
  ],
  catText: {
    'Priroda': 'Vodopadi, izvori i rijeke koje se mogu obići za jedan dan.',
    'Gradovi': 'Mala mjesta i stari gradovi, bez žurbe i s dobrom obućom.',
    'Planine': 'Sela, jezera i staze na visini, za dane kada je vrijeme stabilno.',
    'Za djecu': 'Izleti u kojima ima šta da se gleda, vode za igru i staza po mjeri.',
  },
  home: [
    { type: 'text', title: 'Prije polaska', text: ['Za sva mjesta provjerite radno vrijeme, cijene i stanje puta, naročito ako idete van sezone. Planinske puteve i makadam ne treba voziti kad je mokro.'] },
  ],
}
