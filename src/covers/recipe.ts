import type { Cover, Item } from '.'
// @ts-ignore -- the server's type check reads this file without Vite's *.css types

const pite: Item[] = [
  {
    slug: 'zeljanica', img: 'zeljanica', name: 'Zeljanica', cat: 'Pite', meta: '75 min · Srednje', by: 'Nana Hajra', date: '2. 11. 2026.', rating: 4.9, reviews: 132,
    desc: 'Pita sa špinatom i svježim sirom, savijena u puž.',
    intro: 'Zeljanica kakvu je nana pravila nedjeljom: mekana iznutra, hrskava po rubovima. U martu, kad na pijaci osvane mladi špinat s crvenim korijenom, kod nas se pravi i dvaput sedmično. Ljeti umjesto špinata ide blitva, a zimi smrznuti špinat, koji nije isto, ali nije ni sramota.',
    facts: [['Priprema', '75 min'], ['Porcije', '6'], ['Težina', 'Srednje'], ['Tepsija', 'okrugla, 32 cm'], ['Rerna', '220 °C']],
    sections: [
      { title: 'Sastojci', items: ['500 g kora za pitu (debljih, ne onih za baklavu)', '500 g špinata ili blitve', '400 g svježeg kravljeg sira', '2 jaja', '150 ml kisele pavlake', '1 kašika griza', '100 ml ulja', '1 ravna kašičica soli, a ako je sir slan, pola', '200 ml mineralne vode za zalijevanje'] },
      { title: 'Priprema', ordered: true, items: [
        'Špinat operi u tri vode, jer pijesak voli ostati među listovima. Odstrani tvrde peteljke i sitno nasjeckaj.',
        'Posoli, ostavi 10 minuta pa dobro iscijedi rukama. Od pola kile špinata iscijedit ćeš skoro šolju tekućine.',
        'U većoj zdjeli izmiješaj sir viljuškom, dodaj jaja, pavlaku i griz, pa tek onda špinat.',
        'Rernu zagrij na 220 °C, a okruglu tepsiju namaži uljem. Rešetku stavi u donju trećinu.',
        'Uzmi dvije kore jednu preko druge, poprskaj ih uljem, rasporedi fil u traku duž ruba i uvij u rolat, ne prestegnuto.',
        'Rolat savij u puž u sredini tepsije. Svaki sljedeći nastavlja tamo gdje je prethodni stao.',
        'Kad potrošiš fil, odozgo premaži ostatkom ulja i peci 35 do 40 minuta, dok vrh ne bude zlatan, a dno se ne odvoji od tepsije.',
        'Vruću pitu poprskaj mineralnom vodom, pokrij čistom pamučnom krpom i ostavi 10 minuta da omekša.',
      ] },
    ],
    blocks: [
      { type: 'table', title: 'Kad nešto pođe po zlu', head: ['Šta vidiš', 'Zašto', 'Šta uraditi'], rows: [
        ['Dno je gnjecavo', 'Špinat nije dobro iscijeđen', 'Iscijedi ga u krpi i ne preskači griz'],
        ['Rubovi izgorjeli, sredina blijeda', 'Rešetka je previsoko', 'Spusti je za jedan nivo, zadnjih 10 minuta smanji na 200 °C'],
        ['Kore pucaju pri uvijanju', 'Kore su se osušile', 'Drži ih pod vlažnom krpom dok radiš'],
        ['Fil curi iz puža', 'Previše fila po rolatu', 'Traka debljine palca je dovoljna'],
        ['Pita tvrda sutradan', 'Ostala nepokrivena', 'Pokrij, pa prije jela kratko zagrij uz kašiku vode'],
      ] },
      { type: 'text', title: 'Špinat, blitva ili nešto treće', text: [
        'Blitva daje sočniju pitu, ali joj treba oduzeti bijele peteljke ili ih sitno isjeći i posebno omekšati na kašici ulja. Nana je u proljeće miješala špinat s mladim koprivama, otprilike tri četvrtine špinata i četvrtina kopriva. Koprive se prvo preliju kipućom vodom, pa se više ne žare i lako se sjeckaju.',
        'Ako nemaš svježeg sira, pola sira može biti feta, ali onda u fil ne ide so. Od posnog sira pita ispadne suha, pa dodaj još dvije kašike pavlake.',
      ] },
      { type: 'facts', title: 'Čuvanje i podgrijavanje', rows: [['Na stolu', 'pod krpom, isti dan'], ['U frižideru', '2 dana, pokrivena'], ['Zamrzavanje', 'nepečena do mjesec dana'], ['Iz zamrzivača', 'pravo u rernu, 200 °C, 45 min'], ['Podgrijavanje', '180 °C, 10 minuta']] },
      { type: 'quotes', title: 'Komentari čitalaca', items: [
        ['Lejla M.', 'Pravila sam s blitvom iz bašče, peteljke sam izbacila. Muž je pojeo pola tepsije stojeći.', '8. 11. 2026.'],
        ['Domaća kuhinja', 'Stojeći se pita najslađe jede. Peteljke sljedeći put nemoj baciti, dobre su u čorbi.', 'odgovor'],
        ['Sanela H.', 'Ja stavim tri jaja i manje pavlake, drži se ljepše kad se reže.', '15. 11. 2026.'],
        ['Edin K.', 'Može li u električnoj rerni s ventilatorom? Meni gore brzo potamni.', '21. 11. 2026.'],
        ['Domaća kuhinja', 'Može, ali na 200 °C i bez ventilatora prvih 20 minuta ako imaš tu opciju. Ventilator suši kore.', 'odgovor'],
      ] },
    ],
    tip: 'Kašika griza u filu upije višak vode iz špinata, pa dno ostaje suho, a rubovi hrskavi.',
  },
  {
    slug: 'burek', img: 'burek', name: 'Burek', cat: 'Pite', meta: '90 min · Srednje', by: 'Amra K.', date: '28. 10. 2026.', rating: 4.8, reviews: 214,
    desc: 'Razvučene jufke, mljevena junetina i crveni luk.',
    intro: 'Pravi burek je samo s mesom i lukom, sve ostalo su pite. Ovaj recept radi i s kupovnim korama, a ako imaš volje za domaću jufku, pogledaj naš vodič za tijesto. Razlika se osjeti, ali nedjelja nije svaki dan.',
    facts: [['Priprema', '90 min'], ['Porcije', '6'], ['Težina', 'Srednje'], ['Tepsija', '34 cm'], ['Rerna', '220 °C, pa 200 °C']],
    sections: [
      { title: 'Sastojci', items: ['500 g kora za pitu ili jufke od 500 g brašna', '600 g mljevene junetine, s malo loja (oko 20 posto)', '2 glavice crvenog luka, ukupno oko 250 g', '1 ravna kašičica soli', '½ kašičice svježe mljevenog bibera', '100 ml ulja ili 80 g otopljenog maslaca', '100 ml vode za kraj'] },
      { title: 'Priprema', ordered: true, items: [
        'Luk sitno isjeci nožem, ne u sjeckalici, jer iz sjeckalice pusti vodu i zagorča.',
        'Pomiješaj luk s mesom, solju i biberom, umijesi rukom i ostavi 15 minuta.',
        'Rernu zagrij na 220 °C i namaži tepsiju uljem.',
        'Dvije kore poprskaj uljem, uzduž donjeg ruba stavi tanku traku mesa i uvij u rolat.',
        'Rolate slaži u tepsiju u obliku puža, od sredine prema rubu. Krajeve podvuci jedan pod drugi.',
        'Premaži uljem i peci 20 minuta na 220 °C, zatim smanji na 200 °C i peci još 20 do 25 minuta.',
        'Izvadi, poprskaj vodom, pokrij krpom i sačekaj 10 minuta prije rezanja.',
      ] },
    ],
    blocks: [
      { type: 'text', title: 'Meso je pola posla', text: [
        'U mesnici tražimo junetinu od plećke, jednom mljevenu, na krupniju rešetku. Posve posno meso daje suhe zalogaje koji se mrve. Ako mesar ima samo posno, umiješaj kašiku otopljenog maslaca u fil.',
        'Neki dodaju paradajz pire, mrkvu ili papriku. Probali smo, nije loše, ali to je onda neka druga pita. Jedino što katkad dodamo jeste prstohvat aleve paprike za boju.',
        'Fil se pravi neposredno prije motanja. Kad meso s lukom odstoji preko noći, luk omekša, pusti sok i kore se raskvase prije nego što stignu u rernu.',
      ] },
      { type: 'faq', title: 'Pitanja koja nam najčešće stižu', items: [
        ['Mogu li meso propržiti unaprijed?', 'Možeš, ali nemoj. Prženo meso se u pečenju osuši, a sirovo pusti sok u kore. Četrdeset minuta na 220 °C mu je sasvim dovoljno jer je traka tanka.'],
        ['Zašto mi se dno ne zapeče?', 'Najčešće je tepsija debela ili je rešetka previsoko. U tankoj emajliranoj tepsiji dno porumeni bez muke.'],
        ['Koliko mesa na koliko kora?', 'Na 500 g kora ide od 500 do 700 g mesa. Više od toga se teško mota i ne ispeče se ravnomjerno.'],
        ['Šta ide uz njega?', 'Kisela pavlaka ili jogurt, i tu nema rasprave. Neki ga preliju kiselim mlijekom s malo bijelog luka, ali to kod nas radi samo dedo.'],
      ] },
      { type: 'quotes', title: 'Iz komentara', items: [
        ['Mirela D.', 'Prvi put u životu da mi dno nije ostalo bijelo. Spustila sam rešetku skroz dolje zadnjih deset minuta.', '30. 10. 2026.'],
        ['Adnan S.', 'S kupovnim korama odlično, samo sam ih poprskao s malo više ulja nego što piše.', '4. 11. 2026.'],
        ['Domaća kuhinja', 'Kupovne kore stvarno piju više masnoće. Ako su starije od dva dana, prije motanja ih poprskaj i s malo vode.', 'odgovor'],
        ['Hatidža B.', 'Kod nas se luk posoli posebno i ocijedi. Probajte, fil bude čvršći.', '19. 11. 2026.'],
      ] },
      { type: 'facts', title: 'Ostatak za sutra', rows: [['Frižider', 'do 3 dana'], ['Podgrijavanje', 'rerna 180 °C, 12 minuta'], ['Mikrovalna', 'ne preporučujemo, kore omekšaju'], ['Zamrzavanje', 'pečen i ohlađen, mjesec dana']] },
    ],
    tip: 'Meso ne prži unaprijed: sirovo meso pusti sok u kore i burek ostane sočan.',
  },
  {
    slug: 'krompirusa', img: 'recipe-krompirusa', name: 'Krompiruša', cat: 'Pite', meta: '70 min · Lako', by: 'Selma', date: '24. 11. 2026.', rating: 4.8, reviews: 103,
    desc: 'Pita s krompirom, lukom i puno bibera. Najjeftinija nedjeljna večera.',
    intro: 'Kad u kući nema ničeg, ima krompira. Krompiruša se radi za sitne pare, miriše cijelim stanom i djeca je jedu bez pregovora. Jedina prava tajna je biber, i to više nego što misliš da treba.',
    facts: [['Priprema', '70 min'], ['Porcije', '6'], ['Težina', 'Lako'], ['Tepsija', 'pravougaona 30 × 40 cm'], ['Rerna', '220 °C']],
    sections: [
      { title: 'Sastojci', items: ['500 g kora za pitu', '900 g krompira (brašnjavi je bolji)', '2 glavice crvenog luka', '1,5 kašičica soli', '1 puna kašičica bibera', '120 ml ulja', '150 ml kisele pavlake za preljev'] },
      { title: 'Priprema', ordered: true, items: [
        'Krompir oguli i isjeci na sitne kockice, veličine zrna kukuruza. Ribani krompir se zbije i ostane gnjecav.',
        'Luk sitno nasjeckaj i na dvije kašike ulja propirjaj 5 minuta, samo da omekša.',
        'Pomiješaj krompir, ohlađeni luk, biber i dvije kašike ulja. So dodaj tek pred motanje, jer krompir inače pusti vodu.',
        'Na svaku koru poprskanu uljem stavi red fila, uvij i slaži rolate jedan do drugog po dužini tepsije.',
        'Premaži uljem i peci 45 minuta na 220 °C. Krompir je gotov kad nož lako prođe kroz sredinu.',
        'Po vrućoj pitu razmaži pavlaku razrijeđenu s tri kašike vode, pa vrati u ugašenu rernu 5 minuta.',
      ] },
    ],
    blocks: [
      { type: 'steps', title: 'Redoslijed koji štedi vrijeme', items: [
        ['Prvo rerna', 'Upali je prije nego uzmeš nož. Dok se zagrije, krompir je oguljen i isječen.'],
        ['Krompir u hladnu vodu', 'Kockice drži u vodi dok pržiš luk, da ne potamne. Ocijedi ih dobro i obriši krpom.'],
        ['Motaj tri odjednom', 'Razastri tri kore po stolu, poprskaj sve tri, rasporedi fil pa motaj redom. Ide duplo brže.'],
        ['Peri dok se peče', 'Imaš 45 minuta. Zdjela od fila se pere lakše dok je skrob mekan.'],
      ] },
      { type: 'text', title: 'Krompir i druge sitnice', text: [
        'Mladi krompir u junu nije najbolji za ovu pitu, ima previše vode. Uzmi zimski, iz vreće, koji se malo mrvi kad ga skuhaš.',
        'Kocke ne smiju biti veće od pola centimetra. Ako su krupne, kore zagore prije nego što se krompir ispeče. Ako ti se ne da sjeckati, sjeckalica s kockicama radi posao.',
        'Varijanta koju mnogo volimo: u fil se doda šaka sitno sjeckanog praziluka i prstohvat crvene paprike. Druga, za zimu, je s kašičicom suhe metvice.',
      ] },
      { type: 'table', title: 'Koliko za koliko ljudi', head: ['Za', 'Kore', 'Krompir', 'Luk', 'Tepsija'], rows: [
        ['2 osobe', '250 g', '450 g', '1 glavica', '24 cm'],
        ['4 osobe', '400 g', '700 g', '2 manje', '30 cm'],
        ['6 osoba', '500 g', '900 g', '2 glavice', '30 × 40 cm'],
        ['10 osoba', '1 kg', '1,8 kg', '4 glavice', 'dvije tepsije'],
      ] },
      { type: 'quotes', title: 'Šta kažu kod kuće i u komentarima', items: [
        ['Dženana P.', 'Studentski recept broj jedan. Uz jogurt traje za dvije večere.', '26. 11. 2026.'],
        ['Nermin O.', 'Luk nisam pržio, stavio sam sirov, i meni je bilo dobro.', '29. 11. 2026.'],
        ['Domaća kuhinja', 'Može i sirov, samo ga isjeci sasvim sitno. Pržen je slađi i ne škripi pod zubima.', 'odgovor'],
        ['Amina R.', 'Pavlaka na kraju je otkriće, sutradan je i dalje mekana.', '3. 12. 2026.'],
      ] },
    ],
    tip: 'So u krompir stavi tek kad su kore spremne na stolu. Posoljen fil za deset minuta pliva.',
  },
  {
    slug: 'sirnica', img: 'recipe-sirnica', name: 'Sirnica', cat: 'Pite', meta: '65 min · Lako', by: 'Merima iz Tuzle', date: '18. 11. 2026.', rating: 4.7, reviews: 77,
    desc: 'Svježi sir, jaja i kajmak u tankim korama.',
    intro: 'Sirnica je kod nas u Tuzli doručak za subotu. Pravim je od sira koji uzmem na pijaci od iste gospođe već godinama, onog malo kiselkastog, koji se mrvi. Iz pakovanja iz dućana isto ide, ali onda dodaj kašiku više kajmaka.',
    facts: [['Priprema', '65 min'], ['Porcije', '6'], ['Težina', 'Lako'], ['Tepsija', '30 cm'], ['Rerna', '210 °C']],
    sections: [
      { title: 'Sastojci', items: ['500 g kora', '600 g svježeg sira', '3 jaja', '2 kašike kajmaka', '200 ml kisele pavlake', 'so po ukusu (kušaj sir prvo)', '80 ml ulja', 'Za preljev: 200 ml mlijeka i 1 jaje'] },
      { title: 'Priprema', ordered: true, items: [
        'Sir zgnječi viljuškom, dodaj jaja, kajmak i pavlaku. Kušaj pa posoli.',
        'Tepsiju namaži uljem i rernu zagrij na 210 °C.',
        'Dvije kore poprskaj uljem, nanesi tanak sloj fila po cijeloj površini i uvij u rolat.',
        'Rolate isijeci na komade dužine dlana ili ih slaži cijele u puž.',
        'Peci 30 minuta, dok vrh ne dobije boju.',
        'Izmuti mlijeko s jajetom, prelij preko vruće pite i vrati u rernu još 8 minuta.',
      ] },
    ],
    blocks: [
      { type: 'text', title: 'Sir, i zašto baš on', text: [
        'Dobar svježi sir treba da bude bijel, malo kiselkast i da se raspada na grudve. Ako je vodenast, ostavi ga sat vremena u cjedilu obloženom gazom, pa će fil biti gušći.',
        'Kajmak nije obavezan, ali sirnica bez njega je nekako tiha. Ako ga nemaš, dvije kašike omekšalog maslaca rade pola posla. Feta nije zamjena za sav sir, preslana je. Pola fete i pola nemasnog svježeg sira daje lijep rezultat.',
        'Peršun i mladi luk idu u fil kad ga ima u bašči. Nana Hajra to ne priznaje i kaže da je to onda zelena sirnica.',
      ] },
      { type: 'table', title: 'Preljev na kraju: tri varijante', head: ['Preljev', 'Kakva bude pita', 'Kada'], rows: [
        ['Mlijeko i jaje', 'sočna, meka, teža', 'kad se jede odmah'],
        ['Samo vrela voda', 'lakša, hrskavija', 'kad se nosi na izlet'],
        ['Pavlaka i malo vode', 'kremasta po vrhu', 'kad je sir posan'],
        ['Bez preljeva', 'suha i hrskava', 'uz jogurt za umakanje'],
      ], note: 'Preljev uvijek ide na vruću pitu, da se upije.' },
      { type: 'faq', title: 'Sitna pitanja', items: [
        ['Može li se pripremiti naveče, a peći ujutro?', 'Može. Smotaj rolate, pokrij tepsiju folijom i drži u frižideru najviše 12 sati. Preljev dodaj tek ujutro, a pečenju dodaj 5 minuta.'],
        ['Zašto se pita napuhne pa splasne?', 'Jaja u filu i preljevu dižu pitu u rerni, a kad se ohladi ona legne. To je sasvim u redu.'],
        ['Mogu li staviti manje jaja?', 'Može dva. Jedno jaje je premalo da fil drži oblik.'],
      ] },
      { type: 'quotes', title: 'Komentari', items: [
        ['Fatima J.', 'Stavila sam kozji sir od komšinice, pola pola. Jako dobro.', '22. 11. 2026.'],
        ['Kenan Z.', 'Meni je mlijeko previše, stavio sam pola količine.', '25. 11. 2026.'],
        ['Domaća kuhinja', 'Potpuno u redu, to ovisi o korama. Deblje kore popiju više.', 'odgovor'],
      ] },
    ],
    tip: 'Prije nego posoliš fil, kušaj sir. Isti sir s iste tezge jednom je blag, drugi put slan.',
  },
]

