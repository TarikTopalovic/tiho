import type { Cover, Item } from '.'

// "Šta Skuhati": a meal-idea helper. Type what is in the fridge and it picks the recipe that uses most of it, from its
// own small collection, here in the page: nothing typed is sent anywhere. Every recipe also has its own page.

/** A recipe, plus the word stems its ingredients are recognised by ("jaj" finds jaja, jaje, jajima). */
type Recipe = Item & { keys: string[] }

// Photos of the dishes (public/img); a recipe without one keeps its line drawing.
const PHOTO: Record<string, string> = Object.fromEntries([
  'cokoladni-kolac-solja', 'grcka-salata', 'salata-tuna-grah', 'kajgana-paradajz-sir', 'zobena-kasa-banana', 'piletina-riza-povrce', 'pecen-krompir-jogurt', 'tortilja-piletina', 'jogurt-med-orasi', 'kafa-protein-sejk', 'humus', 'risotto-gljive', 'omlet-spinat', 'guacamole-tacos', 'juha-od-povrca', 'proteinski-sejk-banana', 'recovery-cokolada', 'shakshuka', 'tost-avokado-jaje', 'zeleni-smoothie', 'smoothie-borovnica', 'jagoda-zob-smoothie',
].map((s) => [s, 'kuhar-' + s]).concat([['carbonara', 'tj-carbonara'], ['pad-thai-kuca', 'svijet-pad-thai'], ['americke-palacinke', 'pal-usa'], ['tjestenina-paradajz', 'tj-arrabbiata'], ['palacinke-banana', 'pal-blueberry']]))
const r = (x: Omit<Recipe, 'sections' | 'facts'> & { time: string; level: string; serves: string; ing: string[]; steps: string[] }): Recipe => ({
  ...x, img: PHOTO[x.slug], meta: `${x.time} · ${x.level}`,
  facts: [['Vrijeme', x.time], ['Težina', x.level], ['Porcije', x.serves]],
  sections: [{ title: 'Trebaš', items: x.ing }, { title: 'Priprema', ordered: true, items: x.steps }],
})

