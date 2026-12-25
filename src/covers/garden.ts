import type { Item, ShellCover } from '.'

const povrce: Item[] = [
  {
    slug: 'paradajz-na-balkonu', img: 'garden-paradajz', name: 'Paradajz na balkonu', cat: 'Povrće', by: 'Mirjana K.', date: '2. 4. 2023.',
    desc: 'Šta sam naučila iz tri sezone paradajza u saksijama na južnom balkonu.',
    intro: 'Prvi paradajz na balkonu posadila sam prije tri godine, u kantu od boje koju je Zoran probušio odozdo. Dao je tri plodića i puno lišća. Od tada sam promijenila saksije, zemlju i način zalijevanja, pa evo šta ostaje.',
    facts: [['Saksija', 'najmanje 10 litara po biljci'], ['Sjetva', 'početak do sredina marta, u kući'], ['Iznošenje napolje', 'poslije 15. maja'], ['Berba', 'od druge polovine jula'], ['Balkon', 'južni ili zapadni, 6 sati sunca']],
    sections: [
      { title: 'Šta ti treba', items: ['sjeme niskog ili srednje visokog paradajza (nisam probala visoke, nemam gdje)', 'saksija od 10 do 12 litara s rupama na dnu', 'kupovna zemlja za povrće, pomiješana s trećinom komposta', 'kolac od 120 cm i mekani povez', 'tacna ispod saksije da voda ne curi komšiji'] },
      { title: 'Postupak', ordered: true, items: [
        'Početkom marta posij sjeme u male lončiće, na pola centimetra dubine, i drži ih na prozoru.',
        'Kad biljčice imaju dva prava lista, presadi ih svaku u svoj lončić, duboko do prvih listova.',
        'Sredinom maja, kad prođu hladne noći, presadi ih u velike saksije. Prije toga ih nekoliko dana iznosi napolje po sat-dva.',
        'Zabodi kolac odmah pri sadnji da ne probiješ korijen kasnije.',
        'Zalijevaj ujutro, uz zemlju a ne po lišću. Čim se pojave prvi cvjetovi, jednom sedmično dodaj tečno đubrivo za paradajz.',
        'Kod visokih sorti odlamaj zaperke, to su izdanci između stabljike i lista. Kod niskih ih ostavi.',
      ] },
    ],
    blocks: [
      { type: 'table', title: 'Šta sam viđala na listovima i plodovima', head: ['Šta vidiš', 'Najčešći razlog', 'Šta radim'], rows: [
        ['Crna mrlja na dnu ploda', 'Zemlja se naizmjenično suši i natapa', 'Zalijevam svaki dan u isto vrijeme, manje vode odjednom'],
        ['Cvjetovi otpadaju', 'Previše vruće ili previše hladno noću', 'Sjenilo od stare zavjese u podne, a u maju pokrivam noću'],
        ['Žuti donji listovi', 'Ostarjeli su ili fali hrane', 'Odlomim ih, a ako žute i gornji, dam đubrivo'],
        ['Smeđe mrlje i trule peteljke', 'Plamenjača, najčešće poslije kiše', 'Odstranim zaražene listove, ne kvasim lišće'],
      ] },
      { type: 'quotes', title: 'Komentari', items: [
        ['Snježana B.', 'Meni se isto sušila zemlja po vrućini. Stavila sam plastične flaše s rupicom pored korijena i mnogo je bolje.', '9. 4. 2023.'],
        ['Bašta na terasi', 'Flaše su dobra stvar, ja ih koristim u julu. Samo ih okreni grlićem nadolje i napuni ujutro.', 'odgovor'],
        ['Dragan M.', 'Mogu li iste saksije na sjevernom balkonu? Imam samo to.', '14. 4. 2023.'],
        ['Bašta na terasi', 'Teško. Bez šest sati sunca biće lišća, plodova jedva. Na sjeveru ti je bolje začinsko bilje i salata.', 'odgovor'],
      ] },
    ],
    tip: 'Prvih deset dana poslije presađivanja ne dodaj ništa osim vode, korijenu treba mir.',
  },
  {
    slug: 'sadnja-crvenog-luka', img: 'garden-luk', name: 'Sadnja crvenog luka', cat: 'Povrće', by: 'Mirjana K.', date: '12. 10. 2026.',
    desc: 'Arpadžik u zemlju na jesen ili u proljeće, razmaci i koliko duboko.',
    intro: 'Crveni luk se u našem dvorištu sadi iz arpadžika, sitnih lukovica koje se kupe na pijaci na kese. Iz sjemena je duža priča i meni nikad nije uspjela. Sadim dvaput, malo u martu, malo u oktobru, pa vidim šta bolje podnese zimu.',
    facts: [['Sadni materijal', 'arpadžik, promjera do 2 cm'], ['Razmak u redu', '8 do 10 cm'], ['Razmak među redovima', '20 do 25 cm'], ['Dubina', 'vrh lukovice viri iz zemlje'], ['Vađenje', 'kad polegne lukovo perje, u julu']],
    sections: [
      { title: 'Priprema gredice', items: ['Kopaj do dubine lopate i izbaci korov s korijenom.', 'Zemlja neka bude rastresita, bez svježeg stajnjaka. Luk od svježeg đubriva dobije trulež.', 'Ako je zemlja teška, umiješaj pijesak ili stari kompost.'] },
      { title: 'Sadnja', ordered: true, items: [
        'Povuci brazdu prstom ili štapom, duboku 3 do 4 cm.',
        'Stavi lukovicu šiljkom nagore na razmak od 8 do 10 cm.',
        'Zagrni zemljom do pola lukovice, ne do vrha.',
        'Zalij jednom, a poslije samo ako je suho duže od sedmice.',
        'Na jesen prekrij slamom ili suhim lišćem prije prvih jačih mrazeva.',
      ] },
    ],
    blocks: [
      { type: 'text', title: 'Proljeće ili jesen', text: [
        'Martovski luk dobije više vode u proljeće i raste bez stresa, ali se ponekad pusti u cvijet i tada je lukovica sitna. Zato biram najmanji arpadžik za proljeće. Krupniji ostavljam za jesen.',
        'Jesenski luk preživi ako ga pokriješ. Prošle zime nisam stigla pa mi je četvrtina izmrzla. Nisu to veliki gubici, ali valja znati.',
      ] },
      { type: 'faq', title: 'Pitanja', items: [
        ['Mogu li saditi luk iz kuhinje koji je proklijao?', 'Možeš, ali dobijaš nešto što liči na mladi luk, ne pravu lukovicu. Meni je dobar za salatu u maju.'],
        ['Kad prestajem zalijevati?', 'Kad perje počne žutjeti i padati, oko prve polovine jula. Mokra zemlja u to doba trune lukovicu.'],
        ['Gdje sušiti?', 'U hladu, na promaji, desetak dana. Tek onda pletem u pletenice.'],
      ] },
    ],
    tip: 'Ne sadi luk tamo gdje je prošle godine bio luk ili bijeli luk. Zemlja se umori od njega.',
  },
  {
    slug: 'zalijevanje-u-julu', img: 'garden-zalijevanje', name: 'Zalijevanje u julu', cat: 'Povrće', by: 'Mirjana K.', date: '18. 7. 2026.',
    desc: 'Kad, koliko i čime zalijevam saksije i gredice dok traju vrućine.',
    intro: 'U julu mi zalijevanje oduzme sat vremena dnevno, uglavnom prije osam ujutro. Prvo sam mislila da je bitna količina vode, a onda sam shvatila da je važnije kad i gdje je ulijem. Evo šta radim po vrućinama od 35 stepeni.',
    facts: [['Najbolje vrijeme', 'prije 8 ujutro'], ['Drugi termin', 'poslije 19 h, samo ako treba'], ['Saksije', 'svaki dan, ponekad i dvaput'], ['Gredice', 'svaka 2 do 3 dana, obilno'], ['Voda', 'odstajala u kanti, ne iz hladne cijevi']],
    sections: [
      { title: 'Provjera prije zalijevanja', items: ['Zabodi prst u zemlju do drugog članka. Ako je suho, zalij.', 'Podigni saksiju. Laka znači suho, teška znači dosta.', 'Pogledaj lišće: opušteno ujutro je žeđ, opušteno u podne može biti samo vrućina.'] },
      { title: 'Šta radim', ordered: true, items: [
        'Zalijevam pri korijenu, ne po lišću, jer mokro lišće po suncu i vlaga uz noć donose bolesti.',
        'Gredice zalijem polako, dok voda ne počne da se zadržava. Kratko prskanje navlaži samo površinu.',
        'Saksije stavim na tacne, a po jakoj vrućini u tacni ostavljam vodu koju korijen povuče.',
        'Zemlju poslije zalijevanja pokrijem košenom travom, slamom ili usitnjenom korom. Sloj od 5 cm čuva vlagu.',
      ] },
    ],
    blocks: [
      { type: 'table', title: 'Koliko vode otprilike', head: ['Biljka', 'Po zalijevanju', 'Učestalost u julu'], rows: [
        ['Paradajz u saksiji 12 l', '1 do 1,5 litra', 'svaki dan'],
        ['Paprika u saksiji', 'oko 1 litar', 'svaki dan ili svaki drugi'],
        ['Jagode u žardinjeri', 'oko 1 litar po žardinjeri', 'svaki drugi dan'],
        ['Gredica povrća', '10 do 15 litara po kvadratnom metru', 'svaka 2 do 3 dana'],
        ['Muškatle u kutiji', '0,5 litra po biljci', 'svaki dan'],
      ], note: 'Ovo su moje brojke za moj balkon i moju zemlju. Kod tebe može biti drugačije, pa gledaj prst i težinu saksije.' },
      { type: 'text', title: 'Kad odlazimo na more', text: [
        'Dobar dio komšija ostavi ključ i traži da neko zalije. Ja pred put saksije premjestim u hlad, dobro natopim i stavim pod njih tacne s vodom. To drži četiri do pet dana. Duže od sedmice ne računam, tada neko mora doći.',
      ] },
    ],
    tip: 'Kišnica iz bureta je mekša od vodovodne i biljke je više vole. Kod nas na terasi stoji bure od 200 litara.',
  },
  {
    slug: 'kompost-u-dvoristu', img: 'garden-kompost', name: 'Kompost u dvorištu', cat: 'Povrće', by: 'Zoran K.', date: '6. 6. 2026.',
    desc: 'Dva sanduka od paleta, šta u njih ide i šta ne ide.',
    intro: 'Kompost je Zoranov projekat. Napravio je dva sanduka od paleta u uglu dvorišta, jedan koji se puni i jedan koji sazrijeva. Ja sam samo dužna da u kuhinji odvajam ljuske, a on kaže da to nije mala stvar.',
    facts: [['Veličina sanduka', 'oko 1 x 1 x 1 m'], ['Materijal', 'palete, žica, poklopac od starog lima'], ['Sazrijevanje', '6 do 12 mjeseci'], ['Mješanje', 'jednom u mjesec-dva'], ['Gotov kompost', 'taman, miriše na šumu']],
    sections: [
      { title: 'Šta ide u kompost', items: ['ljuske povrća i voća, talog od kafe, ljuske jaja', 'pokošena trava, ali u tankim slojevima', 'suho lišće, slama, sitno granje, karton bez štampe', 'izbljedjelo cvijeće i korov bez sjemena'] },
      { title: 'Šta ne ide', items: ['meso, riba, mliječni proizvodi i ostaci kuhane hrane, privlače glodare', 'bolesno bilje (paradajz s plamenjačom, trula jabuka)', 'ljuske citrusa u većim količinama', 'ostaci pasa i mačaka'] },
    ],
    blocks: [
      { type: 'text', title: 'Odnos vlažnog i suhog', text: [
        'Zoranovo pravilo je otprilike jedan dio svježeg zelenog na jedan do dva dijela suhog smeđeg. Kad skuha ručak i ubaci ljuske, odmah odozgo baci šaku lišća ili rezanog kartona. Tako nema smrada ni mušica.',
        'Ako gomila zaudara na amonijak, previše je zelenog. Ako se ništa ne događa, previše je suhog ili fali vode. Kompost treba da bude vlažan kao ocijeđena spužva.',
      ] },
      { type: 'quotes', title: 'Komentari', items: [
        ['Goran T.', 'Pravim kompost drugu godinu u bačvi od plastike i smrdi. Šta radim pogrešno?', '9. 6. 2026.'],
        ['Bašta na terasi', 'Bačva se ne prozrači. Izbuši rupe sa strane, dodaj više suhog i promiješaj štapom. Zoran kaže da vrati poklopac tek kad vlaga stane.', 'odgovor'],
        ['Ljiljana S.', 'Mogu li u kompost ljuske od oraha?', '12. 6. 2026.'],
        ['Zoran K.', 'Mogu, ali se raspadaju godinama. Ja ih prije razbijem čekićem i dodajem tek po šaku.', 'odgovor'],
      ] },
    ],
    tip: 'Kad kompost presiješ kroz rešeto, ostaci koji ne prođu vraćaju se u novi sanduk kao starter.',
  },
  {
    slug: 'jagode-u-zardinjeri', img: 'garden-jagode', name: 'Jagode u žardinjeri', cat: 'Povrće', by: 'Mirjana K.', date: '21. 4. 2026.',
    desc: 'Četiri biljke u kutiji od 80 cm i prva berba u junu.',
    intro: 'Jagode na balkonu daju manje nego u bašti, ali se ne gaze i ne jede ih puž. Imam jednu žardinjeru dugu 80 cm, u njoj četiri biljke. U junu ujutro ispred doručka obrala sam i po šaku.',
    facts: [['Žardinjera', '80 x 20 cm, dubina 20 cm'], ['Broj biljaka', '4'], ['Sadnja', 'april ili avgust'], ['Berba', 'maj do jul, remontantne i do oktobra'], ['Zamjena biljaka', 'nakon 3 do 4 godine']],
    sections: [
      { title: 'Sadnja', ordered: true, items: [
        'Na dno žardinjere stavi sloj šljunka ili krupnog pijeska radi odvoda vode.',
        'Napuni kupovnom zemljom za povrće pomiješanom s malo komposta.',
        'Sadnice posadi na razmak od 20 cm, tako da srce, mjesto odakle izbija lišće, ostane iznad zemlje.',
        'Zalij odmah i ponavljaj svaki dan prvih sedam dana.',
        'Kad se pojave plodovi, podmetni slamu pod njih da ne leže na mokroj zemlji.',
      ] },
    ],
    blocks: [
      { type: 'faq', title: 'Šta sam naučila', items: [
        ['Koje sorte za balkon?', 'Meni su najbolje remontantne, rađaju od juna do jeseni. Obične rađaju jednom, dvije sedmice, pa je gotovo.'],
        ['Zašto su plodovi sitni?', 'Najčešće je krivo suho ljeto ili premalo hrane. Prihranjujem tečnim đubrivom svake dvije sedmice kad cvate.'],
        ['Šta s vitica?', 'Vitice odsijecam, osim ako hoću nove biljke. Tada ih pritisnem kamenčićem uz drugu saksiju dok ne puste korijen.'],
        ['Kako zimuju?', 'Žardinjeru gurnem uz zid i omotam starim ćebetom. Do sada nije izmrzla ni jedna.'],
      ] },
    ],
    tip: 'Prvu godinu odstrani prve cvjetove. Biljka se bolje ukorijeni, a drugu godinu ti dugo vraća.',
  },
  {
    slug: 'paprika-iz-sjemena', img: 'garden-paprika', name: 'Paprika iz sjemena', cat: 'Povrće', by: 'Mirjana K.', date: '15. 2. 2026.',
    desc: 'Sijem u februaru na toplom prozoru i čekam dvije sedmice.',
    intro: 'Paprika je sporija od paradajza, pa je sijem ranije. Ako ti sjeme ne niče, najčešće je hladno, ne loše sjeme. Prvi put sam ga držala na prozoru kod hladnog stakla i nije se pomaklo mjesec dana.',
    facts: [['Sjetva', 'od polovine februara do polovine marta'], ['Temperatura nicanja', 'oko 25 °C'], ['Nicanje', '10 do 21 dan'], ['Presađivanje u veće lončiće', 'na dva prava lista'], ['Napolje', 'poslije 15. maja']],
    sections: [
      { title: 'Šta ti treba', items: ['sjeme paprike, kupljeno ili od prošle godine (do tri godine stoji dobro)', 'kutija s rupama i zemlja za sjetvu', 'folija ili staklo da drži vlagu', 'topli prozor ili mjesto iznad radijatora'] },
      { title: 'Postupak', ordered: true, items: [
        'Posij sjeme na pola centimetra dubine, vlažnu zemlju samo poprskaj.',
        'Pokrij folijom i drži na 22 do 25 stepeni. Hladan prozor ne ide.',
        'Čim se pojave prvi zeleni vrhovi, skini foliju i stavi kutiju na najsvjetlije mjesto.',
        'Kad naraste dva prava lista, presadi svaku biljku u svoj lončić.',
        'U maju je navikavaj na vani, svaki dan malo duže.',
      ] },
    ],
    blocks: [
      { type: 'table', title: 'Kad nešto ne ide', head: ['Šta vidiš', 'Razlog', 'Šta uraditi'], rows: [
        ['Ništa ne niče 3 sedmice', 'Hladno', 'Prebaci na toplije, ne na svjetlije'],
        ['Biljke dugačke i tanke', 'Fali svjetla', 'Prozor na jug ili lampa za biljke, 12 sati'],
        ['Biljčice padaju na zemlju', 'Previše vode i plijesan', 'Prosuši zemlju, rastresi je i zalijevaj manje'],
      ] },
    ],
    tip: 'Sij po dvije-tri sjemenke u svaki lončić, a kad niknu, ostavi samo najjaču biljku.',
  },
]