const glavna: Item[] = [
  {
    slug: 'sarma', img: 'sarma', name: 'Sarma u kiselom kupusu', cat: 'Glavna jela', meta: '3 h · Srednje', by: 'Nana Hajra', date: '14. 10. 2026.', rating: 4.9, reviews: 178,
    desc: 'Kiseli kupus, riža i meso, krčkano polahko u loncu.',
    intro: 'Zimsko jelo koje je sutradan još bolje. Kuhaj je polahko, nikad na jakoj vatri. Kod nas se prvi lonac stavlja kad se u bačvi ukiseli kupus, obično krajem novembra, i tu počinje sezona.',
    facts: [['Priprema', '3 h'], ['Porcije', '8'], ['Težina', 'Srednje'], ['Lonac', 'najmanje 6 litara'], ['Vatra', 'najniža']],
    sections: [
      { title: 'Sastojci', items: ['1 glavica kiselog kupusa (oko 20 listova)', '600 g mljevene junetine', '100 g riže', '1 glavica luka', '1 kašika aleve paprike', 'so (oprezno) i biber', '200 g suhog mesa', '2 kašike ulja', 'nekoliko listova sitnog kupusa za dno'] },
      { title: 'Priprema', ordered: true, items: [
        'Listove kupusa odvoji, a ako su preslani, potopi ih na sat vremena u hladnu vodu. Kušaj komadić prije nego odlučiš.',
        'Debelu žilu na svakom listu istanji nožem, da se list lakše mota.',
        'Luk sitno nasjeckaj i propirjaj na ulju dok ne postane staklast. Ohladi.',
        'Pomiješaj luk s mesom, opranom rižom, paprikom, malo soli i biberom. Dodaj tri kašike vode, fil bude mekši.',
        'Na svaki list stavi kašiku fila, uvij i krajeve ugurni prstom.',
        'Dno lonca obloži sitnim kupusom, složi sarme gusto u krug i između njih suho meso.',
        'Prelij vodom da ih prekrije, poklopi tanjirom i kuhaj na laganoj vatri 2,5 sata. Vodu dolijevaj toplu.',
        'Ugasi i ostavi poklopljeno pola sata. Tek onda vadi.',
      ] },
    ],
    blocks: [
      { type: 'steps', title: 'Kako se mota da se ne odmota', items: [
        ['List otvori prema sebi', 'Deblji kraj s žilom neka bude bliže tebi, istanjen nožem.'],
        ['Fil na donju trećinu', 'Kašika mesa, razvučena u valjčić dužine palca. Riža nabubri, pa fil ne smije biti previše.'],
        ['Preklopi i smotaj', 'Donji dio preko fila, jedan bok preko njega, pa zarolaj do kraja.'],
        ['Zatvori krajeve', 'Otvoreni bok gurni prstom unutra. Sarma sada stoji sama i ne curi.'],
      ] },
      { type: 'text', title: 'Kupus iz bačve', text: [
        'Najbolji listovi su oni iz sredine bačve. Vanjski su tvrdi i tamni, pa njih isjeci na rezance i stavi na dno lonca da ne zagori. Kupljen kupus u vakuumu radi, samo ga obavezno isperi i kušaj.',
        'Ako volimo tamniju, gušću sarmu, zadnjih pola sata dodamo zapršku: kašiku ulja, kašiku brašna i kašičicu aleve paprike, kratko na vatri, pa u lonac. Lonac tada samo protreseš, nikako ne miješaš kašikom.',
        'Suho meso iz sušare kod nas se prvo kratko prokuha, pogotovo ako je jako dimljeno, jer cijeli lonac preuzme miris.',
      ] },
      { type: 'faq', title: 'Najčešće dileme', items: [
        ['Mogu li u ekspres loncu?', 'Može, oko 45 minuta od trenutka kad zapišti. Ali okus nije isti, kupus ne stigne da se spoji s mesom.'],
        ['Zašto mi riža ostane tvrda?', 'Voda nije prekrivala sarme ili si prerano ugasio. Riži treba tekućina i vrijeme. Dodaj tople vode i kuhaj još pola sata.'],
        ['Koliko dana stoji?', 'U frižideru četiri dana, a zamrzava se do tri mjeseca, u posudi s malo soka.'],
      ] },
      { type: 'quotes', title: 'Ko je probao', items: [
        ['Emir T.', 'Sat vremena potapanja je spasilo stvar, kupus mi je bio slan do neba.', '20. 10. 2026.'],
        ['Zlata M.', 'Na dno stavim i koju krišku jabuke. Ne pitajte, probajte.', '2. 11. 2026.'],
        ['Domaća kuhinja', 'Jabuka daje blagu slatkoću, čuli smo za to. Stavljamo je u idući lonac.', 'odgovor'],
      ] },
    ],
    tip: 'Tanjir preko sarmi drži ih na mjestu da se ne odmotaju dok krčkaju.',
  },
  {
    slug: 'sogan-dolma', img: 'dolma', name: 'Sogan dolma', cat: 'Glavna jela', meta: '2 h · Zahtjevno', by: 'Merima iz Tuzle', date: '7. 10. 2026.', rating: 4.8, reviews: 64,
    desc: 'Punjeni luk s mesom i rižom, preliven kiselim mlijekom.',
    intro: 'Sarajevsko jelo za posebne prilike. Traži strpljenja, ali se isplati. Moja svekrva ga pravi za goste koje poštuje, a ja sam ga naučila tek iz trećeg pokušaja, jer su mi slojevi stalno pucali.',
    facts: [['Priprema', '2 h'], ['Porcije', '6'], ['Težina', 'Zahtjevno'], ['Luk', '10 glavica'], ['Kuhanje', '45 min']],
    sections: [
      { title: 'Sastojci', items: ['10 srednjih glavica crvenog luka, što okruglijih', '400 g mljevene junetine', '80 g riže', '1 kašičica aleve paprike', 'so i biber', '2 kašike paradajz pirea', '400 ml kiselog mlijeka', '1 kašika brašna', '1 kašika maslaca'] },
      { title: 'Priprema', ordered: true, items: [
        'Luk oljušti, odsijeci vrh i korijen, pa zareži jednom po dužini, do sredine.',
        'Kuhaj u slanoj kipućoj vodi 10 minuta, dok vanjski slojevi ne omekšaju.',
        'Ohlađeni luk pažljivo razdvoji na slojeve. Sasvim male unutrašnje komade sitno isjeci i ostavi.',
        'Pomiješaj meso, rižu, papriku, so, biber i pola sjeckanog luka.',
        'Svaki sloj napuni filom i zamotaj oko njega, sa zarezom prema unutra.',
        'Ostatak sjeckanog luka propirjaj na maslacu na dnu šerpe, pa preko složi dolme, šavom nadolje.',
        'Zalij vodom s paradajz pireom do tri prsta visine, poklopi i kuhaj 45 minuta.',
        'Kiselo mlijeko izmiješaj s brašnom i prelij preko toplih dolmi pred služenje.',
      ] },
    ],
    blocks: [
      { type: 'table', title: 'Koji luk uzeti', head: ['Luk', 'Prednost', 'Mana'], rows: [
        ['Crveni srednji', 'slatkast, slojevi lijepo izlaze', 'malo posluta na boji'],
        ['Žuti srednji', 'jeftiniji, čvršći', 'oštriji, treba kuhati 12 minuta'],
        ['Krupni bijeli', 'veliki slojevi, lako punjenje', 'brzo se raspada'],
        ['Mladi luk', 'nema smisla', 'slojevi su pretanki'],
      ], note: 'Uzimamo crveni, težine oko 120 g po glavici.' },
      { type: 'text', title: 'Kad luk puca', text: [
        'Sloj puca ako je luk prekratko kuhan ili si ga gurao na silu. Vrati ga u vruću vodu na dvije minute pa probaj opet. Napuklinu možeš zatvoriti manjim slojem, kao zakrpom, i niko je neće vidjeti.',
        'Dolme slaži gusto, jednu uz drugu. Ako ima praznog prostora, uglavi komadić krompira, da se ne prevrću dok kuha.',
        'Kiselo mlijeko nikako ne stavljaj u kipući lonac, zgrušat će se. Zato ide s brašnom i na kraju, preko već skinute šerpe.',
      ] },
      { type: 'facts', title: 'Za sto i za sutra', rows: [['Služi uz', 'svježi somun'], ['Uz to', 'šolja kiselog mlijeka'], ['Frižider', '3 dana bez preljeva'], ['Zamrzavanje', 'nekuhane dolme, do mjesec dana'], ['Podgrijavanje', 'na tihoj vatri s par kašika vode']] },
      { type: 'quotes', title: 'Komentari', items: [
        ['Alma V.', 'Prvi put sam se odvažila. Od deset lukova tri pukla, ali niko nije primijetio pod mlijekom.', '12. 10. 2026.'],
        ['Domaća kuhinja', 'Tri od deset je odličan rezultat za prvi put. Treći pokušaj ide bez ijednog.', 'odgovor'],
        ['Refik H.', 'Kod nas se u isti lonac složi i koja punjena paprika. Jedno jelo, dva tanjira.', '27. 10. 2026.'],
      ] },
    ],
    tip: 'Zarez po dužini prije kuhanja pomaže da se slojevi odvajaju čitavi.',
  },
  {
    slug: 'posna-sarma', img: 'japrak', name: 'Posna sarma', cat: 'Glavna jela', meta: '80 min · Lako', by: 'Amra K.', date: '30. 9. 2026.', rating: 4.6, reviews: 41,
    desc: 'Sarmice s rižom i povrćem, bez mesa.',
    intro: 'Lagana verzija sarme, odlična i hladna, sutradan. Pravim je petkom kad hoćemo nešto bez mesa, i kad dolazi sestra koja meso ne jede. Nosi se lijepo na posao u kutiji, što za pravu sarmu baš ne mogu reći.',
    facts: [['Priprema', '80 min'], ['Porcije', '6'], ['Težina', 'Lako'], ['Kuhanje', '50 min'], ['Jede se', 'toplo ili hladno']],
    sections: [
      { title: 'Sastojci', items: ['1 glavica kiselog kupusa', '200 g riže', '2 glavice luka', '2 mrkve', '1 kašika aleve paprike', '3 kašike ulja', 'so, biber, peršun', 'kriška limuna po želji'] },
      { title: 'Priprema', ordered: true, items: [
        'Na ulju prodinstaj sitno sjeckan luk, pa dodaj naribanu mrkvu i dinstaj još 5 minuta.',
        'Dodaj rižu, papriku i začine pa miješaj dvije minute, dok zrna ne budu sjajna.',
        'Ulij pola šolje vode, poklopi i ostavi 5 minuta da riža upije. Ugasi i ohladi.',
        'Fil zamotaj u listove kupusa, manje nego kod mesne sarme.',
        'Složi u šerpu, nalij vodom da prekrije i kuhaj 50 minuta na laganoj vatri.',
        'Pospi sjeckanim peršunom pred služenje.',
      ] },
    ],
    blocks: [
      { type: 'text', title: 'Umjesto mesa', text: [
        'Bez mesa fil mora nečim dobiti punoću. Mi dodamo šaku mljevenih oraha, što je staro rješenje i radi. Druga mogućnost su sitno sjeckani šampinjoni, propirjani s lukom dok ne ispari sva voda. Treća je 100 g kuhane leće, ali onda smanji rižu na 150 g.',
        'Riža mora ostati pola sirova kad je motaš. Ako se skuha do kraja u tavi, sarma na kraju bude kaša.',
        'Od istog fila pune se paprike. Ako ti ostane fila, nemoj ga bacati, puni dvije paprike i stavi ih na vrh lonca.',
      ] },
      { type: 'table', title: 'Tri fila, ista šerpa', head: ['Fil', 'Dodatak na osnovnu smjesu', 'Kuhanje'], rows: [
        ['Osnovni', 'riža i mrkva', '50 min'],
        ['S orasima', '80 g mljevenih oraha', '50 min'],
        ['S gljivama', '300 g šampinjona', '45 min'],
        ['S lećom', '100 g kuhane leće', '40 min'],
      ] },
      { type: 'faq', title: 'Pitali ste', items: [
        ['Može li vinov list?', 'Može, to se onda zove japrak. Listove iz tegle prvo prelij kipućom vodom i skrati kuhanje na 35 minuta.'],
        ['Šta ako je kupus jako kiseo?', 'Potopi ga sat vremena, a u lonac dodaj i koji list svježeg kupusa. Ublaži kiselinu.'],
        ['Koliko izdrži u frižideru?', 'Četiri dana bez problema, hladna je i ljeti dobra.'],
      ] },
      { type: 'quotes', title: 'Iz komentara', items: [
        ['Ines F.', 'Verzija s orasima pojedena prije mesne na istom stolu. Iznenađenje.', '4. 10. 2026.'],
        ['Haris Đ.', 'Meni je ispalo malo suho, da li ulje ide i u lonac?', '9. 10. 2026.'],
        ['Domaća kuhinja', 'Dodaj kašiku ulja preko sarmi prije poklapanja i ne štedi vodu.', 'odgovor'],
      ] },
    ],
  },
  {
    slug: 'begova-corba', img: 'recipe-begova', name: 'Begova čorba', cat: 'Glavna jela', meta: '90 min · Srednje', by: 'Nana Hajra', date: '6. 12. 2026.', rating: 4.9, reviews: 91,
    desc: 'Pileća čorba s bamijom, zapršena pavlakom i žumancima.',
    intro: 'Čorba koja se kuha za goste i za dan kad neko u kući dođe prehlađen i mrzovoljan. Bijela je, gusta taman koliko treba i miriše na peršun. Bamiju stavljamo suhu, onu s niti, kao što se kod nas oduvijek radi.',
    facts: [['Priprema', '90 min'], ['Porcije', '6'], ['Težina', 'Srednje'], ['Lonac', '4 litre'], ['Bamija', '20 g suhe']],
    sections: [
      { title: 'Sastojci', items: ['800 g pilećeg mesa s kostima (bataci i leđa)', '20 g suhe bamije', '2 mrkve', '1 korijen peršuna', '1 komad celera', '1 glavica luka', '50 g riže', '2 žumanca', '150 ml kisele pavlake', '2 kašike brašna', '2 kašike maslaca', 'so, biber, sok pola limuna', 'vezica svježeg peršuna'] },
      { title: 'Priprema', ordered: true, items: [
        'Meso stavi u 2,5 litre hladne vode s lukom, posoli i pusti da zakuha. Skini pjenu.',
        'Kuhaj polahko 45 minuta, dok meso ne počne padati s kosti.',
        'Bamiju u međuvremenu prelij kipućom vodom s malo limunovog soka i ostavi 20 minuta, pa ocijedi i skini nit.',
        'Meso izvadi, očisti od kostiju i nasjeckaj. Supu procijedi.',
        'U procijeđenu supu vrati sitno isječenu mrkvu, peršun, celer, rižu i bamiju. Kuhaj 20 minuta.',
        'Na maslacu kratko preprži brašno, razrijedi s dvije kašike supe i ulij u lonac uz miješanje.',
        'Žumanca i pavlaku umuti, dodaj kutlaču vruće čorbe u tankom mlazu, pa sve vrati u lonac.',
        'Vrati meso, zagrij bez ključanja, začini limunom i peršunom.',
      ] },
    ],
    blocks: [
      { type: 'text', title: 'Legir bez grudvica', text: [
        'Ovo je mjesto gdje čorba uspije ili ne uspije. Žumance se zgruša na temperaturi višoj od otprilike 70 stepeni ako ga naglo ubaciš. Zato prvo grije polahko u posebnoj posudi, kutlaču po kutlaču, pa tek onda ide u lonac. Poslije toga čorba više ne smije ključati.',
        'Ako se ipak zgruša, procijedi tekućinu i izmiksaj je štapnim mikserom. Nije isto, ali spašava ručak.',
        'Ako ne nalaziš suhu bamiju, ima smrznuta. Nju dodaš u zadnjih 15 minuta, bez potapanja. Konzervirana je treća opcija i ide na sam kraj.',
      ] },
      { type: 'steps', title: 'Kuhanje dan unaprijed', items: [
        ['Večer prije', 'Skuhaj supu i meso, procijedi, ohladi i stavi u frižider.'],
        ['Ujutro', 'Skini masnoću koja se stegla na vrhu, ostavi kašiku za zapršku.'],
        ['Sat prije ručka', 'Kuhaj povrće i rižu u supi.'],
        ['Na kraju', 'Legir i meso, deset minuta prije nego sjednete.'],
      ] },
      { type: 'faq', title: 'O čorbi', items: [
        ['Može li s teletinom?', 'Može, i tako je nekad i bilo za svečane ručkove. Teletini treba sat i po kuhanja umjesto 45 minuta.'],
        ['Zašto mi je rijetka sutradan?', 'Ne bude rijetka, nego gušća, jer riža i brašno popiju tekućinu. Dodaj vruće vode i zagrij bez ključanja.'],
        ['Smije li se zamrznuti?', 'Osnovna supa s mesom da. Gotovu čorbu s legirom ne preporučujemo.'],
      ] },
      { type: 'quotes', title: 'Komentari', items: [
        ['Nejra S.', 'Prvi put mi legir nije ispao grudvast. Zagrijavanje u posebnoj zdjeli je ključ.', '8. 12. 2026.'],
        ['Mustafa L.', 'Ja uz nju stavim i kašiku sirupa od limuna iz tegle. Odlično.', '10. 12. 2026.'],
        ['Domaća kuhinja', 'Ako je slan i kiseo limun iz tegle, onda smanji so. Lijepa ideja.', 'odgovor'],
      ] },
    ],
    tip: 'Skuhanu bamiju dodaj tek nakon potapanja u vodi s limunom. Tako ne ispusti previše sluzi u čorbu.',
  },
  {
    slug: 'bosanski-lonac', img: 'recipe-lonac', name: 'Bosanski lonac', cat: 'Glavna jela', meta: '4 h · Lako', by: 'Amra K.', date: '2. 12. 2026.', rating: 4.8, reviews: 58,
    desc: 'Meso i povrće u slojevima, krčkano bez miješanja.',
    intro: 'Jelo za dan kad nemaš vremena stajati uz šporet. Sve naredaš u lonac, poklopiš i pustiš da radi četiri sata. Stari su ga nosili na ispašu i na posao u zemljanoj posudi, a meni ga je dovoljno staviti u rernu i otići po djecu.',
    facts: [['Priprema', '4 h'], ['Porcije', '8'], ['Težina', 'Lako'], ['Rerna', '160 °C'], ['Posuda', 'zemljana ili teška, 5 l']],
    sections: [
      { title: 'Sastojci', items: ['800 g teleće ili juneće plećke u kockama', '600 g krompira', '4 mrkve', 'pola glavice svježeg kupusa', '2 paradajza ili 2 kašike pirea', '3 glavice luka', '6 čehna bijelog luka', '1 paprika', 'korijen peršuna', '1 kašika soli, 10 zrna bibera, 2 lista lovora', '500 ml vode'] },
      { title: 'Priprema', ordered: true, items: [
        'Meso posoli i ostavi pola sata na sobnoj temperaturi.',
        'Povrće isijeci na krupne komade, veličine oraha i veće.',
        'Na dno stavi polovinu luka, pa meso, pa mrkvu i peršun, pa krompir, na vrh kupus i paprika.',
        'Među slojeve uglavi bijeli luk, biber i lovor. Posoli svaki sloj po malo.',
        'Prelij vodom do dvije trećine visine. Ne do vrha, povrće pusti svoju.',
        'Poklopi. Ako poklopac ne dihtuje, ispod stavi papir za pečenje.',
        'Peci u rerni na 160 °C tri i po do četiri sata. Ne miješaj i ne otvaraj prva tri sata.',
      ] },
    ],
    blocks: [
      { type: 'table', title: 'Redoslijed slojeva, od dna', head: ['Sloj', 'Šta', 'Zašto tu'], rows: [
        ['1', 'pola luka', 'da meso ne zagori'],
        ['2', 'meso', 'treba najviše topline'],
        ['3', 'mrkva i peršun', 'tvrđi, dugo se kuhaju'],
        ['4', 'krompir', 'upija sok odozdo i odozgo'],
        ['5', 'kupus, paprika, paradajz', 'mekši, na pari se skuhaju'],
      ] },
      { type: 'text', title: 'Zemljani lonac i druge posude', text: [
        'Zemljanu posudu prije prve upotrebe potopi u vodu nekoliko sati, da ne pukne. Nikad je ne stavljaj hladnu u vruću rernu, nego zajedno s rernom neka se grije.',
        'Kod nas je najčešće u igri teška šerpa s debelim dnom i poklopcem. Lonac na ringli radi isto, samo na najnižem plamenu i s pločicom ispod da dno ne gori.',
        'Sok na dnu je najbolji dio. Uz njega se somun lomi rukama i umače, i tu pravila ponašanja ne važe.',
      ] },
      { type: 'faq', title: 'Praktično', items: [
        ['Može li janjetina?', 'Može, daje jači okus. Skrati za pola sata ako je mlada.'],
        ['Smijem li ostaviti da se kuha preko noći?', 'Ne preporučujemo ostavljati rernu bez nadzora. Napravi ga ujutro i jedi za ručak.'],
        ['Kako znam da je gotov?', 'Meso se raspada viljuškom, a krompir je mekan do sredine.'],
      ] },
      { type: 'quotes', title: 'Komentari', items: [
        ['Sead P.', 'U zemljanom loncu s poklopcem, četiri sata, kuća miriše cijelo popodne.', '5. 12. 2026.'],
        ['Belma A.', 'Kupus sam stavila na dno i zagorio je. Na vrhu je bolje.', '9. 12. 2026.'],
        ['Domaća kuhinja', 'Tačno, kupus voli paru, a ne vrelo dno.', 'odgovor'],
      ] },
    ],
    tip: 'Posoli umjereno po slojevima, jer se voda za četiri sata upije i okusi se sve pojača.',
  },
]