const RECIPES: Recipe[] = [
  r({ slug: 'kajgana-paradajz-sir', icon: 'pan', name: 'Kajgana s paradajzom i sirom', cat: 'Doručak', time: '10 min', level: 'Lako', serves: '2',
    desc: 'Mekana kajgana, slatki paradajz i malo bijelog sira.', keys: ['jaj', 'sir', 'paradajz', 'luk'],
    intro: 'Kad je frižider skoro prazan, a jaja ima, ovo je doručak za deset minuta.',
    ing: ['4 jaja', '1 veći paradajz', '50 g bijelog sira', '1 mladi luk', 'so, biber, kašika ulja'],
    steps: ['Paradajz isjeci na kockice, luk na kolutiće.', 'Na ulju kratko proprži luk, pa dodaj paradajz i kuhaj 2 minute.', 'Umuti jaja sa soli i biberom i izlij u tavu.', 'Miješaj lagano na srednjoj vatri, a na kraju izmrvi sir preko.'] }),
  r({ slug: 'zobena-kasa-banana', icon: 'bowl', name: 'Zobena kaša s bananom', cat: 'Doručak', time: '5 min', level: 'Lako', serves: '1',
    desc: 'Topla kaša, banana i kašika meda.', keys: ['zob', 'ovs', 'banan', 'mlijek', 'med'],
    intro: 'Pet minuta, jedna šerpica i doručak koji drži do ručka.',
    ing: ['50 g zobenih pahuljica', '250 ml mlijeka ili vode', '1 banana', '1 kašičica meda', 'prstohvat cimeta'],
    steps: ['Pahuljice i mlijeko stavi da kuhaju.', 'Miješaj 3 do 4 minute dok se ne zgusne.', 'Dodaj pola banane izgnječene viljuškom.', 'Prelij medom, ostatak banane isjeci odozgo i pospi cimetom.'] }),
  r({ slug: 'tost-avokado-jaje', icon: 'toast', name: 'Tost s avokadom i jajem', cat: 'Doručak', time: '10 min', level: 'Lako', serves: '1',
    desc: 'Hrskav hljeb, zgnječeni avokado i jaje na oko.', keys: ['hljeb', 'kruh', 'tost', 'avokad', 'jaj'],
    intro: 'Kad hoćeš nešto lijepo, a nemaš vremena.',
    ing: ['2 kriške hljeba', '1 zreo avokado', '2 jaja', 'limun, so, ljuta paprika'],
    steps: ['Ispeci hljeb u tosteru ili na suhoj tavi.', 'Avokado zgnječi s malo limuna i soli.', 'Ispeci jaja na oko.', 'Namaži avokado na hljeb, stavi jaje i pospi paprikom.'] }),
  r({ slug: 'piletina-riza-povrce', icon: 'drumstick', name: 'Piletina s rižom i povrćem', cat: 'Ručak', time: '30 min', level: 'Lako', serves: '3',
    desc: 'Sve u jednoj tavi: piletina, riža, mrkva i grašak.', keys: ['pilet', 'piletin', 'pile', 'riž', 'mrkv', 'grašak', 'grasak', 'luk'],
    intro: 'Jedna tava, malo suđa, a ručak za cijelu porodicu.',
    ing: ['400 g pilećih prsa', '200 g riže', '1 mrkva', 'šolja graška', '1 glavica luka', '500 ml supe ili vode', 'so, biber, aleva paprika'],
    steps: ['Piletinu isjeci na kockice i proprži sa solju i paprikom.', 'Dodaj sitno isjeckan luk i mrkvu, pa pirjaj 3 minute.', 'Dodaj rižu, promiješaj, pa nalij supu.', 'Kuhaj poklopljeno 15 minuta, dodaj grašak i ostavi još 5 minuta.'] }),
  r({ slug: 'tjestenina-paradajz', icon: 'pasta', name: 'Tjestenina u paradajz sosu', cat: 'Ručak', time: '20 min', level: 'Lako', serves: '2',
    desc: 'Bijeli luk, paradajz iz konzerve i malo bosiljka.', keys: ['tjestenin', 'špaget', 'spaget', 'makaron', 'paradajz', 'pelat', 'bosiljak', 'luk'],
    intro: 'Dok se voda zakuha, sos je već gotov.',
    ing: ['250 g tjestenine', '1 konzerva pelata', '2 čena bijelog luka', '2 kašike maslinovog ulja', 'bosiljak, so, malo šećera'],
    steps: ['Stavi vodu da kuha i posoli je.', 'Na ulju kratko proprži bijeli luk, dodaj pelat, so i prstohvat šećera.', 'Kuhaj sos 10 minuta, dok se tjestenina kuha.', 'Ocijedi tjesteninu, umiješaj u sos i pospi bosiljkom.'] }),
  r({ slug: 'salata-tuna-grah', icon: 'salad', name: 'Salata s tunom i grahom', cat: 'Ručak', time: '10 min', level: 'Lako', serves: '2',
    desc: 'Bez kuhanja: tuna, grah, crveni luk i limun.', keys: ['tun', 'grah', 'luk', 'limun', 'salat', 'zdrav'],
    intro: 'Zdrav ručak iz dvije konzerve, bez upaljene ringle.',
    ing: ['1 konzerva tune', '1 konzerva graha', '½ crvenog luka', 'sok pola limuna', 'maslinovo ulje, so, peršun'],
    steps: ['Grah ispari hladnom vodom i ocijedi.', 'Luk isjeci na tanke polumjesece.', 'Pomiješaj grah, tunu i luk.', 'Začini limunom, uljem, solju i peršunom.'] }),
  r({ slug: 'pecen-krompir-jogurt', icon: 'potato', name: 'Pečeni krompir s jogurtom', cat: 'Ručak', time: '40 min', level: 'Lako', serves: '3',
    desc: 'Hrskave kriške krompira i hladan jogurt s bijelim lukom.', keys: ['krompir', 'jogurt', 'luk'],
    intro: 'Najjednostavniji ručak koji svi pojedu.',
    ing: ['1 kg krompira', '3 kašike ulja', '1 čaša jogurta', '1 čen bijelog luka', 'so, biber, ruzmarin'],
    steps: ['Rernu zagrij na 220 °C.', 'Krompir isjeci na kriške, pomiješaj s uljem, solju i ruzmarinom.', 'Peci 30 do 35 minuta, okreni jednom.', 'Jogurt pomiješaj s rendanim bijelim lukom i posluži uz krompir.'] }),
  r({ slug: 'omlet-spinat', icon: 'leaf', name: 'Omlet sa špinatom', cat: 'Večera', time: '10 min', level: 'Lako', serves: '1',
    desc: 'Lagana večera: jaja, šaka špinata i sir.', keys: ['jaj', 'špinat', 'spinat', 'sir', 'zdrav'],
    intro: 'Lagano, toplo i gotovo prije nego što se postavi sto.',
    ing: ['3 jaja', 'šaka špinata', '30 g sira', 'so, biber, malo maslaca'],
    steps: ['Na maslacu kratko prodinstaj špinat.', 'Umuti jaja sa soli i biberom i izlij preko.', 'Kad se donja strana stegne, pospi sir.', 'Preklopi omlet na pola i posluži.'] }),
  r({ slug: 'tortilja-piletina', icon: 'wrap', name: 'Tortilja s piletinom', cat: 'Večera', time: '20 min', level: 'Lako', serves: '2',
    desc: 'Piletina, paprika i jogurt sos u toploj tortilji.', keys: ['tortilj', 'pilet', 'piletin', 'paprik', 'jogurt', 'brz'],
    intro: 'Brza večera koja se jede rukama.',
    ing: ['2 tortilje', '250 g pilećih prsa', '1 paprika', '3 kašike jogurta', 'so, biber, kim'],
    steps: ['Piletinu i papriku isjeci na trake.', 'Ispeci ih na jakoj vatri 6 do 8 minuta, začini.', 'Zagrij tortilje na suhoj tavi.', 'Namaži jogurt, dodaj piletinu i papriku i zamotaj.'] }),
  r({ slug: 'juha-od-povrca', icon: 'pot', name: 'Juha od povrća', cat: 'Večera', time: '30 min', level: 'Lako', serves: '4',
    desc: 'Mrkva, krompir i luk, sve u jednoj šerpi.', keys: ['mrkv', 'krompir', 'luk', 'celer', 'povrć', 'povrc', 'juh', 'čorb', 'zdrav'],
    intro: 'Topla juha od onoga što je ostalo u frižideru.',
    ing: ['2 mrkve', '2 krompira', '1 glavica luka', 'komad celera', '1 l vode', 'so, biber, peršun'],
    steps: ['Svo povrće isjeci na kockice.', 'Luk kratko proprži na kašici ulja.', 'Dodaj ostalo povrće i vodu i kuhaj 20 minuta.', 'Začini i pospi peršunom.'] }),
  r({ slug: 'palacinke-banana', icon: 'stack', name: 'Palačinke od banane', cat: 'Slatko', time: '10 min', level: 'Lako', serves: '1',
    desc: 'Samo banana i dva jaja, bez brašna.', keys: ['banan', 'jaj', 'slatk', 'desert'],
    intro: 'Dva sastojka i deset minuta.',
    ing: ['1 zrela banana', '2 jaja', 'prstohvat cimeta', 'malo ulja za tavu'],
    steps: ['Bananu zgnječi viljuškom.', 'Umiješaj jaja i cimet.', 'Peci male palačinke na srednjoj vatri, po minutu sa svake strane.', 'Posluži s medom ili voćem.'] }),
  r({ slug: 'jogurt-med-orasi', icon: 'jar', name: 'Jogurt s medom i orasima', cat: 'Slatko', time: '5 min', level: 'Lako', serves: '1',
    desc: 'Gust jogurt, med i prženi orasi.', keys: ['jogurt', 'med', 'orah', 'oras', 'slatk', 'desert', 'zdrav'],
    intro: 'Desert koji je ujedno i užina.',
    ing: ['200 g gustog jogurta', '1 kašika meda', 'šaka oraha', 'malo cimeta'],
    steps: ['Orahe kratko proprži na suhoj tavi.', 'Jogurt stavi u zdjelicu.', 'Prelij medom, pospi orasima i cimetom.'] }),
  r({ slug: 'cokoladni-kolac-solja', icon: 'mug', name: 'Čokoladni kolač u šolji', cat: 'Slatko', time: '5 min', level: 'Lako', serves: '1',
    desc: 'U mikrovalnoj, za pet minuta.', keys: ['čokolad', 'cokolad', 'kakao', 'brašn', 'brasn', 'slatk', 'desert', 'kolač', 'kolac'],
    intro: 'Kad zatreba nešto slatko, odmah.',
    ing: ['4 kašike brašna', '2 kašike kakaa', '3 kašike šećera', '1 jaje', '3 kašike mlijeka', '2 kašike ulja'],
    steps: ['Sve sastojke umiješaj u većoj šolji.', 'Peci u mikrovalnoj 90 sekundi na najjače.', 'Ostavi minutu da se slegne.'] }),
  // Blender & sport: drinks for before and after training, with protein and energy per glass
  r({ slug: 'proteinski-sejk-banana', icon: 'blender', name: 'Proteinski šejk s bananom', cat: 'Blender & sport', time: '3 min', level: 'Lako', serves: '1 čaša',
    desc: 'Poslije treninga: banana, mlijeko, zob i kikiriki puter. Oko 30 g proteina.', keys: ['protein', 'sejk', 'šejk', 'banan', 'mlijek', 'zob', 'kikiriki', 'trening', 'sport', 'blender', 'teretan'],
    intro: 'Za prvih sat vremena poslije treninga, kad tijelu trebaju proteini i malo ugljikohidrata. Oko 30 g proteina i 480 kcal.',
    ing: ['1 banana, može smrznuta', '300 ml mlijeka', '1 mjerica proteina (30 g) ili 150 g grčkog jogurta', '3 kašike zobenih pahuljica', '1 kašika kikiriki putera'],
    steps: ['Sve stavi u blender.', 'Miksaj 40 sekundi dok ne bude glatko.', 'Ako je pregusto, dolij malo mlijeka ili vode.'] }),
  r({ slug: 'zeleni-smoothie', icon: 'glass', name: 'Zeleni smoothie', cat: 'Blender & sport', time: '3 min', level: 'Lako', serves: '1 čaša',
    desc: 'Špinat, jabuka, banana i đumbir. Lagano prije treninga.', keys: ['smoothie', 'spinat', 'špinat', 'jabuk', 'banan', 'djumbir', 'đumbir', 'zelen', 'sport', 'blender', 'zdrav'],
    intro: 'Sat vremena prije treninga, kad ti treba energija, a ne težina u stomaku. Oko 220 kcal.',
    ing: ['šaka svježeg špinata', '1 zelena jabuka', '½ banane', 'komadić đumbira', '250 ml vode ili kokosove vode', 'nekoliko kockica leda'],
    steps: ['Jabuku isjeci, sjemenke izbaci.', 'Sve stavi u blender, led na kraju.', 'Miksaj minutu i popij odmah.'] }),
  r({ slug: 'smoothie-borovnica', icon: 'glass', name: 'Smoothie od borovnica i jogurta', cat: 'Blender & sport', time: '3 min', level: 'Lako', serves: '1 čaša',
    desc: 'Smrznute borovnice, grčki jogurt i med. Oko 20 g proteina.', keys: ['borovnic', 'bobic', 'jogurt', 'med', 'smoothie', 'protein', 'blender', 'sport'],
    intro: 'Kremast i hladan, za doručak ili poslije lakšeg treninga. Oko 20 g proteina i 300 kcal.',
    ing: ['150 g smrznutih borovnica', '200 g grčkog jogurta', '1 kašičica meda', '100 ml mlijeka'],
    steps: ['Sve stavi u blender.', 'Miksaj dok ne bude glatko.', 'Prelij u čašu i pospi s nekoliko borovnica.'] }),
  r({ slug: 'kafa-protein-sejk', icon: 'blender', name: 'Kafa šejk za jutarnji trening', cat: 'Blender & sport', time: '3 min', level: 'Lako', serves: '1 čaša',
    desc: 'Hladan espresso, banana, mlijeko i kakao. Budi i hrani.', keys: ['kaf', 'espresso', 'kakao', 'banan', 'mlijek', 'protein', 'jutr', 'sport', 'blender'],
    intro: 'Kad treniraš rano i nemaš vremena za doručak. Oko 25 g proteina s mjericom proteina.',
    ing: ['1 espresso, ohlađen', '1 banana', '250 ml mlijeka', '1 kašičica kakaa', '1 mjerica proteina (po želji)', 'led'],
    steps: ['Skuhaj espresso i ohladi ga.', 'Sve stavi u blender i miksaj 30 sekundi.', 'Popij 30 do 60 minuta prije treninga.'] }),
  r({ slug: 'jagoda-zob-smoothie', icon: 'glass', name: 'Jagoda i zob smoothie', cat: 'Blender & sport', time: '3 min', level: 'Lako', serves: '1 čaša',
    desc: 'Jagode, zob i jogurt. Doručak koji se pije.', keys: ['jagod', 'zob', 'ovs', 'jogurt', 'smoothie', 'blender', 'sport', 'doruc'],
    intro: 'Zob daje sporu energiju, pa je dobar za dugo trčanje ili biciklo. Oko 350 kcal.',
    ing: ['150 g jagoda', '3 kašike zobenih pahuljica', '150 g jogurta', '150 ml mlijeka', '1 kašičica meda'],
    steps: ['Zob prvo samelji u blenderu 10 sekundi.', 'Dodaj sve ostalo i miksaj minutu.'] }),
  r({ slug: 'recovery-cokolada', icon: 'blender', name: 'Čokoladno mlijeko za oporavak', cat: 'Blender & sport', time: '2 min', level: 'Lako', serves: '1 čaša',
    desc: 'Mlijeko, kakao, banana i prstohvat soli. Klasika poslije utakmice.', keys: ['cokolad', 'čokolad', 'kakao', 'mlijek', 'banan', 'oporav', 'utakmic', 'sport', 'blender'],
    intro: 'Omjer ugljikohidrata i proteina oko 3 : 1, onaj koji se preporučuje poslije dugog napora. Sol vraća ono što se izgubilo znojem.',
    ing: ['400 ml mlijeka', '1 kašika kakaa', '1 banana', '1 kašičica meda', 'prstohvat soli'],
    steps: ['Sve stavi u blender.', 'Miksaj 30 sekundi.', 'Popij u prvih 30 minuta poslije treninga.'] }),
  // Iz svijeta: well-known dishes from around the world, simple enough for a weekday
  r({ slug: 'carbonara', icon: 'pasta', name: 'Carbonara', cat: 'Iz svijeta', time: '20 min', level: 'Srednje', serves: '2',
    desc: 'Italija: špageti, jaja, parmezan i slanina. Bez vrhnja.', keys: ['spaget', 'špaget', 'tjestenin', 'jaj', 'parmezan', 'slanin', 'pancet', 'ital', 'svijet'],
    intro: 'Rimska klasika. Krema nastaje od jaja i sira, ne od vrhnja, pa je najvažnije da tava ne bude prevruća.',
    ing: ['200 g špageta', '2 jaja i 1 žumance', '60 g parmezana ili pecorina', '100 g slanine ili pancete', 'svježe mljeveni biber'],
    steps: ['Skuhaj špagete u slanoj vodi, sačuvaj šolju vode.', 'Slaninu isprži da bude hrskava.', 'Jaja umuti sa sirom i dosta bibera.', 'Ocijeđene špagete ubaci u tavu sa slaninom, skloni s vatre.', 'Umiješaj jaja i malo vode od kuhanja dok ne postane kremasto.'] }),
  r({ slug: 'shakshuka', icon: 'pan', name: 'Shakshuka', cat: 'Iz svijeta', time: '25 min', level: 'Lako', serves: '2',
    desc: 'Sjeverna Afrika: jaja poširana u sosu od paradajza i paprike.', keys: ['jaj', 'paradajz', 'paprik', 'luk', 'kumin', 'svijet'],
    intro: 'Jedna tava, jaja u ljutkastom sosu i hljeb za umakanje. Odlična za kasni doručak.',
    ing: ['4 jaja', '1 konzerva pelata', '1 crvena paprika', '1 glavica luka', '2 čena bijelog luka', 'kumin, slatka paprika, so', 'peršun ili korijander'],
    steps: ['Luk i papriku proprži 5 minuta.', 'Dodaj bijeli luk i začine, pa pelat. Kuhaj 10 minuta.', 'Napravi četiri udubljenja i u svako razbij jaje.', 'Poklopi i kuhaj 5 do 7 minuta, dok se bjelanca ne stegnu.'] }),
  r({ slug: 'pad-thai-kuca', icon: 'pasta', name: 'Pad thai na brzinu', cat: 'Iz svijeta', time: '20 min', level: 'Srednje', serves: '2',
    desc: 'Tajland: rižini rezanci, piletina ili škampi, jaje, kikiriki.', keys: ['rezanc', 'riz', 'riž', 'pilet', 'skamp', 'škamp', 'kikiriki', 'soj', 'tajland', 'svijet'],
    intro: 'Kućna verzija bez tamarinda: soja, limeta i malo šećera daju sličan ukus.',
    ing: ['150 g rižinih rezanaca', '200 g piletine ili škampa', '2 jaja', '2 kašike soja sosa', '1 limeta', '1 kašičica šećera', 'šaka kikirikija, mladi luk'],
    steps: ['Rezance potopi u vrelu vodu 8 minuta.', 'Na jakoj vatri isprži piletinu.', 'Pomjeri je u stranu i umiješaj jaja.', 'Dodaj ocijeđene rezance, soju, šećer i sok limete.', 'Pospi kikirikijem i mladim lukom.'] }),
  r({ slug: 'guacamole-tacos', icon: 'wrap', name: 'Tacos s piletinom i guacamoleom', cat: 'Iz svijeta', time: '25 min', level: 'Lako', serves: '2',
    desc: 'Meksiko: tortilje, začinjena piletina, avokado, limeta.', keys: ['tortilj', 'tacos', 'pilet', 'avokad', 'limet', 'meksik', 'svijet'],
    intro: 'Guacamole se pravi za dvije minute, a s njim je i obična piletina praznik.',
    ing: ['4 male tortilje', '250 g piletine', '1 zreo avokado', '1 limeta', '½ crvenog luka', 'kumin, paprika, so', 'korijander'],
    steps: ['Piletinu začini kuminom i paprikom i ispeci, pa isjeci na trake.', 'Avokado zgnječi sa sokom limete, solju i sitnim lukom.', 'Zagrij tortilje na suhoj tavi.', 'Složi piletinu, guacamole i korijander.'] }),
  r({ slug: 'grcka-salata', icon: 'salad', name: 'Grčka salata', cat: 'Iz svijeta', time: '10 min', level: 'Lako', serves: '2',
    desc: 'Grčka: paradajz, krastavac, masline, feta i origano.', keys: ['paradajz', 'krastav', 'maslin', 'feta', 'sir', 'salat', 'grck', 'zdrav', 'svijet'],
    intro: 'Bez zelene salate. Feta ide u komadu odozgo, a ne izmrvljena.',
    ing: ['2 paradajza', '1 krastavac', '½ crvenog luka', 'šaka maslina', '150 g fete', 'maslinovo ulje, origano'],
    steps: ['Povrće isjeci na krupne komade.', 'Dodaj masline i luk.', 'Fetu stavi u komadu odozgo.', 'Prelij uljem i pospi origanom.'] }),
  r({ slug: 'humus', icon: 'bowl', name: 'Humus', cat: 'Iz svijeta', time: '10 min', level: 'Lako', serves: '4',
    desc: 'Bliski istok: leblebije, tahini, limun, bijeli luk.', keys: ['leblebij', 'slanutak', 'tahin', 'limun', 'humus', 'svijet', 'zdrav'],
    intro: 'Iz konzerve leblebija za deset minuta. Tajna je u ledenoj vodi koja ga učini kremastim.',
    ing: ['1 konzerva leblebija', '3 kašike tahinija', 'sok jednog limuna', '1 čen bijelog luka', '3–4 kašike ledene vode', 'so, maslinovo ulje'],
    steps: ['Leblebije ocijedi i isperi.', 'Izmiksaj ih s tahinijem, limunom, lukom i solju.', 'Dok miksaš, dolijevaj ledenu vodu dok ne bude glatko.', 'Prelij maslinovim uljem.'] }),
  r({ slug: 'risotto-gljive', icon: 'pot', name: 'Rižoto s gljivama', cat: 'Iz svijeta', time: '30 min', level: 'Srednje', serves: '2',
    desc: 'Italija: kremasta riža, šampinjoni, parmezan.', keys: ['riz', 'riž', 'gljiv', 'sampinjon', 'šampinjon', 'parmezan', 'ital', 'svijet'],
    intro: 'Strpljenje i topla supa, dodavana kutlaču po kutlaču. Ne treba vrhnje.',
    ing: ['160 g riže za rižoto (arborio)', '250 g šampinjona', '1 mali luk', '800 ml tople supe', '40 g parmezana', 'kašika maslaca'],
    steps: ['Gljive isprži i skloni.', 'Na maslacu propirjaj luk, dodaj rižu i miješaj minutu.', 'Dolij kutlaču supe i miješaj dok ne upije. Ponavljaj 18 minuta.', 'Vrati gljive, umiješaj parmezan i malo maslaca.'] }),
  r({ slug: 'americke-palacinke', icon: 'stack', name: 'Američke palačinke', cat: 'Iz svijeta', time: '20 min', level: 'Lako', serves: '2',
    desc: 'SAD: debele, mekane palačinke s javorovim sirupom.', keys: ['palacink', 'palačink', 'brasn', 'brašn', 'jaj', 'mlijek', 'americ', 'slatk', 'svijet'],
    intro: 'Prašak za pecivo ih napuhne. Ne miješaj predugo, grudice su u redu.',
    ing: ['150 g brašna', '1 kesica praška za pecivo', '1 jaje', '200 ml mlijeka', '1 kašika šećera', 'maslac, javorov sirup ili med'],
    steps: ['Pomiješaj suhe sastojke, pa dodaj jaje i mlijeko.', 'Kratko izmiješaj.', 'Peci na srednjoj vatri dok se ne pojave mjehurići, pa okreni.', 'Posluži sa sirupom i maslacem.'] }),
]

