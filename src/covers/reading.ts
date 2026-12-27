import type { ShellCover } from '.'

export const reading: ShellCover = {
  id: 'reading', path: 'lektira', title: 'Školska polica – lektire za osnovnu školu', brand: 'Školska polica', tagline: 'Sažeci lektira za osnovnu školu, piše učiteljica u penziji',
  shell: 'portal', mark: ['Š', '#7a3b2e', '#fff', true],
  cats: ['1–4. razred', '5. razred', '6. razred', '7–9. razred'], unit: ['lektira', 'lektire', 'lektira'],
  lead: { slug: 'mali-princ', title: 'Mali princ: sažetak za šesti razred', text: 'Pilot u pustinji, dječak s male planete i lisica koja zna šta je prijateljstvo.', cta: 'Pročitaj sažetak' },
  section: 'Najnovije lektire', search: 'Traži lektiru ili pisca…',
  items: [
    {
      slug: 'mali-princ', img: 'reading-mali-princ', name: 'Mali princ', cat: '6. razred', meta: '6 min čitanja', by: 'Safeta H.', date: '18. 12. 2026.',
      desc: 'Pilot u pustinji i dječak s male planete koji zna šta je važno.',
      intro: 'Mali princ je kratka knjiga, ali je odrasli čitaju drugačije nego djeca. Pripovjedač je pilot, a priča je o njegovom susretu u pustinji s dječakom koji je došao s druge planete. Učenici je obično pročitaju u dva popodneva.',
      facts: [['Pisac', 'Antoine de Saint-Exupéry'], ['Prvo izdanje', '1943.'], ['Mjesto radnje', 'pustinja Sahara i male planete'], ['Vrijeme radnje', 'nije određeno, pilot se prisjeća susreta'], ['Preporuka', '6. razred']],
      sections: [
        { title: 'Kratki sadržaj', items: [
          'Pilot priča da je kao dječak nacrtao zmiju koja je progutala slona, a odrasli su u crtežu vidjeli samo šešir. Zato je odustao od crtanja i postao pilot.',
          'Jednom mu se u Sahari pokvari motor, daleko od svakog naselja. Ujutro ga probudi mali dječak i zamoli ga da mu nacrta ovcu.',
          'Dječak dolazi s planete koja je jedva veća od kuće. Na njoj ima tri vulkana, a brine se i o jednoj ruži koja je zahtjevna i ponosna. Poslije nesporazuma s ružom odlazi i obilazi nekoliko planeta. Na svakoj živi po jedan odrasli čovjek: kralj, tašti čovjek, pijanac, poslovni čovjek, svjetiljkar i geograf.',
          'Na Zemlji sretne zmiju, vrt pun ruža i lisicu. Lisica mu objasni šta znači pripitomiti nekoga i kaže da se dobro vidi samo srcem. Mali princ shvati da mu je njegova ruža važna jer je on brinuo o njoj.',
          'Pilot u međuvremenu popravi motor. Mali princ se vraća na svoju planetu, a pilot poslije gleda u zvijezde i misli na njega.',
        ] },
        { title: 'Likovi', items: [
          'Mali princ: dječak s male planete, uporan s pitanjima i ne odustaje dok ne dobije odgovor.',
          'Pilot: pripovjedač, odrastao čovjek koji još pamti kako je to biti dijete.',
          'Ruža: lijepa i osjetljiva, zbog nje se dječak i otisnuo u svijet.',
          'Lisica: uči princa šta znači prijateljstvo i obaveza prema onome koga volimo.',
          'Odrasli s planeta: svaki misli samo na svoj posao i ne vidi ništa oko sebe.',
        ] },
        { title: 'Pitanja za razgovor', ordered: true, items: [
          'Zašto odrasli u pilotovom crtežu vide šešir, a ne zmiju koja je progutala slona?',
          'Šta bi rekao kralju, taštom čovjeku ili poslovnom čovjeku da ih sretneš?',
          'Šta za tebe znači pripitomiti nekoga, i koga si ti pripitomio?',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Tema i ideja', text: [
          'Tema je prijateljstvo i odgovornost prema onima do kojih nam je stalo. Pisac poručuje da odrasli često zaborave ono što je djeci jasno: da je najvažnije ono što se ne može izmjeriti ni izbrojati.',
        ] },
        { type: 'text', title: 'Bilješka o piscu', text: [
          'Antoine de Saint-Exupéry rođen je 1900. u Lyonu u Francuskoj. Bio je pilot i avionom je prevozio poštu preko Afrike i Južne Amerike, pa o pustinji piše iz iskustva. Napisao je i knjige Noćni let i Zemlja ljudi. Nestao je 1944. kad je izvidničkim avionom letio iznad Sredozemnog mora.',
        ] },
        { type: 'quotes', title: 'Komentari', items: [
          ['Amra', 'Moja kćerka je dobila ovu lektiru i pita da li se smije nacrtati ovca u bilježnici. Smije li?', '19. 12. 2026.'],
          ['Školska polica', 'Smije, nacrtajte je. Ispod stavite par rečenica o tome zašto je baš ona važna u priči.', 'odgovor'],
          ['Edin K.', 'Čitao sam je u šestom, a sad je čita sin. Meni je tad bila dosadna, njemu nije. Ne znam šta se promijenilo.', '20. 12. 2026.'],
        ] },
      ],
    },
    {
      slug: 'jezeva-kucica', img: 'reading-jezeva-kucica', name: 'Ježeva kućica', cat: '1–4. razred', meta: '4 min čitanja', by: 'Safeta H.', date: '9. 12. 2026.',
      desc: 'Branko Ćopić o ježu kome je njegova kućica draža od svega.',
      intro: 'Ježeva kućica je jedna od prvih lektira koje djeca čitaju. Priča je kratka, pa kraj namjerno ne otkrivam: bolje je da ga dijete samo dočita. Ovdje je sve što treba za sat ili dva rada.',
      facts: [['Pisac', 'Branko Ćopić'], ['Prvo izdanje', '1949.'], ['Mjesto radnje', 'šuma'], ['Vrijeme radnje', 'jedan dan i noć'], ['Preporuka', '2. ili 3. razred']],
      sections: [
        { title: 'Kratki sadržaj', items: [
          'Ježurka Ježić, čuveni lovac, dobije pismo od lisice Mice, koja ga zove na gozbu. Jež ode, održi zdravicu i lijepo ruča.',
          'Kad padne mrak, lisica ga nagovara da prenoći, ali on žuri svojoj kućici. Radoznala lisica krene za njim, a usput joj se pridruže vuk, medvjed i divlja svinja.',
          'Kad stignu, ugledaju skromnu kućicu i čude se što je Ježurka toliko voli.',
        ] },
        { title: 'Likovi', items: [
          'Ježurka Ježić: jež lovac, glavni lik, ponosan na svoj dom i spreman da ga brani.',
          'Lisica Mica, vuk, medvjed i divlja svinja: ne razumiju zašto mu je skromna kućica tako draga.',
        ] },
        { title: 'Pitanja za razgovor', ordered: true, items: [
          'Kakvu bi kućicu ti sagradio da si jež?',
          'Zašto je dom važan i životinjama i ljudima?',
          'Zašto se životinje čude Ježurkinoj kućici?',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Tema i ideja', text: [
          'Priča govori o domu, slobodi i ljubavi prema onome što je tvoje, i to na način koji razumije i dijete od osam godina. Ideja je da je vlastiti dom, koliko god skroman bio, najdraži i da ga vrijedi braniti.',
        ] },
        { type: 'text', title: 'Bilješka o piscu', text: [
          'Branko Ćopić rođen je 1915. u selu Hašani kraj Bosanske Krupe, a umro je 1984. u Beogradu. Djetinjstvo je proveo u Bosanskoj krajini i to se osjeti u njegovim knjigama. Pisao je za djecu i za odrasle. Najpoznatiji su mu romani Orlovi rano lete i Prolom.',
        ] },
        { type: 'quotes', title: 'Komentari', items: [
          ['Lejla M.', 'Sin je u drugom razredu i traži da mu se čita naglas. Ima li kakav savjet kako da ga navedem da sam čita?', '11. 12. 2026.'],
          ['Školska polica', 'Čitajte naizmjenično, vi jednu stranu, on drugu. Kad se navikne, dopustite mu da sam dovrši kraj.', 'odgovor'],
        ] },
      ],
    },
    {
      slug: 'vlak-u-snijegu', img: 'reading-vlak-u-snijegu', name: 'Vlak u snijegu', cat: '6. razred', meta: '5 min čitanja', by: 'Safeta H.', date: '27. 11. 2026.',
      desc: 'Mato Lovrak o đacima i vlaku koji je stao u snijegu.',
      intro: 'Vlak u snijegu je roman o djeci iz jednog sela i njihovom povratku s izleta. Napisan je prije skoro stotinu godina, a čita se lako. Film iz 1976. mnogi su gledali prije nego što su otvorili knjigu.',
      facts: [['Pisac', 'Mato Lovrak'], ['Napisano', '1931.'], ['Mjesto radnje', 'Veliko Selo (Jabukovac) i grad'], ['Vrijeme radnje', 'zima, tridesete godine 20. stoljeća'], ['Preporuka', '5. ili 6. razred']],
      sections: [
        { title: 'Kratki sadržaj', items: [
          'U Velikom Selu, u zaseoku Jabukovac, žive Ljuban, Draga i Pero, đaci četvrtog razreda. Učitelj svoje đake povede vlakom na izlet u grad, gdje obiđu tiskaru i zoološki vrt.',
          'U gradu se učitelj razboli i ostane u bolnici, pa se djeca sama vraćaju kući.',
          'Na povratku ih zatekne zimsko nevrijeme i vlak stane pred snježnim nanosom. Djeca se uključe i zajedno sa željezničarima oslobode vlak.',
        ] },
        { title: 'Likovi', items: [
          'Ljuban: dječak iz Jabukovca, đak četvrtog razreda.',
          'Draga: djevojčica iz iste škole, također u četvrtom razredu.',
          'Pero: treći đak koji se s njima vraća kući.',
          'Učitelj: vodi đake na izlet i brine se o njima.',
          'Željezničari: odrasli koji na kraju rade rame uz rame s djecom.',
        ] },
        { title: 'Pitanja za razgovor', ordered: true, items: [
          'Šta bi ti uradio da si u vlaku koji stane u snijegu?',
          'Zašto je u romanu važno da djeca rade zajedno?',
          'Koji zadatak si ti nekad završio zajedno s drugovima, a sam ne bi mogao?',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Tema i ideja', text: [
          'Tema je zajedništvo. Ideja romana je da mali ljudi, kad se slože, mogu učiniti nešto veliko. Pjesmu Kad se male ruke slože većina vas zna iz filma, a poruka je ista kao u knjizi.',
        ] },
        { type: 'text', title: 'Bilješka o piscu', text: [
          'Mato Lovrak rođen je 1899. u Velikom Trojstvu kraj Bjelovara, a umro je 1974. u Zagrebu. Po zanimanju je bio učitelj i to se vidi u njegovim knjigama: djeca su uvijek glavni likovi. Napisao je i roman Družba Pere Kvržice.',
        ] },
      ],
    },
    {
      slug: 'hajdi', img: 'reading-hajdi', name: 'Hajdi', cat: '5. razred', meta: '6 min čitanja', by: 'Safeta H.', date: '2. 11. 2026.',
      desc: 'Djevojčica iz planina i njen put do Frankfurta i nazad.',
      intro: 'Hajdi je siroče koje odrasta kod djeda u planinama. Knjiga je malo duža nego ostale lektire za peti razred, ali se čita brzo. Najviše se pamte planine i koze.',
      facts: [['Pisac', 'Johanna Spyri'], ['Prvo izdanje', '1880.'], ['Mjesto radnje', 'švicarske planine i Frankfurt'], ['Vrijeme radnje', '19. stoljeće'], ['Preporuka', '5. razred']],
      sections: [
        { title: 'Kratki sadržaj', items: [
          'Hajdi je siroče i živi kod tetke Dete. Tetka je odvede na planinu kod djeda, kojeg ljudi iz sela zovu Alm-djed i koji živi sam i rijetko silazi u selo.',
          'Hajdi se sprijatelji s kozarom Petrom i s njegovom slijepom bakom. Zavoli planinu i djeda, a djed zavoli nju.',
          'Tetka se vrati i odvede Hajdi u Frankfurt kao družicu Klari, bolesnoj djevojčici koja ne može hodati. Strogoj domaćici gospođici Rottenmeier Hajdi nije po volji, ali Klara i njena baka su dobri prema njoj. U gradu Hajdi počne čeznuti za planinom i razboli se od tuge.',
          'Pošalju je kući. Kasnije dolazi i Klara u posjetu, pa uz planinski zrak i kozje mlijeko poslije nekog vremena prohoda.',
        ] },
        { title: 'Likovi', items: [
          'Hajdi: siroče, vedra i otvorena, svakoga primi onakvog kakav jest.',
          'Alm-djed: povučen starac, uz Hajdi postaje ljubazniji.',
          'Petar: mladi kozar, Hajdin prijatelj iz planina.',
          'Klara: bolesna djevojčica iz Frankfurta, Hajdina drugarica.',
          'Gospođica Rottenmeier: stroga domaćica u Klarinoj kući.',
        ] },
        { title: 'Pitanja za razgovor', ordered: true, items: [
          'Zašto se Hajdi u velikoj kući u Frankfurtu loše osjeća, iako ima sve što joj treba?',
          'Kako se mijenja djed kad Hajdi dođe k njemu?',
          'Gdje je tebi najljepše, i po čemu to znaš?',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Tema i ideja', text: [
          'Tema je ljubav prema zavičaju i prijateljstvo koje spaja ljude različitih života. Ideja knjige je da dobrota djeteta može promijeniti i odrasle koji su se zatvorili u sebe.',
        ] },
        { type: 'text', title: 'Bilješka o piscu', text: [
          'Johanna Spyri rođena je 1827. u Hirzelu u Švicarskoj, a umrla je 1901. u Zürichu. Hajdi je njena najpoznatija knjiga i prevedena je na brojne jezike.',
        ] },
        { type: 'quotes', title: 'Komentari', items: [
          ['Sabina', 'Kćerka kaže da joj je Klara draža od Hajdi. Da li je to normalno za peti razred?', '4. 11. 2026.'],
          ['Školska polica', 'Jeste. Neka to upiše u lektiru, ako može obrazložiti zašto.', 'odgovor'],
          ['Dino', 'U mojoj školi se tražilo da se nacrta kućica na planini. Dva sata smo se mučili s krovom.', '8. 11. 2026.'],
        ] },
      ],
    },
    {
      slug: 'pipi-duga-carapa', img: 'reading-pipi-duga-carapa', name: 'Pipi Duga Čarapa', cat: '1–4. razred', meta: '5 min čitanja', by: 'Safeta H.', date: '14. 9. 2026.',
      desc: 'Astrid Lindgren o djevojčici koja živi sama i radi šta joj padne na pamet.',
      intro: 'Pipi Duga Čarapa je djevojčica koja ima crvene pletenice i konja na verandi. Knjiga se sastoji od zasebnih zgoda, pa se može čitati i odjednom i po poglavlje. Djeca je vole, a roditelji se često nasmiju više od njih.',
      facts: [['Pisac', 'Astrid Lindgren'], ['Prvo izdanje', '1945.'], ['Mjesto radnje', 'mali grad i kuća Villa Villekulla'], ['Vrijeme radnje', 'sredina 20. stoljeća'], ['Preporuka', '3. ili 4. razred']],
      sections: [
        { title: 'Kratki sadržaj', items: [
          'Pipi se useli u staru kuću Villa Villekulla i tamo živi bez odraslih, sa konjem i majmunom, gospodinom Nilssonom. Otac joj je kapetan i trenutno je negdje na moru.',
          'U susjednoj kući žive Tommy i Annika. Njih dvoje se sprijatelje s Pipi i prate je u njenim zgodama.',
          'Pipi je neobično jaka, pa ne treba nikoga da je štiti. Ide u školu i tamo govori što joj padne na pamet, a i u cirkusu i u susretu s lopovima snalazi se bolje od odraslih.',
        ] },
        { title: 'Likovi', items: [
          'Pipi: devetogodišnja djevojčica, vesela i jaka, pravila su joj sporedna.',
          'Tommy i Annika: dvoje komšijske djece, mirniji i pažljiviji.',
          'Gospodin Nilsson: Pipin majmun.',
          'Odrasli iz grada: ne znaju šta će s djevojčicom koja ne sluša.',
        ] },
        { title: 'Pitanja za razgovor', ordered: true, items: [
          'Šta bi ti radio da živiš sam u kući i da niko ne postavlja pravila?',
          'Zašto Tommy i Annika vole Pipi, iako se ona ne ponaša kao oni?',
          'Koja zgoda ti je bila najsmješnija i zašto?',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Tema i ideja', text: [
          'Tema je mašta i sloboda djetinjstva. Pipi se ne uklapa u ono što odrasli očekuju, a priča ne kaže da je to loše. Ideja je da dijete ima pravo na vlastiti način razmišljanja, a prijateljstvo je važnije od pravila.',
        ] },
        { type: 'text', title: 'Bilješka o piscu', text: [
          'Astrid Lindgren rođena je 1907. u Švedskoj, u mjestu Vimmerby, a umrla je 2002. u Stockholmu. Priču o Pipi je prvo pričala svojoj kćerki dok je ova bila bolesna. Napisala je i Emila iz Lönneberge, Karlssona s krova i Braću Lavlje Srce.',
        ] },
        { type: 'quotes', title: 'Komentari', items: [
          ['Merima', 'Moj sin ne voli da čita, ali Pipi je pročitao za tri dana. Šta još da mu damo?', '16. 9. 2026.'],
          ['Školska polica', 'Probajte Emila iz Lönneberge istog pisca. Kratke zgode, isti humor.', 'odgovor'],
          ['Haris O.', 'Mi smo je čitali naglas za laku noć. Žena se smijala više nego klinci.', '20. 9. 2026.'],
          ['Ajla', 'Imamo i film, treba li ga pustiti poslije knjige ili prije?', '2. 10. 2026.'],
        ] },
      ],
    },
    {
      slug: 'robinzon-kruso', img: 'reading-robinzon-kruso', name: 'Robinzon Kruso', cat: '7–9. razred', meta: '6 min čitanja', by: 'Dragan P.', date: '3. 5. 2026.',
      desc: 'Daniel Defoe o čovjeku koji je godinama živio sam na ostrvu.',
      intro: 'Robinzon Kruso je roman o preživljavanju i o tome kako čovjek može sam izaći na kraj sa svakodnevnim poslovima. Knjiga je napisana davno pa se ponegdje razvlači. Meni se najviše sviđaju dijelovi gdje Robinzon sam pravi stvari.',
      facts: [['Pisac', 'Daniel Defoe'], ['Prvo izdanje', '1719.'], ['Mjesto radnje', 'pusto ostrvo u blizini južnoameričke obale'], ['Vrijeme radnje', '17. stoljeće'], ['Preporuka', '7. razred']],
      sections: [
        { title: 'Kratki sadržaj', items: [
          'Robinzon je mladić iz engleskog grada Yorka. Roditelji ga odgovaraju da ne ide na more, ali on ne sluša i otisne se na brod.',
          'Nakon jedne oluje brod potone. Robinzon je jedini koji preživi i dospije na pusto ostrvo.',
          'Sa broda donese što može spasiti. Gradi sklonište, lovi koze, sije ječam i vodi računa o danima. Na ostrvu provede duže od dvadeset godina.',
          'Kasnije mu se pridruži mladić kojeg nazove Petak. Robinzon ga nauči engleski i postanu prijatelji. Na kraju ih spasi engleski brod i Robinzon se vrati u Englesku.',
        ] },
        { title: 'Likovi', items: [
          'Robinzon Kruso: glavni lik i pripovjedač, uporan i snalažljiv.',
          'Petak: mladić s kojim Robinzon dijeli ostrvo u posljednjim godinama.',
          'Robinzonovi roditelji: spominju se na početku, savjetuju mu da ostane kod kuće.',
        ] },
        { title: 'Pitanja za razgovor', ordered: true, items: [
          'Koje tri stvari bi ti prve spasio s broda i zašto baš njih?',
          'Zašto Robinzon vodi račun o danima i zapisuje šta radi?',
          'Kako se Robinzon mijenja od mladića koji ne sluša do čovjeka koji je preživio sam?',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Tema i ideja', text: [
          'Tema je samoća i snalažljivost. Ideja romana je da čovjek, kad mora, nauči više nego što je mislio da može, i da mu u tome pomažu rad i red. Druga važna tema je prijateljstvo s onim koji je drugačiji.',
        ] },
        { type: 'text', title: 'Bilješka o piscu', text: [
          'Daniel Defoe rođen je oko 1660. u Londonu, a umro je 1731. Prije nego što je počeo pisati romane bavio se trgovinom i novinarstvom. Robinzon Kruso je njegova najpoznatija knjiga, a objavio ju je kad mu je bilo oko šezdeset godina.',
        ] },
        { type: 'quotes', title: 'Komentari', items: [
          ['Nermin', 'Imam verziju za djecu od tri stotine stranica i punu verziju. Koju da čita sedmaš?', '5. 5. 2026.'],
          ['Školska polica', 'Skraćena je sasvim dovoljna. Puno izdanje ostavite za ljeto, ako ga zainteresuje.', 'odgovor'],
        ] },
      ],
    },
    {
      slug: 'pinokio', img: 'reading-pinokio', name: 'Pinokio', cat: '5. razred', meta: '6 min čitanja', by: 'Safeta H.', date: '19. 3. 2026.',
      desc: 'Carlo Collodi o drvenoj lutki koja želi postati dječak.',
      intro: 'Pinokio je drvena lutka koju Gepeto izreže iz komada drveta. Knjiga ima mnogo zgoda, ali su sve povezane istom željom: lutka hoće biti pravo dijete. Zgodno je čitati je naglas, po jedno poglavlje.',
      facts: [['Pisac', 'Carlo Collodi'], ['Prvo izdanje', '1883.'], ['Mjesto radnje', 'Italija'], ['Vrijeme radnje', '19. stoljeće'], ['Preporuka', '4. ili 5. razred']],
      sections: [
        { title: 'Kratki sadržaj', items: [
          'Stolar Gepeto od komada drveta napravi lutku i nazove je Pinokio. Lutka odmah počne govoriti, trčati i praviti nestašluke.',
          'Pinokio ne sluša ni Gepeta ni cvrčka koji govori. Umjesto da ide u školu, proda bukvar da bi kupio kartu za lutkarsko pozorište. Svaki put kad slaže, nos mu naraste.',
          'Prevare ga lisica i mačak, a Vila s plavom kosom mu više puta oprosti. Dospije u Zemlju igračaka gdje mu izrastu magareće uši.',
          'Na kraju ga proguta ogromna riba i u njenom trbuhu nađe Gepeta. Zajedno se spase. Pinokio počne raditi i brinuti se o Gepetu, pa se pretvori u pravog dječaka.',
        ] },
        { title: 'Likovi', items: [
          'Pinokio: drvena lutka, nestašan i radoznao, ali dobar u dnu srca.',
          'Gepeto: siromašni stolar koji voli Pinokija kao sina.',
          'Cvrčak koji govori: savjetuje Pinokija, a Pinokio ga ne sluša.',
          'Lisica i mačak: varalice koje iskorištavaju Pinokijevu lakovjernost.',
          'Vila s plavom kosom: pomaže Pinokiju kad zaluta.',
        ] },
        { title: 'Pitanja za razgovor', ordered: true, items: [
          'Zašto Pinokiju naraste nos kad slaže, i šta to znači?',
          'Šta bi ti uradio da te neko nagovara da ne ideš u školu?',
          'Šta Pinokio nauči, pa na kraju postane pravi dječak?',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Tema i ideja', text: [
          'Tema je odrastanje. Ideja knjige je da dijete uči iz grešaka i da se pravim čovjekom postaje tek kad se brine o drugima, a ne kad se samo igra.',
        ] },
        { type: 'text', title: 'Bilješka o piscu', text: [
          'Collodi je pseudonim, pravo ime pisca bilo je Carlo Lorenzini. Rođen je 1826. u Firenci, a umro je 1890. Bio je novinar. Pinokijeve zgode objavljivao je u dječjem časopisu, a kao knjiga su izašle 1883.',
        ] },
      ],
    },
    {
      slug: 'ruzno-pace', img: 'reading-ruzno-pace', name: 'Ružno pače', cat: '1–4. razred', meta: '3 min čitanja', by: 'Safeta H.', date: '6. 11. 2025.',
      desc: 'Andersenova bajka o pačetu koje nije bilo kao ostala.',
      intro: 'Ružno pače je najkraća lektira na ovoj stranici i čita se za desetak minuta. Preporučujem da je učenici prvo čuju, a tek onda napišu svojim riječima.',
      facts: [['Pisac', 'Hans Christian Andersen'], ['Prvo izdanje', '1843.'], ['Mjesto radnje', 'seosko imanje, jezero i močvara'], ['Vrijeme radnje', 'od ljeta do proljeća'], ['Preporuka', '2. razred']],
      sections: [
        { title: 'Kratki sadržaj', items: [
          'Patka na seoskom imanju izleže jaja. Iz posljednjeg, najvećeg jaja izađe pače koje je sivo i veće od ostalih. Ostali ga ismijavaju zbog izgleda.',
          'Pače ode u svijet. Zimi pati od hladnoće i gladi i dugo je sam.',
          'U proljeće ugleda na jezeru labudove i ne smije im prići. Pogleda u vodu i vidi da je i ono labud.',
        ] },
        { title: 'Likovi', items: [
          'Ružno pače: glavni lik, tužno i uporno.',
          'Patka majka: jedina koja se nekad zauzme za njega.',
          'Ostale patke i kokoši: rugaju se pačetu.',
          'Labudovi: primaju ga među sebe.',
        ] },
        { title: 'Pitanja za razgovor', ordered: true, items: [
          'Zašto se ostali rugaju pačetu, iako ne znaju ništa o njemu?',
          'Jesi li ikad bio nov u društvu i kako si se osjećao?',
          'Šta bi poručio pačetu na početku, a šta na kraju priče?',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Tema i ideja', text: [
          'Tema je biti drugačiji i biti prihvaćen. Ideja bajke je da se ne sudi po izgledu i da svako ima mjesto na kojem pripada.',
        ] },
        { type: 'text', title: 'Bilješka o piscu', text: [
          'Hans Christian Andersen rođen je 1805. u Odenseu u Danskoj, a umro je 1875. u Kopenhagenu. Rastao je u siromaštvu, a postao je jedan od najčitanijih pisaca bajki. Napisao je i Malu sirenu, Carevo novo ruho i Djevojčicu sa šibicama.',
        ] },
      ],
    },
    {
      slug: 'tom-sojer', img: 'reading-tom-sojer', name: 'Doživljaji Toma Sojera', cat: '6. razred', meta: '6 min čitanja', by: 'Safeta H.', date: '21. 9. 2025.',
      desc: 'Mark Twain o dječaku s obale Mississippija.',
      intro: 'Tom Sojer je nestašan dječak koji ne voli školu, ali voli avanturu. Roman je dug, pa učenicima preporučujem da ga počnu čitati na vrijeme, a ne večer prije časa. Zgode su kratke i čita se po poglavlje.',
      facts: [['Pisac', 'Mark Twain'], ['Prvo izdanje', '1876.'], ['Mjesto radnje', 'gradić St. Petersburg na obali Mississippija'], ['Vrijeme radnje', 'sredina 19. stoljeća'], ['Preporuka', '6. razred']],
      sections: [
        { title: 'Kratki sadržaj', items: [
          'Tom živi kod tetke Polly, zajedno sa bratom Sidom. Stalno bježi iz škole i smišlja igre, a tetka ga kažnjava.',
          'Jednom mora okrečiti dugu ogradu. Tom to pretvori u igru, pa mu drugi dječaci daju sitnice samo da smiju okrečiti koju dasku umjesto njega.',
          'Sprijatelji se s Hakom Finnom, dječakom koji nema dom, i zaljubi se u Becky Thatcher. Zajedno sa prijateljem Joeom Harperom odlaze na ostrvo na rijeci i igraju gusare. U gradu ih smatraju utopljenima, a oni se pojave u crkvi na vlastitoj sahrani.',
          'Poslije toga se Tom i Becky izgube u velikoj pećini i Tom pronađe izlaz. Na kraju Tom i Huck u pećini nađu zlato.',
        ] },
        { title: 'Likovi', items: [
          'Tom Sojer: dječak, vođa društva, domišljat i nestašan.',
          'Huckleberry Finn (Hak): Tomov najbolji drug, slobodan i bez kuće.',
          'Tetka Polly: stroga, ali brižna, stara se o Tomu i Sidu.',
          'Becky Thatcher: djevojčica koja se Tomu sviđa.',
          'Sid: Tomov mlađi brat, pedantan i voli da dostavlja.',
        ] },
        { title: 'Pitanja za razgovor', ordered: true, items: [
          'Zašto drugi dječaci plaćaju Tomu da im dozvoli da okreče ogradu?',
          'Šta bi ti uradio da te svi smatraju nestalim, pa se pojaviš na vlastitoj sahrani?',
          'Po čemu se Tom i Huck razlikuju, a opet su prijatelji?',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Tema i ideja', text: [
          'Tema je odrastanje i prijateljstvo. Pisac se dobrodušno smije Tomovim nestašlucima, ali pokazuje da se kroz igru uči hrabrost i odgovornost. Ideja je da djetinjstvo ima svoju slobodu koju kasnije pamtimo.',
        ] },
        { type: 'text', title: 'Bilješka o piscu', text: [
          'Mark Twain je pseudonim, pravo ime pisca bilo je Samuel Clemens. Rođen je 1835. u saveznoj državi Missouri, a umro je 1910. Odrastao je u gradiću na Mississippiju, koji je poslužio kao uzor za Tomov St. Petersburg. Napisao je i nastavak Doživljaji Huckleberryja Finna.',
        ] },
        { type: 'quotes', title: 'Komentari', items: [
          ['Mirza', 'Ja sam iz cijele knjige pamtio samo ogradu. Je li to isto i vama?', '23. 9. 2025.'],
          ['Školska polica', 'Kod većine je tako. Pročitajte i dio o pećini, tamo se knjiga zaista pokrene.', 'odgovor'],
        ] },
      ],
    },
    {
      slug: 'orlovi-rano-lete', img: 'reading-orlovi-rano-lete', name: 'Orlovi rano lete', cat: '7–9. razred', meta: '5 min čitanja', by: 'Dragan P.', date: '12. 2. 2025.',
      desc: 'Branko Ćopić o dječacima jednog malog grada u Bosanskoj krajini.',
      intro: 'Orlovi rano lete je roman o dječacima iz malog grada u Bosanskoj krajini. Počinje kao priča o dječačkim igrama, a mijenja se kad dječaci moraju brzo odrasti. Pišem samo glavne crte, jer roman ima mnogo likova i epizoda.',
      facts: [['Pisac', 'Branko Ćopić'], ['Prvo izdanje', '1957.'], ['Mjesto radnje', 'mali grad u Bosanskoj krajini'], ['Vrijeme radnje', '1941. godina'], ['Preporuka', '7. razred']],
      sections: [
        { title: 'Kratki sadržaj', items: [
          'Dječaci iz malog grada provode vrijeme u igri, lutanju i nestašlucima. Među njima ima onih koji vode i onih koji slijede, a svaki ima svoj karakter.',
          'Dolazi 1941. godina i rat mijenja grad. Odrasli postaju zabrinuti, a dječaci osjećaju da više nije sve samo igra.',
          'Oni se uključuju u ono što se događa oko njih i brzo odrastaju. Naslov to kaže: orlovi lete rano, a djetinjstvo traje kraće nego što bi trebalo.',
        ] },
        { title: 'Likovi', items: [
          'Dječaci iz družine: glavni likovi, svaki sa svojim nadimkom i svojom osobinom.',
          'Odrasli iz grada: roditelji i komšije koji se pripremaju za teška vremena.',
        ] },
        { title: 'Pitanja za razgovor', ordered: true, items: [
          'Šta se u dječjoj igri promijeni kad počne rat?',
          'Zašto se dječaci u romanu žure da budu odrasli?',
          'Šta si ti čuo od starijih u porodici o tom vremenu?',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Tema i ideja', text: [
          'Tema je odrastanje u teškom vremenu, a uz nju prijateljstvo i hrabrost. Ćopić pokazuje da rat dječacima brzo oduzima djetinjstvo, a o tome se mora govoriti.',
        ] },
        { type: 'text', title: 'Bilješka o piscu', text: [
          'Branko Ćopić je rođen 1915. u selu Hašani kraj Bosanske Krupe, a umro je 1984. u Beogradu. O Bosanskoj krajini piše kao neko ko je tamo odrastao i poznaje ljude. Napisao je i roman Prolom i priče o Nikoletini Bursaću.',
        ] },
      ],
    },
    {
      slug: 'alisa-u-zemlji-cuda', img: 'reading-alisa-u-zemlji-cuda', name: 'Alisa u zemlji čuda', cat: '5. razred', meta: '5 min čitanja', by: 'Safeta H.', date: '4. 10. 2024.',
      desc: 'Lewis Carroll o djevojčici koja pada u zečju rupu.',
      intro: 'Alisa u zemlji čuda je priča u kojoj ništa nije kako bi trebalo biti. Najbolje je čitati je polako i uživati u neobičnim rečenicama. Ne tražite ovdje mnogo logike: pisac je namjerno ne ostavlja.',
      facts: [['Pisac', 'Lewis Carroll'], ['Prvo izdanje', '1865.'], ['Mjesto radnje', 'obala rijeke u Engleskoj i podzemni svijet iz sna'], ['Vrijeme radnje', '19. stoljeće'], ['Preporuka', '5. razred']],
      sections: [
        { title: 'Kratki sadržaj', items: [
          'Alisa sjedi sa sestrom na obali i dosađuje se. Ugleda bijelog zeca u prsluku koji gleda na sat i žuri. Potrči za njim i propadne u zečju rupu.',
          'U podzemnom svijetu nađe bočicu i kolač zbog kojih se smanjuje i raste. Nikako ne uspije doći u pravu veličinu da prođe kroz malena vrata.',
          'Sretne Češirsku mačku koja se smiješi i nestaje, te Ludog šeširdžiju i Martovskog zeca koji piju čaj i kojima je vrijeme stalo.',
          'Na kraju je Kraljica srca vodi na igru kroketa, a poslije i na suđenje. Alisa naraste i kaže da su svi oni samo špil karata. Probudi se kraj sestre i shvati da je sve bio san.',
        ] },
        { title: 'Likovi', items: [
          'Alisa: znatiželjna djevojčica koja traži smisao u svemu što vidi.',
          'Bijeli zec: stalno kasni i žuri.',
          'Češirska mačka: smiješi se i govori zagonetno.',
          'Ludi šeširdžija: prijatelj Martovskog zeca, na vječitoj čajanci.',
          'Kraljica srca: ljuta kraljica koja svima naređuje.',
        ] },
        { title: 'Pitanja za razgovor', ordered: true, items: [
          'Koji lik ti je bio najčudniji i zašto?',
          'Šta je u snu moguće, a u stvarnosti nije?',
          'Zašto Alisa stalno mijenja veličinu i kako se zbog toga osjeća?',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Tema i ideja', text: [
          'Tema je mašta i način na koji dijete gleda svijet odraslih. Ideja knjige je da odrasli često govore nešto što nema smisla, a od djece se traži da se tome prilagode.',
        ] },
        { type: 'text', title: 'Bilješka o piscu', text: [
          'Lewis Carroll je pseudonim, pravo ime pisca bilo je Charles Dodgson. Rođen je 1832, a umro 1898. Predavao je matematiku na univerzitetu u Oxfordu. Priču je prvi put ispričao djevojčicama na izletu čamcem, a kao knjiga je izašla 1865. Napisao je i nastavak Alisa s onu stranu ogledala.',
        ] },
      ],
    },
    {
      slug: 'hlapic', img: 'reading-hlapic', name: 'Čudnovate zgode šegrta Hlapića', cat: '1–4. razred', meta: '5 min čitanja', by: 'Safeta H.', date: '15. 4. 2023.',
      desc: 'Ivana Brlić-Mažuranić o malom šegrtu koji kreće u svijet.',
      intro: 'Hlapić je šegrt, dječak koji kod postolara uči zanat, a u ovoj knjizi mu nije nimalo lako. Knjiga ima više zgoda, pa je zgodna za čitanje u etapama.',
      facts: [['Pisac', 'Ivana Brlić-Mažuranić'], ['Prvo izdanje', '1913.'], ['Mjesto radnje', 'majstorova radionica i putevi kojima Hlapić luta'], ['Vrijeme radnje', 'početak 20. stoljeća'], ['Preporuka', '4. razred']],
      sections: [
        { title: 'Kratki sadržaj', items: [
          'Hlapić je šegrt kod majstora Mrkonje. Majstor je strog i Hlapić ima težak život u njegovoj radionici.',
          'Odluči poći u svijet. Na putu doživi mnogo zgoda i u svakoj mu najviše vrijedi dobro srce.',
          'Ne prepričavam sve zgode, da vam ne pokvarim čitanje. Kako se završava, neću reći.',
        ] },
        { title: 'Likovi', items: [
          'Hlapić: mali šegrt, hrabar i dobar.',
          'Majstor Mrkonja: strogi postolar kod kojeg Hlapić radi.',
          'Ljudi i životinje s puta: svaki donosi novu zgodu.',
        ] },
        { title: 'Pitanja za razgovor', ordered: true, items: [
          'Zašto Hlapić odlučuje da napusti majstora?',
          'Šta misliš da je njegova najveća vrlina?',
          'Kojoj od zgoda bi se ti najradije vratio?',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Tema i ideja', text: [
          'Tema je dobrota i hrabrost malog čovjeka. Ideja knjige je da se i dijete bez ičega može snaći ako je pošteno i ako ne gubi srce.',
        ] },
        { type: 'text', title: 'Bilješka o piscu', text: [
          'Ivana Brlić-Mažuranić rođena je 1874. u Ogulinu, a umrla je 1938. u Zagrebu. Unuka je pjesnika i hrvatskog bana Ivana Mažuranića. Najpoznatija joj je zbirka bajki Priče iz davnine, objavljena 1916.',
        ] },
      ],
    },
  ],
  about: { title: 'O portalu', text: [
    'Školska polica je stranica sa sažecima školskih lektira za osnovnu školu. Vodi je učiteljica razredne nastave u penziji. Sve je napisano svojim riječima, bez prepisivanja iz čitanki.',
    'Počela sam ovo pisati prije nekoliko godina za djecu iz komšiluka u Zenici, koja su mi dolazila s bilježnicama dan prije časa. Ono što sam im pričala, sad stavljam ovdje.',
    'Uz svaku lektiru nalaze se kratki sadržaj, likovi, tema, mjesto i vrijeme radnje, nekoliko riječi o piscu i tri pitanja za razgovor. Ne zamjenjuje čitanje knjige.',
    'Ako u nekom tekstu nađete grešku, napišite to u komentaru ispod njega. Popravim čim stignem.',
  ] },
  footer: '© 2023–2026 Školska polica. Tekstovi su autorski i molim da se ne prepisuju u cijelosti.',
  pages: [
    { slug: 'kako-pisati-lektiru', title: 'Kako pisati lektiru', blocks: [
      { type: 'text', title: 'Prije nego počneš pisati', text: [
        'Najvažnije je da si knjigu zaista pročitao. Sažetak sa stranice može poslužiti da provjeriš jesi li sve shvatio, ali ga ne treba prepisivati. Učitelj odmah primijeti kad djeca pišu tuđim riječima.',
        'Za svaku knjigu pripremi bilježnicu za lektiru. U nju upisuj pisca, naslov, likove i kratak sadržaj. Dvije do tri stranice su sasvim dovoljne.',
      ] },
      { type: 'steps', title: 'Redoslijed rada', items: [
        ['Čitanje', 'Pročitaj knjigu cijelu. Ako je duga, čitaj po poglavlje i svaki put zapiši dvije rečenice.'],
        ['Likovi', 'Napiši imena likova i za svakog jednu rečenicu o tome kakav je.'],
        ['Sadržaj', 'Prepričaj radnju svojim riječima, redom kojim se događala.'],
        ['Tema i ideja', 'Odgovori na pitanje o čemu je knjiga i šta je pisac htio reći.'],
        ['Mjesto i vrijeme', 'Zapiši gdje i kad se radnja odvija.'],
      ] },
      { type: 'faq', title: 'Najčešća pitanja', items: [
        ['Koliko dugo treba da bude sadržaj?', 'U nižim razredima dovoljno je desetak rečenica, a u višim jedna do dvije stranice.'],
        ['Smije li se crtati?', 'Smije, ako učitelj ne kaže drugačije. Crtež treba da pokazuje nešto iz knjige.'],
        ['Šta ako ne stignem pročitati cijelu knjigu?', 'Pročitaj ono što možeš i reci to učitelju. Bolje je ispričati dio koji znaš nego prepričavati ono što nisi pročitao.'],
      ] },
    ] },
    { slug: 'o-portalu', title: 'O portalu i autorima', blocks: [
      { type: 'text', title: 'Ko piše ovu stranicu', text: [
        'Većinu tekstova piše Safeta H., učiteljica razredne nastave u penziji. Poneki tekst za više razrede napisao je njen bivši kolega Dragan P., nastavnik bosanskog jezika i književnosti.',
        'Stranica nema reklame i ne traži prijavu. Vodi se u slobodno vrijeme, pa se nove lektire dodaju kad stignemo.',
      ] },
      { type: 'text', title: 'Ispravke i prijedlozi', text: [
        'Ako vaš razred čita lektiru koje ovdje nema, napišite naslov u komentaru ispod bilo kojeg teksta. Prvo dodajemo ono što traži najviše djece.',
      ] },
    ] },
  ],
  catText: {
    '1–4. razred': 'Kratke priče i bajke za prvu polovinu osnovne škole. Čitaju se naglas, a odgovori na pitanja mogu biti i usmeni.',
    '5. razred': 'Duže knjige, sa više likova i zgoda. Savjetujem da se čitaju po poglavlje, a ne odjednom.',
    '6. razred': 'Romani koji traže malo više strpljenja. Za svaki je dovoljno pet do šest popodneva čitanja.',
    '7–9. razred': 'Knjige za starije učenike, gdje se od odgovora očekuje i vlastito mišljenje.',
  },
  home: [
    { type: 'text', title: 'Kako koristiti stranicu', text: [
      'Izaberite razred u izborniku ili upišite naslov u pretragu. Svaki sažetak ima isti raspored, pa se brzo snađete.',
      'Sažeci ne zamjenjuju knjigu, služe da se prisjetite pročitanog.',
    ] },
  ],
}