const peciva: Item[] = [
  {
    slug: 'somun', img: 'cevapi', name: 'Domaći somun', cat: 'Peciva', meta: '2 h · Lako', by: 'Selma', date: '21. 10. 2026.', rating: 4.7, reviews: 96,
    desc: 'Mekan somun s pečenim mrežastim vrhom, kao iz ćevabdžinice.',
    intro: 'Uz ćevape, uz čorbu ili samo s kajmakom. Tijesto je mekano i ljepljivo, i tako treba biti. Ko god ga pokuša ukrutiti brašnom, dobije obični kruh u obliku somuna.',
    facts: [['Priprema', '2 h'], ['Komada', '4'], ['Težina', 'Lako'], ['Rerna', '250 °C'], ['Pečenje', '10 do 12 min']],
    sections: [
      { title: 'Sastojci', items: ['500 g brašna T-400', '7 g suhog kvasca ili 20 g svježeg', '1 kašičica šećera', '1 kašičica soli', '350 ml mlake vode', '1 jaje za premazivanje', 'čurekot (crni kim) za posipanje'] },
      { title: 'Priprema', ordered: true, items: [
        'Kvasac i šećer razmuti u malo mlake vode i ostavi 10 minuta da se zapjeni.',
        'Dodaj brašno, so i ostatak vode pa zamijesi mekano tijesto. Mijesi 8 minuta rukom ili 5 mikserom.',
        'Pokrij i ostavi na toplom sat vremena da se udvostruči.',
        'Stavi na pobrašnjen sto, podijeli na četiri dijela i rukama razvuci krugove debljine prsta. Pusti ih da odmore 20 minuta.',
        'Rernu zagrij na 250 °C zajedno s limom na kojem ćeš peći. Zagrijavaj najmanje pola sata.',
        'Ivicom dlana utisni mrežu kockica na vrhu, premaži jajetom i pospi čurekotom.',
        'Prebaci na vrući lim i peci 10 do 12 minuta, pa somune odmah pokrij krpom.',
      ] },
    ],
    blocks: [
      { type: 'table', title: 'Tijesto po izgledu', head: ['Kakvo je', 'Šta znači', 'Šta dalje'], rows: [
        ['Lijepi se za ruke', 'taman', 'mijesi mokrim rukama, ne brašnom'],
        ['Kida se pri razvlačenju', 'premalo mijeseno', 'još 3 minute'],
        ['Tvrdo je', 'previše brašna', 'kašika po kašika vode'],
        ['Nije se diglo', 'voda prevruća ili kvasac star', 'nađi svježi kvasac'],
        ['Splasne nakon utiskivanja', 'predugo stajalo', 'peci odmah, bez čekanja'],
      ] },
      { type: 'text', title: 'Vrući lim, para i krpa', text: [
        'Somun iz ćevabdžinice se peče u peći koju niko kod kuće nema. Najbliže je debeli lim ili kamen za pizzu koji se zagrije do crvenila. Na dno rerne stavi pleh s šoljom vode u trenutku kad ubaciš somune; para drži koru mekom prvih nekoliko minuta.',
        'Krpa nakon pečenja je obavezna. Somun bez krpe za petnaest minuta postane tvrd kao đon. Pod krpom omekša i zadrži miris.',
        'U ramazanu pravimo dvostruko više jer komšije dolaze po njega pred iftar, i tada obavezno stavimo više čurekota.',
      ] },
      { type: 'gallery', title: 'Korak po korak', items: [['recipe-tijesto', 'Tijesto mora ostati mekano'], ['cevapi', 'Somun uz ćevape, naš omiljeni razlog']] },
      { type: 'faq', title: 'Pitanja o kvascu', items: [
        ['Može li tijesto preko noći?', 'Može, s upola manje kvasca, u frižideru. Ujutro ga izvadi sat prije rada.'],
        ['Zašto pucanje na vrhu umjesto kockica?', 'Kockice se utiskuju do pola debljine. Plitke se izgube, preduboke raspolove somun.'],
        ['Može li dio integralnog brašna?', 'Do trećine. Dodaj još 20 ml vode.'],
      ] },
      { type: 'quotes', title: 'Komentari', items: [
        ['Armin G.', 'Krpa je bila ta razlika koju mi niko nije rekao. Hvala.', '24. 10. 2026.'],
        ['Senada K.', 'Peku se meni 9 minuta, rerna mi gori jače nego što piše.', '30. 10. 2026.'],
        ['Domaća kuhinja', 'Svaka rerna ima svoju narav. Gledaj boju, ne sat.', 'odgovor'],
      ] },
    ],
  },
  {
    slug: 'ustipci', img: 'recipe-ustipci', name: 'Uštipci', cat: 'Peciva', meta: '90 min · Lako', by: 'Selma', date: '12. 11. 2026.', rating: 4.8, reviews: 143,
    desc: 'Pahuljasti prženi uštipci za doručak, uz sir ili pekmez.',
    intro: 'Kad zamirišu uštipci, niko u kući više ne spava. Nana ih je pravila od ostatka tijesta za kruh, a mi sad pravimo posebno, malo mekše, s jogurtom. Tijesto je skoro kašasto i vadi se kašikom.',
    facts: [['Priprema', '90 min'], ['Komada', 'oko 25'], ['Težina', 'Lako'], ['Ulje', '170 °C'], ['Prženje', '2 min po strani']],
    sections: [
      { title: 'Sastojci', items: ['500 g brašna T-400', '7 g suhog kvasca', '1 kašičica šećera', '1,5 kašičica soli', '180 g jogurta', '250 ml mlake vode', 'ulje za prženje, oko 500 ml'] },
      { title: 'Priprema', ordered: true, items: [
        'U zdjelu prosij brašno, dodaj kvasac i šećer.',
        'Uspi mlaku vodu i jogurt, pa miješaj kašikom dok ne nestanu grudve. So dodaj na kraju.',
        'Pokrij i ostavi sat vremena, dok ne nabubri i ne bude puno mjehurića.',
        'Zagrij ulje u dubljoj tavi. Kapljica tijesta treba odmah isplivati i zašuštati.',
        'Mokrom kašikom uzimaj grumene tijesta i spuštaj ih u ulje, ne previše odjednom.',
        'Prži oko 2 minute sa svake strane, dok ne budu zlatni, pa ocijedi na papiru.',
      ] },
    ],
    blocks: [
      { type: 'steps', title: 'Temperatura ulja bez termometra', items: [
        ['Drvena kašika', 'Umoči dršku u ulje. Ako oko nje odmah izlaze sitni mjehurići, ulje je spremno.'],
        ['Probni uštipak', 'Prvi uvijek pravim samo jedan. Ako potamni za pola minute, smanji vatru.'],
        ['Ne gomilaj', 'Šest komada u tavi od 26 cm. Više njih ohladi ulje i oni piju masnoću.'],
        ['Papir i krpa', 'Ocijedi na papiru, pa prekrij krpom ako želiš mekše.'],
      ] },
      { type: 'table', title: 'S čim se jedu', head: ['Uz', 'Kada'], rows: [
        ['Kajmak i svježi sir', 'za slani doručak'],
        ['Pekmez od šljiva', 'kad dođu djeca'],
        ['Med i orasi', 'kao slatko uz kahvu'],
        ['Ajvar', 'uz večeru s kiselim mlijekom'],
      ] },
      { type: 'text', title: 'Zašto upiju ulje', text: [
        'Ulje se upija kad je prehladno. Na 150 stepeni uštipak stoji u masnoći i pije je, a na 170 se brzo zatvori izvana. Iznad 190 potamni vani a sirov ostane unutra, pa je i to promašaj.',
        'Ulje od prženja možeš procijediti i upotrijebiti još jednom, ali za uštipke, ne za salatu. Treći put ga bacamo.',
      ] },
      { type: 'quotes', title: 'Iz komentara', items: [
        ['Lana Č.', 'Napravila pola, sakrila drugu polovinu od muža. Nije uspjelo.', '15. 11. 2026.'],
        ['Vahid M.', 'Stavio sam kiselu vodu umjesto obične, bili su pahuljastiji.', '18. 11. 2026.'],
        ['Domaća kuhinja', 'Mineralna voda radi i u jufki i ovdje. Probajte.', 'odgovor'],
        ['Medina R.', 'Koliko sati tijesto smije stajati?', '20. 11. 2026.'],
        ['Domaća kuhinja', 'Do dva sata na toplom. Poslije toga stavi u frižider, inače se ukiseli.', 'odgovor'],
      ] },
    ],
    tip: 'Kašiku umači u hladnu vodu prije svakog zahvata, tijesto klizi s nje bez muke.',
  },
]