const cvijece: Item[] = [
  {
    slug: 'zimovanje-muskatli', img: 'garden-zimovanje', name: 'Zimovanje muškatli', cat: 'Cvijeće', by: 'Mirjana K.', date: '3. 11. 2026.',
    desc: 'Kako preko zime držim dvadesetak muškatli u podrumu i na prozoru.',
    intro: 'Muškatle ne trpe mraz, ali ni topli stan. Kad ih unesem prije prvog zahlađenja, do aprila ostanu žive i bez mnogo muke. Evo kako to kod nas izgleda, u dvije varijante: na svjetlu i u podrumu.',
    facts: [['Unošenje', 'sredinom oktobra, prije prvog mraza'], ['Temperatura zimi', '5 do 10 °C'], ['Zalijevanje', 'jednom u 2 do 3 sedmice, malo'], ['Rezidba', 'februar, do trećine biljke'], ['Napolje', 'sredinom maja']],
    sections: [
      { title: 'Varijanta 1: hladna svijetla prostorija', ordered: true, items: [
        'Muškatle izvadim iz kutije, otresem zemlju i skratim ih na trećinu.',
        'Stavim ih u saksije s manjom količinom zemlje ili u kartonske kutije.',
        'Smjestim na prozor hodnika ili zatvorene verande, gdje je svijetlo i ne smrzava.',
        'Zalijem tek toliko da korijen ne presuši. Kad zemlja potamni, čekam.',
      ] },
      { title: 'Varijanta 2: podrum', ordered: true, items: [
        'Biljke izvadim iz zemlje i očistim korijen.',
        'Svaku zavežem u novinski papir ili stavim u papirnu kesu i okačim naopako ili složim u sanduk.',
        'U februaru ih izvadim, odsječem suho i posadim u svježu zemlju.',
      ] },
    ],
    blocks: [
      { type: 'text', title: 'Šta nije uspjelo', text: [
        'Prve zime držala sam ih u dnevnoj sobi pored radijatora. Do januara su bile dugačke, žute i bez cvjetova. Tek kad sam ih prenijela u hodnik na 8 stepeni, počele su se oporavljati.',
        'U podrumu mi je jedne godine ostalo desetak biljaka koje sam zaboravila. Nađene u martu, osušene, ali su kad sam ih posadila potjerale novo lišće. Muškatle su žilave, ali ne treba to koristiti kao pravilo.',
      ] },
      { type: 'quotes', title: 'Komentari', items: [
        ['Vesna D.', 'Ja držim na hladnom prozoru u kuhinji, ali mi trunu donji listovi.', '8. 11. 2026.'],
        ['Bašta na terasi', 'To su listovi koji nemaju svjetla ni zraka. Odlomi ih čim požute, a prozor prozrači nakratko kad nije mraz.', 'odgovor'],
        ['Mevlida H.', 'Može li ovo i s viseće muškatle, one koja pada preko kutije?', '10. 11. 2026.'],
        ['Bašta na terasi', 'Može, isti postupak. Ona je malo osjetljivija na previše vode, pa je zalijevaj još manje.', 'odgovor'],
      ] },
    ],
    tip: 'Prije unošenja pregledaj lišće s donje strane. Bijele mušice se prenesu u stan i teško se tjeraju.',
  },
  {
    slug: 'muskatle-od-reznica', img: 'garden-reznice', name: 'Muškatle od reznica', cat: 'Cvijeće', by: 'Mirjana K.', date: '29. 8. 2026.',
    desc: 'Rezanje, sušenje i ukorjenjivanje, bez folije i bez hormona.',
    intro: 'Muškatle od reznica ukorijene se lako, samo ih ne treba previše maziti. Ja ih režem krajem avgusta, kad su biljke u punoj snazi, a do oktobra imaju korijen. Jedna dobra stara biljka daje pet-šest novih.',
    facts: [['Vrijeme rezanja', 'kraj avgusta do polovine septembra'], ['Dužina reznice', '8 do 10 cm'], ['Sušenje reza', '2 do 4 sata'], ['Ukorjenjivanje', '3 do 5 sedmica'], ['Podloga', 'zemlja i pijesak, pola-pola']],
    sections: [
      { title: 'Postupak', ordered: true, items: [
        'Odaberi zdrav izdanak bez cvijeta, dug oko 10 cm. Reži oštrim nožem odmah ispod čvora.',
        'Odstrani donje listove i ostavi dva-tri gornja. Cvjetne pupoljke odlomi.',
        'Ostavi reznicu na stolu u hladu 2 do 4 sata da se rez osuši i zatvori.',
        'Napuni lončić od 8 cm lakom zemljom s pijeskom i zabodi reznicu do pola.',
        'Zalij jednom i ostavi na svijetlom mjestu bez direktnog sunca.',
        'Nakon mjesec dana lagano povuci reznicu. Ako pruža otpor, ima korijen.',
      ] },
    ],
    blocks: [
      { type: 'table', title: 'Šta nije uspjelo', head: ['Šta se desilo', 'Razlog', 'Šta radim'], rows: [
        ['Reznica pocrni pri dnu', 'Previše vode ili nije osušen rez', 'Ne stavljam foliju, ne zalijevam svaki dan'],
        ['Žuti listovi', 'Normalno, troši rezerve', 'Odlomim žuto, ostalo ne diram'],
        ['Reznica uvene i ostane meka', 'Previše sunca', 'Prenesem na prozor bez direktnog sunca'],
      ] },
      { type: 'faq', title: 'Pitanja', items: [
        ['Mogu li u čašu s vodom?', 'Mogu, ali korijen je krhak i tanak. U zemlji su biljke jače.'],
        ['Koliko reznica po lončiću?', 'Po jedna u mali lončić, ili tri u veći na razmaku od 5 cm.'],
        ['Može li i u proljeće?', 'Može, u martu i aprilu. Ja volim avgust jer je biljka tada puna lišća.'],
      ] },
    ],
    tip: 'Reži s biljke koja je prošle zime bila zdrava. Ako je stara matica bolesna, sve reznice će ponijeti isto.',
  },
  {
    slug: 'presadjivanje-sobnog-cvijeca', img: 'garden-presadjivanje', name: 'Presađivanje sobnog cvijeća', cat: 'Cvijeće', by: 'Mirjana K.', date: '8. 3. 2025.',
    desc: 'Kad je vrijeme za veću saksiju i kako to uraditi bez šoka.',
    intro: 'Sobno cvijeće presađujem u martu i aprilu, kad se biljke bude. Najčešće prepoznam da je vrijeme kad korijen viri iz rupe na dnu ili kad voda odmah protekne kroz zemlju. Hlorofitum na slici bio je takav slučaj: korijen je oblikovao saksiju.',
    facts: [['Vrijeme', 'mart do maj'], ['Nova saksija', 'veća za 2 do 3 cm u prečniku'], ['Zemlja', 'univerzalna, s pijeskom za kaktuse'], ['Zalijevanje', 'dan poslije presađivanja'], ['Prihrana', 'tek mjesec dana poslije']],
    sections: [
      { title: 'Prepoznaj kad treba', items: ['korijen viri kroz rupu na dnu', 'voda protiče za sekundu i ne zadržava se', 'biljka je stala, a lišće sitno', 'zemlja se vidi izdignuta iznad ruba saksije'] },
      { title: 'Postupak', ordered: true, items: [
        'Dan ranije biljku ne zalijevaj, tako se lakše vadi.',
        'Okreni saksiju naopako, jednom rukom pridrži stabljiku, drugom lupkaj po dnu.',
        'Pogledaj korijen. Ako se obavio u krug, prstima ga raspetljaj ili zasiječi nožem na dva-tri mjesta.',
        'Na dno nove saksije stavi komadić crijepa preko rupe i malo zemlje.',
        'Biljku postavi na istu dubinu na kojoj je bila i dopuni zemljom sa strana.',
        'Dobro zalij i ostavi na svijetlom mjestu bez direktnog sunca nekoliko dana.',
      ] },
    ],
    blocks: [
      { type: 'text', title: 'Veća saksija nije uvijek bolja', text: [
        'Najveća greška koju sam pravila: posadim malu biljku u preveliku saksiju. Zemlja se sporo suši, korijen trune i biljka stoji. Zato ne preskačem više od 2 do 3 centimetra.',
        'Izuzetak su biljke koje vole tijesno, poput orhideja i neke vrste kaktusa. Njih presađujem rijetko.',
      ] },
      { type: 'quotes', title: 'Komentari', items: [
        ['Nermina A.', 'Moja zamiokulkas se ne miče već godinu dana. Treba li presaditi?', '14. 3. 2025.'],
        ['Bašta na terasi', 'Ako korijen ne viri i saksija nije izobličena, ostavi je. Zamiokulkas voli tijesno i rijetko presađivanje.', 'odgovor'],
        ['Milica P.', 'Presadila sam ficus i opao je sav list. Jesam li ga uništila?', '2. 4. 2025.'],
        ['Bašta na terasi', 'Nisi. Ficus reaguje opadanjem lišća na svaku promjenu. Ostavi ga na istom mjestu, zalijevaj umjereno i čekaj 4 do 6 sedmica.', 'odgovor'],
      ] },
    ],
    tip: 'Staru zemlju ne treba potpuno otresati. Malo je ostaviti uz korijen, tako biljka brže prihvati novu.',
  },
]