const plain = (s: string) => s.toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[\u0300-\u036f]/g, '')

/** The recipes for a list of ingredients, best first: the most ingredients recognised, then the quickest. A recipe
 *  that matches nothing is never "the answer": `found` says whether anything matched at all. */
export function ideas(query: string): { list: Item[]; found: boolean; have: string[] } {
  const words = plain(query).split(/[^a-z]+/).filter((w) => w.length > 2)
  // vinegar and syrup are not cheese (sir)
  const score = (x: Recipe) => x.keys.filter((k) => words.some((w) => !/^sir(ce|up)/.test(w) && (w.startsWith(plain(k)) || plain(k).startsWith(w)))).length
  const scored = RECIPES.map((x) => ({ x, s: score(x) })).filter((y) => y.s > 0).sort((a, b) => b.s - a.s || parseInt(a.x.meta!) - parseInt(b.x.meta!))
  if (scored.length) return { list: scored.map((y) => y.x), found: true, have: words }
  return { list: [...RECIPES].sort(() => Math.random() - .5), found: false, have: words }
}

/** The recipes of one category, in a fresh order each time. */
export const ofCat = (cat: string) => RECIPES.filter((x) => x.cat === cat).sort(() => Math.random() - .5)
export const anyRecipe = () => RECIPES[Math.floor(Math.random() * RECIPES.length)]