const kolaci: Item[] = [
  {
    slug: 'tufahije', img: 'tufahije', name: 'Tufahije', cat: 'Kolači', meta: '60 min · Lako', by: 'Selma', date: '23. 9. 2026.', rating: 4.9, reviews: 155,
    desc: 'Kuhane jabuke punjene orasima, sa šlagom.',
    intro: 'Najdraži bosanski desert. Biraj čvrste, kisele jabuke da se ne raspadnu u agdi. Samo ime dolazi od arapske riječi tuffah, što znači jabuka, i stiglo je k nama s osmanskom kuhinjom.',
    facts: [['Priprema', '60 min'], ['Porcije', '6'], ['Težina', 'Lako'], ['Agda', '1 l vode na 500 g šećera'], ['Hlađenje', '2 h']],
    sections: [
      { title: 'Sastojci', items: ['6 čvrstih kiselih jabuka (ajdared, grani smit)', '500 g šećera', '1 l vode', '1 limun', '150 g mljevenih oraha', '2 kašike šećera za fil', '200 ml slatke pavlake', '6 višanja iz kompota'] },
      { title: 'Priprema', ordered: true, items: [
        'Jabuke oguli i izdubi im sredinu vadičepom za jezgru, a kore sačuvaj.',
        'Vodu, šećer, limun i kore kuhaj 5 minuta da dobiješ agdu.',
        'Jabuke kuhaj u agdi 10 do 12 minuta, dok ne omekšaju a ostanu cijele.',
        'Izvadi ih kašikom na tanjir i ohladi.',
        'Orahe pomiješaj sa šećerom i kašikom agde pa napuni ohlađene jabuke.',
        'Prelij s malo agde, ukrasi šlagom i višnjom.',
      ] },
    ],
    blocks: [
      { type: 'table', title: 'Koje jabuke izdrže', head: ['Sorta', 'U agdi', 'Ocjena kuće'], rows: [
        ['Ajdared', 'drži oblik', 'prvi izbor'],
        ['Grani smit', 'vrlo čvrsta, kisela', 'odlična za fil'],
        ['Zlatni delišes', 'omekša brzo', 'skrati na 8 minuta'],
        ['Jonagold', 'sočna, raspada se', 'nije za tufahije'],
        ['Domaća kiseljača', 'kad je ima', 'najljepša od svih'],
      ] },
      { type: 'text', title: 'Agda koja ostane', text: [
        'Agdu nemoj prosipati. Procijedi je, ulij u staklenku i drži u frižideru do dvije sedmice. Dobra je za palačinke, a razrijeđena hladnom vodom daje sok koji djeca vole.',
        'Umjesto limuna u agdu možeš staviti i nekoliko klinčića i komadić cimeta. Nana ne priznaje cimet, ali gosti ne prigovaraju.',
        'Ako se jabuka ipak napukne, izreži je, premaži filom i posluži u čaši kao tufahiju u slojevima. Niko se neće pitati.',
      ] },
      { type: 'faq', title: 'Oko posluživanja', items: [
        ['Koliko unaprijed?', 'Dan ranije, bez šlaga. Šlag ide neposredno prije stola.'],
        ['U čemu se služi?', 'U staklenim čašama ili dubokim tanjirima, da agda ne pobjegne. Kašičica i salveta.'],
        ['Može li bez šlaga?', 'Može, s kašikom guste kisele pavlake, zbog ravnoteže prema slatkom.'],
      ] },
      { type: 'quotes', title: 'Komentari', items: [
        ['Sumeja Š.', 'Napravila za bajramski ručak, ostalo je tek za sutra pola jedne.', '29. 9. 2026.'],
        ['Tarik H.', 'Orahe sam malo prepržio na suhoj tavi, miris bolji.', '3. 10. 2026.'],
        ['Domaća kuhinja', 'Preprženi orasi su odlični, samo pazite da ne zagore, gorčina se prenese.', 'odgovor'],
      ] },
    ],
    tip: 'Jabuke okreni jednom dok se kuhaju, da obje strane budu jednako mekane.',
  },
  {
    slug: 'baklava', img: 'baklava', name: 'Baklava s orasima', cat: 'Kolači', meta: '2 h · Zahtjevno', by: 'Nana Hajra', date: '16. 9. 2026.', rating: 5.0, reviews: 241,
    desc: 'Tanke kore, orasi i agda. Za Bajram i svaki drugi dan.',
    intro: 'Pravilo je jednostavno: jedno vruće, drugo hladno. Hladna agda ide na vruću baklavu. Sve ostalo je stvar strpljenja i oštrog noža, jer tupi nož kore gura i cijepa.',
    facts: [['Priprema', '2 h'], ['Komada', '30'], ['Težina', 'Zahtjevno'], ['Tepsija', '30 × 40 cm'], ['Rerna', '170 °C']],
    sections: [
      { title: 'Sastojci', items: ['500 g tankih kora za baklavu', '400 g mljevenih oraha', '250 g maslaca', 'Za agdu: 600 g šećera, 500 ml vode, ½ limuna, 1 vanilin šećer'] },
      { title: 'Priprema', ordered: true, items: [
        'Prvo skuhaj agdu: šećer, vodu i limun kuhaj 10 minuta, dodaj vanilin šećer pa ostavi da se ohladi.',
        'Otopi maslac na tihoj vatri i skini bijelu pjenu s vrha.',
        'Premaži tepsiju i složi prvih pet kora, svaku premazanu.',
        'Dalje na svaku treću koru pospi tanak sloj oraha.',
        'Zadnjih pet kora stavi bez oraha i gornju dobro premaži.',
        'Oštrim nožem izreži rombove do dna, pa peci na 170 °C oko sat vremena.',
        'Ohlađenu agdu prelij po vrućoj baklavi kutlačom, po rezovima, i ostavi da upije preko noći.',
      ] },
    ],
    blocks: [
      { type: 'steps', title: 'Rezanje, gdje se najčešće griješi', items: [
        ['Nož uz maslac', 'Nož provuci kroz vruću vodu i obriši prije svakog reda.'],
        ['Prvo po dužini', 'Izreži trake širine tri prsta od jednog kraja do drugog.'],
        ['Onda koso', 'Koso preko traka, pa nastanu rombovi. Ivice ostaju kao trokutići za kuharicu.'],
        ['Do samog dna', 'Ako ne prerežeš dno, agda ostaje samo gore i baklava je suha odozdo.'],
      ] },
      { type: 'table', title: 'Ako nije uspjelo', head: ['Problem', 'Uzrok', 'Ispravka'], rows: [
        ['Gnjecava', 'agda i baklava obje vruće', 'sljedeći put agdu ohladi potpuno'],
        ['Suha u sredini', 'prerezana plitko', 'rezovi do dna'],
        ['Tamna odozgo', 'previsoka temperatura', '160 °C i folija zadnjih 15 minuta'],
        ['Kore se odvajaju', 'premalo maslaca na gornjim', 'kistom do samog ruba'],
      ] },
      { type: 'text', title: 'Maslac, orasi i bajramska pravila', text: [
        'Maslac daje boju i miris. Margarin se može, ali ohlađena baklava ima voštan trag na nepcu i mi ga ne koristimo. Kravlji maslac s pijace, ako ga ima, je najbolji.',
        'Orahe melji krupnije nego za kolač. Sasvim sitni postanu brašno i agda ih pretvori u pastu.',
        'Kod nas se baklava pravi dva dana prije Bajrama. Prvi dan se peče, drugi dan se preljeva i odmara, a treći se služi uz kahvu. Onaj ko dirne tepsiju prije toga, pere suđe.',
      ] },
      { type: 'quotes', title: 'Komentari', items: [
        ['Hasija N.', 'Pečem po naninom receptu već tri Bajrama, svaki put nestane.', '18. 9. 2026.'],
        ['Damir S.', 'Napravio prvi put, rezao sam previše plitko. Sljedeći put do dna.', '26. 9. 2026.'],
        ['Domaća kuhinja', 'Baklava trpi greške, a prva je i najteža. Drugi put ide lakše.', 'odgovor'],
      ] },
    ],
    tip: 'Sirup na baklavu nalijevaj polahko, po rezovima, da svaki komad dobije svoj dio.',
  },
  {
    slug: 'hurmasice', img: 'hurmasice', name: 'Hurmašice', cat: 'Kolači', meta: '50 min · Lako', by: 'Merima iz Tuzle', date: '9. 9. 2026.', rating: 4.8, reviews: 119,
    desc: 'Mekani kolači natopljeni agdom, s orahom na vrhu.',
    intro: 'Brze, sigurne i uvijek ih nestane prve. Šaru napraviš na sitnom rendetu, pa agda ima gdje da se zadrži. Ime nose po hurmi, jer na nju liče oblikom.',
    facts: [['Priprema', '50 min'], ['Komada', '30'], ['Težina', 'Lako'], ['Rerna', '180 °C'], ['Pečenje', '20 do 25 min']],
    sections: [
      { title: 'Sastojci', items: ['250 g maslaca, sobne temperature', '2 jaja', '100 g šećera', '1 prašak za pecivo', '1 vanilin šećer', 'oko 500 g brašna', '50 g oraha za ukras', 'Za agdu: 500 g šećera, 400 ml vode, ½ limuna'] },
      { title: 'Priprema', ordered: true, items: [
        'Skuhaj agdu, 10 minuta od ključanja, i ostavi da se ohladi.',
        'Umuti maslac, jaja i šećer, dodaj prašak i vanilin šećer.',
        'Postepeno dodaj brašno dok ne dobiješ mekano tijesto koje se ne lijepi.',
        'Uzimaj komadiće veličine oraha, oblikuj izdužene kolačiće, pritisni ih o rende da dobiju šaru.',
        'U svaki utisni pola oraha i slaži na lim razmaknuto.',
        'Peci na 180 °C 20 do 25 minuta, dok ne budu zlatni.',
        'Hladnu agdu prelij po vrućim hurmašicama i okreni ih nakon pola sata.',
      ] },
    ],
    blocks: [
      { type: 'faq', title: 'Zašto se nekad raspadnu', items: [
        ['Raspadaju se u agdi', 'Obično je previše maslaca ili premalo brašna. Tijesto treba da drži oblik kad ga pritisneš. Sljedeći put dodaj dvije kašike brašna.'],
        ['Ostanu tvrde u sredini', 'Agda je bila pregusta ili je hurmašica prepečena. Dodaj 50 ml vode u agdu i skrati pečenje za 5 minuta.'],
        ['Koliko dugo stoje?', 'U zatvorenoj posudi na hladnom mjestu do pet dana, i treći dan su najbolje.'],
      ] },
      { type: 'table', title: 'Koliko komada za koliko gostiju', head: ['Gostiju', 'Komada', 'Brašna'], rows: [
        ['4', '16', '250 g'],
        ['8', '30', '500 g'],
        ['16', '60', '1 kg'],
      ], note: 'Računaj po dva komada po odraslom, djeca uzmu i tri.' },
      { type: 'text', title: 'Orah ili badem', text: [
        'Orah je klasika, badem je za one koji idu na svečano. Pola badema oljuštenog i malo preprženog daje ljepšu boju od bijele kore.',
        'U fil se nekad stavlja komadić hurme ili suhe smokve, pa dobiješ sasvim novu poslasticu. To zovemo punjene hurmašice i pravimo ih samo za Bajram jer je posao duplo duži.',
      ] },
      { type: 'quotes', title: 'Komentari', items: [
        ['Indira B.', 'Uz agdu sam stavila koru narandže. Dobro je.', '14. 9. 2026.'],
        ['Senad R.', 'Napravio sam ih s djecom, oblikovali smo ih o rende i svi su htjeli svoje.', '20. 9. 2026.'],
        ['Domaća kuhinja', 'To je najljepši dio posla. Samo pazite da male ruke ne dotaknu vruću agdu.', 'odgovor'],
      ] },
    ],
  },
]