const bilje: Item[] = [
  {
    slug: 'bosiljak-u-saksiji', img: 'garden-bosiljak', name: 'Bosiljak u saksiji', cat: 'Začinsko bilje', by: 'Mirjana K.', date: '17. 5. 2024.',
    desc: 'Sjetva u aprilu, štipanje vrhova i zašto ne smije biti hladno.',
    intro: 'Bosiljak voli toplo. Čim noću padne ispod 10 stepeni, on stane, a lišće pocrni. Zato ga držim u kući do kraja maja, pa tek onda na balkon. Jedna saksija od 15 do 20 cm daje listova za cijelo ljeto.',
    facts: [['Sjetva', 'april, u kući'], ['Nicanje', '5 do 10 dana na 20 °C i više'], ['Saksija', '15 do 20 cm, s rupama'], ['Napolje', 'kraj maja, kad su noći tople'], ['Berba', 'od juna do prvog hladnog']],
    sections: [
      { title: 'Postupak', ordered: true, items: [
        'Posij sjeme gusto, na pola centimetra, u posudu sa zemljom za začinsko bilje.',
        'Drži na prozoru na toplom i prskaj tek toliko da zemlja ne presuši.',
        'Kad naraste 5 cm, prorijedi i presadi u veću saksiju na razmak od 10 cm.',
        'Kad ima šest listova, odštipni vrh iznad drugog para. Tako se grana.',
        'Cvjetne pupoljke odmah odlomi, jer inače biljka troši snagu na cvijet i list postaje gorak.',
      ] },
    ],
    blocks: [
      { type: 'table', title: 'Zalijevanje i drugi problemi', head: ['Šta vidiš', 'Razlog', 'Šta radim'], rows: [
        ['Crni listovi', 'Hladna noć ili hladna voda', 'Unesem u kuću, zalijevam odstajalom vodom'],
        ['Žuti listovi pri dnu', 'Previše vode', 'Čekam da se zemlja prosuši'],
        ['Cvjetovi', 'Biljka je prešla u cvat', 'Odlomim, a vrh i grane ubrzo krenu iznova'],
        ['Rupe u listovima', 'Puževi ili gusjenice', 'Pregledam uveče i skinem ih rukom'],
      ] },
      { type: 'text', title: 'Kad više ne stignem da ga jedem', text: [
        'U julu bosiljak raste brže nego što stignemo da ga potrošimo. Berem ga ujutro, samo gornje listove, pa ga mljevenog s maslinovim uljem zamrzavam u kalupu za led. Zimi u svaku čorbu ide jedna kocka.',
      ] },
    ],
    tip: 'Bosiljak ne voli kvasiti lišće na suncu. Zalijevaj pri korijenu i prije podne.',
  },
  {
    slug: 'lavanda', img: 'garden-lavanda', name: 'Lavanda', cat: 'Začinsko bilje', by: 'Radmila P.', date: '9. 3. 2026.',
    desc: 'Sunce, siromašna zemlja i zimsko zalijevanje koje ubija.',
    intro: 'Lavandu sam htjela godinama, a prvu posadila tek prije dvije. Naučila sam da joj ne treba ni dobra zemlja ni mnogo vode. Ona voli sunce, kamen i da je ostavimo na miru.',
    facts: [['Mjesto', 'puno sunce'], ['Zemlja', 'siromašna, propusna, s malo kreča'], ['Sadnja', 'april ili septembar'], ['Razmak', '30 do 40 cm'], ['Rezidba', 'poslije cvata, u augustu']],
    sections: [
      { title: 'Postupak', ordered: true, items: [
        'Izaberi sunčano mjesto uz zid ili na suhoj strani bašte.',
        'U zemlju umiješaj pijesak ili sitan šljunak, ne komposta ni stajnjaka.',
        'Posadi sadnicu na istu dubinu na kojoj je bila u saksiji.',
        'Zalij obilno u prvih nekoliko sedmica, a poslije samo u dugim sušama.',
        'U augustu, poslije cvata, skrati cvjetne stabljike i malo zelenog, ali nikako u staro drvo.',
      ] },
    ],
    blocks: [
      { type: 'faq', title: 'Šta sam pogriješila i šta dalje', items: [
        ['Prva lavanda mi je uvela. Zašto?', 'Posadila sam je u zemlju s kompostom i često zalijevala. Korijen je istrunuo.'],
        ['Može li u saksiji?', 'Može, ako ima velike rupe i ako je zimi držim da ne stoji u vodi. Ja je u januaru pomjeram pod nadstrešnicu.'],
        ['Kad je berem za sušenje?', 'Kad se otvori prva trećina cvjetova. Vežem u male snopove i sušim naopako na promaji.'],
        ['Kad je rezati?', 'Jednom poslije cvata, a lagano u proljeće. Rezanje u staro drvo ne daje nove izdanke.'],
      ] },
    ],
    tip: 'Ako je zemlja kod tebe teška glina, posadi lavandu na malo uzdignut humak. Tako voda otiče.',
  },
]

