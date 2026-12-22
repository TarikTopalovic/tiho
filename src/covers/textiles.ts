/// <reference types="vite/client" />
import type { Cover, Item } from '.'
import type { Block } from './types'

const text = (title: string, ...p: string[]): Block => ({ type: 'text', title, text: p })
const faq = (title: string, items: [string, string][]): Block => ({ type: 'faq', title, items })
const table = (title: string, head: string[], rows: string[][], note?: string): Block => ({ type: 'table', title, head, rows, note })

const dim = (...v: [string, number?][]) => ({ label: 'Dimenzije', values: v.map(([name, add]) => ({ name, ...(add ? { add } : {}) })) })
const col = (...v: string[]) => ({ label: 'Boja', values: v.map((name) => ({ name })) })
const care = 'Dostava 2–4 radna dana, u Zenici i sutradan. Povrat u roku od 14 dana, ako nije pran.'
const item = (i: Item): Item => ({ ...i, sections: [...(i.sections ?? []), { title: 'Dostava i povrat', items: [care] }] })

const items: Item[] = [
  item({ slug: 'pamucna-posteljina-bijela', img: 'textiles-bijela', name: 'Posteljina bijela, pamučni perkal', cat: 'Posteljina', price: 79, desc: 'Navlaka za jorgan i dvije jastučnice, 100% pamuk.',
    options: dim(['Za jedan krevet, 140×200 cm'], ['Bračni, 200×200 cm', 26], ['Bračni veći, 220×220 cm', 38]),
    intro: 'Bijeli perkal je ono što u radnji dopunjavamo najčešće. Tkanje je tanko i zbijeno, na dodir hladno, a poslije desetak pranja postaje mekše nego prvi dan. Ide uz sve, pa se ne mora mijenjati kad se promijeni zavjesa.',
    facts: [['Materijal', '100% pamuk, perkal'], ['Gramaža', '110 g/m²'], ['Zatvaranje', 'patent po širini navlake'], ['Pranje', 'do 60 °C'], ['U kompletu', 'navlaka i 2 jastučnice 70×90 cm'], ['Šifra', 'PL-101']],
    sections: [{ title: 'U kompletu', items: ['navlaka za jorgan s patentom', 'dvije jastučnice 70×90 cm, s preklopom', 'čaršaf se kupuje posebno'] }, { title: 'Pranje', items: ['do 60 °C, naopačke', 'ne zagrijavajte sušilicu jače od srednjeg', 'peglati dok je malo vlažno'] }],
    blocks: [
      text('Perkal ili saten',
        'Perkal je tkan jednostavno, jedna nit preko jedne, pa je lagan i hrapav na pipanju poput košulje. Saten ima više niti na površini i sjajniji je i klizaviji. Za ljeto i za one koji se brzo zagriju mi preporučujemo perkal, a saten uzmite ako volite posteljinu koja se ne gužva tako brzo.',
        'Bijela se žuti od deterdženta sa bojilima i od tvrde vode. U Zenici je voda tvrda, pa na svakih desetak pranja dodajte kašiku sode bikarbone ili stavite malo limunske kiseline u posljednje ispiranje.'),
      table('Dimenzije po krevetu', ['Krevet', 'Navlaka', 'Jastučnica'], [['Jedan, 90 cm', '140×200 cm', '70×90 cm'], ['Francuski, 140 cm', '140×200 cm', '70×90 cm'], ['Bračni, 160 cm', '200×200 cm', '2 × 70×90 cm'], ['Bračni, 180 cm', '220×220 cm', '2 × 70×90 cm']], 'Mjere su navedene prije pranja. Pamuk se skupi za jedan do dva posto.'),
      faq('Pitanja s kase', [['Mogu li dobiti drugačiju veličinu jastučnice?', 'Možemo ušiti jastučnice 50×70 cm ili 40×40 cm iz ostatka tkanine, uz doplatu od 6 KM po komadu.'], ['Hoće li se skupiti?', 'Malo. Naše mjere već računaju na jedno pranje, a ostalo se vidi tek poslije petog.'], ['Ima li miris na hemiju?', 'Pamuk dolazi pakiran u foliji. Operite ga jednom prije prve upotrebe i miris nestaje.']]),
    ],
    tip: 'Ako ste između dvije veličine, uzmite veću. Navlaka koja je nešto šira ne smeta, a ona koja je tijesna se vuče cijelu noć.' }),

  item({ slug: 'posteljina-ruzicasta', img: 'textiles-ruzicasta', name: 'Posteljina s ružičastim uzorkom', cat: 'Posteljina', price: 72, old: 90, badge: '−20%', desc: 'Sitan ružičasti uzorak na bijeloj podlozi, pamuk.',
    options: dim(['Za jedan krevet, 140×200 cm'], ['Bračni, 200×200 cm', 24]),
    intro: 'Uzorak je sitan i blijed, pa se ne vidi iz daljine nego tek kad se priđe. Ovo je posljednjih nekoliko kompleta iz prošle serije, zato je snižena. Nova serija stiže tek na proljeće i uzorak će biti drugačiji.',
    facts: [['Materijal', '100% pamuk'], ['Gramaža', '120 g/m²'], ['Pranje', 'do 40 °C, naopačke'], ['U kompletu', 'navlaka i 2 jastučnice'], ['Šifra', 'PL-114']],
    sections: [{ title: 'U kompletu', items: ['navlaka za jorgan', 'dvije jastučnice 70×90 cm'] }],
    blocks: [
      text('Šta znači rasprodaja serije',
        'Kad uzorak ode iz proizvodnje, ostane nam nekoliko kompleta u veličinama koje se slabije prodaju. Njih snizimo, i to je jedini razlog sniženja. Šavovi, patent i tkanina su isti kao na komadu koji je koštao 90 KM.',
        'Zamjenu za veličinu ne možemo uvijek obećati. Ako uzmete komplet 140×200 pa vam zatreba bračni, vratite ga neopranog i dogovorit ćemo se.'),
      faq('Pitanja s kase', [['Može li se kupiti samo navlaka?', 'Može, po 44 KM. Jastučnice po 14 KM.'], ['Boja se ispire?', 'Na prvom pranju malo, zato operite odvojeno od bijelog.'], ['Ima li isti uzorak za dječiju sobu?', 'Nema. U dječijoj veličini imamo drugu seriju, pitajte u radnji.']]),
    ] }),

  item({ slug: 'carsaf-s-gumom', img: 'textiles-carsaf', name: 'Čaršaf s gumom, bijeli pamuk', cat: 'Posteljina', price: 32, desc: 'Guma po cijelom obimu, dubina do 25 cm.',
    options: dim(['90×200 cm'], ['140×200 cm', 6], ['160×200 cm', 9], ['180×200 cm', 12]),
    intro: 'Čaršaf s gumom po cijelom obimu ne spada kad se okrenete u snu. Šiven je od debljeg pamuka nego navlaka, jer je to komad koji trpi najviše trenja i pranja. Jedna mušterija koja ima dijete koje se još upiški u krevetu kaže da je to jedini čaršaf koji joj je preživio drugu godinu.',
    facts: [['Materijal', '100% pamuk'], ['Gramaža', '140 g/m²'], ['Dubina madraca', 'do 25 cm'], ['Pranje', 'do 60 °C'], ['Šifra', 'CS-210']],
    sections: [{ title: 'Pranje i sušenje', items: ['perite do 60 °C', 'sušite na vazduhu, ne na radijatoru, jer guma pri visokoj temperaturi pukne', 'pegla nije potrebna ako ga skinete sa užeta dok je vlažan'] }],
    blocks: [
      table('Koji čaršaf za koji madrac', ['Madrac', 'Čaršaf', 'Visina madraca'], [['90×200 cm', '90×200 cm', 'do 25 cm'], ['140×200 cm', '140×200 cm', 'do 25 cm'], ['160×200 cm', '160×200 cm', 'do 25 cm'], ['180×200 cm', '180×200 cm', 'do 25 cm']], 'Za madrace dublje od 25 cm šijemo po mjeri, doplata 10 KM.'),
      text('Zašto guma po cijelom obimu',
        'Čaršaf s gumom samo u uglovima izgleda isto kad ga stavite, ali nakon mjesec dana počne se skupljati prema sredini. Guma po cijelom rubu drži čaršaf zategnut s svih strana. Malo je skuplji za šivenje i zato ga je u prodavnicama teže naći.'),
    ] }),

  item({ slug: 'jorgan', img: 'textiles-jorgan', name: 'Jorgan, punjenje od šupljeg vlakna', cat: 'Posteljina', price: 59, desc: 'Pamučna navlaka, dvije debljine za ljeto i zimu.',
    options: dim(['Za jedan krevet, 140×200 cm'], ['Bračni, 200×200 cm', 28], ['Bračni veći, 200×220 cm', 36]),
    intro: 'Jorgan s punjenjem od šupljeg silikoniziranog vlakna, u pamučnoj navlaci s karo šavovima. Lagan je, suši se brzo i može u mašinu. Dvije su debljine: tanki za ljeto i debeli za zimu, a mnogi kupuju oba i slažu ih zajedno za najhladnije noći.',
    facts: [['Punjenje', 'šuplje vlakno'], ['Navlaka', '100% pamuk'], ['Težina punjenja', '300 g/m² (ljeto), 500 g/m² (zima)'], ['Pranje', 'do 40 °C, bubanj na srednje'], ['Šifra', 'JO-310']],
    sections: [{ title: 'Njega', items: ['perite u većoj mašini, najviše do 40 °C', 'sušite polako, uz povremeno protresanje, da se vlakno ne zgrudva', 'prozračite na suncu jednom u par mjeseci'] }],
    blocks: [
      text('Koju debljinu uzeti',
        'Tanki od 300 g je za sobe koje se griju i za ljetne noći u Zenici kad se ne spava bez nečeg preko sebe. Debeli od 500 g uzimaju oni koji spavaju u hladnijoj sobi ili zimi ne griju spavaću. Ako ne znate, uzmite tanki, pa kasnije kupite debeli kao drugi sloj.',
        'Karo šavovi drže punjenje na mjestu. Kod jeftinijih jorgana šavova je manje i vlakno se nakon nekoliko pranja skupi u jednu stranu. Zato je kod nas šav na svakih 15 cm.'),
      faq('Pitanja s kase', [['Staje li u običnu mašinu?', 'Jednostruki staje u mašinu od 7 kg. Bračni nosite u praonicu ili ga perite ručno u kadi.'], ['Koliko traje?', 'Uz normalno pranje dvije do tri godine prije nego što vlakno omekša. Pamučna navlaka traje duže od punjenja.'], ['Miriše li?', 'Prvih dana lagano, na novo. Prozračite ga dva dana na balkonu.']]),
    ] }),

  item({ slug: 'peskir-vafel', img: 'textiles-plavi', name: 'Vafel peškir, tamnoplavi', cat: 'Peškiri', price: 14, desc: 'Lagan, brzo se suši, pamuk.',
    options: dim(['50×70 cm'], ['50×90 cm', 3], ['70×140 cm', 14]),
    intro: 'Vafel peškir je tkan u sitnim kvadratićima, pa upija dobro, a suši se brže od frotira. Plavu smo odabrali jer se na njoj ne vide mrlje od kafe ni od boje za kosu. Za kuhinju, kupatilo i putovanja.',
    facts: [['Materijal', '100% pamuk, vafel'], ['Gramaža', '240 g/m²'], ['Pranje', 'do 60 °C'], ['Šifra', 'PE-201']],
    sections: [{ title: 'Za šta ga koristimo', items: ['brisanje suđa umjesto krpe', 'mali peškir uz umivaonik', 'ljetni peškir za more i bazen, jer se brzo suši'] }],
    blocks: [
      text('Kad se vafel isplati',
        'Vafel je tanak, pa ne zauzima mjesta u torbi ni na užetu. Prvih pet pranja malo ispusti dlačice, pa ga perite odvojeno od crnine. Poslije toga postaje mekan i hrapav tačno onoliko koliko treba.',
        'Nećete dobiti osjećaj hotelskog frotira nakon tuša. Vafel je za one koji vole da se osuše, a ne da se umotaju.'),
      table('Veličine', ['Veličina', 'Za šta', 'Cijena'], [['50×70 cm', 'ruke, kuhinja', '14 KM'], ['50×90 cm', 'lice, glava', '17 KM'], ['70×140 cm', 'tijelo, plaža', '28 KM']]),
    ] }),

  item({ slug: 'set-peskira-bijeli', img: 'textiles-bijeli-set', name: 'Set bijelih peškira, 3 komada', cat: 'Peškiri', price: 39, desc: 'Dva za ruke i jedan za kupanje, frotir.',
    options: col('Bijela', 'Krem', 'Svijetlosiva'),
    intro: 'Tri komada u setu: dva 50×90 cm za ruke i lice i jedan 70×140 cm za tijelo. Frotir od češljanog pamuka, gust i težak, tačno onakav kakav se slaže na policu u kupatilu. Gost koji ostane jedno veče odmah zna da ste mislili na njega.',
    facts: [['Materijal', '100% češljani pamuk'], ['Gramaža', '480 g/m²'], ['U setu', '2 × 50×90 cm, 1 × 70×140 cm'], ['Pranje', 'do 60 °C'], ['Šifra', 'PE-205']],
    sections: [{ title: 'Prvo pranje', items: ['operite prije prve upotrebe, bez omekšivača', 'bijele perite odvojeno od drugih boja', 'omekšivač prevlači vlakna masnim slojem, pa peškir manje upija'] }],
    blocks: [
      text('Zašto ne smije omekšivač',
        'Omekšivač daje miris i trenutni osjećaj mekoće, a pravi film na vlaknima. Peškir koji je oprao s omekšivačem upija sporije, pa vas obriše vlažnijeg nego što ste ušli. Ako želite mekši peškir, sušite ga u sušilici na niskoj temperaturi s dvije teniske loptice.'),
      faq('Pitanja s kase', [['Mogu li se vezati inicijali?', 'Možemo, uz doplatu od 8 KM po peškiru. Vezemo u kućnoj radionici, rok je sedam dana.'], ['Je li set dobar za poklon?', 'Pakujemo ga u papir i vezicu, bez doplate.'], ['Kupujete li ih i pojedinačno?', 'Da, svaki komad možete uzeti posebno, ali je set jeftiniji za 6 KM.']]),
    ] }),

  item({ slug: 'frotirni-peskir', img: 'textiles-frotir', name: 'Frotirni peškir, boja okera', cat: 'Peškiri', price: 18, desc: 'Gust frotir s utisnutim kvadratima.',
    options: dim(['50×90 cm'], ['70×140 cm', 12], ['100×150 cm', 22]),
    intro: 'Boja okera, koja se u kupatilu s bijelim pločicama ne gubi i ne ističe prejako. Frotir je gust, s utisnutim uzorkom od kvadrata. Mi ga imamo u tri veličine.',
    facts: [['Materijal', '100% pamuk'], ['Gramaža', '450 g/m²'], ['Uzorak', 'utisnuti kvadrati'], ['Pranje', 'do 60 °C'], ['Šifra', 'PE-210']],
    sections: [{ title: 'Veličine', items: ['50×90 cm: lice i ruke', '70×140 cm: tijelo, najčešći izbor', '100×150 cm: velika kada ili plaža'] }],
    blocks: [
      text('O boji',
        'Boja okera na ekranu ispada žuća ili narandžastija nego što jeste. Uživo je topla smeđa, blizu boji sirove ilovače. Ako ne vjerujete fotografiji, dođite pogledati u radnji, uzorak visi uz kasu.'),
      faq('Pitanja s kase', [['Prskaju li dlačice u prvim pranjima?', 'Malo, prvih nekoliko puta. To je višak vlakna i prestane.'], ['Hoće li izblijediti?', 'Boja je postojana, ali ne perite je na 90 °C.'], ['Ima li u drugim bojama?', 'Za ovaj uzorak samo u okeru. Za jednobojne pogledajte set bijelih.']]),
    ] }),

  item({ slug: 'tkani-peskir', img: 'textiles-tkani', name: 'Tkani peškir s resama', cat: 'Peškiri', price: 22, badge: 'Novo', desc: 'Tkan na tkalačkom stanu, rese na krajevima.',
    options: col('Krem', 'Pijesak', 'Bijela'),
    intro: 'Ovakav peškir u nas nosi staro ime ručnik za goste, onaj što visi uz umivaonik kad dođe neko dalji. Tkanje je u rombovima, a krajevi su završeni resama. Tka ga mala radionica iz okoline Zenice.',
    facts: [['Materijal', 'pamuk i lan'], ['Dimenzije', '45×100 cm'], ['Tkanje', 'romb'], ['Porijeklo', 'BiH, mala radionica'], ['Pranje', 'do 40 °C'], ['Šifra', 'PE-220']],
    sections: [{ title: 'Njega', items: ['perite do 40 °C, bez omekšivača', 'rese protresite poslije pranja da se ne zapetljaju', 'peglajte s lijeve strane'] }],
    blocks: [
      text('Šta je radionica',
        'Tkaonica su dvije osobe u jednoj prostoriji kod kuće. Mjesečno naprave oko trideset komada, pa ih nikad nema mnogo. Kad nestane, čeka se. Pamuk i lan su kupovni, ne njihovi, ali tkanje, šare i rese rade ručno.',
        'Cijena je malo veća od uvoznih peškira iste veličine, zato što je rad stvarno rad, a ne mašina u hali.'),
      faq('Pitanja s kase', [['Upija li?', 'Dobro za ruke i lice. Za tijelo je prekratak i pretanak.'], ['Mogu li naručiti veći?', 'Može, rok je tri sedmice i cijena je po dogovoru.']]),
    ] }),

  item({ slug: 'stolnjak-karirani', img: 'textiles-karirani', name: 'Stolnjak plavo-žuti karo', cat: 'Kuhinja i stol', price: 34, desc: 'Pamuk s lanom, široke pruge u karo.',
    options: dim(['130×170 cm'], ['140×220 cm', 10], ['140×260 cm', 16]),
    intro: 'Široke plave i žute pruge u karou na svijetloj podlozi, tkane, ne štampane. S obje strane izgleda isto, pa se ne vidi kad ga okrenete. Pamuk s lanom ne gubi oblik poslije pranja.',
    facts: [['Materijal', '70% pamuk, 30% lan'], ['Gramaža', '190 g/m²'], ['Rub', 'dvostruko prošiven'], ['Pranje', 'do 60 °C'], ['Šifra', 'KS-301']],
    sections: [{ title: 'Koliko stolnjak treba pasti', items: ['rubovi 20 do 30 cm ispod ploče', 'za svečanosti 40 cm', 'duže od toga smeta stolici'] }],
    blocks: [
      table('Veličina stolnjaka po stolu', ['Sto', 'Stolnjak', 'Za koliko osoba'], [['80×80 cm', '130×170 cm', '4'], ['90×140 cm', '130×170 cm', '6'], ['90×180 cm', '140×220 cm', '8'], ['100×220 cm', '140×260 cm', '10']]),
      text('Pegla ili ne',
        'Karo stolnjak lijepo izgleda i malo nepeglan, tako se i nosi. Ako ga ipak želite ravnog, peglajte dok je vlažan i s lijeve strane. Lan koji je potpuno suh uzima pegla teško.'),
      faq('Pitanja s kase', [['Hoće li izblijediti?', 'Pruge su tkane od obojene niti, pa ne blijede kao štampa.'], ['Ima li ga u drugoj boji?', 'Crveno-bijeli ima u malim količinama, pitajte u radnji.']]),
    ] }),

  item({ slug: 'okrugli-stolnjak', img: 'textiles-okrugli', name: 'Okrugli stolnjak, lan s prugom', cat: 'Kuhinja i stol', price: 58, desc: 'Lan, bijeli s tankim plavim prugama.',
    options: dim(['Promjer 160 cm'], ['Promjer 180 cm', 12], ['Promjer 220 cm', 26]),
    intro: 'Bijeli lan s tankim plavim prugama za okrugle stolove, onaj za baštu ili dnevni boravak. Okrugli stolnjak je teže naći nego pravougaoni, pa ga mnogi kod nas traže godinama. Rub je ručno zašiven.',
    facts: [['Materijal', '100% lan'], ['Gramaža', '170 g/m²'], ['Rub', 'ručno zašiven'], ['Pranje', 'do 60 °C, naopačke'], ['Šifra', 'KS-310']],
    sections: [{ title: 'Koji promjer za koji sto', items: ['sto 90 cm: promjer 160 cm', 'sto 110 cm: promjer 180 cm', 'sto 140 cm: promjer 220 cm'] }],
    blocks: [
      text('O lanu',
        'Lan se mnogo gužva i tako treba da izgleda. Na okruglom stolu nabori padaju u krug i dobije se meka linija. Poslije svakog pranja mekši je nego prije, a za peglu nije potreban ako ga skinete dok je vlažan.',
        'Prvi put će mirisati po biljci. To je prirodno vlakno i miris nestane poslije dva pranja.'),
      faq('Pitanja s kase', [['Može li stajati vani?', 'Može na natkrivenom stolu. Direktno sunce izbijeli prugu za nekoliko ljeta.'], ['Skuplja li se?', 'Lan se skupi do tri posto, naše mjere to već računaju.'], ['Može li se šiti po mjeri?', 'Može, za promjer koji ne postoji u ponudi, uz doplatu od 15 KM.']]),
    ] }),

  item({ slug: 'staza-za-sto', img: 'textiles-staza', name: 'Staza za stol, plavi cvijet', cat: 'Kuhinja i stol', price: 19, desc: 'Štampani plavi cvjetni uzorak na krem pamuku.',
    options: dim(['40×140 cm'], ['40×180 cm', 4], ['40×220 cm', 8]),
    intro: 'Staza se stavlja preko stola ili preko stolnjaka, po sredini, i najbrži je način da se sto promijeni za praznike. Ovaj uzorak plavih grančica na krem pamuku radi se u maloj štampariji u BiH, u sitotisku, ne digitalno. Boja je zato malo nepravilna, i to je ono što ga razlikuje od uvoznog.',
    facts: [['Materijal', 'pamuk'], ['Gramaža', '180 g/m²'], ['Štampa', 'sitotisak'], ['Pranje', 'do 40 °C'], ['Šifra', 'KS-315']],
    sections: [{ title: 'Kako ga postaviti', items: ['preko sredine stola, rubovi do 20 cm preko ivice', 'vruće tanjire i lonce stavljajte na podmetač, ne direktno na stazu', 'za pun sto: staza i dva podmetača po strani'] }],
    blocks: [
      text('Za koji sto',
        'Staza od 140 cm odgovara stolu do 6 osoba, a od 180 cm stolu za 8. Za duži sto uzmite dvije kraće, pa ih blago preklopite.',
        'Naličje uzorka je bljeđe, pa se rub koji se malo previje preko ivice stola vidi kao druga nijansa. Neki to vole, neki peglaju da ga poravnaju.'),
      faq('Pitanja s kase', [['Ima li odgovarajuće salvete?', 'Ima, u istom uzorku, po 4 KM.'], ['Hoće li se boja puštati?', 'Prvih nekoliko pranja malo, zato je perite zasebno na 30 °C.']]),
    ] }),

  item({ slug: 'milje-s-resama', img: 'textiles-milje', name: 'Milje s resama i vezom', cat: 'Kuhinja i stol', price: 24, desc: 'Ručni vez cvijeća, rese po rubu.',
    options: dim(['40×40 cm'], ['60×60 cm', 8], ['80×80 cm', 20]),
    intro: 'Mali ukrasni stolnjak za sredinu stola, za komodu ili za televizor, kako se nekad stavljalo. Vezeni cvjetovi i rese po rubu. Vezu ih jedna žena iz sela kod Zenice, po šest do osam komada mjesečno.',
    facts: [['Materijal', 'pamuk, vez konac'], ['Vez', 'ručni, križić i lančić'], ['Rese', '4 cm'], ['Pranje', 'ručno, do 30 °C'], ['Porijeklo', 'BiH'], ['Šifra', 'KS-320']],
    sections: [{ title: 'Njega', items: ['perite ručno u mlakoj vodi', 'ne cijedite rukama, stisnite u peškir', 'peglajte s naličja preko mokre krpe'] }],
    blocks: [
      text('O vezu',
        'Svaki komad razlikuje se od onog do njega. Cvijet nije istih boja ni istog oblika na dva milja, i to nije greška. Ako vam treba više istih, recite nam, pa ćemo sačekati da žena veze od istog klupka.',
        'Rese nisu mašinski ušivene nego su istkane iz same osnove tkanine, pa ne ispadaju.'),
      faq('Pitanja s kase', [['Može li stajati pod čašom?', 'Može, ali vlažna čaša ostavi trag. Stavite podmetač.'], ['Kupuje li se kao poklon?', 'Da, često. Pakujemo u papir i vezicu bez doplate.']]),
    ] }),

  item({ slug: 'kuhinjska-zavjesa', img: 'textiles-zavjesa', name: 'Kuhinjska zavjesa, lan', cat: 'Kuhinja i stol', price: 28, desc: 'Grubi lan u zelenoj boji, za nisku kuhinjsku zavjesu.',
    options: dim(['140×60 cm'], ['140×90 cm', 6], ['140×120 cm', 10]),
    intro: 'Zavjesa za kuhinjski prozor od grubog lana, u boji koja je negdje između zelene i sive. Propušta svjetlo, a ipak ne dozvoljava da se vidi iz dvorišta u lonac. Šiva se na traku za štangu ili za kukice.',
    facts: [['Materijal', '100% lan'], ['Gramaža', '190 g/m²'], ['Traka', 'za štangu, 4 cm'], ['Pranje', 'do 40 °C'], ['Šifra', 'KS-330']],
    sections: [{ title: 'Kako izmjeriti', items: ['širinu mjerite po štangi i množite s 1,5 za nabor', 'visinu od štange do klupice, minus 1 cm', 'ako je prozor širi od 140 cm, uzmite dvije'] }],
    blocks: [
      text('Po mjeri',
        'Za svaki prozor koji ne spada u ove veličine šijemo zavjesu po mjeri. Donesite mjere ili dođite sa slikom prozora, a mi ćemo reći šta preporučujemo. Rok je pet do sedam dana.',
        'Cijena je od 14 KM po metru širine zavjese, bez tkanine.'),
      table('Standardne veličine', ['Veličina', 'Za prozor širine', 'Cijena'], [['140×60 cm', 'do 90 cm', '28 KM'], ['140×90 cm', 'do 100 cm', '34 KM'], ['140×120 cm', 'do 100 cm', '38 KM']]),
      faq('Pitanja s kase', [['Prozirna je?', 'Poluprozirna. Svjetlo prođe, ali se obrisi ne vide.'], ['Je li lan gladak?', 'Nije. Ima grubu strukturu i tako treba izgledati.']]),
    ] }),

  item({ slug: 'jastucnice-tirkizne', img: 'textiles-tirkizni', name: 'Jastučnice tirkizne s cvjetnim uzorkom', cat: 'Deke i jastuci', price: 16, desc: 'Dekorativna jastučnica, pamuk, patent.',
    options: dim(['40×40 cm'], ['45×45 cm', 2], ['50×50 cm', 4]),
    intro: 'Tirkizni cvjetni uzorak koji se dobro slaže s tamnim sofama i drvom. Pamučna jastučnica s patentom sa strane, pa se skida za pranje u dvije sekunde. Prodaje se komad po komad, bez punjenja.',
    facts: [['Materijal', 'pamuk'], ['Zatvaranje', 'patent sa strane'], ['Pranje', 'do 40 °C'], ['Punjenje', 'ne uključeno'], ['Šifra', 'DJ-401']],
    sections: [{ title: 'Uz šta idu', items: ['tamne sofe i drvo', 'bijeli zidovi', 'jedan par plus jedna jednobojna u tamnoj boji'] }],
    blocks: [
      text('Veličina jastučnice i punjenja',
        'Jastuk treba biti veći od jastučnice za pet centimetara. Jastučnica 45×45 cm treba punjenje 50×50 cm, i tek tada se lijepo napuni u uglovima. Prazan ugao se odmah vidi, jer visi.',
        'Punjenja imamo u radnji: 40×40 po 8 KM, 45×45 po 10 KM, 50×50 po 12 KM.'),
      faq('Pitanja s kase', [['Prodajete li kompletan jastuk?', 'Da, s punjenjem, po cijeni jastučnice plus punjenja.'], ['Boja izblijedi na suncu?', 'Za nekoliko ljeta lagano, ali na balkonu ih ne ostavljajte.']]),
    ] }),

  item({ slug: 'jastucnica-kilim', img: 'textiles-kilim', name: 'Jastučnica s kilim uzorkom', cat: 'Deke i jastuci', price: 18, desc: 'Tkani uzorak, resice na uglovima.',
    options: col('Bež i crna', 'Bež i crvena', 'Bež i zelena'),
    intro: 'Tkani uzorak s geometrijskim šarama na bež podlozi, s resicama na uglovima. Tkanina je gusta i pomalo gruba, kao stari kilim, pa se ne gužva i ne vidi se na njoj trag sjedenja. Veličina je 45×45 cm.',
    facts: [['Materijal', 'pamuk i poliester'], ['Dimenzije', '45×45 cm'], ['Zatvaranje', 'patent sa strane'], ['Pranje', 'do 30 °C, naopačke'], ['Šifra', 'DJ-410']],
    sections: [{ title: 'Njega', items: ['perite naopačke na 30 °C', 'ne cijedite, resice se zapetljaju', 'sušite ravno'] }],
    blocks: [
      text('Uz koju sofu',
        'Ova tkanina radi najbolje uz jednobojne sofe, sive, smeđe ili tamnoplave. Uz sofu s uzorkom postaje previše. Uzmite jednu ili dvije, ne više od toga, jer se uzorak pretvori u buku.',
        'Poliester u tkanju drži oblik i boju, a pamuk ga čini ugodnim na dodir.'),
      faq('Pitanja s kase', [['Dolazi s punjenjem?', 'Ne. Punjenje 50×50 cm je 12 KM.'], ['Ima li drugih veličina?', 'Samo 45×45. Za druge pitamo dobavljača, rok je 10 dana.']]),
    ] }),

  item({ slug: 'deka-flis', img: 'textiles-flis', name: 'Deka od flisa, tirkizna', cat: 'Deke i jastuci', price: 24, desc: 'Meka i lagana, suši se za sat vremena.',
    options: dim(['130×170 cm'], ['150×200 cm', 9], ['180×220 cm', 16]),
    intro: 'Flis deka koja se nosi na sofu, u auto ili na izlet. Lagana je, mekana, i suši se brže nego što ste je oprali. Ne treba joj peglanje ni posebna njega.',
    facts: [['Materijal', '100% poliester, flis'], ['Gramaža', '280 g/m²'], ['Rub', 'obrubljen'], ['Pranje', 'do 40 °C'], ['Šifra', 'DK-501']],
    sections: [{ title: 'Njega', items: ['perite do 40 °C', 'ne sušite na radijatoru', 'ne peglajte, flis se topi'] }],
    blocks: [
      text('Iskreno o flisu',
        'Flis je sintetika i ne diše kao vuna ili pamuk. Za sofu, izlet i zimsko popodne je odličan, ali kao jedina deka za spavanje preko noći će vas znojiti. Kupci koji je uzmu za spavanje često je vrate za pamučnu.',
        'Poslije nekoliko pranja ispuste se dlačice i deka postane malo tanja. Zato je jeftina.'),
      faq('Pitanja s kase', [['Naelektrizira li se?', 'Malo, zimi. Pomaže omekšivač u zadnjem ispiranju.'], ['Je li dovoljno topla?', 'Za sofu da. Za spavanje u hladnoj sobi uzmite jorgan.']]),
    ] }),

  item({ slug: 'deka-karirana', img: 'textiles-karirana', name: 'Pamučna deka, crveni karo', cat: 'Deke i jastuci', price: 44, old: 55, badge: '−20%', desc: 'Flanel, crveno-crna pruga na bijelom.',
    options: dim(['130×170 cm'], ['150×200 cm', 14], ['200×220 cm', 28]),
    intro: 'Pamučni flanel u crveno-crno-bijelom karou, četkan s obje strane. Pod njom se spava ili sjedi, a prolazi i kao prekrivač preko sofe. Sniženje je zato što smo promijenili dobavljača i ostalo nam je malo ovog uzorka.',
    facts: [['Materijal', '100% pamučni flanel'], ['Gramaža', '240 g/m²'], ['Rub', 'obrubljen'], ['Pranje', 'do 40 °C'], ['Šifra', 'DK-510']],
    sections: [{ title: 'Njega', items: ['perite do 40 °C', 'sušite na vazduhu', 'perite odvojeno od čaršafa, jer flanel ispušta dlačice'] }],
    blocks: [
      text('Flanel i zima',
        'Pamučni flanel je četkan, pa zadržava toplinu više nego običan pamuk iste težine, a ipak diše. Zimi ga mnogi koriste kao donji sloj ispod jorgana ili kao deku za sofu. Ljeti ga sklone.',
        'Poslije prvog pranja skupi se oko dva posto. Naše mjere to već računaju.'),
      table('Dimenzije', ['Veličina', 'Za šta', 'Cijena'], [['130×170 cm', 'sofa, fotelja', '44 KM'], ['150×200 cm', 'krevet za jednu osobu', '58 KM'], ['200×220 cm', 'bračni krevet', '72 KM']]),
      faq('Pitanja s kase', [['Čupa li se?', 'Malo, na prvim pranjima. Kuglice se skinu prstima.'], ['Ima li je u drugoj boji?', 'U sivo-bijelom karou, ali ne u svim veličinama.']]),
    ] }),
]