export const kuhar: Cover = {
  id: 'kuhar', path: 'skuhaj', title: 'Šta Skuhati - Brze ideje za obrok', icon: '🍽️', brand: 'Šta Skuhati', tagline: 'Brze ideje za obrok',
  cats: ['Doručak', 'Ručak', 'Večera', 'Slatko', 'Blender & sport', 'Iz svijeta'], unit: ['ideja', 'ideje', 'ideja'],
  kicker: 'Brzi recept', hero: 'Šta imaš u frižideru?', heroText: 'Upiši sastojke i dobij brzu ideju za obrok.', heroSlug: 'kajgana-paradajz-sir', cta: 'Daj mi ideju',
  section: 'Sve ideje', search: 'npr. jaja, sir, paradajz', items: RECIPES,
  about: { title: 'O nama', text: [
    'Šta Skuhati je mali pomoćnik za svaki dan: upišeš šta imaš, a on predloži jelo koje možeš skuhati odmah. Recepti su kratki, sastojci obični, a koraka je najviše pet.',
    'Ništa od onoga što upišeš ne šaljemo nikome: prijedlog se pravi ovdje, u tvom pregledniku.',
  ] },
  footer: '© 2026 Šta Skuhati',
  catText: { Doručak: 'Doručci za pet do deset minuta.', Ručak: 'Ručkovi iz jedne tave ili jedne šerpe.', Večera: 'Lagane i brze večere.', Slatko: 'Kad zatreba nešto slatko.', 'Blender & sport': 'Napici za prije i poslije treninga, s proteinima i kalorijama po čaši.', 'Iz svijeta': 'Poznata jela iz svijeta, dovoljno jednostavna za radni dan.' },
}