const kalendar: Item[] = [
  {
    slug: 'kalendar-sadnje-po-mjesecima', img: 'garden-kalendar', name: 'Kalendar sadnje po mjesecima', cat: 'Kalendar sadnje', by: 'Mirjana K.', date: '14. 12. 2026.',
    desc: 'Šta radim u bašti i na balkonu svakog mjeseca, po uslovima Banje Luke.',
    intro: 'Ovaj kalendar pišem za sebe već petnaest godina, na poleđini kalendara iz apoteke. Prepisala sam ga ovdje da ne bih svake godine tražila. Datumi su za Banju Luku i okolinu, a u višim krajevima kasnite sedmicu do dvije.',
    facts: [['Zadnji proljetni mraz', 'sredinom aprila, ponekad kasnije'], ['Prvi jesenji mraz', 'kraj oktobra'], ['Sadnja osjetljivog povrća', 'poslije 15. maja'], ['Ovaj kalendar', 'za nizinu, do 400 m']],
    sections: [
      { title: 'Zimski mjeseci', items: [
        'Januar: pregledam sjeme i naručujem ono kojeg nema. Muškatle u podrumu zalijevam jednom.',
        'Februar: sijem papriku, patlidžan i celer. Režem muškatle.',
        'Mart: sijem paradajz u kući i sadim crveni luk. Na otvorenom pravim gredice.',
      ] },
      { title: 'Proljeće i ljeto', items: [
        'April: sadim krompir, sijem rotkvicu i salatu, bosiljak u kući. Sadim jagode.',
        'Maj: poslije 15. maja iznosim paradajz i papriku. Sijem grah.',
        'Juni: zalijevam, vezujem, odstranjujem zaperke. Beru se prve jagode i salata.',
        'Juli: zalijevam svaki dan i prekrivam zemlju. Vadim luk. Sijem mrkvu za jesen.',
        'August: režem muškatle, sadim jagode, vadim krompir.',
      ] },
      { title: 'Jesen', items: [
        'Septembar: sijem spanać i zimsku salatu. Sadim lavandu.',
        'Oktobar: unosim muškatle prije mraza, sadim bijeli luk i luk za zimu, sadim lukovice tulipana.',
        'Novembar: pokrivam gredice slamom, punim kompost lišćem.',
        'Decembar: odmaram, čitam kataloge i prebrojavam šta mi je ostalo od sjemena.',
      ] },
    ],
    blocks: [
      { type: 'table', title: 'Brza tabela sjetve i sadnje', head: ['Biljka', 'Sijem', 'Sadim napolje'], rows: [
        ['Paradajz', 'sredinom marta', 'poslije 15. maja'],
        ['Paprika', 'polovina februara', 'poslije 15. maja'],
        ['Bosiljak', 'april', 'kraj maja'],
        ['Crveni luk (arpadžik)', 'ne sijem', 'mart ili oktobar'],
        ['Jagode', 'ne sijem', 'april ili avgust'],
        ['Salata', 'april pa septembar', 'direktno u gredicu'],
        ['Bijeli luk', 'ne sijem', 'oktobar'],
      ], note: 'Ovo su moji datumi za nizinu. Prije sadnje uvijek pogledaj prognozu za idućih deset dana.' },
      { type: 'text', title: 'Kako koristim kalendar', text: [
        'Ne držim se datuma kao zakona. Proljeće je nekada kasnije, nekada ranije. Gledam zemlju: ako se zalijepi za čizmu, još je mokra. Ako se mrvi u ruci, može da se radi.',
      ] },
    ],
    tip: 'Pored datuma zapiši i šta se desilo. Za pet godina vidjećeš koji su ti termini zaista radili.',
  },
]