const napici: Item[] = [
  {
    slug: 'caj-od-kamilice', img: 'caj', name: 'Čaj od kamilice', cat: 'Napici', meta: '10 min · Lako', by: 'Nana Hajra', date: '14. 11. 2026.', rating: 4.9, reviews: 87,
    desc: 'Umirujući čaj od sušenog cvijeta, s medom i limunom.',
    intro: 'Čaj koji nana kuha uvečer, kad se kuća smiri. Prija pred spavanje i poslije teškog ručka, a ovako se pravi da ne postane gorak. Kod nas se cvijet bere u maju i junu, na livadi iza Nanine kuće, i suši na papiru u hladu.',
    facts: [['Priprema', '10 min'], ['Porcije', '2'], ['Težina', 'Lako'], ['Cvijet', '2 pune kašičice'], ['Voda', '400 ml']],
    sections: [
      { title: 'Sastojci', items: ['2 pune kašičice sušenog cvijeta kamilice', '400 ml vruće vode', '1 kašičica meda', 'kriška limuna po želji'] },
      { title: 'Priprema', ordered: true, items: [
        'Vodu zagrij do ključanja, pa je skloni s vatre i ostavi minut da se malo smiri.',
        'Cvijet stavi u šolju ili čajnik i prelij vodom.',
        'Poklopi i ostavi da odstoji 7 do 10 minuta. Duže od toga čaj postaje gorak.',
        'Procijedi, dodaj med i limun i pij dok je topao.',
      ] },
    ],
    share: { label: 'Pošalji recept prijateljici', done: 'Recept je poslan.', failed: 'Slanje nije uspjelo. Pokušaj ponovo kasnije.' },
    blocks: [
      { type: 'steps', title: 'Branje i sušenje, kako radimo kod kuće', items: [
        ['Kad brati', 'Suho prijepodne, kad rosa nestane. Cvijet mora biti otvoren, a latice još ravne.'],
        ['Šta brati', 'Samo glavicu, bez stabljike. Berite daleko od ceste i njiva koje se prskaju.'],
        ['Sušenje', 'Rasporedite u jednom sloju na papiru, u hladu, oko sedmicu dana.'],
        ['Spremanje', 'U staklenku s poklopcem, na tamno mjesto. Traje godinu dana, do sljedećeg branja.'],
      ] },
      { type: 'table', title: 'Od kamilice do šipka', head: ['Biljka', 'Okus', 'Koliko stoji'], rows: [
        ['Cvijet kamilice', 'blaga, slatkasta', '7 do 10 min'],
        ['Metvica', 'svježa', '5 do 7 min'],
        ['Matičnjak', 'limunast', '8 min'],
        ['Lipa', 'medna', '10 min'],
        ['Šipak', 'kiselkast', '15 min, pa procijedi kroz gazu'],
      ] },
      { type: 'text', title: 'Mali savjeti uz šolju', text: [
        'Nemoj kamilicu kuhati na vatri. Od kuhanja gubi miris i postane tamna i gorka. Zato je dovoljno preliti vrućom vodom i poklopiti, jer poklopac čuva ono što bi inače otišlo s parom.',
        'Ko je osjetljiv na ambroziju i slične biljke, neka prvi put popije pola šolje i vidi kako mu odgovara. Cvijet kamilice je iz iste porodice.',
        'Za djecu je kod nas uvijek slabija, pola kašičice na šolju, i bez meda za najmanje.',
      ] },
      { type: 'quotes', title: 'Komentari', items: [
        ['Jasmina K.', 'Ja stavim krišku jabuke u čajnik. Probajte.', '16. 11. 2026.'],
        ['Ajla H.', 'Sjetila me na bakinu kuhinju, hvala na detaljima oko sušenja.', '22. 11. 2026.'],
        ['Domaća kuhinja', 'Jabuku ćemo probati, zvuči kao jesen.', 'odgovor'],
      ] },
    ],
    tip: 'Med dodaj tek kad se čaj malo ohladi, tako zadrži svoj miris.',
  },
  {
    slug: 'bosanska-kahva', img: 'recipe-kahva', name: 'Bosanska kahva', cat: 'Napici', meta: '15 min · Lako', by: 'Merima iz Tuzle', date: '19. 12. 2026.', rating: 5.0, reviews: 126,
    desc: 'Kahva iz džezve, s pjenom, rahat lokumom i vremenom za razgovor.',
    intro: 'Bosanska kahva se ne pije nego se sjedi uz nju. Od kahve iz džezve razlikuje je redoslijed: prvo proključa voda, pa se kahva zalijeva, a ne obrnuto. Kod nas nikad nema samo jedna šolja.',
    facts: [['Priprema', '15 min'], ['Porcije', '4 fildžana'], ['Težina', 'Lako'], ['Kahva', 'sitno mljevena'], ['Posuda', 'džezva od 400 ml']],
    sections: [
      { title: 'Sastojci', items: ['400 ml hladne vode', '4 pune kašičice sitno mljevene kahve', 'kocke šećera po želji', 'rahat lokum uz kahvu', 'malo hladne vode u čaši za svakoga'] },
      { title: 'Priprema', ordered: true, items: [
        'Vodu ulij u džezvu i pusti da proključa.',
        'Skloni s vatre, odlij otprilike četvrtinu vrele vode u šolju sa strane.',
        'U džezvu dodaj kahvu i promiješaj kratko.',
        'Vrati na vatru i pusti da se pjena digne, pa odmah skloni. Ne smije prekipjeti.',
        'Vrati odliveni dio vode u džezvu i poklopi na minut da se talog slegne.',
        'Kašičicom skini pjenu u fildžane, pa dosipaj kahvu polahko.',
      ] },
    ],
    blocks: [
      { type: 'table', title: 'Šta ide na tacnu', head: ['Na tacni', 'Zašto'], rows: [
        ['Džezva', 'kahva se dosipa za stolom'],
        ['Fildžani', 'mali, bez drške, po jedan svakome'],
        ['Šećer u kockama', 'svako sam bira'],
        ['Rahat lokum', 'da se ne pije nasuho'],
        ['Čaša vode', 'ispere nepce prije prvog gutljaja'],
      ] },
      { type: 'text', title: 'Mljevenje i kahva kod nas', text: [
        'Kahva za džezvu se melje sasvim sitno, sitnije nego za filter. Kupljena mljevena stoji otvorena sedmicu dana i više ne miriše, pa uzimamo manje pakete. Ako imaš ručni mlin, onaj mesingani što stoji na polici, to je prilika da ga uključiš u posao.',
        'Neki peru džezvu deterdžentom. Nana tvrdi da se samo ispere vrelom vodom. Mi smo u ovoj raspravi neutralni.',
        'Ako gost kaže da je kasno za kahvu, svejedno se pristavi voda. Drugi fildžan je ionako onaj pravi.',
      ] },
      { type: 'faq', title: 'O kahvi', items: [
        ['Zašto nema pjene?', 'Voda je možda ključala predugo poslije dodavanja kahve, ili je kahva stara. Odmah čim se digne, skloni.'],
        ['Može li s mlijekom?', 'Može, ali to onda ne zovemo bosanskom kahvom. Mlijeko se zagrije posebno.'],
        ['Koliko šećera?', 'Ni jedna kocka ni dvije nisu pogrešne. Neki kocku drže u ustima i piju preko nje.'],
      ] },
      { type: 'quotes', title: 'Komentari', items: [
        ['Edina Z.', 'Tek sad mi ima smisla odlijevanje vode. Pjena je prava.', '20. 12. 2026.'],
        ['Zijad M.', 'Kod nas se prvo kahva stavi pa voda, i svi preživjeli.', '20. 12. 2026.'],
        ['Domaća kuhinja', 'Svaka kuća ima svoje pravilo. Bitno je da se ima ko sjesti preko puta.', 'odgovor'],
      ] },
    ],
    tip: 'Fildžane prije kahve ugrij vrelom vodom. Pjena ostane duže.',
  },
  {
    slug: 'sok-od-zove', img: 'recipe-zova', name: 'Sok od zove', cat: 'Napici', meta: '30 min + 24 h · Lako', by: 'Amra K.', date: '30. 5. 2026.', rating: 4.8, reviews: 72,
    desc: 'Mirisni sirup od cvijeta zove za ljeto.',
    intro: 'Zova cvate krajem maja i u junu, i to je sedmica kad cijeli put miriše na med. Tad iznesemo stari lonac i napravimo sirup koji traje do jeseni. Jednom sam zaboravila limun i nije bilo dobro, limun je tu pola posla.',
    facts: [['Priprema', '30 min + 24 h'], ['Daje', 'oko 2,5 l'], ['Težina', 'Lako'], ['Cvjetova', '25 glavica'], ['Sezona', 'maj i juni']],
    sections: [
      { title: 'Sastojci', items: ['25 velikih cvatova zove', '2 l vode', '1,5 kg šećera', '3 limuna', '30 g limunske kiseline'] },
      { title: 'Priprema', ordered: true, items: [
        'Cvatove protresi da ispadnu bubice. Ne peri ih, operu miris. Odsijeci debele peteljke.',
        'Limune operi i isjeci na kolutove.',
        'Vodu prokuhaj pa ohladi do mlake, dodaj limunsku kiselinu.',
        'U veliku posudu stavi cvatove i limun pa prelij vodom. Pritisni tanjirom, pokrij krpom.',
        'Ostavi u hladnjaku 24 sata, ne duže.',
        'Procijedi kroz gustu gazu, dodaj šećer i zagrij do ključanja uz miješanje.',
        'Vruć sirup ulij u čiste vruće flaše i odmah zatvori.',
      ] },
    ],
    blocks: [
      { type: 'steps', title: 'Branje zove', items: [
        ['Suh dan', 'Beri prije podne, po sunčanom vremenu. Kiša ispere polen i miris.'],
        ['Prava biljka', 'Zova ima ravne bijele štitove cvjetova i nazubljene listove u parovima. Ako nisi sigurna, ne beri, pitaj nekog ko zna.'],
        ['Dalje od ceste', 'Grmlje uz put skuplja prašinu i ispušne plinove.'],
        ['Odmah u posao', 'Cvat vene za nekoliko sati, pa beri kad imaš vremena da kuhaš.'],
      ] },
      { type: 'table', title: 'Omjeri za manji lonac', head: ['Voda', 'Cvatova', 'Šećer', 'Limuna'], rows: [
        ['1 l', '12', '750 g', '1 i pol'],
        ['2 l', '25', '1,5 kg', '3'],
        ['4 l', '50', '3 kg', '6'],
      ] },
      { type: 'text', title: 'Čuvanje i posluživanje', text: [
        'Zatvoren sirup u tamnom i hladnom podrumu stoji nekoliko mjeseci. Kad ga otvoriš, drži ga u frižideru i potroši za tri sedmice. Ako zapjeni ili zamiriše kiselo na čudan način, baci ga.',
        'Služi se razrijeđen, jedan dio sirupa na pet dijelova hladne vode, s listom metvice i kockom leda. Lijep je i u mineralnoj vodi.',
        'Cvatove koje nisi iskoristila možeš umočiti u tijesto za palačinke i ispržiti. To kod nas ide samo jednom godišnje, ali se čeka.',
      ] },
      { type: 'quotes', title: 'Komentari', items: [
        ['Sabina F.', 'Pravim ga već četiri ljeta, svaki put stavim malo više limuna.', '3. 6. 2026.'],
        ['Ibro T.', 'Koliko šećera smijem smanjiti?', '8. 6. 2026.'],
        ['Domaća kuhinja', 'Do 1,2 kg, ali tada flaše drži samo u frižideru i potroši za dvije sedmice.', 'odgovor'],
      ] },
    ],
  },
]

