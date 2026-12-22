import type { Cover } from '.'
import type { Block } from './types'

type Item = Cover['items'][number]
const text = (title: string, ...p: string[]): Block => ({ type: 'text', title, text: p })
const faq = (title: string, items: [string, string][]): Block => ({ type: 'faq', title, items })
const table = (title: string, head: string[], rows: string[][], note?: string): Block => ({ type: 'table', title, head, rows, note })
const facts = (title: string, rows: [string, string][]): Block => ({ type: 'facts', title, rows })

const size = (...values: [string, number?][]) => ({ label: 'Veličina buketa', values: values.map(([name, add]) => (add ? { name, add } : { name })) })
const care = 'Dostava po Sarajevu isti dan za narudžbe do 14 h. U centru grada stižemo za 1–2 sata.'
const item = (i: Item): Item => ({ ...i, sections: [...(i.sections ?? []), { title: 'Dostava', items: [care] }] })

const items: Item[] = [
  item({ slug: 'buket-crvenih-ruza', img: 'florist-ruze', name: 'Buket crvenih ruža', cat: 'Buketi', price: 45, desc: 'Ruže na dugoj stabljici s gipsofilom, u papiru.',
    options: size(['5 ruža'], ['9 ruža', 24], ['15 ruža', 55]),
    intro: 'Crvene ruže vežemo s malo gipsofile i zelenila, pa ih zamotamo u papir, a ne u celofan. Ruže nam stižu dvaput sedmično, utorkom i petkom, i najljepše su prva dva dana poslije dolaska. Stabljike skraćujemo tek kad nam kažete koliko.',
    facts: [['Boja', 'crvena'], ['Dužina stabljike', 'oko 50 cm'], ['Dodatak', 'gipsofila i zelenilo'], ['Papir', 'novinski, smeđa traka'], ['Trajanje u vazi', '6–9 dana']],
    sections: [{ title: 'Njega kod kuće', ordered: true, items: ['Skratite stabljike za dva prsta, koso, oštrim nožem.', 'Skinite listove koji bi došli ispod vode.', 'Vodu mijenjajte svaka dva dana i dodajte sredstvo za cvijeće iz vrećice.', 'Vazu ne stavljajte uz radijator ni pored voća.'] }],
    blocks: [
      table('Veličine buketa', ['Veličina', 'Broj ruža', 'Prečnik buketa', 'Cijena'], [['Mali', '5', '14 cm', '45 KM'], ['Srednji', '9', '20 cm', '69 KM'], ['Veliki', '15', '28 cm', '100 KM']], 'Prečnik mjerimo na sredini buketa, u vazi.'),
      faq('Pitanja s kase', [['Mogu li birati drugu boju?', 'Možete. Bijele i ružičaste imamo skoro uvijek, a ostale po dogovoru dan ranije.'], ['Koliko ruža je dovoljno?', 'Za prvi poklon devet je sasvim dosta. Petnaest nosimo kad se desi nešto veće, rođendan ili godišnjica.'], ['Mogu li ostaviti poruku?', 'Napišite je na kartici, besplatna je. Do dvije rečenice, dalje ne stane.']]),
    ],
    tip: 'Ako buket nosite kolima po hladnom, ostavite ga u papiru i ne stavljajte ga na zadnju policu.' }),
  item({ slug: 'buket-mjesovitih-ruza', img: 'florist-ruzemix', name: 'Buket mješovitih ruža', cat: 'Buketi', price: 55, old: 65, badge: '−15%', desc: 'Crvene, žute i bijele ruže u prozirnom papiru.',
    options: size(['9 ruža'], ['15 ruža', 25]),
    intro: 'Za one koji ne znaju koju boju bi izabrali pa uzmu sve. U buket od devet ruža idu tri crvene, tri žute i tri bijele, a između njih zelenilo. Papir je prozirni sa sitnim uzorkom i uvijek se može zamijeniti smeđim ako vam smeta šara.',
    facts: [['Boje', 'crvena, žuta, bijela'], ['Dužina stabljike', 'oko 40 cm'], ['Papir', 'prozirni, s uzorkom'], ['Trajanje u vazi', '5–8 dana'], ['Kartica', 'uz svaki buket']],
    sections: [{ title: 'Šta znače boje', items: ['Crvena se daje onima kojima nešto želite reći bez riječi.', 'Žuta je za rođendane i za one koje volite kao prijatelje.', 'Bijela ide uz čestitke, a i uz izvinjenja.'] }],
    blocks: [
      text('O sniženju', 'Žute i bijele ruže nam ovih sedmica stižu u većoj količini nego što prodajemo, pa smo ovaj buket spustili s 65 na 55 KM. Cvijeće je isto kao i inače, samo je cijena niža dok traje zaliha.'),
      faq('Sitnice', [['Može li samo crvene i bijele?', 'Može, ali onda to više nije ovaj buket i cijena je kao kod crvenih.'], ['Koliko se ruže drže?', 'Žute izdrže najduže, crvene najkraće. Uz redovnu vodu računajte sedam dana.'], ['Imate li nešto manje?', 'Od devet ruža manje ne radimo u ovom papiru. Za sitnije pogledajte poljski buket.']]),
    ] }),
  item({ slug: 'poljski-buket', img: 'florist-poljski', name: 'Poljski buket', cat: 'Buketi', price: 35, badge: 'Novo', desc: 'Šareno ljetno cvijeće, svaki put malo drugačiji.',
    options: size(['Mali'], ['Srednji', 15], ['Veliki', 30]),
    intro: 'Buket od onoga što taj dan imamo: neven, različak, divlji luk, origano i nešto zelenila iz bašte naše Hanke. Nema dva ista, pa slike uzimajte kao primjer, a ne kao obećanje. Najbolje ide u običnu teglu ili bokal.',
    facts: [['Sastav', 'zavisi od sezone'], ['Visina', '35–45 cm'], ['Papir', 'smeđi, jutena traka'], ['Trajanje u vazi', '5–7 dana'], ['Sezona', 'maj–oktobar']],
    sections: [{ title: 'Šta se kad bere', items: ['Maj i juni: različak, divlji mak, jaglac, bijele margarete.', 'Juli i august: neven, origano, divlji luk, kantarion.', 'Septembar i oktobar: zlatna šipka, bobice šipka, ukrasno trnje.'] }],
    blocks: [
      table('Veličine', ['Veličina', 'Stabljika', 'Prečnik', 'Cijena'], [['Mali', 'oko 15', '12 cm', '35 KM'], ['Srednji', 'oko 25', '18 cm', '50 KM'], ['Veliki', 'oko 40', '26 cm', '65 KM']], 'Broj stabljika je približan jer su neke tanke, a neke guste.'),
      text('Zašto se ne slaže po narudžbi', 'Poljsko cvijeće ne možemo naručiti iz veleprodaje, pa ga dobijemo kad ga dobijemo. Ako vam treba tačno određena boja, recite dan ranije, pa ćemo vidjeti šta se može. Za vjenčanja i veće proslave radije vas upućujemo na ruže ili suncokrete.'),
      faq('Pitanja', [['Je li alergija problem?', 'U buketima ima polenskog cvijeća. Ako ste osjetljivi, uzmite ruže ili orhideju.'], ['Može li bez zelenila?', 'Može, samo zamolite da ga ne dodajemo.']]),
    ] }),
  item({ slug: 'buket-tulipana', img: 'florist-tulipani', name: 'Buket tulipana', cat: 'Buketi', price: 40, desc: 'Bijeli i žuti tulipani, od januara do aprila.',
    options: size(['10 tulipana'], ['20 tulipana', 25], ['30 tulipana', 45]),
    intro: 'Tulipani su cvijeće za zimu koja se predugo vuče. Stižu nam u januaru iz Holandije i drže se do kraja aprila, a poslije toga ih nema. Vežemo ih tijesno, jer se u vazi sami raširi i padnu na sve strane, što i jeste njihova draž.',
    facts: [['Boje', 'bijela, žuta, ružičasta'], ['Dužina stabljike', '35–40 cm'], ['Sezona', 'januar–april'], ['Trajanje u vazi', '5–7 dana'], ['Pakovanje', 'papir, bez celofana']],
    sections: [{ title: 'Kako ih držati', items: ['Voda treba biti hladna i plitka, do pola vaze.', 'Tulipani rastu i u vazi, pa ih podrežite svaki dan po centimetar.', 'Ne stavljajte ih uz narcise, njihov sok ih brzo uništi.'] }],
    blocks: [
      table('Šta dobijete', ['Veličina', 'Broj', 'Najbolja vaza', 'Cijena'], [['Mali', '10', 'uska, do 20 cm', '40 KM'], ['Srednji', '20', 'srednja, do 25 cm', '65 KM'], ['Veliki', '30', 'široka, do 30 cm', '85 KM']]),
      text('Zašto padaju', 'Tulipan nastavi rasti i kad je presječen, i to prema svjetlu. Zato stabljike u vazi izgledaju kao da plešu. Ako želite da stoje uspravno, omotajte stabljike gumicom ispod glava prvih sat vremena, pa je skinite.'),
      faq('Sitnice', [['Imaju li miris?', 'Slab. Bijeli tek malo, žuti skoro nikako.'], ['Može li ih se kupiti u ljeto?', 'Ne. Poslije aprila ih ne naručujemo jer stižu preskupi i već umorni.']]),
    ] }),
  item({ slug: 'buket-suncokreta', img: 'florist-suncokret', name: 'Buket suncokreta', cat: 'Buketi', price: 38, desc: 'Suncokreti u prozirnom papiru, od jula do septembra.',
    options: size(['3 suncokreta'], ['5 suncokreta', 12], ['7 suncokreta', 24]),
    intro: 'Suncokret kupujemo od jednog proizvođača iz Posavine, i to samo u sezoni, od jula do septembra. Glave su široke i teške pa ih vežemo uz stabljiku, a ne uvis, jer bi inače klonule. Uz njih stavimo malo trave ili zelenog lišća.',
    facts: [['Glava', '12–16 cm'], ['Dužina stabljike', 'oko 55 cm'], ['Sezona', 'jul–septembar'], ['Papir', 'prozirni'], ['Trajanje u vazi', '7–10 dana']],
    sections: [{ title: 'Njega', items: ['Stabljike su dlakave i brzo ostave tragove u vodi, pa je mijenjajte svaki dan.', 'Listove ispod vode odstranite, truli prvi.', 'Ne stavljajte ih na sunce, hladnije im prija.'] }],
    blocks: [
      table('Veličine', ['Veličina', 'Broj', 'Težina buketa', 'Cijena'], [['Mali', '3', 'oko 400 g', '38 KM'], ['Srednji', '5', 'oko 700 g', '50 KM'], ['Veliki', '7', 'oko 1 kg', '62 KM']]),
      text('Kome se daje', 'Suncokret je najčešći izbor za rođendane u ljetnim mjesecima, a mnogi ga uzmu i za sebe. Dobro stoji u vazi na prozoru, ali ga treba pomjeriti kad sunce udari direktno. Nakon sedmicu dana suši se i sjemenke se mogu skupiti, ptice ih vole.'),
      faq('Pitanja', [['Zašto su stabljike dlakave?', 'Takva je biljka. Ako vas bockaju, nosite rukavice dok ih režete.'], ['Ima li polena?', 'Ima. Pri prvom prodavanju obrišemo višak, ali nešto ostane na stolu.']]),
    ] }),
  item({ slug: 'susena-lavanda', img: 'florist-lavanda', name: 'Svežanj sušene lavande', cat: 'Buketi', price: 25, desc: 'Oko 80 stabljika, vezano jutom.',
    intro: 'Lavanda koju beremo u junu u Hercegovini i sušimo okrenutu naopako, u hladu, dvije sedmice. Svežanj stoji u vazi bez vode ili se okači na kuku. Miris se zadrži oko godinu dana, a kad oslabi, protrljajte cvjetove među prstima.',
    facts: [['Broj stabljika', 'oko 80'], ['Dužina', '35–40 cm'], ['Berba', 'juni'], ['Veza', 'jutena vrpca'], ['Trajanje mirisa', 'oko godinu dana']],
    sections: [{ title: 'Čemu služi', items: ['Stavlja se u ormar među posteljinu, u platnenoj vrećici.', 'Okačena u kuhinji tjera moljce.', 'Stoji u suhoj vazi kao ukras, bez zalijevanja.'] }],
    blocks: [
      text('Berba i sušenje', 'Lavanda se bere dok je tek polovina cvjetova otvorena, jer inače osuti sve na pod. Sušimo je u tamnoj prostoriji s propuhom. Boja izblijedi iz ljubičaste u sivoplavu i to je u redu, znači da se sušila kako treba.'),
      faq('Pitanja', [['Osipa li se?', 'Malo, naročito prvih dana. Stavite ispod tanjir ili krpicu.'], ['Može li se staviti u čaj?', 'Ne iz ovog svežnja. Ovo je ukrasna vrsta, nije pakovana za jelo.'], ['Koliko ih uzeti za vazu?', 'Dva svežnja izgledaju punije u visokoj vazi.']]),
    ] }),
  item({ slug: 'orhideja-dvije-grane', img: 'florist-orhideja', name: 'Orhideja s dvije grane', cat: 'Sobno bilje', price: 49, desc: 'Phalaenopsis, tamnoružičasti cvjetovi, lonac 12 cm.',
    options: { label: 'Lonac', values: [{ name: 'Bijeli plastični' }, { name: 'Keramički', add: 10 }] },
    intro: 'Najčešća sobna orhideja i najlakša za držanje, ako se nešto zna. Ne voli zalijevanje odozgo, ni sunce preko podneva, a korijen joj mora vidjeti svjetlo. Naše dolaze s dvije cvjetne grane, od kojih jedna obično još ima pupoljke.',
    facts: [['Vrsta', 'Phalaenopsis'], ['Cvjetne grane', '2'], ['Lonac', '12 cm, prozirni unutra'], ['Visina', 'oko 60 cm'], ['Cvjetanje', '2–3 mjeseca']],
    sections: [{ title: 'Zalijevanje', ordered: true, items: ['Jednom sedmično lonac uronite u mlaku vodu na deset minuta.', 'Pustite da se ocijedi i vratite u kaširni lonac.', 'Zimi zalijevajte svakih deset dana.', 'Nikad ne ostavljajte vodu u posudi ispod.'] }],
    blocks: [
      table('Gdje je držati', ['Prozor', 'Svjetlo', 'Ocjena'], [['istok', 'blago ujutro', 'najbolje'], ['zapad', 'jače poslije podne', 'uz zavjesu'], ['jug', 'jako', 'treba sjena'], ['sjever', 'slabo', 'neće ponovo cvjetati']]),
      text('Poslije cvjetanja', 'Kad otpadnu svi cvjetovi, granu odrežite iznad drugog ili trećeg čvora od dna. Ako je zelena, često izbaci novu granu za nekoliko mjeseci. Ako je požutjela, odrežite je do podnožja. Biljka će odmarati, ali će opet cvjetati, najčešće iduće zime.'),
      faq('Pitanja', [['Zašto su korijeni zeleni i vani?', 'Zračni korijeni su normalni. Ne zakopavajte ih.'], ['Treba li prihrana?', 'Jednom mjesečno specijalno đubrivo za orhideje, upola jačine.']]),
    ] }),
  item({ slug: 'mjesecev-kaktus', img: 'florist-kaktus', name: 'Kaktus s crvenom glavicom', cat: 'Sobno bilje', price: 25, desc: 'Gimnokalicijum nakalemljen na zeleni kaktus.',
    options: { label: 'Veličina lonca', values: [{ name: '8 cm' }, { name: '11 cm', add: 8 }] },
    intro: 'Crvena glavica nije cvijet nego zasebna biljka bez klorofila, nakalemljena na zeleni kaktus. Zato živi dok joj domaćin daje hranu, a to je obično tri do pet godina. Mali je, ne traži mnogo i dobro stoji na polici s knjigama.',
    facts: [['Lonac', '8 ili 11 cm, glineni'], ['Ukupna visina', '10–14 cm'], ['Zalijevanje', 'dvaput mjesečno ljeti'], ['Svjetlo', 'svijetlo, bez podnevnog sunca'], ['Zemlja', 'mješavina za kaktuse']],
    sections: [{ title: 'Pravila', items: ['Zalijevajte tek kad se zemlja potpuno osuši.', 'Zimi ga držite na hladnijem, oko 10 °C, i skoro ga ne zalijevajte.', 'Ne okrećite ga svaki dan prema suncu.'] }],
    blocks: [
      text('Zašto crvena', 'Boja dolazi iz pigmenta koji nema veze s hlorofilom, pa glavica ne može sama praviti hranu. Sve što joj treba prolazi kroz zeleni kaktus ispod. Kad zeleni dio ostari ili ga zalijete, glavica prva potamni. To je znak da vrijeme za zalijevanje nije bilo dobro.'),
      table('Koliko traje', ['Faza', 'Šta se dešava'], [['prvih 6 mjeseci', 'raste lagano'], ['druga godina', 'može izbaciti sitnu djecu uz podnožje'], ['treća do peta', 'glavica počinje bljedjeti'], ['kasnije', 'zeleni dio može dalje sam']], 'Ako glavica propadne, zeleni kaktus može nastaviti živjeti.'),
      faq('Pitanja', [['Bode li?', 'Skoro nikako, ali se treba držati podalje od mačaka.'], ['Cvjeta li?', 'Rijetko, sitni cvjetovi ljeti. Ne očekujte.']]),
    ] }),
  item({ slug: 'fikus-benjamin', img: 'florist-fikus', name: 'Fikus benjamin', cat: 'Sobno bilje', price: 45, desc: 'Mala sobna biljka u betonskom loncu.',
    options: { label: 'Visina', values: [{ name: 'oko 40 cm' }, { name: 'oko 60 cm', add: 25 }] },
    intro: 'Zelena biljka za onoga ko voli red. Fikus sporo raste i lijepo se oblikuje, ali ne podnosi promjene: kad ga premjestite s jednog mjesta na drugo, baci lišće. Uzmite ga kad znate gdje će stajati.',
    facts: [['Lonac', 'betonski, 16 cm'], ['Svjetlo', 'svijetlo, bez direktnog sunca'], ['Zalijevanje', 'jednom sedmično'], ['Visina', '40 ili 60 cm'], ['Rast', 'oko 15 cm godišnje']],
    sections: [{ title: 'Da ne baci lišće', items: ['Ne pomjerajte ga bez razloga.', 'Držite ga dalje od radijatora i vrata na propuhu.', 'Zalijevajte tek kad se gornji sloj zemlje osuši.', 'Lišće ponekad obrišite vlažnom krpom.'] }],
    blocks: [
      text('Šta je normalno', 'Prvih dana kod kuće fikus će baciti nekoliko listova. Nemojte se uplašiti. Biljka se privikava na novo svjetlo i zrak. Ako opadne više od trećine lišća, provjerite je li korijen u vodi, jer je to najčešći razlog.'),
      table('Veličine', ['Visina', 'Lonac', 'Težina', 'Cijena'], [['40 cm', '16 cm', 'oko 2 kg', '45 KM'], ['60 cm', '16 cm', 'oko 2,5 kg', '70 KM']]),
      faq('Pitanja', [['Je li štetan za mačke?', 'Sok lišća može nadražiti usta, pa ga držite van dohvata.'], ['Treba li presađivati?', 'Svake druge godine u proljeće u malo veći lonac.']]),
    ] }),
  item({ slug: 'aranzman-u-kocki', img: 'florist-kocka', name: 'Aranžman u staklenoj kocki', cat: 'Aranžmani', price: 75, desc: 'Suncokreti, ranunkulusi i bijeli cvijet, staklena kocka 12 cm.',
    options: { label: 'Veličina', values: [{ name: 'Standardni' }, { name: 'Veći', add: 25 }] },
    intro: 'Niski aranžman za stol, jer se preko njega vidi lice onoga ko sjedi nasuprot. Slažemo ga u staklenu kocku, a cvijeće se mijenja zavisno od tjedna. Vaza je uključena u cijenu i ostaje vama.',
    facts: [['Posuda', 'staklena kocka 12 cm'], ['Visina aranžmana', 'oko 30 cm'], ['Sadržaj', 'suncokret, ranunkulus, lizijantus, paprat'], ['Trajanje', '7–10 dana'], ['Podloga', 'cvjetna spužva']],
    sections: [{ title: 'Njega', items: ['Svaki dan dolijte vodu u kocku, spužva je suha za dva dana.', 'Ne stavljajte ga na direktno sunce.', 'Uvelo cvijeće izvadite, ostalo će duže trajati.'] }],
    blocks: [
      table('Dva formata', ['Format', 'Visina', 'Širina', 'Cijena'], [['Standardni', '30 cm', '24 cm', '75 KM'], ['Veći', '38 cm', '32 cm', '100 KM']]),
      text('Za stolove i događaje', 'Ovaj aranžman dosta kupuju za večere, krštenja i poslovne ručkove. Ako vam treba više komada za veći sto, javite nam tri dana ranije. Cijena po komadu je ista, ali sastav možemo uskladiti s bojom stolnjaka.'),
      faq('Pitanja', [['Može li se vratiti kocka?', 'Ne treba. Kocka je vaša.'], ['Šta ako je suncokret sezonski?', 'Zamijenimo ga žutom ružom ili ranunkulusom, a cijena ostaje ista.']]),
    ] }),
  item({ slug: 'aranzman-u-tegli', img: 'florist-tegla', name: 'Aranžman u staklenoj tegli', cat: 'Aranžmani', price: 48, desc: 'Narandžasta dalija, bijele ruže i divlje cvijeće u tegli.',
    intro: 'Aranžman koji izgleda kao da ste ga sami uzeli iz bašte i stavili u vazu na stepenicama. U staklenoj tegli od litar i po su dalija, bijele ruže, jedna grančica jorgovana i nešto zelenila. Ne traži posebnu njegu, samo vodu.',
    facts: [['Posuda', 'staklena tegla 1,5 l'], ['Visina', 'oko 45 cm'], ['Sadržaj', 'dalija, ruže, divlje cvijeće'], ['Trajanje', '6–8 dana'], ['Pakovanje', 'kartonska kutija s ručkom']],
    sections: [{ title: 'Kako ga nositi', items: ['Kutiju držite uspravno, ne stavljajte je na sjedalo.', 'Kod kuće stavite aranžman bliže prozoru, ne na sunce.', 'Vodu dolijevajte svaki dan i promijenite je svaka tri dana.'] }],
    blocks: [
      text('Šta je unutra', 'Dalije su sezonske, od jula do oktobra. Van sezone stavljamo ruže ili ranunkuluse. Divlje cvijeće se bere ujutro, a rade se samo dva ovakva aranžmana dnevno, jer ostatak vremena odlazi na veće narudžbe. Ako ga želite za određeni dan, javite se barem dva dana ranije.'),
      table('Veličine tegle', ['Tegla', 'Visina aranžmana', 'Cijena'], [['1,5 l', '45 cm', '48 KM'], ['2 l', '55 cm', '65 KM']], 'Veću teglu radimo samo po narudžbi.'),
      faq('Pitanja', [['Može li se unijeti u bolnicu?', 'Većina odjela ne dopušta staklo, pa vam preporučujemo buket u papiru.'], ['Treba li kartica?', 'Besplatno, samo recite šta da piše.']]),
    ] }),
  item({ slug: 'suncokreti-u-vazi', img: 'florist-suncokreti-vaza', name: 'Suncokreti u vazi', cat: 'Aranžmani', price: 69, desc: 'Suncokreti, zelena dalija i ljubičasti dodaci u staklenoj vazi.',
    options: { label: 'Veličina', values: [{ name: 'Za sto do 6 osoba' }, { name: 'Za dugi sto', add: 30 }] },
    intro: 'Aranžman kakav ste vidjeli na svadbama i u restoranima, samo malo manji. U staklenu vazu složimo suncokrete, zelenu daliju i nešto sitnog ljubičastog, a staklo je dovoljno providno da se vidi dno stabljika. Radimo ga od jula do oktobra.',
    facts: [['Posuda', 'staklena vaza 18 cm'], ['Visina', 'oko 40 cm'], ['Sadržaj', 'suncokret, dalija, ljubičasti dodaci'], ['Sezona', 'jul–oktobar'], ['Trajanje', '7–10 dana']],
    sections: [{ title: 'Prije događaja', items: ['Narudžbu javite barem tri dana ranije.', 'Aranžman preuzmite ujutro na dan događaja ili tražite dostavu.', 'Pri stavljanju na sto provjerite da ne zaklanja pogled sagovornicima.'] }],
    blocks: [
      text('Za crkvu i za sto', 'Isti sastav radimo i za oltare, u većoj posudi. Za crkve i džamije cijenu dogovaramo posebno, jer zavisi od broja i veličine. Ako se aranžman vraća poslije događaja, posudu možete donijeti nazad i dobijete 10 KM povrata.'),
      table('Veličine', ['Veličina', 'Visina', 'Širina', 'Cijena'], [['Za sto do 6 osoba', '40 cm', '30 cm', '69 KM'], ['Za dugi sto', '45 cm', '40 cm', '99 KM']]),
      faq('Pitanja', [['Dobro li stoji uz hranu?', 'Suncokret nema jak miris pa ne smeta jelu.'], ['Šta ako cvijeće ne stigne?', 'Zamijenimo ga sličnim i javimo vam prije dostave.']]),
    ] }),
  item({ slug: 'mirisna-svijeca', img: 'florist-svijeca', name: 'Mirisna svijeća u staklu', cat: 'Pokloni', price: 26, desc: 'Sojin vosak, staklo 180 g, grančica eukaliptusa.',
    options: { label: 'Miris', values: [{ name: 'Eukaliptus' }, { name: 'Lavanda' }, { name: 'Vanilija' }] },
    intro: 'Mala svijeća u staklenoj čaši, od sojinog voska, s pamučnim stijenjem. Nema crne čađi i ne ostavlja mrlje na čaši. Čaša poslije svijeće može poslužiti za olovke ili sitnice.',
    facts: [['Vosak', 'sojin'], ['Težina', '180 g'], ['Gori', 'oko 35 sati'], ['Stijenj', 'pamuk'], ['Visina', '8 cm']],
    sections: [{ title: 'Paljenje', ordered: true, items: ['Prvi put pustite da gori dva sata, da se otopi cijela površina.', 'Stijenj skratite na pola centimetra prije svakog paljenja.', 'Ne palite je duže od četiri sata odjednom.', 'Gasite poklopcem ili gasilicom, ne puhanjem.'] }],
    blocks: [
      table('Mirisi', ['Miris', 'Karakter', 'Za koju prostoriju'], [['eukaliptus', 'svjež, mentolast', 'kupatilo, radni sto'], ['lavanda', 'blag, cvjetni', 'spavaća soba'], ['vanilija', 'topao, sladak', 'dnevni boravak']]),
      text('Zašto soja', 'Sojin vosak gori sporije od parafinskog i ne daje čađ. Meke je konzistencije pa je teže da se ispravno razlije, i zato se svaka svijeća pravi u ručnim serijama od po dvadesetak komada. Miris je od eteričnih ulja i sintetički dodaci su svedeni na minimum.'),
      faq('Pitanja', [['Može li se čaša ponovo koristiti?', 'Može. Zagrijte ostatak voska u pećnici na 80 °C i izlijte, a čašu operite toplom vodom.'], ['Je li za kućne ljubimce?', 'Eukaliptus ne preporučujemo ako imate mačku.']]),
    ] }),
  item({ slug: 'brusena-vaza', img: 'florist-vaza', name: 'Brušena staklena vaza', cat: 'Pokloni', price: 95, desc: 'Kristalno staklo, ručno brušeni ukras, 28 cm.',
    intro: 'Teška, providna vaza s brušenim uzorkom u obliku šiljastog lista. Dobro stoji na komodi i može se koristiti i prazna. Dodajemo je uz veće bukete kao poklon kad se kupuje nešto za doček gostiju.',
    facts: [['Visina', '28 cm'], ['Otvor', '11 cm'], ['Težina', 'oko 1,9 kg'], ['Materijal', 'kristalno staklo'], ['Pranje', 'ručno, toplom vodom']],
    sections: [{ title: 'Čuvanje', items: ['Peru se ručno, jer mašina za suđe zamuti staklo.', 'Ako se na dnu pojavi talog, stavite sirće i rižu, protresite i isperite.', 'Ne stavljajte je na ivicu police, teška je.'] }],
    blocks: [
      text('Uz koje buket ide', 'Visoka je pa najbolje stoji s dugim stabljikama: ruže, tulipani, suncokreti. Za poljski buket je previše svečana. Za jedan buket od devet ruža dovoljna je do polovine, voda do pola vaze.'),
      table('Mjere', ['Dio', 'Mjera'], [['visina', '28 cm'], ['najšira tačka', '16 cm'], ['otvor', '11 cm'], ['dno', '9 cm'], ['težina', '1,9 kg']]),
      faq('Pitanja', [['Može li se zamotati kao poklon?', 'Može, u kutiju i papir, bez doplate.'], ['Imate li manju?', 'Povremeno, od 20 cm. Pitajte na kasi.']]),
    ] }),
  item({ slug: 'praline-18', img: 'florist-praline', name: 'Kutija pralina', cat: 'Pokloni', price: 39, desc: 'Osamnaest pralina iz male čokolaterije u Sarajevu.',
    options: { label: 'Veličina', values: [{ name: '18 komada' }, { name: '24 komada', add: 14 }] },
    intro: 'Praline radi jedna mala čokolaterija na Marijin Dvoru, a kod nas ih možete kupiti u kutiji od osamnaest komada. Punjenja su razna: lješnjak, karamela, kafa, malina, bijela čokolada. Kutija ima kartu s popisom, da se zna šta je šta.',
    facts: [['Komada', '18 ili 24'], ['Težina', '210 g za 18'], ['Rok', '6 sedmica'], ['Čuvanje', 'do 18 °C'], ['Sadrži', 'mlijeko, orašaste plodove, gluten']],
    sections: [{ title: 'Čuvanje', items: ['Držite ih na hladnom, ali ne u frižideru.', 'Izvadite ih pola sata prije jela, da se okus otvori.', 'Poslije otvaranja pojedite u roku od sedam dana.'] }],
    blocks: [
      table('Punjenja', ['Punjenje', 'Broj u kutiji od 18'], [['lješnjak', '4'], ['karamela', '4'], ['kafa', '3'], ['malina', '3'], ['bijela čokolada', '2'], ['gorka čokolada', '2']]),
      text('Alergeni', 'U svim pralinama ima mlijeka, a u većini i orašastih plodova. Ako kupujete osobi s alergijom, pitajte nas za listu sastojaka. Čokolaterija radi u istoj prostoriji s drugim vrstama oraha, pa tragova ima čak i u onima koje ih ne sadrže.'),
      faq('Pitanja', [['Mogu li birati punjenja?', 'Ne u kutiji koju prodajemo, ali možete reći šta ne volite pa izvadimo te.'], ['Može li uz cvijeće?', 'Može, spakujemo zajedno u kutiju za nošenje.']]),
    ] }),
  item({ slug: 'poklon-u-papiru', img: 'florist-kutija', name: 'Poklon u papiru', cat: 'Pokloni', price: 25, desc: 'Šest pralina i mala svijeća u plavom papiru s trakom.',
    options: { label: 'Veličina', values: [{ name: 'Mala kutija' }, { name: 'Velika kutija', add: 20 }] },
    intro: 'Za one trenutke kad vam treba nešto malo, a lijepo upakovano. U maloj kutiji je šest pralina i svijeća od 60 g, u velikoj dvanaest pralina i svijeća od 180 g. Sve vežemo trakom, a na traku dodamo malu grančicu zelenila.',
    facts: [['Mala kutija', '6 pralina, svijeća 60 g'], ['Velika kutija', '12 pralina, svijeća 180 g'], ['Papir', 'plavi ili smeđi'], ['Traka', 'srebrna ili plava'], ['Kartica', 'uz svaku kutiju']],
    sections: [{ title: 'Šta se može promijeniti', items: ['Papir i traku birate sami.', 'Miris svijeće: eukaliptus, lavanda ili vanilija.', 'Umjesto pralina može orasi u čokoladi, na traženje.'] }],
    blocks: [
      table('Dvije veličine', ['Veličina', 'Praline', 'Svijeća', 'Cijena'], [['Mala', '6', '60 g', '25 KM'], ['Velika', '12', '180 g', '45 KM']]),
      text('Za koga je', 'Najviše se uzima za učiteljice i kolege na poslu, kad nije zgodno donijeti buket. Kutija stane u torbu i ne lomi se. Ako ste u žurbi, imamo već upakovane na polici i nema čekanja.'),
      faq('Pitanja', [['Može li se dodati buket?', 'Može, pa vam spakujemo oboje u jednu kesu.'], ['Koliko traje?', 'Praline šest sedmica, svijeća bez roka.']]),
    ] }),
]