export const garden: ShellCover = {
  id: 'garden', path: 'vrt', title: 'Bašta na terasi – blog o povrću, začinskom bilju i cvijeću', brand: 'Bašta na terasi',
  tagline: 'Povrće, začini i cvijeće s balkona i iz malog dvorišta u Banjoj Luci',
  shell: 'blog', mark: ['B', '#4f7a3b', '#fff', true],
  cats: ['Povrće', 'Cvijeće', 'Začinsko bilje', 'Kalendar sadnje'], unit: ['objava', 'objave', 'objava'],
  section: 'Nove objave', search: 'Traži biljku ili objavu…',
  items: [...kalendar, ...cvijece.slice(0, 1), povrce[1], cvijece[1], povrce[2], povrce[3], povrce[4], bilje[1], povrce[5], cvijece[2], bilje[0], povrce[0]],
  about: { title: 'O blogu', text: [
    'Zovem se Mirjana, od prošle godine sam u penziji, a 34 godine sam predavala u osnovnoj školi u Banjoj Luci. Blog pišem za one koji žele da uzgajaju nešto na balkonu ili u malom dvorištu, bez velikih priručnika.',
    'Počelo je s tri saksije paradajza prije petnaestak godina. Danas imamo balkon pun posuda, dvije gredice i kompost u uglu dvorišta. Zoran mi pravi police i sanduke, a sestra Radmila šalje sadnice lavande.',
    'Pišem ono što sam sama probala. Tamo gdje mi nešto nije uspjelo, napišem to isto, jer se najviše uči iz grešaka. Datumi i količine su za Banju Luku, pa ih prilagodi svom kraju.',
    'Ne prodajem sjemena ni đubriva i ne primam novac od proizvođača. Ako te nešto zanima, napiši u komentaru ispod objave, odgovaram kad stignem.',
  ] },
  footer: '© 2026 Bašta na terasi, Banja Luka',
  pages: [
    { slug: 'privatnost', title: 'Privatnost i kolačići', blocks: [
      { type: 'text', title: 'Privatnost', text: ['Blog ne traži prijavu i ne prikuplja podatke o posjetiocima, osim onoga što sam upišeš kao komentar. Komentari se objavljuju s imenom koje upišeš.', 'Stranica koristi samo osnovne kolačiće potrebne da bi se prikazala. Ne koristimo reklame niti ih dijelimo s trećima.'] },
    ] },
    { slug: 'komentari', title: 'Pravila komentara', blocks: [
      { type: 'text', title: 'Pravila', text: ['Komentari su dobrodošli, pitanja takođe. Odgovaram kad stignem, obično u roku od nekoliko dana.', 'Komentari s reklamama, vrijeđanjem i tuđim adresama brišem. Ne savjetujem o ljekovitim i otrovnim biljkama, za to pitaj ljekara ili ljekarnika.'] },
    ] },
    { slug: 'razmjena-sadnica', title: 'Razmjena sadnica', blocks: [
      { type: 'text', title: 'Razmjena', text: ['Svako proljeće imam viška sadnica paradajza, bosiljka i muškatli. Ako si iz Banje Luke i želiš da razmijeniš sadnice ili sjeme, javi se u komentaru ispod bilo koje objave, pa se dogovorimo.', 'Ne šaljem poštom i ne prodajem, samo mijenjamo.'] },
    ] },
  ],
  catText: {
    'Povrće': 'Paradajz, paprika, luk, jagode i sve ono oko njih: zalijevanje, kompost i vrijeme sadnje.',
    'Cvijeće': 'Muškatle, sobno cvijeće i savjeti za čuvanje preko zime.',
    'Začinsko bilje': 'Bosiljak i lavanda, biljke koje stanu u saksiju i na prozor.',
    'Kalendar sadnje': 'Šta se radi u kojem mjesecu, za Banju Luku i nizinu.',
  },
  home: [
    { type: 'text', title: 'U decembru', text: ['Muškatle su u hodniku, zalijevam ih jednom u dvije sedmice. Bašta miruje, a ja pregledam sjeme i pravim spisak za februar.', 'Ako ti ostane pitanje poslije čitanja, ostavi ga u komentaru ispod objave.'] },
  ],
}