const home: NonNullable<Cover['home']> = [
  { type: 'text', title: 'Šta se kod nas kuha ove sedmice', text: [
    'Decembar je, bačva s kupusom je stigla na red, a iz špajza nestaje brže nego što se puni. Ove sedmice radimo sarmu u velikom loncu, begovu čorbu za nedjelju i jednu tepsiju hurmašica jer dolaze gosti. Ko ima svježi sir s pijace, neka odmah pravi sirnicu.',
    'Recepti su poredani od najnovijih, a svaki ima komentare na kraju. Tamo odgovaramo na pitanja, pa prije nego što pišete pogledajte da li je neko već pitao isto. Najčešće je jeste, i to o dnu koje nije porumenilo.',
  ] },
  { type: 'cards', title: 'Vodiči iz kuhinje', intro: 'Stvari koje ne stanu u jedan recept, a treba ih znati.', items: [
    { title: 'Jufka od nule', meta: 'Brašno, voda, strpljenje', text: 'Kako se mijesi, koliko odmara i kako se razvlači na stolnjaku, i šta raditi kad pukne.', img: 'recipe-tijesto', href: '#/stranica/jufka' },
    { title: 'Mjere bez vage', meta: 'Šolja, kašika, rerna', text: 'Koliko grama stane u kašiku brašna i šolju šećera, i kako se čita naša rerna.', img: 'recipe-orasi', href: '#/stranica/mjere' },
    { title: 'Šta je kad u sezoni', meta: 'Mjesec po mjesec', text: 'Od mladog špinata u martu do kiselog kupusa u decembru.', img: 'recipe-spinat', href: '#/stranica/sezona' },
    { title: 'Devet nedoumica oko pite', meta: 'Kore, dno i tepsija', text: 'Zašto dno ostane bijelo, puž ili rolati i ostala pitanja koja nam stalno stižu.', img: 'recipe-jufka', href: '#/stranica/pita-nedoumice' },
    { title: 'Špajz za zimu', meta: 'Šta držati i gdje', text: 'Brašno, riža, orasi i kupus: koliko traje ono od čega se zimi kuha.', img: 'recipe-kupus', href: '#/stranica/zimska-spajza' },
  ] },
  { type: 'table', title: 'Koliko traje, ako se pitate šta stignete', head: ['Recept', 'Aktivni rad', 'Ukupno', 'Za koga'], rows: [
    ['Uštipci', '20 min', '90 min', 'vikend doručak'],
    ['Sirnica', '25 min', '65 min', 'večera u sedmici'],
    ['Krompiruša', '30 min', '70 min', 'kad je prazan frižider'],
    ['Zeljanica', '35 min', '75 min', 'nedjeljni ručak'],
    ['Begova čorba', '40 min', '90 min', 'gosti'],
    ['Sarma', '45 min', '3 h', 'zimski ručak'],
    ['Bosanski lonac', '25 min', '4 h', 'dan s puno posla'],
    ['Baklava', '50 min', '2 h i noć', 'Bajram'],
  ], note: 'Aktivni rad je vrijeme koje stvarno provedete uz sto, ostalo se kuha samo.' },
  { type: 'steps', title: 'Kako nastaje jedan recept na ovoj stranici', items: [
    ['Neko ga donese', 'Nana iz sjećanja, komšinica s papirićem ili čitalac u komentaru. Obično piše „malo ovoga, malo onoga“.'],
    ['Skuhamo ga dvaput', 'Prvi put po sjećanju, drugi put s vagom i satom, da zapišemo prave brojke.'],
    ['Probamo na ukućanima', 'Ako djeca ne pitaju za još, pitamo šta nije u redu. Ponekad i treba treći pokušaj.'],
    ['Zapišemo ga običnim jezikom', 'Bez preskakanja, s napomenom gdje se najčešće pogriješi.'],
  ] },
  { type: 'gallery', title: 'Iz naše špajze i bašče', items: [
    ['recipe-kupus', 'Kupus iz bačve, početak zime'],
    ['recipe-aleva', 'Aleva paprika, kupujemo manje pakete'],
    ['recipe-tijesto', 'Tijesto koje je dobro odmorilo'],
    ['recipe-orasi', 'Orasi za baklavu, iz prošle berbe'],
    ['recipe-spinat', 'Mladi špinat za zeljanicu'],
    ['recipe-dzezva', 'Džezva koja radi prekovremeno'],
  ] },
  { type: 'quotes', title: 'Čitaoci pišu', items: [
    ['Lejla M.', 'Ovo je prva stranica na kojoj sam našla zašto mi dno pite ostaje bijelo, a ne samo da ga treba peći duže.', 'Zeljanica'],
    ['Adnan S.', 'Kao muškarac koji kuha za porodicu vikendom, hvala na koracima bez pretpostavke da sve znam.', 'Burek'],
    ['Zlata M.', 'Pratim vas od jedne sarme. Jabuka na dnu lonca je sada kod nas pravilo.', 'Sarma u kiselom kupusu'],
    ['Sabina F.', 'Zova se ne propušta. Sokovi iz trgovine više ne ulaze u kuću ljeti.', 'Sok od zove'],
  ] },
  { type: 'faq', title: 'Kratko pitano, kratko odgovoreno', items: [
    ['Koristite li margarin?', 'U baklavi i hurmašicama ne. U pitama ulje, najčešće suncokretovo.'],
    ['Imate li recepte bez jaja?', 'Posna sarma, krompiruša bez preljeva od pavlake i burek nemaju jaja u smjesi.'],
    ['Zašto nema fotografija svakog koraka?', 'Zato što nam ruke budu u tijestu. Radije to dobro opišemo.'],
    ['Objavljujete li novi recept svake sedmice?', 'Trudimo se. Nekad zakasnimo zbog Bajrama, a nekad zbog toga što kahva potraje.'],
  ] },
]

