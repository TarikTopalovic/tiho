/// <reference types="vite/client" />
import type { Cover, Item } from '.'
import type { Block } from './types'

const text = (title: string, ...p: string[]): Block => ({ type: 'text', title, text: p })
const faq = (title: string, items: [string, string][]): Block => ({ type: 'faq', title, items })
const table = (title: string, head: string[], rows: string[][], note?: string): Block => ({ type: 'table', title, head, rows, note })
const gallery = (title: string, items: [string, string][]): Block => ({ type: 'gallery', title, items })

const steps = (...s: string[]) => ({ title: 'Kako teče', items: s, ordered: true })
const bring = (...s: string[]) => ({ title: 'Šta ponijeti', items: s })

const items: Item[] = [
  { slug: 'skracivanje-pantalona', img: 'tailor-metar', name: 'Skraćivanje pantalona', cat: 'Prepravke', price: 8, desc: 'Običan porub, porub s manžetom, farmerke.',
    intro: 'Ovo radim najčešće, i na ovome se najbolje vidi zna li neko raditi. Pantalone mjerim na vama, s cipelama u kojima ćete ih nositi, jer dužina zavisi od obuće više nego što ljudi misle. Kod odijela porub šijem ručno, da šav ne ostavi liniju na tkanini.',
    facts: [['Cijena', 'od 8 do 15 KM'], ['Rok', 'isti dan ako ih donesete do 11 h, inače sutra'], ['Ponesite', 'pantalone i cipele u kojima ih nosite'], ['Porub', 'običan 8 KM, s manžetom 12 KM'], ['Farmerke', '15 KM, s originalnim porubom']],
    sections: [bring('pantalone, opeglane ako možete', 'cipele ili sličnu obuću, ne papuče', 'ako su pantalone nove, dugme ili etiketa s mjerom'), steps('Obučete pantalone s cipelama', 'Označim dužinu kredom i pribodem', 'Zašijem dok čekate ili dođete poslije', 'Opeglam i pregledam šavove')],
    blocks: [
      table('Cjenovnik poruba', ['Vrsta', 'Cijena', 'Napomena'], [['Običan porub', '8 KM', 'mašinski, isti konac'], ['S manžetom', '12 KM', 'manžeta 3 do 4 cm'], ['Odijelo, ručni porub', '12 KM', 'bez vidljivog šava'], ['Farmerke, original porub', '15 KM', 'zadržavam stari porub']], 'Cijena je za obje nogavice.'),
      text('Koliko se može skratiti',
        'Do šest ili osam centimetara nema problema. Ako treba više, pogledam da li je porub dovoljno dubok da se ponovo preklopi, a kod nekih farmerki nije. U tom slučaju rez i ponovni porub koštaju isto, ali nogavica izgleda drugačije pri dnu.',
        'Za pantalone s uzorkom koji se ne smije prekinuti pitam prije nego počnem.'),
      faq('Pitanja', [['Mogu li čekati?', 'Za običan porub da, traje oko petnaest minuta. Ako je gužva, recite pa ćemo se dogovoriti.'], ['Šta ako promijenim cipele?', 'Za potpetice i za ravne tenisice mjera je različita, izaberite one koje nosite najčešće.'], ['Radite li i dječije pantalone?', 'Da, isto je 8 KM, a ako dijete raste, ostavim dublji porub.']]),
    ],
    tip: 'Dođite u cipelama koje ćete nositi uz pantalone. Dužina uz tenisice i uz potpetice razlikuje se i do tri centimetra.' },

  { slug: 'suzavanje-pantalona', img: 'tailor-igle', name: 'Sužavanje pantalona i hlača', cat: 'Prepravke', price: 15, desc: 'Nogavice, struk ili oboje, i za odijelo.',
    intro: 'Sužavam po šavu, tako da se linija pantalona ne mijenja. Moram vidjeti ima li u šavu rezerve, pa pogledam prije nego što se dogovorimo za cijenu. Ako je šav već podrezan, ne mogu raditi, i to kažem odmah.',
    facts: [['Cijena', 'od 15 do 25 KM'], ['Rok', 'dva do tri dana'], ['Ponesite', 'pantalone; za odijelo i sako'], ['Nogavice', 'od koljena naniže 15 KM'], ['Struk i sjedalo', '25 KM']],
    sections: [bring('pantalone, dobro bi bilo opeglane', 'ako ih sužavate zbog mršavljenja, probajte ih prije nego dođete', 'za odijelo ponesite i sako, da se složi linija'), steps('Obučete pantalone, pribodem na vama', 'Pogledam rezervu u šavovima', 'Dogovorimo cijenu', 'Rasparam, suzim, opeglam')],
    blocks: [
      table('Cjenovnik', ['Šta sužavamo', 'Cijena'], [['Nogavice od koljena naniže', '15 KM'], ['Cijela nogavica od struka', '20 KM'], ['Struk, straga', '18 KM'], ['Struk i sjedalo', '25 KM']]),
      text('Šta ne mogu',
        'Ne mogu suziti pantalone kojima je rezerva u šavu manja od centimetra. Ne mogu ni proširiti ono što je već prerezano. Ako je pantalona kupljena s namjerom da se skraćuje i sužava, uzmite jednu veličinu veću, nikad manju.',
        'Elastične materijale i štof sužavam drugačije nego pamuk, pa mi recite od čega su ako to znate.'),
      faq('Pitanja', [['Može li se suziti odjednom i struk i nogavica?', 'Može, ali računam posebno. Obično dogovorimo cijenu na licu mjesta.'], ['Kvari li se model?', 'Ne, ako se ne suzi previše. Do pet centimetara po nogavici ne primijetite razliku.']]),
    ] },

  { slug: 'prepravka-sakoa', img: 'tailor-skare', name: 'Prepravka sakoa', cat: 'Prepravke', price: 20, desc: 'Rukavi, bokovi i dužina.',
    intro: 'Sako se prepravlja teže od pantalona, i zato ga radim samo u dane kad imam mir. Rukavi se skraćuju s ruba ili od ramena, zavisno od toga ima li funkcionalnih dugmadi. Bokove sužavam po unutrašnjem šavu, a ramena ne dirajem, jer to nije prepravka nego novo šivenje.',
    facts: [['Cijena', 'od 20 do 60 KM'], ['Rok', 'tri do pet dana'], ['Ponesite', 'sako, i košulju koju nosite ispod'], ['Rukavi', '20 KM, 30 KM s funkcionalnim dugmadima'], ['Bokovi', '35 KM']],
    sections: [bring('sako i košulju ispod', 'ako nosite sat, ponesite ga, rukav se mjeri do ručnog zgloba', 'rezervno dugme, ako ga imate'), steps('Obučete sako preko košulje', 'Pribodem rukave i bokove na vama', 'Rasparam, skratim, opeglam', 'Provjera i probanje')],
    blocks: [
      table('Cjenovnik', ['Šta radimo', 'Cijena', 'Rok'], [['Skraćivanje rukava', '20 KM', '3 dana'], ['Skraćivanje s funkcionalnim dugmadima', '30 KM', '4 dana'], ['Sužavanje bokova', '35 KM', '4 dana'], ['Rukavi i bokovi zajedno', '60 KM', '5 dana']], 'Skraćivanje sakoa u ramenima ne radim.'),
      text('Funkcionalna dugmad',
        'Na boljim sakoima na rukavu su dugmad koja se zaista otkopčavaju. Kad se rukav skraćuje, ta dugmad se prišivaju na novu dužinu, i taj posao traži najviše pažnje. Zato je skuplje.'),
      faq('Pitanja', [['Hoće li sako izgledati isto?', 'Ako nije skraćen previše, hoće. Do pet centimetara rukavi i bokovi se mijenjaju bez promjene linije.'], ['Radite li kožne sakoe?', 'Ne. Za kožu idite obućaru ili kožarskom majstoru, ja radim samo tekstil.']]),
    ] },

  { slug: 'porub-suknja', img: 'tailor-maneken', name: 'Porub na suknji', cat: 'Prepravke', price: 10, desc: 'Skraćivanje ili novi porub, i šlicevi.',
    intro: 'Suknja se skraćuje na vama, uz cipele i tijelom koje stoji uspravno. Kod plisirane i kroz šlic pazim da se linija nabora ne prekine. Šifon i svilu porubljujem ručno, jer mašina povuče tkaninu.',
    facts: [['Cijena', 'od 10 do 18 KM'], ['Rok', 'isti dan ili sutra'], ['Ponesite', 'suknju i cipele s kojima ćete je nositi'], ['Običan porub', '10 KM'], ['Šlic ili zaobljen rub', '14 KM']],
    sections: [bring('suknju, opeglanu', 'cipele s petom kakvu nosite', 'za tanku tkaninu navedite koja je'), steps('Obučete suknju i stanete uspravno', 'Označim dužinu kredom oko cijelog struka', 'Zašijem, mašinski ili ručno', 'Opeglam rub')],
    blocks: [
      table('Cjenovnik', ['Vrsta', 'Cijena'], [['Običan, pravi rub', '10 KM'], ['Šlic ili zaobljen rub', '14 KM'], ['Šifon, svila, ručni porub', '18 KM'], ['Plisirana suknja', '18 KM']]),
      text('O dužini',
        'Dužina suknje bira se uz cipele i uz sebe. Do koljena je najlakša, a ispod koljena najteže pogoditi. Ako ne znate, ostavite mi je i dođite sutra, pa ćemo pogledati dvije dužine.'),
      faq('Pitanja', [['Može li se suknja produžiti?', 'Samo ako ima podšavni rub. Kod većine je to dva do tri centimetra.'], ['Skraćujete li i haljine?', 'Da, po istoj cijeni kao suknje.']]),
    ] },

  { slug: 'zamjena-patentnog-zatvaraca', img: 'tailor-patent', name: 'Zamjena patentnog zatvarača', cat: 'Popravke', price: 10, desc: 'Hlače, suknje, jakne i kaputi.',
    intro: 'Patent često zapne na jednom mjestu, ali tek kad ga vidim znam da li je popravljiv ili treba novi. Ako je pukao jedan zubac, rijetko je vrijedno popravke, bolje je staviti novi. Patente držim u radnji u najčešćim dužinama i bojama.',
    facts: [['Cijena', 'od 10 do 20 KM'], ['Rok', 'do dva sata za hlače, dva dana za jakne i kapute'], ['Ponesite', 'komad, i stari patent ako ga imate'], ['Patent u radnji', 'od 3 do 8 KM'], ['Duga jakna ili kaput', '20 KM']],
    sections: [bring('komad na kome je patent', 'ako imate, isti ili sličan patent za dužinu i boju', 'kaput ili jaknu ako se patent kači na postavu'), steps('Pogledam patent i tkaninu', 'Dogovorimo dužinu i boju', 'Rasparam stari, ušijem novi', 'Probamo da radi glatko')],
    blocks: [
      table('Cjenovnik', ['Komad', 'Rad', 'Patent'], [['Hlače, suknja', '10 KM', '3 KM'], ['Jakna, duks', '15 KM', '5 KM'], ['Kaput, dugi', '20 KM', '8 KM'], ['Torba, jastuk', '10 KM', '3 KM']], 'Patent iz radnje se računa posebno.'),
      text('Zašto patent zapne',
        'Najčešće je krivac tkanina koja se uvuče među zupce. Drugi razlog je otkinut zubac, i treći je da se klizač s godinama raširi. Za prva dva nema popravke, za treći ponekad može stezanjem.',
        'Ako patent zapne baš na kraju, pokušajte ga prije dolaska natrljati običnom olovkom ili sapunom. Često pomogne dok ne stignete u radnju.'),
      faq('Pitanja', [['Može li se promijeniti boja patenta?', 'Može, ali isto traje. Boja se bira kad dođete, imam ih u desetak tonova.'], ['Radite li i patente na čizmama?', 'Ne, to radi obućar.']]),
    ] },

  { slug: 'popravka-postave-kaputa', img: 'tailor-postava', name: 'Popravka postave kaputa', cat: 'Popravke', price: 35, desc: 'Pocijepana postava, rukavi, zamjena cijele.',
    intro: 'Postava se najčešće pocijepa ispod pazuha i po šavu na leđima, jer tu trpi najviše. Ako je pocijepan samo jedan šav, preštepam ga za 35 KM. Ako je postava propala u cijelosti, mijenjam je i radim tri puta duže.',
    facts: [['Cijena', 'od 35 do 70 KM'], ['Rok', 'pet do sedam dana'], ['Ponesite', 'kaput, i komad postave ako imate'], ['Jedan šav', '35 KM'], ['Cijela postava', '70 KM, plus materijal']],
    sections: [bring('kaput', 'komad postave ili obrubna etiketa ako je ima', 'ako je zimski, recite da li je s uloškom'), steps('Pogledam kaput i postavu', 'Dogovorimo šta se radi: šav, rukavi ili cijela', 'Rasparam i ušijem novu postavu', 'Probamo na vama')],
    blocks: [
      table('Cjenovnik', ['Šta radimo', 'Cijena'], [['Popravak jednog šava', '35 KM'], ['Zamjena postave u rukavima', '45 KM'], ['Zamjena postave u tijelu', '55 KM'], ['Cijela postava', '70 KM']], 'Tkanina za postavu računa se posebno, oko 6 KM po metru.'),
      text('Koja postava',
        'Za kaput je najbolja viskoza ili poliester s malo viskoze, jer diše i ne naelektriše se. Tanki poliester se brzo pohaba, pa ga ne preporučujem. Mogu vam pokazati uzorke i dati da opipate.',
        'Ako je kaput vuneni i star, često je isplativije promijeniti cijelu postavu nego krpiti.'),
      faq('Pitanja', [['Može li se zamijeniti postava na jakni?', 'Može, ali je jakna teža za rad. Cijena je oko 80 KM.'], ['Koliko traje popravka?', 'Jedan šav je gotov za dva dana, cijela postava za sedam.']]),
    ] },

  { slug: 'krpljenje', img: 'tailor-krpljenje', name: 'Krpljenje', cat: 'Popravke', price: 5, desc: 'Rupe na džemperu, čarapama, laktovima.',
    intro: 'Kad se rupa pojavi na vunenom džemperu ili čarapi, nije kraj. Krpim ručno, na drvenom jajetu, tako da zakrpa ima istu strukturu kao pletivo oko nje. Ako imate ostatak vune, donesite je. Ako nemate, tražim najbližu boju.',
    facts: [['Cijena', 'od 5 do 15 KM'], ['Rok', 'isti dan do tri dana'], ['Ponesite', 'komad i ostatak vune ili tkanine'], ['Čarapa', '5 KM'], ['Džemper, lakat', '10 do 15 KM']],
    sections: [bring('komad s rupom, opran', 'ostatak vune ili konca, ako imate', 'za džemper recite sastav: vuna, pamuk ili akril'), steps('Pogledam rupu i okolinu', 'Provjerim ima li još tankih mjesta', 'Pletem preko rupe na drvenom jajetu', 'Prepeglam preko vlažne krpe')],
    blocks: [
      table('Cjenovnik', ['Komad', 'Cijena'], [['Čarapa, mala rupa', '5 KM'], ['Džemper, rupa do 3 cm', '10 KM'], ['Džemper, rupa do 6 cm', '15 KM'], ['Pamučna zakrpa na laktu', '8 KM']]),
      text('Šta se može, a šta ne',
        'Vunu mogu krpiti uglavnom uvijek. Akril i viskozu teže, jer se konac ne drži. Ako je tkanina tanka oko rupe, kažem vam da će se ponovo otvoriti, pa se dogovorimo da pojačam i okolinu.',
        'Kožu, krzno i gumu ne krpim, za to nemam alat ni iskustvo.'),
      faq('Pitanja', [['Hoće li se vidjeti?', 'Vidjet će se kao krpa, ali ravna i čvrsta, bez kvrga. Ako je boja ista, ne primijeti se iz daljine.'], ['Radite li i sa džinsom?', 'Da, zakrpa s unutarnje strane, 8 KM.']]),
    ] },

  { slug: 'popravka-savova', img: 'tailor-konac', name: 'Popravka šavova i dugmadi', cat: 'Popravke', price: 3, desc: 'Raspuknut šav, otpalo dugme, ušica.',
    intro: 'Sitni poslovi koji ne traju dugo, a nikome ne padne na pamet da bi to bilo vrijedno ići kod krojača. Dugme prišijem za tri minuta, a šav za deset. Mnogi donesu košulju ujutro i uzmu je na povratku s posla.',
    facts: [['Cijena', 'od 3 do 8 KM'], ['Rok', 'dok čekate ili isti dan'], ['Ponesite', 'komad i dugme ako ga imate'], ['Dugme', '3 KM, svako sljedeće 1 KM'], ['Šav', 'od 5 do 8 KM']],
    sections: [bring('komad kojem je potrebna popravka', 'dugme ili konac iste boje ako ih imate')],
    blocks: [
      table('Cjenovnik', ['Šta radimo', 'Cijena'], [['Prišivanje dugmeta', '3 KM'], ['Svako sljedeće dugme', '1 KM'], ['Popravak šava do 15 cm', '5 KM'], ['Popravak dužeg šava', '8 KM'], ['Zamjena ušice ili petlje', '4 KM']]),
      text('Zašto se šav raspara',
        'Konac se istroši prije tkanine, naročito na mjestima gdje se odjeća najviše savija, ispod ruke i na sjedalu pantalona. Čim primijetite da šav popušta, donesite komad odmah. Popravak malog dijela traje pet minuta, a ako pustite da pukne do kraja, dvadeset.'),
      faq('Pitanja', [['Imate li dugmad u radnji?', 'Imam nekoliko kutija dugmadi u najčešćim veličinama i bojama, za košulje i kapute.'], ['Šijete li na licu mjesta?', 'Za dugme i kratak šav da, čekate petnaest minuta.']]),
    ] },

  { slug: 'suknja-po-mjeri', img: 'tailor-suknja', name: 'Suknja po mjeri', cat: 'Šivanje po mjeri', price: 60, desc: 'Prava, A-linija ili plisirana.',
    intro: 'Suknju krojim prema vašim mjerama, ne prema broju s etikete. Biram tkaninu s vama, uzimam mjere i pravim jednu probu prije nego što završim. Suknja je najlakši komad za početak, a najteže ju je pogoditi u struku.',
    facts: [['Cijena', 'od 60 do 90 KM, bez tkanine'], ['Rok', 'sedam do deset dana'], ['Ponesite', 'tkaninu ili izaberite u radnji; omiljenu suknju kao uzorak'], ['Tkanina', 'oko 1,5 do 2 m'], ['Probe', 'jedna, a po potrebi dvije']],
    sections: [bring('tkaninu, ili je biramo u radnji', 'suknju koja vam dobro stoji, kao uzorak', 'cipele u kojima ćete je nositi'), steps('Mjere: struk, bokovi, dužina', 'Izaberemo model i tkaninu', 'Krojim i šijem, proba kad je grubo gotova', 'Završni rub i peglanje')],
    blocks: [
      table('Cjenovnik', ['Model', 'Cijena', 'Tkanina'], [['Prava suknja', '60 KM', 'oko 1,2 m'], ['A-linija', '70 KM', 'oko 1,5 m'], ['Plisirana suknja', '90 KM', 'oko 2,5 m'], ['S podstavom', '+15 KM', 'plus postava']], 'Tkanina se računa posebno, najčešće 8 do 25 KM po metru.'),
      text('Šta tačno uzimam',
        'Mjere uzimam u struku, preko bokova, preko najšireg dijela i dužinu od struka do željenog ruba. Ako suknja ima šlic, znam gdje da ga postavim. Ako imate omiljenu suknju koja vam stoji, donesite je i kopirat ću je.'),
      faq('Pitanja', [['Mogu li donijeti tkaninu?', 'Možete, samo recite koliko je, da znam da li je dovoljno.'], ['Šijete li po slici iz časopisa?', 'Pokušam, ali samo ako je model jednostavan. Za složene krojeve recite unaprijed.']]),
    ] },

  { slug: 'haljina-po-mjeri', img: 'tailor-masina', name: 'Haljina po mjeri', cat: 'Šivanje po mjeri', price: 110, desc: 'Jednostavna haljina za svadbu, posao ili slavlje.',
    intro: 'Haljinu šijem uz dvije probe i ne mogu je raditi na brzinu, pa je rok dvije do tri sedmice. Najčešće su svadbe i mature, pa se zakazuje mjesec dana unaprijed.',
    facts: [['Cijena', 'od 110 do 160 KM, bez tkanine'], ['Rok', 'dvije do tri sedmice'], ['Probe', 'dvije'], ['Ponesite', 'tkaninu, cipele, ako je moguće i donje rublje'], ['Zakazivanje', 'u radnji, mjesec unaprijed za svadbe']],
    sections: [bring('tkaninu s računom, ako ste je kupili', 'cipele za proslavu', 'donje rublje koje ćete nositi ispod', 'sliku modela ili haljinu koja vam se sviđa'), steps('Razgovaramo o modelu i tkanini', 'Uzmem mjere', 'Prva proba na grubo prešivenom kroju', 'Druga proba, završni rub i peglanje')],
    blocks: [
      table('Cjenovnik', ['Model', 'Cijena', 'Tkanina'], [['Jednostavna, bez rukava', '110 KM', 'oko 2 m'], ['S rukavima', '130 KM', 'oko 2,5 m'], ['Duga, za svečanost', '160 KM', 'oko 3,5 m']], 'Podstava se računa posebno.'),
      text('Šta preporučujem',
        'Za prvu haljinu po mjeri uzmite jednostavan model: ravan struk, bez puno ukrasa. Što je model komplikovaniji, to je veća šansa da nešto ne sjedne kako treba. Kažem odmah ako model nije za mene.',
        'Tkaninu kupite tek kad se dogovorimo za model. Neke tkanine traže više materijala ili posebne igle, pa je dobro znati to unaprijed.'),
      faq('Pitanja', [['Može li se haljina narediti za dva dana?', 'Ne mogu. Ako je prepravka, da. Ako je novo šivenje, ne.'], ['Šijete li vjenčanice?', 'Ne. Radim obične i svečane haljine, ne vjenčanice.']]),
    ] },

  { slug: 'zavjese-po-mjeri', img: 'tailor-zavjese', name: 'Zavjese po mjeri', cat: 'Kućni tekstil', price: 12, desc: 'Šivenje po mjeri prozora, štanga ili šina.',
    intro: 'Zavjese šijem od tkanine koju izaberete ili donesete. Cijena je po metru širine gotove zavjese, ne po metru tkanine. Sve što trebam je tačna mjera prozora i vrsta karnerice, a ostalo riješimo u radnji.',
    facts: [['Cijena', 'od 12 do 20 KM po metru širine'], ['Rok', 'pet do sedam dana'], ['Ponesite', 'mjere prozora i tkaninu'], ['Nabor', 'dva puta širina prozora'], ['Dužina', 'do poda ili do klupice']],
    sections: [bring('širinu karnerice, ne prozora', 'visinu od štange do poda ili klupice', 'tkaninu, ili se dogovorimo da je izaberete u radnji', 'fotografiju prozora, ako mjere ne možete uzeti sami'), steps('Donesete mjere i tkaninu', 'Izračunam količinu i nabor', 'Šijem i podrubim na traženu dužinu', 'Preuzmete u radnji')],
    blocks: [
      table('Cjenovnik po metru širine', ['Vrsta', 'Cijena', 'Napomena'], [['Ravna traka', '12 KM', 'bez nabora'], ['Nabor, traka za kukice', '15 KM', 'najčešće'], ['Karike ili omče', '18 KM', 'za štangu'], ['Dvostruka s postavom', '20 KM', 'teže zavjese']], 'Tkanina se računa posebno. Za nabor treba tkanina široka dva puta koliko i prozor.'),
      text('Kako mjeriti',
        'Mjerite širinu karnerice, a ne prozora, jer zavjesa mora pokriti i ono što strši sa strane. Za visinu, od štange do poda ili klupice, i oduzmite jedan centimetar da ne vuče po podu. Ako niste sigurni, dođite s metrom pa ćemo zajedno.',
        'Prije šivenja tkaninu operite, jer pamuk i lan se skupe za dva do tri posto. Inače će vam zavjesa poslije prvog pranja biti kraća nego što ste željeli.'),
      faq('Pitanja', [['Skraćujete li gotove zavjese?', 'Da, od 6 KM po komadu. Donesite ih opeglane.'], ['Koliko tkanine treba za prozor od 1,5 m?', 'Za nabor oko 3 metra širine, i visina plus 20 cm za porub.']]),
    ] },

  { slug: 'navlake-za-jastuke', img: 'tailor-tkanina', name: 'Navlake i jastučnice po mjeri', cat: 'Kućni tekstil', price: 8, desc: 'Jastučnice, navlake za jorgan, čaršafi.',
    intro: 'Kad vam ne odgovara gotova veličina, jastučnicu ili navlaku sašijem tačno za vaš jastuk. Najčešće su nestandardni madraci i stari jorgani, kojima gotove navlake ne dolaze. Tkaninu možete donijeti ili izabrati u radnji.',
    facts: [['Cijena', 'od 8 do 25 KM'], ['Rok', 'tri do četiri dana'], ['Ponesite', 'jastuk ili jorgan i tkaninu'], ['Jastučnica', '8 KM'], ['Navlaka za jorgan', '25 KM']],
    sections: [bring('jastuk, jorgan ili madrac koji se oblaže', 'tkaninu, oprano i ispeglano', 'po želji patent ili dugme'), steps('Izmjerim jastuk ili jorgan', 'Izaberemo zatvaranje: patent, dugme ili preklop', 'Šijem i pregledam šavove', 'Proba na jastuku')],
    blocks: [
      table('Cjenovnik', ['Komad', 'Cijena', 'Tkanina'], [['Jastučnica, jednostavna', '8 KM', 'oko 0,6 m'], ['Jastučnica s patentom', '12 KM', 'oko 0,6 m'], ['Čaršaf po mjeri', '20 KM', 'oko 3 m'], ['Navlaka za jorgan', '25 KM', 'oko 4 m']], 'Tkanina se računa posebno.'),
      text('Zašto po mjeri',
        'Ako je jastuk 40×60 cm, pa mu nađete jastučnicu 50×70, bit će mlitav i ružno će visjeti. Po mjeri će stajati ravno i čvrsto, a šije se za sat vremena. Isto vrijedi i za navlake za jorgane koji nisu standardne veličine.'),
      faq('Pitanja', [['Mogu li donijeti staru jastučnicu kao uzorak?', 'Možete, pa ću prekrojiti po njoj.'], ['Radite li navlake za sofu?', 'Samo male, za jastuke. Za cijelu sofu nemam dovoljno velik stol.']]),
    ] },
]