const pages: NonNullable<Cover['pages']> = [
  { slug: 'dostava', title: 'Dostava', blocks: [
    text('Kako dostavljamo', 'U Zenici dostavljamo sutradan za narudžbe do podne, a za ostatak Zeničko-dobojskog kantona i Sarajevo u roku od dva do četiri radna dana. Dostavu radi kurirska služba, a paket stiže s brojem za praćenje.', 'Besplatna dostava u Zenici je iznad 60 KM, a u ostatak BiH iznad 120 KM. Ispod toga dostava je 5 KM u Zenici i 7 KM drugdje.'),
    table('Cijene dostave', ['Odredište', 'Rok', 'Cijena'], [['Zenica', 'sutradan', '5 KM, besplatno iznad 60 KM'], ['Zeničko-dobojski kanton', '2 dana', '7 KM, besplatno iznad 120 KM'], ['Sarajevo, Tuzla, Banja Luka', '2–3 dana', '7 KM, besplatno iznad 120 KM'], ['Ostatak BiH', '3–4 dana', '7 KM, besplatno iznad 120 KM']]),
    text('Lično preuzimanje', 'Narudžbu možete preuzeti u radnji istog dana kad je potvrdimo, ako stignete prije zatvaranja. Ne naplaćujemo ništa, a dok čekate možete pogledati uzorke koji se ne vide na slikama.'),
  ] },
  { slug: 'uslovi-kupovine', title: 'Uslovi kupovine', blocks: [
    text('Povrat i zamjena', 'Neoprano i neupotrijebljeno vraćate u roku od 14 dana, uz račun. Povrat novca isplaćujemo istim načinom na koji ste platili, u roku od sedam dana. Dostavu za povrat plaća kupac, osim ako je roba stigla oštećena.', 'Posteljina i peškiri koji su oprani ne mogu se vratiti, osim ako postoji fabrička greška. Tkanine koje smo šili po mjeri također se ne vraćaju.'),
    text('Plaćanje', 'Plaćanje je pouzećem ili karticom u radnji. Cijene su u konvertibilnim markama i uključuju PDV.'),
    faq('Česta pitanja', [['Mogu li doći pogledati prije nego što naručim?', 'Možete. Radnja je otvorena radnim danima i subotom, a uzorke boja držimo uz kasu.'], ['Šta ako stigne drugačija boja nego na slici?', 'Boje na ekranu variraju. Ako vam boja ne odgovara, vratite je u roku od 14 dana.']]),
  ] },
  { slug: 'pranje-i-njega', title: 'Pranje i njega', blocks: [
    text('Opšta pravila', 'Pamuk i lan perite prije prve upotrebe, jer tkanina ima apret koji treba isprati. Tamne boje perite odvojeno od bijelih, i naopačke. Omekšivač koristite rijetko, najviše na svako drugo pranje, i nikad na peškire.'),
    table('Temperatura po vrsti', ['Komad', 'Temperatura', 'Napomena'], [['Bijela posteljina', '60 °C', 'bez omekšivača'], ['Šarena posteljina', '40 °C', 'naopačke'], ['Peškiri', '60 °C', 'bez omekšivača'], ['Lan', '40 °C', 'peglati vlažan'], ['Flis deka', '40 °C', 'ne peglati'], ['Vezeno milje', '30 °C', 'ručno']]),
    text('Sušenje', 'Sušite na vazduhu kad god možete, a u sušilici na srednjoj temperaturi. Pamuk se uvijek malo skupi, pa mjere u ponudi već računaju jedno pranje.'),
  ] },
]