const pages: NonNullable<Cover['pages']> = [
  // the working pages: each has its part in recipe.view.tsx; the blocks show under it
  { slug: 'recepti', title: 'Svi recepti', blocks: [] },
  { slug: 'jela', title: 'Jela', blocks: [] },
  { slug: 'namirnice', title: 'Namirnice od A do Ž', blocks: [
    { type: 'gallery', title: 'Namirnice izbliza', items: [['recipe-jufka', 'Tanka jufka na saču iznad vatre'], ['recipe-luk', 'Crveni luk, sjeckan nožem'], ['recipe-meso', 'Mljevena junetina'], ['recipe-riza', 'Riža za fil'], ['recipe-bamija', 'Suha bamija na pijaci'], ['recipe-cvat', 'Cvijet kamilice u punom cvatu']] },
  ] },
  { slug: 'inspiracija', title: 'Inspiracija', blocks: [
    { type: 'gallery', title: 'Sa naše sofre', items: [['recipe-tepsija', 'Baklava izrezana na komade'], ['recipe-med', 'Uštipak i med'], ['recipe-ustipci', 'Priganice s kajmakom'], ['recipe-kahva', 'Kahva u fildžanu']] },
  ] },
  { slug: 'jelovnik', title: 'Jelovnik za sedmicu', blocks: [
    { type: 'faq', title: 'Kako koristimo jelovnik', items: [
      ['Moram li ga se držati?', 'Ne. To je prijedlog za dane kad ne znate šta biste. Zamijenite dane kako vam odgovara i kuhajte ono što već imate u špajzi.'],
      ['Zašto se ista jela ponavljaju?', 'Zato što se lonac sarme i posne sarme jede dva dana, a tijesto za somun i uštipke pravite od istog brašna. Manje kupovine, manje bacanja.'],
      ['Šta s ostacima?', 'Ono što ostane od ručka sutradan je doručak ili užina. Pite se podgrijavaju u rerni, čorba na tihoj vatri.'],
    ] },
  ] },
  { slug: 'spremljeno', title: 'Spremljeni recepti', blocks: [
    { type: 'faq', title: 'O spremanju', items: [
      ['Gdje se čuvaju spremljeni recepti?', 'Samo na ovom uređaju, u pregledniku. Ne treba vam račun i mi ne vidimo šta ste spremili.'],
      ['Hoće li nestati?', 'Ostaju dok ne obrišete podatke preglednika. U privatnom prozoru nestaju čim ga zatvorite.'],
    ] },
  ] },
  { slug: 'popis-za-kupovinu', title: 'Popis za kupovinu', blocks: [] },
  { slug: 'pita-nedoumice', title: 'Devet nedoumica oko pite', blocks: [
    { type: 'text', title: 'Pita se ne uči iz knjige', text: [
      'Svako ko je prvi put motao pitu zna kako to izgleda: kore se lijepe ili pucaju, fil bježi sa strane, a dno ostane bijelo dok vrh već gori. Ovo su pitanja koja nam čitaoci najčešće šalju, skupljena na jedno mjesto.',
      'Odgovori vrijede za zeljanicu, sirnicu, krompirušu i Burek. Gdje se razlikuju, to smo napisali.',
    ] },
    { type: 'faq', title: 'Nedoumice', items: [
      ['Kupovne kore ili domaća jufka?', 'Za sedmicu kupovne, za nedjelju domaća. Kupovne su tanje i suše, pa ih poprskajte s malo više ulja i ne ostavljajte ih otkrivene.'],
      ['Ulje ili maslac?', 'Ulje daje hrskavost i ne gori tako brzo. Maslac miriše ljepše, pa ga neki stave samo na kraju, preko pečene pite.'],
      ['Zašto dno ostane bijelo?', 'Rešetka je previsoko ili je tepsija debela. Spustite je u donju trećinu i koristite tanku tepsiju.'],
      ['Koliko dugo pita treba odmarati?', 'Deset minuta pod krpom. Ako je režete odmah, kore se mrve i fil curi.'],
      ['Treba li fil hladiti?', 'Prženi luk da, obavezno. Topao fil rastopi kore prije nego što stignu u rernu.'],
      ['Mogu li je zamrznuti?', 'Smotanu i nepečenu, do mjesec dana. Pravo iz zamrzivača ide u rernu, bez odmrzavanja.'],
      ['Koja tepsija za koliko kora?', 'Na pola kile kora ide okrugla tepsija od 32 do 34 cm ili pravougaona 30 puta 40 cm.'],
      ['Zašto je pita sutradan tvrda?', 'Ostala je nepokrivena. Pokrijte je, a pri podgrijavanju dodajte kašiku vode po dnu.'],
      ['Puž ili rolati jedan do drugog?', 'Puž je ljepši i sočniji u sredini. Rolati u redovima se lakše režu i ravnomjernije peku.'],
    ] },
    { type: 'cards', title: 'Probajte na ovim receptima', items: [
      { title: 'Krompiruša', meta: 'Za prvi put', text: 'Fil se ne raspada i teško je pokvariti.', img: 'recipe-krompirusa', href: '#/recipe/krompirusa' },
      { title: 'Zeljanica', meta: 'Kad savladate motanje', text: 'Sočan fil traži brze ruke i griz na dnu zdjele.', img: 'zeljanica', href: '#/recipe/zeljanica' },
      { title: 'Burek', meta: 'Za nedjelju', text: 'Tanka traka mesa i strpljenje s koncem puža.', img: 'burek', href: '#/recipe/burek' },
    ] },
  ] },
  { slug: 'zimska-spajza', title: 'Špajz za zimu', blocks: [
    { type: 'text', title: 'Kad snijeg zatvori put do pijace', text: [
      'Nana je špajz punila od augusta do novembra i zimi je iz njega kuhala gotovo sve. Danas je prodavnica iza ugla, ali nekoliko stvari i dalje vrijedi imati pri ruci, jer od njih nastaje ručak i kad nema vremena za kupovinu.',
    ] },
    { type: 'table', title: 'Šta držimo i koliko traje', head: ['Namirnica', 'Gdje', 'Traje'], rows: [
      ['Brašno', 'suha ostava, zatvorena posuda', '6 mjeseci'],
      ['Riža', 'staklenka', 'godinu dana'],
      ['Suha bamija', 'platnena vrećica', 'do sljedeće berbe'],
      ['Orasi u ljusci', 'hladna ostava', 'do proljeća'],
      ['Kiseli kupus', 'bačva ili kanta u hladnom', 'do marta'],
      ['Krompir i luk', 'mrak, odvojeno jedno od drugog', '3 do 4 mjeseca'],
      ['Med', 'kuhinjski ormar', 'godinama'],
    ], note: 'Krompir i luk ne drže se zajedno, jedan drugom skraćuju vijek.' },
    { type: 'gallery', title: 'Iz ostave', items: [['recipe-kupus', 'Kupus koji se ukiselio'], ['recipe-orasi', 'Očišćeni orasi'], ['recipe-aleva', 'Aleva paprika']] },
  ] },
  { slug: 'mjere', title: 'Mjere i temperature', blocks: [
    { type: 'text', title: 'Zašto šolja i kašika', text: [
      'Nana mjeri rukom, mi mjerimo vagom, a čitalac ima samo ono što stoji u ladici. Zato uz težine navodimo i kašike kad je to razumno. Sve naše mjere su za ravnu kašiku ako ne piše „puna“, i za šolju od 250 ml.',
      'Kod tijesta i kora vaga je ipak bolja, jer jedna šolja brašna kod jednoga ima 120 grama, a kod drugoga 150, zavisno od toga da li je brašno nabijeno. Za slatkiše, gdje agda i brašno moraju biti u ravnoteži, vagu uzmite obavezno.',
    ] },
    { type: 'table', title: 'Približne težine', head: ['Namirnica', '1 kašičica', '1 kašika', '1 šolja (250 ml)'], rows: [
      ['Brašno T-400', '3 g', '10 g', '140 g'],
      ['Šećer', '4 g', '12 g', '220 g'],
      ['So', '6 g', '18 g', 'ne mjeri se'],
      ['Ulje', '5 ml', '15 ml', '250 ml'],
      ['Griz', '3 g', '11 g', '170 g'],
      ['Riža', '5 g', '15 g', '200 g'],
      ['Mljeveni orasi', '2 g', '8 g', '100 g'],
      ['Aleva paprika', '2 g', '7 g', 'ne mjeri se'],
    ], note: 'Brojke su okvirne. Za kolače radije izvažite.' },
    { type: 'table', title: 'Rerna: šta znače stepeni', head: ['Temperatura', 'Zovemo je', 'Za šta'], rows: [
      ['150 do 160 °C', 'tiha', 'bosanski lonac, sušenje'],
      ['170 do 180 °C', 'umjerena', 'baklava, hurmašice'],
      ['200 do 210 °C', 'jaka', 'sirnica, kolači s korom'],
      ['220 °C', 'vruća', 'pite i Burek'],
      ['250 °C', 'najjača', 'somun, pogača'],
    ] },
    { type: 'text', title: 'Kako upoznati svoju rernu', text: [
      'Svaka rerna ima hladan i topao kut. Ispecite lim kriški kruha i pogledajte koje su potamnile, pa znate gdje da okrećete tepsiju. Kod nas je lijeva strana uvijek jača i niko ne zna zašto.',
      'Termometar za rernu košta manje od jedne tepsije baklave koja je izgorjela. Ako se vaše pite redovno ne peku kao u receptu, prvo provjerite rernu, pa tek onda sumnjajte u kore.',
      'Ventilator pomaže da se peče ravnomjerno, ali suši gornje kore. Kad ga koristimo, smanjimo temperaturu za dvadeset stepeni i skratimo pečenje za koju minutu.',
    ] },
    { type: 'facts', title: 'Tepsije i lonci koje spominjemo', rows: [['Okrugla mala', '24 cm, za dvoje'], ['Okrugla velika', '32 do 34 cm, za šest'], ['Pravougaona', '30 × 40 cm'], ['Lonac za sarmu', 'od 6 litara'], ['Džezva', '400 ml, za četiri fildžana']] },
    { type: 'faq', title: 'O mjerama', items: [
      ['Šta ako nemam tepsiju te veličine?', 'Manja znači deblja pita i duže pečenje, veća tanju i kraće. Razlika od dva centimetra ne mijenja ništa bitno.'],
      ['Šta je prstohvat?', 'Ono što stane između palca i kažiprsta, otprilike pola grama.'],
      ['Koliko je čehno bijelog luka?', 'Oko 5 grama. Ako su čehna krupna, računajte jedno za dva.'],
    ] },
  ] },
  { slug: 'jufka', title: 'Jufka od nule', blocks: [
    { type: 'text', title: 'Tri sastojka i jedan stol', text: [
      'Domaća jufka nije nauka, ali nije ni nešto što uspije iz prve. Treba meko brašno s dovoljno glutena, mlaka voda, malo soli i kašika ulja. Ostalo su ruke i vrijeme. Prva jufka obično ima rupe kao staro ribarsko platno, a četvrta je već uredna.',
      'Za tepsiju od 34 centimetra zamijesite 500 g brašna, oko 300 ml mlake vode, 1 kašičicu soli i 2 kašike ulja. Tijesto mora biti mekano i glatko, da se ne lijepi za sto. Mijesite ga deset minuta, to je najmanje.',
    ] },
    { type: 'steps', title: 'Od brašna do razvučene jufke', items: [
      ['Mijesenje', 'Na stolu ili u zdjeli mijesite dok tijesto ne postane glatko i elastično. Ako ga pritisnete prstom, rupa se polahko vraća.'],
      ['Podjela', 'Podijelite na dvije lopte, premažite uljem i pokrijte tanjirom ili folijom.'],
      ['Odmaranje', 'Najmanje sat vremena. Ovo se ne preskače, gluten se mora opustiti.'],
      ['Stolnjak', 'Na sto raširite čist pamučni stolnjak i pobrašnite ga sasvim malo.'],
      ['Valjanje', 'Oklagijom razvaljajte lopticu u krug promjera tridesetak centimetara.'],
      ['Razvlačenje', 'Gurajte nadlanice ispod tijesta i vucite od sredine prema rubovima, obilazeći oko stola. Deblje rubove otkinite.'],
      ['Sušenje', 'Pustite desetak minuta da se malo prosuši, pa poprskajte uljem i motajte.'],
    ] },
    { type: 'table', title: 'Kad tijesto ne sluša', head: ['Problem', 'Razlog', 'Rješenje'], rows: [
      ['Puca na sredini', 'pretvrdo ili nije odmorilo', 'pokrijte i sačekajte još 20 minuta'],
      ['Vraća se nazad', 'gluten napet', 'odmor, bez guranja na silu'],
      ['Lijepi se', 'previše vode', 'malo ulja na ruke, ne brašna'],
      ['Stvara se kora', 'nije bilo pokriveno', 'navlažite krpu preko lopte'],
    ] },
    { type: 'gallery', title: 'Tijesto i alat', items: [['recipe-tijesto', 'Tijesto nakon odmora, glatko i mekano'], ['recipe-orasi', 'Za slatke jufke treba i ovo']] },
    { type: 'text', title: 'Za koga je, i za koga nije', text: [
      'Ko nema mira za sat vremena čekanja neka uzme kupovne kore, i to je sasvim u redu. Domaća jufka se isplati za Burek i zeljanicu, gdje se razlika osjeti u svakom zalogaju. Za sirnicu s mnogo preljeva razlika je manja.',
      'Jufke se mogu napraviti dan ranije i čuvati smotane u krpi u frižideru, ali prije motanja neka stoje pola sata na sobnoj temperaturi.',
    ] },
    { type: 'quotes', title: 'Naši pokušaji i vaši', items: [
      ['Mirela D.', 'Treći put mi je jufka bila cijela. Prva dva sam je lijepila kao zakrpe i pita je ipak bila dobra.', 'o jufki'],
      ['Domaća kuhinja', 'Zakrpljena jufka se u pečenju ne vidi. To je najljepša stvar u vezi s pitom.', 'odgovor'],
    ] },
  ] },
  { slug: 'sezona', title: 'Sezonski kalendar', blocks: [
    { type: 'text', title: 'Kuhati po sezoni', text: [
      'Kod nas se najviše kuha ono što se može uzeti na pijaci tog dana ili iz vlastite bašče. Sve je jeftinije, ima više okusa i ne treba mnogo začina. Kalendar niže je napravljen po našim prilikama u srednjoj Bosni, a u Hercegovini sve kreće nekoliko sedmica ranije.',
    ] },
    { type: 'table', title: 'Godina u kuhinji', head: ['Mjesec', 'Na pijaci', 'Kod nas se kuha'], rows: [
      ['Januar', 'kiseli kupus, krompir', 'sarma, krompiruša'],
      ['Februar', 'mrkva, celer, sušeno voće', 'bosanski lonac'],
      ['Mart', 'mladi špinat, kopriva', 'zeljanica'],
      ['April', 'mladi luk, blitva', 'sirnica sa zelenim'],
      ['Maj', 'zova, mladi kupus', 'sok od zove'],
      ['Juni', 'trešnje, lipa', 'čaj za zimu, kompot'],
      ['Juli', 'paprika, paradajz', 'punjene paprike'],
      ['August', 'šljive, patlidžan', 'pekmez, ajvar'],
      ['Septembar', 'jabuke, orasi', 'tufahije, baklava'],
      ['Oktobar', 'bundeva, grožđe', 'pite od bundeve'],
      ['Novembar', 'kupus za bačvu', 'kiseljenje, prva sarma'],
      ['Decembar', 'suho meso, riža', 'sarma, begova čorba'],
    ] },
    { type: 'text', title: 'Zimnica ukratko', text: [
      'Kupus u bačvi počinjemo krajem oktobra ili početkom novembra, kad su glavice tvrde. Na deset kilograma ide otprilike 250 do 300 grama krupne soli, voda da ih prekrije i kamen da ih drži. Stoji na hladnom i povremeno se pretoči tečnost iz dna na vrh.',
      'Pekmez od šljiva kuhamo u velikoj kazanici uz neprestano miješanje, to traje cijeli dan i pravi se uz susjede. Ajvar isto. U obje prilike neko mora nositi drva, a drugi pričati.',
      'Zovu sušimo za čaj, a od svježe pravimo sirup. Kamilicu beremo u junu, kad je cvijet otvoren, i ostavljamo na papiru u hladu.',
    ] },
    { type: 'gallery', title: 'Po mjesecima', items: [['recipe-spinat', 'Mart i špinat'], ['recipe-zova', 'Maj i zova'], ['recipe-kupus', 'Novembar i kupus']] },
    { type: 'faq', title: 'Pitali ste o sezoni', items: [
      ['Mogu li smrznuti špinat za pitu?', 'Možete, ali ga odmrznite i iscijedite do kraja. Količina: 400 g smrznutog umjesto 500 g svježeg.'],
      ['Gdje nabaviti zovu u gradu?', 'Uz rubove naselja i pored rijeka, ali dalje od ceste. Ako niste sigurni koja je biljka, zamolite nekog ko zna.'],
      ['Kada su najbolje tufahije?', 'Od septembra do decembra, dok jabuke imaju kiselinu.'],
    ] },
  ] },
  { slug: 'cesta-pitanja', title: 'Česta pitanja', blocks: [
    { type: 'faq', title: 'O receptima', items: [
      ['Kako znam da je recept provjeren?', 'Svaki recept na stranici kuhali smo najmanje dvaput prije objave. Ako smo nešto mijenjali nakon komentara, to piše u odgovoru ispod recepta.'],
      ['Za koliko osoba su porcije?', 'Računamo na odraslu osobu koja ima i nešto uz jelo. Djeca pojedu otprilike pola.'],
      ['Mogu li prepoloviti mjere?', 'Kod pita i čorbi slobodno. Kod agde i kolača bolje napravite punu mjeru jer manja količina brže prekipi i zagori.'],
      ['Zašto kod vas nema vina u receptima?', 'Ne kuhamo s alkoholom ni s onim što ga sadrži. Kiselost dobijamo limunom, kiselim mlijekom ili kupusom.'],
      ['Koristite li svinjetinu?', 'Ne. Sve mesne recepte radimo s junetinom, teletinom, piletinom ili janjetinom.'],
      ['Gdje nabaviti suhu bamiju?', 'Na pijaci kod prodavača začina i sušenog povrća, obično na vezici.'],
    ] },
    { type: 'faq', title: 'O kuhinji i alatu', items: [
      ['Treba li mi mikser?', 'Za uštipke i hurmašice pomaže, ali sve se može i rukom.'],
      ['Koja tepsija je najbolja za pite?', 'Tanka metalna ili emajlirana. Staklena i keramička griju sporije pa dno ostane bijelo.'],
      ['Šta ako nemam oklagiju?', 'Flaša od sirupa, puna vode i zatvorena, radi iznenađujuće dobro.'],
      ['Kako se čisti zagorjela šerpa?', 'Nalijte vodu s dvije kašike sode bikarbone, prokuhajte i ostavite da se ohladi preko noći.'],
    ] },
    { type: 'faq', title: 'O stranici', items: [
      ['Kako da sačuvam recept?', 'Dodajte stranicu u zabilješke u pregledniku ili ga prepišite u svesku. Mi i dalje pišemo u svesku.'],
      ['Mogu li odštampati?', 'Možete, preglednik ima opciju štampanja. Komentare na kraju možete izostaviti.'],
      ['Smijem li objaviti vaš recept na drugom mjestu?', 'Slobodno ga kuhajte i dijelite s prijateljima. Ako ga objavljujete, navedite da je s Domaće kuhinje i napišite ga svojim riječima.'],
      ['Imate li knjigu?', 'Imamo samo jednu svesku s masnim stranicama. Knjiga nije u planu.'],
    ] },
    { type: 'text', title: 'Ako odgovora nema ovdje', text: [
      'Pogledajte komentare ispod recepta na koji se pitanje odnosi. Mnoge stvari su tamo već objašnjene, naročito one oko pečenja i soli. Ako i dalje niste sigurni, napišite nam preko stranice kako stoji na strani „Kako do nas“, a odgovor obično stigne za nekoliko dana.',
      'Kad pišete o receptu koji nije uspio, navedite veličinu tepsije, temperaturu i koliko je dugo stajalo u rerni. Tako nam je mnogo lakše reći šta se desilo.',
    ] },
  ] },
  { slug: 'kontakt', title: 'Kako do nas', blocks: [
    { type: 'text', title: 'Sve poruke idu preko stranice', text: [
      'Domaću kuhinju vodi mala ekipa iz porodice i komšiluka, niko od nas ne sjedi za stolom cijeli dan. Zato sve poruke primamo isključivo preko ove stranice. Telefon i adresu namjerno ne objavljujemo, a ni adresu e-pošte.',
      'Pitanja o receptima ostavljaju se kao komentar uz recept na koji se odnose. Komentare pregledamo ručno, pa se ne pojave odmah. Objavljujemo ih obično nedjeljom navečer, zajedno s odgovorima.',
      'Obrazac za nove poruke trenutno prepravljamo, jer je stari gubio slova č i ć. Do tada objavljene komentare čitajte, a mi ćemo na ovoj strani javiti kad obrazac ponovo proradi.',
    ] },
    { type: 'table', title: 'Kad očekivati odgovor', head: ['Vrsta poruke', 'Odgovor', 'Napomena'], rows: [
      ['Pitanje o receptu', 'do sedmicu dana', 'odgovor ide uz komentar'],
      ['Prijedlog recepta', 'do mjesec dana', 'prvo ga skuhamo'],
      ['Greška u receptu', 'čim vidimo', 'ispravljamo odmah'],
      ['Saradnja i oglasi', 'obično ne odgovaramo', 'ne primamo oglase'],
    ] },
    { type: 'steps', title: 'Kako napisati dobro pitanje', items: [
      ['Koji recept', 'Ime recepta i korak na kojem ste zapeli.'],
      ['Šta ste mijenjali', 'Drugo brašno, drugi sir, manja tepsija, sve je bitno.'],
      ['Šta se desilo', 'Opišite šta ste vidjeli, npr. „dno bijelo, vrh taman“.'],
      ['Kakva rerna', 'Električna ili na drva, s ventilatorom ili bez.'],
    ] },
    { type: 'facts', title: 'Naš ritam', rows: [['Novi recepti', 'petkom'], ['Pregled komentara', 'nedjeljom navečer'], ['Za Bajram', 'pauza od sedam dana'], ['Ljeti', 'svaka druga sedmica']] },
    { type: 'faq', title: 'O porukama', items: [
      ['Zašto nema vašeg telefona?', 'Jer bismo tada svako veče odgovarali na pitanje koliko soli u sarmu umjesto da je kuhamo.'],
      ['Mogu li doći kod vas na ručak?', 'Nažalost ne, stan je mali i lonac ima ograničenu zapreminu.'],
      ['Pišete li na engleskom?', 'Samo bosanski, s ponekom naninom riječi.'],
    ] },
    { type: 'text', title: 'Fotografije i autorstvo', text: [
      'Fotografije na stranici su s Wikimedia Commons pod slobodnim licencama, a popis autora nalazi se na strani „Fotografije“ u dnu stranice. Ako smatrate da je neka fotografija pogrešno označena, navedite to uz komentar i ispravit ćemo.',
      'Recepte pišemo svojim riječima. Ako prepoznate naninu formulaciju svoje komšinice, vjerovatno je ista, jer se pite u Bosni prave slično od Bihaća do Trebinja.',
    ] },
  ] },
  { slug: 'posalji-recept', title: 'Pošaljite nam recept', blocks: [
    { type: 'text', title: 'Recepti od čitalaca', text: [
      'Dobar dio onoga što ovdje stoji stigao je od čitalaca. Neko pošalje naninu hurmašicu, neko sir koji se pravi u njegovom selu, a mi to prokuhamo i zapišemo tako da može svako. Ako imate recept koji ne postoji u knjigama, rado ćemo ga probati.',
      'Ime autora objavljujemo onako kako želite, najčešće ime i prvo slovo prezimena, ili samo grad. Puno prezime i adresu nemojte slati, ne trebaju nam.',
    ] },
    { type: 'steps', title: 'Šta nam treba', items: [
      ['Naziv i porijeklo', 'Kako ga zovete i ko ga je kod vas pravio.'],
      ['Sastojci s mjerama', 'I „od oka“ je dobro, samo napišite koliko otprilike.'],
      ['Koraci', 'Redom kako radite, s vatrom i vremenima.'],
      ['Jedna caka', 'Ono što ne piše u receptu, a bez čega ne uspije.'],
      ['Slika, ako imate', 'Samo slika jela, bez ljudi na njoj.'],
    ] },
    { type: 'table', title: 'Šta objavljujemo, a šta ne', head: ['Objavljujemo', 'Ne objavljujemo'], rows: [
      ['porodične recepte', 'prepisane iz drugih knjiga'],
      ['pite, čorbe, kolače, sokove', 'jela s alkoholom'],
      ['verzije s opisanim greškama', 'jela sa svinjetinom'],
      ['male trikove iz kuće', 'reklame za proizvode'],
    ] },
    { type: 'text', title: 'Šta se desi kad recept stigne', text: [
      'Prvo ga pročitamo i pitamo ako nešto nije jasno. Zatim ga skuhamo kod kuće dvaput, drugi put s vagom. Ako bude dobar, dobit će svoju stranicu s vašim imenom. Ako ne uspije, javimo vam šta nam je ispalo pa zajedno popravimo.',
      'To sve traje. Ponekad i dva mjeseca, ako je recept sezonski i čeka svoje voće. Zato nemojte brinuti ako se ne pojavi odmah.',
      'Slanjem recepta dajete nam dozvolu da ga objavimo na ovoj stranici, preformulišemo i dodamo savjete. Recept ostaje i vaš, naravno, i možete ga dijeliti gdje god želite.',
    ] },
    { type: 'quotes', title: 'Kako je to prošlo kod drugih', items: [
      ['Hatidža B.', 'Nisam mislila da će moj sir od komšinice ikoga zanimati. A vidi sad.', 'o sirnici'],
      ['Refik H.', 'Poslao sam savjet o dolmi i paprici u istom loncu, i dodali su ga.', 'o sogan dolmi'],
      ['Domaća kuhinja', 'Svaki komentar koji nas nešto nauči ostane uz recept.', 'odgovor'],
    ] },
  ] },
  { slug: 'privatnost', title: 'Privatnost i kolačići', blocks: [
    { type: 'text', title: 'Ukratko', text: [
      'Ovo je mala porodična stranica s receptima. Ne tražimo da otvorite račun, ne prodajemo ništa i nemamo reklame. Ne koristimo kolačiće za praćenje niti alate koji bi vas pratili s jedne stranice na drugu.',
    ] },
    { type: 'table', title: 'Šta se sprema, a šta ne', head: ['Podatak', 'Gdje', 'Čemu'], rows: [
      ['Izgled stranice', 'u vašem pregledniku', 'da se ne učitava iznova svaki put'],
      ['Kopija stranica', 'u vašem pregledniku', 'da se recepti otvore i bez veze'],
      ['Račun i lozinka', 'nigdje', 'nema ih'],
      ['Podaci o plaćanju', 'nigdje', 'ništa se ne plaća'],
      ['Praćenje posjeta', 'ne koristimo', ''],
    ], note: 'Zapisi u pregledniku ne sadrže vaše ime ni kontakt.' },
    { type: 'text', title: 'Kolačići i lokalni zapisi', text: [
      'Kolačić je mali zapis koji stranica ostavi u vašem pregledniku. Mi ne postavljamo reklamne ni analitičke kolačiće. Preglednik pamti samo sitne postavke i može spremiti kopiju stranica da bi se brže otvarale.',
      'Sve to možete obrisati u postavkama preglednika, pod brisanjem podataka o stranicama. Poslije brisanja stranica radi isto, samo se prvi put malo duže učitava.',
    ] },
    { type: 'text', title: 'Pretraga i komentari', text: [
      'Kada nešto tražite u polju za pretragu, riječ se pojavi u adresi stranice, kao i na mnogim drugim sajtovima, pa ostaje u historiji preglednika. Na zajedničkom uređaju to imajte na umu ako ne želite da drugi vide šta ste gledali.',
      'Komentare koje objavimo vidi svako ko otvori recept. Zato u njima nemojte pisati puno prezime, adresu ni broj telefona. Ako ste to ipak učinili, javite nam preko stranice i uklonit ćemo.',
    ] },
    { type: 'faq', title: 'Pitanja o privatnosti', items: [
      ['Vidite li ko čita stranicu?', 'Ne pravimo profile posjetilaca. Server na kojem stranica stoji, kao i svaki, može kratko bilježiti tehničke zapise o zahtjevima.'],
      ['Dijelite li podatke s nekim?', 'Nemamo ništa o vama što bismo dijelili, osim onoga što sami napišete u komentaru.'],
      ['Kako da obrišem komentar?', 'Pošaljite nam poruku preko stranice s imenom i datumom komentara.'],
      ['Ima li posebnih pravila za djecu?', 'Djeca mogu čitati recepte, a uz šporet i nož neka budu s odraslima.'],
    ] },
    { type: 'facts', title: 'Zadnja izmjena', rows: [['Datum', '1. 12. 2026.'], ['Šta je promijenjeno', 'razjašnjen dio o kopijama stranica'], ['Važi za', 'sve stranice Domaće kuhinje']] },
  ] },
  { slug: 'uslovi', title: 'Uslovi korištenja', blocks: [
    { type: 'text', title: 'Za šta je ova stranica', text: [
      'Domaća kuhinja je besplatna zbirka kućnih recepata. Recepti su provjereni u našoj kuhinji, ali svaka kuhinja je drugačija, pa uspjeh zavisi i od rerne, brašna, sira i ruke koja mijesi. Korištenjem stranice prihvatate da kuhate na vlastitu odgovornost.',
    ] },
    { type: 'text', title: 'Alergije i hrana', text: [
      'U receptima se često nalaze gluten, mlijeko, jaja i orašasti plodovi. Mi ih ne označavamo posebnim znakovima, pa pročitajte spisak sastojaka prije nego počnete, naročito ako kuhate za goste.',
      'Meso uvijek dobro skuhajte ili ispecite. Jela s jajima, pavlakom i mlijekom ne ostavljajte satima na sobnoj temperaturi, a sumnjivu hranu radije bacite nego probate.',
      'Kad berete bilje za čaj ili sirup, berite samo ono što sa sigurnošću prepoznajete. Fotografija sa stranice nije dovoljna za raspoznavanje biljaka.',
    ] },
    { type: 'table', title: 'Šta smijete, a šta ne', head: ['Radnja', 'Može li'], rows: [
      ['Kuhati po receptima za svoju porodicu', 'naravno'],
      ['Poslati link prijateljima', 'naravno'],
      ['Odštampati za svoju kuhinju', 'može'],
      ['Objaviti recept drugdje', 'uz navođenje izvora i svojim riječima'],
      ['Prepisati cijelu stranicu i prodavati', 'ne'],
    ] },
    { type: 'text', title: 'Fotografije, komentari i izmjene', text: [
      'Fotografije potiču s Wikimedia Commons i svaka zadržava svoju licencu. Autori i licence su navedeni na strani „Fotografije“. Ako koristite neku od njih, poštujte uslove te licence.',
      'Komentare pregledamo prije objave. Ne objavljujemo uvrede, reklame, lične podatke ni poruke koje nemaju veze s kuhanjem. Zadržavamo pravo da skratimo predug komentar, ali ne mijenjamo ono što je neko htio reći.',
      'Recepte povremeno popravljamo kad nešto probamo bolje. Datum uz recept označava prvu objavu. Ove uslove možemo izmijeniti, a zadnja verzija uvijek stoji na ovoj strani.',
    ] },
    { type: 'faq', title: 'Sitnice', items: [
      ['Šta ako recept ne uspije?', 'Napišite nam, rado ćemo vidjeti gdje je zapelo. Za potrošene namirnice ne možemo odgovarati.'],
      ['Jesu li informacije o biljkama i hrani savjet ljekara?', 'Nisu. To su kućna iskustva, a za zdravstvene nedoumice pitajte ljekara ili farmaceuta.'],
    ] },
  ] },
]