const home: Block[] = [
  text('Kako radim', 'Radnju vodim sama već dvadeset godina. Većinu posla čine prepravke, jer ljudi kupuju konfekciju i onda im ne stoji. Prvo pogledam komad i pitam šta vam smeta, pa tek onda kažem šta se može, koliko košta i kada je gotovo.', 'Cijene u cjeniku su od-cijene. Tačnu kažem kad vidim komad, prije nego što počnem.'),
  gallery('Iz radnje', [['tailor-trake', 'Krojački metri, ima ih u svakoj ladici'], ['tailor-naprstak', 'Naprstak, još uvijek ga koristim za debelu tkaninu'], ['tailor-iglice', 'Igle za različite tkanine, od tanke svile do džinsa']]),
]

const pages: NonNullable<Cover['pages']> = [
  { slug: 'rokovi-i-preuzimanje', title: 'Rokovi i preuzimanje', blocks: [
    text('Koliko traje', 'Skraćivanje i sitne popravke radim dok čekate ili isti dan, ako ih donesete prije podne. Većina ostalih prepravki traje dva do pet dana, a šivenje po mjeri sedam dana do tri sedmice. Tačan rok kažem kad pogledam komad, pa ga upišem na listić.', 'Svaki komad dobije listić s brojem, vašim imenom i datumom kad je gotov. Preuzima se uz listić, a ako ga izgubite, dovoljno je da kažete ime.'),
    table('Rokovi po vrstama', ['Usluga', 'Rok'], [['Skraćivanje pantalona', 'isti dan'], ['Zamjena patenta, hlače', 'do 2 sata'], ['Prepravka sakoa', '3 do 5 dana'], ['Popravka postave', '5 do 7 dana'], ['Suknja po mjeri', '7 do 10 dana'], ['Haljina po mjeri', '2 do 3 sedmice']]),
    text('Preuzimanje', 'Komad čuvam mjesec dana poslije dogovorenog roka. Ako ne možete doći, javite se u radnju pa ćemo se dogovoriti.'),
  ] },
  { slug: 'placanje-i-reklamacije', title: 'Plaćanje i reklamacije', blocks: [
    text('Plaćanje', 'Plaća se gotovinom pri preuzimanju. Kartice ne primam. Za veće poslove, kao što su haljina ili zavjese, uzimam polovinu unaprijed, a ostalo pri preuzimanju.'),
    faq('Ako nešto nije dobro', [['Šta ako prepravka ne stoji kako treba?', 'Donesite je nazad, popravit ću je besplatno u roku od 14 dana. Ako je greška moja, ne naplaćujem ništa.'], ['Šta ako se šav popusti?', 'Za šavove koje sam šila vrijedi garancija tri mjeseca. Donesite komad, popravit ću ga.'], ['Šta ako tkanina pukne?', 'Ako je stara ili tanka, kažem to prije posla. Ne mogu garantovati za tkaninu koja je već istrošena.']]),
  ] },
  { slug: 'mjere-za-zavjese', title: 'Kako se mjere zavjese', blocks: [
    text('Šta izmjeriti', 'Za zavjesu su potrebne dvije mjere. Širina karnerice, ne prozora, i visina od štange ili šine do poda ili do klupice. Mjeri se metrom od krojača ili običnim čeličnim metrom, ne špagom, jer se rasteže.'),
    table('Tabela za zavjese', ['Prozor', 'Širina zavjese s naborom', 'Tkanine otprilike'], [['100 cm', '200 cm', '2 m'], ['150 cm', '300 cm', '3 m'], ['200 cm', '400 cm', '4 m'], ['300 cm', '600 cm', '6 m']], 'Visina se dodaje posebno: visina zavjese plus 20 cm za porub.'),
  ] },
]