const home: Block[] = [
  text('Cvijeće po sezonama', 'Ono što nam stigne mijenja se s mjesecima. U zimu su to tulipani i ruže, u proljeće jaglac i narcisi, ljeti suncokret i poljsko cvijeće, a u jesen dalije i krizanteme. Zato je lista na stranici stalna samo za ono što se ne kvari: sobno bilje, svijeće, vaze, praline. Za sve ostalo pogledajte šta danas stoji u hladnjaci.'),
  facts('Sedmični raspored', [['Utorak', 'stižu ruže i tulipani'], ['Petak', 'stiže ostalo cvijeće'], ['Ponedjeljak', 'vežemo velike narudžbe'], ['Nedjelja', 'rade samo buketi iz hladnjaka']]),
]

const pages: NonNullable<Cover['pages']> = [
  { slug: 'dostava', title: 'Dostava', blocks: [
    text('Kako dostavljamo', 'Dostavljamo po Sarajevu svakog dana osim nedjelje. Narudžbe primljene do 14 h stižu istog dana, a poslije 14 h idućeg jutra. U centru grada kurir stiže za sat do dva. Cvijeće prenosimo u kutiji s vodom, a veće aranžmane vozimo vlastitim vozilom.'),
    table('Zone i cijene', ['Zona', 'Cijena', 'Vrijeme'], [['Centar, Stari Grad, Novo Sarajevo', '5 KM', '1–2 h'], ['Novi Grad, Ilidža', '8 KM', '2–3 h'], ['Vogošća, Hadžići, Ilijaš', '12 KM', '3–4 h']], 'Dostava je besplatna za narudžbe iznad 60 KM u prve dvije zone.'),
    faq('Pitanja', [['Šta ako nikoga nema kod kuće?', 'Kurir nazove i sačeka do deset minuta, pa ostavi kod komšije ako se dogovorite.'], ['Dostavljate li u bolnicu?', 'Da, do prijema ili odjela, bez stakla.'], ['Mogu li zakazati sat?', 'Možete, u prozoru od sat vremena, uz napomenu da u špici može kasniti.']]),
  ] },
  { slug: 'uslovi-kupovine', title: 'Uslovi kupovine', blocks: [
    text('Cvijeće se ne vraća', 'Rezano cvijeće je kvarljiva roba i ne primamo ga nazad. Ako je došlo oštećeno ili uvelo, javite nam isti dan, s fotografijom, i zamijenit ćemo buket ili vratiti novac. Trajanje u vazi zavisi od vode i mjesta, pa navedene brojke uzmite kao približne.'),
    text('Sobno bilje i pokloni', 'Biljke zamjenjujemo u roku od sedam dana ako dođu bolesne, a ne ako su stradale kod kuće. Vaze, svijeće i praline vraćamo ako su neotvorene, s računom, u roku od 14 dana.'),
    faq('Plaćanje', [['Kako mogu platiti?', 'Gotovinom pri preuzimanju ili dostavi, a u radnji i karticom.'], ['Izdajete li fiskalni račun?', 'Uvijek, uz svaku isporuku.'], ['Mogu li platiti unaprijed?', 'Za veće narudžbe uzimamo polog od 30 posto.']]),
  ] },
  { slug: 'privatnost', title: 'Privatnost i kolačići', blocks: [
    text('Šta znamo o vama', 'Zapisujemo ime, adresu i broj telefona onoga ko naručuje, samo koliko je potrebno za dostavu. Podatke ne dijelimo ni sa kim, osim s kurirom koji nosi cvijeće. Račune čuvamo koliko zakon traži.'),
    text('Kolačići', 'Stranica ne postavlja kolačiće za oglase i ne prati posjetioce. Korpa postoji samo dok je stranica otvorena. Preglednik može zapamtiti slike da se stranica brže otvori, a to se briše u njegovim postavkama.'),
    faq('Još pitanja', [['Mogu li tražiti brisanje podataka?', 'Možete, dođite u radnju ili nam pišite. Brišemo sve što zakon ne nalaže da čuvamo.'], ['Šaljete li reklame?', 'Ne.']]),
  ] },
]