export const recipe: Cover = {
  id: 'recipe', path: 'recept', title: 'Domaća kuhinja – recepti kao kod nane', icon: '🥧', brand: 'Domaća kuhinja', tagline: 'Recepti kao kod nane',
  cats: ['Pite', 'Glavna jela', 'Peciva', 'Kolači', 'Napici'], unit: ['recept', 'recepta', 'recepata'],
  kicker: 'Recept sedmice', hero: 'Zeljanica kao nekad', heroSlug: 'zeljanica', cta: 'Pogledaj recept',
  heroText: 'Tanke jufke, svježi sir i mladi špinat. Korak po korak, s naninim trikom za hrskave rubove.',
  section: 'Najnoviji recepti', search: 'Traži recept ili sastojak…',
  items: [...pite, ...glavna, ...peciva, ...kolaci, ...napici],
  perks: ['Svi recepti isprobani u našoj kuhinji', 'Novi recept svake sedmice', 'Recepte šalju i čitaoci'],
  home, pages,
  catText: {
    'Pite': 'Pite su kod nas glavna stvar i razlog što ova stranica uopće postoji. Zeljanica, sirnica, krompiruša i Burek prave se od istih kora, a razlikuju se po filu i po tome koliko strpljenja imate. Sve se peku u tankoj tepsiji na visokoj temperaturi i obavezno odmaraju pod krpom. Ako radite prvi put, krenite od krompiruše, najteže ju je pokvariti.',
    'Glavna jela': 'Ovdje su jela na kašiku i ona koja se kuhaju satima: sarma, sogan dolma, begova čorba i bosanski lonac. Većina je sutradan bolja nego prvi dan, pa se isplati kuhati više. Posna sarma je za dane bez mesa, a ona se jede i hladna.',
    'Peciva': 'Somun i uštipci su dva tijesta koja trpe malo nemara, ali ne i hladnu vodu ni žurbu pri dizanju. Oba su mekša nego što mislite da bi trebala biti, i oba su najbolja topla. Za njih ne treba ništa posebno osim brašna, kvasca i sata vremena.',
    'Kolači': 'Kolači s agdom su bajramski i svakodnevni istovremeno: tufahije, baklava i hurmašice. Pravilo je isto za sve, jedno vruće, drugo hladno. Planirajte dan ranije, jer većina treba da upije preko noći.',
    'Napici': 'Kahva iz džezve, čaj od kamilice i sirup od zove. Ovdje nema ničeg komplikovanog, samo par brojeva koje vrijedi znati: koliko dugo da stoji, koliko vode i kada skloniti s vatre.',
  },
  about: { title: 'O nama', text: [
    'Domaća kuhinja je počela kao sveska s naninim receptima. Sveska je stara, listovi su joj požutjeli i na jednom od njih, kod hurmašica, stoji otisak od maslaca koji niko nije uspio skinuti. Kada je nana Hajra rekla da više ne vidi svoja slova, odlučili smo ih prekucati, i to je bio prvi recept na stranici.',
    'Danas skupljamo recepte iz cijele Bosne i Hercegovine, od pita i čorbi do kolača za Bajram. Nana Hajra i dalje ima posljednju riječ o sarmi i baklavi. Amra K. piše o pitama i loncima, Selma se brine za tijesto i kolače, a Merima iz Tuzle pravi svoju sirnicu i kahvu i ne da nikome da joj se miješa.',
    'Svaki recept prvo skuhamo sami i zapišemo ga onako kako bismo ga objasnili prijateljici: jednostavno i bez preskakanja koraka. Ako nešto traje dugo, to napišemo. Ako se nešto najčešće pokvari, napišemo i to, da ne morate učiti na svojim greškama kao mi na našim.',
    'Kuhamo ono što imamo u špajzi i na pijaci. Ne tražimo sastojke koje morate naručivati iz daleka i ne preporučujemo proizvode za novac. Alkohol i svinjetinu ne koristimo, pa ih ni u receptima nećete naći.',
    'Radimo sporo i bez rokova. Novi recept obično izađe petkom, komentari se pregledaju nedjeljom navečer, a oko Bajrama zatvorimo kompjuter na sedmicu dana. Čitaoci šalju svoje recepte i ispravke, i to je dio koji nas najviše raduje.',
    'Ako ste prvi put ovdje, počnite s krompirušom ili čajem od kamilice. Ako ste tu odavno, znate da je najbolji dio komentari ispod recepta, gdje neko uvijek ima bolje rješenje od našeg.',
  ] },
  footer: '© 2026 Domaća kuhinja. Sva prava zadržana.',
}