const home: Block[] = [
  table('Posteljina: dimenzije po krevetu', ['Krevet', 'Navlaka za jorgan', 'Jastučnica'], [['Jedan, 90 cm', '140×200 cm', '70×90 cm'], ['Francuski, 140 cm', '140×200 cm', '70×90 cm'], ['Bračni, 160 cm', '200×200 cm', '2 × 70×90 cm'], ['Bračni, 180 cm', '220×220 cm', '2 × 70×90 cm']], 'Mjere vrijede prije prvog pranja.'),
  text('Zavjese po mjeri', 'Gotove zavjese imamo samo za kuhinju. Za ostale prozore šijemo po mjeri, na štangu ili na šinu, s nabiranjem ili ravno. Donesite mjere prozora i tkaninu ili je izaberite u radnji. Rok je pet do sedam dana, a cijena od 14 KM po metru širine.'),
]

export const textiles: Cover = {
  id: 'textiles', path: 'tekstil', title: 'Platno – kućni tekstil, Zenica', brand: 'Platno', tagline: 'Posteljina, peškiri i stolnjaci',
  strip: 'Besplatna dostava u Zenici iznad 60 KM',
  cats: ['Posteljina', 'Peškiri', 'Kuhinja i stol', 'Deke i jastuci'], unit: ['proizvod', 'proizvoda', 'proizvoda'],
  shell: 'shop', mark: ['P', '#2f4858', '#fff', true], place: 'Dozvolite lokaciju da vidimo stiže li paket do vas već sutra.',
  hero: { slug: 'pamucna-posteljina-bijela', title: 'Pamuk i lan za cijelu kuću', text: 'Posteljina, peškiri i stolnjaci iz radnje u Zenici, dio iz domaćih radionica.', cta: 'Pogledaj posteljinu' },
  section: 'Izdvojeno', search: 'Traži proizvod…', items, home, pages,
  catText: {
    Posteljina: 'Posteljinu biramo po tkanju, ne po motivu. Perkal za ljeto, flanel za zimu, bijelo i nešto uzorka koje nećete umoriti za dvije godine. Svaka veličina ima na stranici tabelu koja kaže koji krevet joj treba. Ako niste sigurni, donesite mjeru madraca pa ćemo zajedno.',
    Peškiri: 'Peškiri su u tri vrste: vafel, frotir i tkani s resama. Svaki dolazi u više veličina i svaki se održava drugačije, pa to piše na svakoj stranici. Bijele pamučne držimo stalno, a tkane iz domaće radionice nikad nema mnogo.',
    'Kuhinja i stol': 'Stolnjaci, staze, milje i jedna kuhinjska zavjesa. Većina je od lana ili pamuka s lanom, jer se tako stol bolje drži od plastike i lakše pere od brokata. Dio komada šiva radionica u BiH, to je navedeno uz svaki.',
    'Deke i jastuci': 'Dekorativne jastučnice, flis i flanel deke za sofu i krevet. Jastučnice se prodaju bez punjenja, deke su obrubljene. Ako tražite nešto za spavanje preko cijele zime, pogledajte jorgan u posteljini.',
  },
  info: { address: 'Maršala Tita 52, Zenica', hours: [['Ponedjeljak–petak', '9–19 h'], ['Subota', '9–15 h'], ['Nedjelja', 'zatvoreno']], lines: ['Dostava u Zenici sutradan', 'Plaćanje pouzećem ili karticom u radnji', 'Parking u dvorištu zgrade'] },
  about: { title: 'O nama', text: [
    'Platno je mala radnja kućnog tekstila u Zenici, u Maršala Tita. Prodajemo posteljinu, peškire, stolnjake, jastuke i deke od pamuka i lana, a dio toga šije se u BiH. Zavjese šijemo po mjeri.',
    'Počeli smo 2017. s dva stola i s onim što je žena iz sela kod Zenice donosila iz svoje radionice: stolnjacima i milje. Prvi mjesec prodali smo petnaest komada, a deset od toga kupili su rođaci. Posteljinu i peškire dodali smo godinu kasnije jer su ljudi stalno pitali.',
    'Pamuk dolazi iz Turske i Portugala, lan iz Litvanije i Poljske. Mi ga ne pretvaramo u nešto što nije. Tamo gdje je komad šiven ili tkan u BiH pišemo to na njegovoj stranici, a gdje nije, pišemo odakle stiže.',
    'U radnji nas je troje, a za praznike dođe i sestra da uskoči. Svaki komad prije nego što ga uvrstimo operemo jednom kod kuće, pa znamo šta se dogodi s bojom i s dimenzijama. Dvaput smo izbacili model koji se na prvom pranju skupio šest posto.',
    'Ako vam nešto ne odgovara, vratite u roku od 14 dana. Ako se negdje pogriješi s mjerom, javite se u radnju, pa ćemo to riješiti.',
  ] },
  shop: { add: 'Dodaj u korpu', added: 'Dodano u korpu', closed: 'Online narudžbe su trenutno pauzirane, dođite u radnju u Maršala Tita 52 ili navratite poslije podne. Hvala na strpljenju.', done: 'Narudžba je primljena.' },
  footer: '© 2026 Platno, Zenica. Cijene su u KM, s PDV-om.',
}