export const florist: Cover = {
  id: 'florist', path: 'buket', title: 'Cvjećara Zumbul – cvijeće i dostava u Sarajevu', brand: 'Zumbul', tagline: 'Buketi · Sobno bilje · Aranžmani',
  strip: 'Dostava isti dan za narudžbe do 14 h, u centru grada za 1–2 sata',
  shell: 'shop', mark: ['Z', '#2f5d46', '#fff', true], place: 'Dozvolite lokaciju da vidimo dostavljamo li na vašu adresu.',
  cats: ['Buketi', 'Sobno bilje', 'Aranžmani', 'Pokloni'], unit: ['proizvod', 'proizvoda', 'proizvoda'],
  hero: { slug: 'poljski-buket', title: 'Buketi, biljke i dostava istog dana', text: 'Radnja u Sarajevu, buketi se vežu ujutro, a narudžbe do 14 sati stižu istog dana.', cta: 'Pogledaj bukete' },
  section: 'Danas u radnji', search: 'Traži cvijeće…', items, home, pages,
  catText: {
    Buketi: 'Buketi koje vežemo ujutro, prije otvaranja. Ruže i tulipani stižu iz Holandije, suncokret iz Posavine, poljsko cvijeće iz bašte i s livada oko grada. Veličine se razlikuju po broju stabljika, a ne po tome koliko su lijepi. Ako ne znate šta kupiti, recite koliko trošite i za koga je.',
    'Sobno bilje': 'Tri biljke koje držimo stalno: orhideja, kaktus s crvenom glavicom i fikus. Sve tri dolaze s kratkim uputstvom na papirićima i svaka se lako drži ako joj date mjesto i ne preplavljujete je vodom. Veće biljke naručujemo na zahtjev.',
    'Aranžmani': 'Aranžmani za stol u vazi ili tegli, s cvijećem koje se mijenja prema sezoni. Cijena uključuje posudu. Za veći broj komada, vjenčanja ili sahrane, javite nam se barem tri dana ranije, da naručimo ono što želite.',
    Pokloni: 'Sitnice koje se kupuju uz cvijeće: mirisne svijeće, vaza, kutija pralina i poklon u papiru. Zapakujemo ih besplatno, a kod većih količina za firme možemo sve dostaviti zajedno.',
  },
  info: { address: 'Hamdije Kreševljakovića 24, Sarajevo', hours: [['Ponedjeljak–petak', '8–19 h'], ['Subota', '8–16 h'], ['Nedjelja', '9–13 h']], lines: ['Dostava po Sarajevu isti dan, narudžbe do 14 h', 'Dostava 5 KM, besplatno iznad 60 KM', 'Plaćanje gotovinom ili karticom u radnji'] },
  about: { title: 'O nama', text: [
    'Cvjećara Zumbul je mala porodična radnja u Sarajevu koja svaki dan veže bukete i dostavlja ih po gradu. Radimo od 2011. godine, a od prve zime dostavljamo isti dan.',
    'Počela je Hanka, koja je cijelog života uzgajala cvijeće u bašti iznad Pofalića i prodavala ga na pijaci. Prvu radnju otvorila je u jednoj prostoriji s tri vaze i jednim hladnjakom za mlijeko, jer pravi za cvijeće nije imala. Taj hladnjak još stoji u dvorištu.',
    'Danas nas je četvero. Hanka bere i veže poljske bukete, njena kći Lejla vodi radnju, Samir vozi dostavu, a Ajla radi aranžmane i vjenčanja. Cvijeće kupujemo od nekoliko dobavljača iz Holandije i Posavine, a što možemo, uzmemo iz domaćih bašti.',
    'Griješimo, naravno. Prvog februara jedne godine naručili smo duplo više ruža nego što smo ih mogli prodati, pa smo mjesec dana prodavali nešto što nije bilo najsvježije. Od tada pišemo šta stiže i kada, i to na papiru pored kase.',
    'Ako vam buket ne izgleda kako ste zamislili, recite nam. Zamijenit ćemo ga ili ćemo se dogovoriti, bez objašnjavanja i bez računa za mjesec dana.',
  ] },
  shop: { add: 'Dodaj u korpu', added: 'Dodano u korpu', closed: 'Naručivanje preko stranice je trenutno pauzirano. Svratite u radnju i izaberite cvijeće uživo.', done: 'Narudžba je primljena.' },
  footer: '© 2026 Cvjećara Zumbul. Cijene su u KM, s PDV-om.',
}