export const tailor: Cover = {
  id: 'tailor', path: 'usluga', title: 'Krojačka radnja Mirsada – prepravke i šivenje, Tuzla', brand: 'Krojačka radnja Mirsada', tagline: 'Prepravke i šivenje u Tuzli',
  cats: ['Prepravke', 'Popravke', 'Šivanje po mjeri', 'Kućni tekstil'], unit: ['usluga', 'usluge', 'usluga'],
  shell: 'local', mark: ['M', '#7a2e3a', '#fff', true],
  hero: { slug: 'skracivanje-pantalona', title: 'Prepravke i popravke, često isti dan', text: 'Skraćivanje, sužavanje i zatvarači. Većinu pantalona vraćam isti dan ako ih donesete prije podne.', cta: 'Cjenovnik' },
  section: 'Cjenovnik', search: 'Traži uslugu…', items, home, pages,
  catText: {
    Prepravke: 'Prepravke su većina posla: skraćivanje, sužavanje, porub, rukavi na sakou. Cijene su od-cijene, pa tačnu kažem kad vidim komad. Pantalone se mjere na vama, s cipelama koje nosite, jer to najviše utiče na dužinu.',
    Popravke: 'Zatvarači, postava, šavovi, dugmad i krpljenje. Dolazite s komadom, ja kažem da li se isplati popraviti ili je bolje uzeti novi. Ako se ne isplati, kažem to otvoreno.',
    'Šivanje po mjeri': 'Suknje i jednostavne haljine šijem po vašim mjerama, uz jednu ili dvije probe. Tkaninu možete donijeti ili izabrati u radnji. Rok je od sedam dana do tri sedmice, zavisno od modela.',
    'Kućni tekstil': 'Zavjese, jastučnice, navlake i čaršafi po mjeri. Najčešće dolazite s mjerama prozora ili sa starim jastukom koji nema standardnu veličinu. Cijena je po metru širine ili po komadu.',
  },
  info: { address: 'Turalibegova 18, Tuzla', hours: [['Ponedjeljak–petak', '8–16 h'], ['Subota', '8–13 h'], ['Nedjelja', 'zatvoreno']], lines: ['Plaćanje gotovinom pri preuzimanju', 'Za šivenje po mjeri uzimam polovinu unaprijed', 'Parking u dvorištu, ulaz pored pekare'] },
  list: { title: 'Materijal iz radnje', rows: [['Patentni zatvarač, kratki', '3 KM'], ['Patentni zatvarač, dugi', '5 do 8 KM'], ['Dugme, komad', '0,50 KM'], ['Konac, kalem', '2 KM'], ['Postava, metar', '6 KM'], ['Elastika, metar', '1,50 KM']] },
  about: { title: 'O radnji', text: [
    'Krojačka radnja Mirsada radi u Tuzli od 2006. godine, u Turalibegovoj. Vodim je sama, s jednom mašinom koja je stara koliko i radnja i jednom koja je mlađa. Prepravke, popravke, šivenje po mjeri i kućni tekstil.',
    'Počela sam kod kuće, za komšije, na mašini koju sam naslijedila od tetke. Prve godine su bile najteže, jer niko ne vjeruje krojačici koju ne poznaje. Kad se priča proširila, iznajmila sam prostoriju u prizemlju zgrade i otvorila radnju.',
    'Danas radim od osam do četiri, i subotom do jedan. Većinu posla čine prepravke, jer ljudi kupuju konfekciju koja ne stoji. Neke mušterije dolaze dvadeset godina, i već znaju šta ću reći prije nego što otvore usta.',
    'Ne radim vjenčanice, kožu, krzno ni sportsku odjeću sa slojevima. Za to ima ljudi koji znaju bolje od mene. Sve ostalo pokušam, i kažem odmah ako nešto ne mogu.',
    'Ako vam nešto što sam sašila ne stoji, vratite ga u roku od 14 dana. Popravit ću ga besplatno, jer je to dio posla.',
  ] },
  footer: '© 2026 Krojačka radnja Mirsada, Tuzla. Cijene su u KM.',
}
