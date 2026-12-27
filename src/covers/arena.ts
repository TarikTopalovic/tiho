import { newsItems, worldItems } from './arena-world'
import type { Cover } from '.'

export const arena: Cover = {
  id: 'arena', path: 'sport', title: 'Arena 387 – sport iz BiH i svijeta', icon: '⚽', brand: 'Arena 387', tagline: 'Sport iz BiH i svijeta',
  cats: ['Vijesti', 'Historija', 'Igrači', 'Pravila', 'Za djecu', 'Evropske lige', 'NBA', 'NHL', 'Zimski sportovi', 'Ljetni sportovi'], unit: ['članak', 'članka', 'članaka'],
  kicker: 'Najnovije', hero: 'Zmajevi idu u baraž za Ligu A', heroSlug: 'zmajevi-baraz-liga-a', cta: 'Pročitaj članak',
  heroText: 'Drugo mjesto u grupi Lige nacija i baraž za elitu. Sve vijesti sedmice na jednom mjestu.',
  section: 'Najnoviji članci', search: 'Traži članak, igrača ili klub…',
  items: [
    ...newsItems,
    ...worldItems,
    {
      slug: 'zmajevi-2026', img: 'football-qatar', name: 'Zmajevi na Svjetskom prvenstvu 2026.', cat: 'Historija', meta: '7 min čitanja', by: 'Emir H.', date: '17. 12. 2026.',
      desc: 'Od penala protiv Walesa i Italije do prve nokaut utakmice.',
      intro: 'Dvanaest godina poslije Brazila reprezentacija je opet bila na Svjetskom prvenstvu, ovaj put u Kanadi i SAD-u. Do tamo se išlo težim putem, preko dva baraža i dvije serije penala, pa smo ovaj tekst odgađali dok se emocije malo ne slegnu. Nisu se baš slegle.',
      facts: [['Selektor', 'Sergej Barbarez'], ['Kvalifikacije', '2. u grupi H'], ['Grupa na turniru', 'B'], ['Kraj', '1/16 finala']],
      sections: [
        { title: 'Kako se stiglo do turnira', items: [
          'U kvalifikacijskoj grupi H bili smo s Austrijom, Rumunijom, Kiprom i San Marinom. Austrija je uzela prvo mjesto i direktan plasman, a mi smo kao drugi otišli u baraž.',
          'Polufinale baraža igrano je 26. marta 2026. u Cardiffu. Wales je poveo u 51. minuti, Edin Džeko je izjednačio u 86., devet dana poslije svog 40. rođendana. Poslije produžetaka bilo je 1:1, a penale smo dobili 4:2.',
          'U finalu baraža, 31. marta na Bilinom polju, čekala nas je Italija. Kean je zabio već u 15. minuti, Haris Tabaković je izjednačio u 79. i opet se sve riješilo s bijele tačke, ovaj put 4:1.',
          'Penale protiv Italije pogodili su Tahirović, Tabaković, Alajbegović i Bajraktarević. Na tribinama je, prema zvaničnom izvještaju, bilo 9.500 ljudi, a ispred ekrana vjerovatno cijela država.',
        ] },
        { title: 'Grupna faza', items: [
          '12. juna u Torontu: Kanada – BiH 1:1. Jovo Lukić je u 21. minuti glavom zabio poslije kornera, a Cyle Larin je izjednačio u 78. Bod koji se na kraju pokazao zlatnim.',
          '18. juna u Inglewoodu: Švicarska – BiH 4:1. Utakmica je dugo bila otvorena, pa se u posljednjih dvadesetak minuta sve raspalo. Jedini gol za nas dao je Ermin Mahmić u sudijskoj nadoknadi.',
          '24. juna u Seattleu: BiH – Katar 3:1. Zabili su Kerim Alajbegović i Mahmić, a jedan gol bio je autogol katarskog golmana. Na stadionu je bilo 66.925 gledalaca.',
          'Sa četiri boda završili smo treći u grupi i prošli dalje kao jedna od osam najboljih trećeplasiranih ekipa. Reprezentacija BiH nikad ranije nije igrala nokaut fazu velikog takmičenja.',
        ] },
      ],
      blocks: [
        { type: 'table', title: 'Sve četiri utakmice na turniru', head: ['Utakmica', 'Grad', 'Datum', 'Rezultat'], rows: [
          ['Kanada – BiH', 'Toronto', '12. 6.', '1:1'], ['Švicarska – BiH', 'Inglewood', '18. 6.', '4:1'], ['BiH – Katar', 'Seattle', '24. 6.', '3:1'], ['SAD – BiH', 'Santa Clara', '1. 7.', '2:0'],
        ], note: 'Datumi su po lokalnom vremenu domaćina. Kod nas je većina utakmica počinjala kasno uveče ili poslije ponoći.' },
        { type: 'text', title: 'Utakmica koju nismo dobili, a pamtimo je', text: [
          'U šesnaestini finala domaćin SAD bio je bolji sa 2:0 i tu se priča završila. Ne bismo se pravili pametni: protivnik je bio brži na krilima, a mi smo već u drugom poluvremenu izgledali potrošeno. Četiri utakmice u dvadeset dana, uz duga putovanja s jedne obale na drugu, ostave trag.',
          'Ipak, razlika u odnosu na 2014. je velika. Tada smo bili sretni što smo tu, a ovog ljeta se poslije poraza od Švicarske po grupama na telefonima računalo koliko nam bodova treba. To je druga vrsta očekivanja i mislimo da je zdrava.',
          'Posebna priča je mlada generacija. Alajbegović je s 18 godina i 276 dana postao jedan od najmlađih strijelaca u historiji svjetskih prvenstava, a u avgustu je potpisao za Juventus. Ako ga povrede zaobiđu, o njemu ćemo pisati još dugo.',
        ] },
        { type: 'quotes', title: 'Gdje ste gledali? Javili ste nam', items: [
          ['Nermin K.', 'Penale protiv Italije nisam gledao. Stajao sam u hodniku i slušao komšije. Četiri puta su vikali i znao sam.', 'Zenica'],
          ['Lejla M.', 'Budila sam sina od devet godina za Katar. Zaspao je na poluvremenu, ali u školi priča da je gledao sve.', 'Tuzla'],
          ['Zlatko P.', 'Gledali smo Kanadu na platnu ispred mjesne zajednice. Donijeli smo stolice od kuće kao nekad.', 'okolina Mostara'],
        ] },
        { type: 'gallery', title: 'Slike s puta', items: [
          ['football-huddle', 'Dogovor u krugu pred utakmicu u Zenici, novembar 2026.'],
          ['football-bilinopano', 'Bilino polje, gdje je pala Italija (snimak s ranije ligaške utakmice)'],
          ['football-barbarez', 'Selektor Sergej Barbarez'],
        ] },
      ],
      tip: 'Ako želite djetetu objasniti šta je ovo ljeto značilo, pustite mu snimak posljednjeg penala protiv Italije, pa snimak slavlja poslije. Riječi poslije toga gotovo i ne trebaju.',
    },
    {
      slug: 'sergej-barbarez', img: 'football-barbarez', name: 'Sergej Barbarez: od Veleža do klupe Zmajeva', cat: 'Igrači', meta: '6 min čitanja', by: 'Dino K.', date: '8. 12. 2026.',
      desc: 'Strijelac Bundeslige koji je kao selektor vratio BiH na Mundijal.',
      intro: 'Kad je u aprilu 2024. imenovan za selektora, dio navijača je dizao obrve: ime veliko, ali trenerskog iskustva malo. Dvije godine kasnije reprezentacija je igrala nokaut fazu Svjetskog prvenstva. Barbarezova priča je dobra i bez tog raspleta, jer do velikog fudbala nije došao pravom linijom.',
      facts: [['Rođen', '17. 9. 1971.'], ['Mjesto', 'Mostar'], ['Za BiH', '47 nastupa, 17 golova'], ['Selektor od', 'aprila 2024.']],
      sections: [
        { title: 'Atletika, pa Velež', items: [
          'Kao dječak više je volio atletiku, a disciplina mu je bila 400 metara. Onima koji su ga kasnije gledali kako trči do devedesete minute to vjerovatno nije iznenađenje.',
          'U omladinsku školu Veleža ušao je 1984. godine, a kao devetnaestogodišnjak stigao je do prvog tima.',
          'Otišao je u Njemačku kod ujaka, na posjetu koja je trebala trajati kratko. Ujak mu je dogovorio probu u Hannoveru 96, trener je bio zadovoljan i Barbarez je ostao.',
        ] },
        { title: 'Njemačka, klub po klub', items: [
          'Hannover 96, pa od 1993. Union Berlin, gdje je dobio minutažu koja mu je trebala.',
          'Hansa Rostock i Borussia Dortmund bile su stepenice prema Bundesligi u kojoj se o njemu počelo ozbiljno govoriti.',
          'U Hamburger SV prešao je 2000. godine. Već u prvoj sezoni dao je 22 gola i s Ebbeom Sandom podijelio titulu najboljeg strijelca lige. Za klub je upisao 65 golova u 174 bundesligaške utakmice i navijači HSV-a ga ubrajaju među svoje najdraže.',
          'Karijeru je završio u Bayer Leverkusenu 2008. godine.',
        ] },
        { title: 'U dresu reprezentacije', items: [
          'Debitovao je 1998. i igrao do 2006. godine, a od 2004. nosio je kapitensku traku.',
          'Pripada generaciji koja je dva puta bila blizu velikog takmičenja, ali ga nije dočekala kao igrač.',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Kakav je selektor', text: [
          'Gledajući utakmice iz 2025. i 2026, tri stvari nam upadaju u oči. Prva je da se ne boji mladih: Alajbegović je debitovao u septembru 2025. protiv San Marina i odmah zabio, a pola godine kasnije pucao je penal u finalu baraža. Druga je da ekipa ne odustaje kad primi gol. Izjednačenja protiv Walesa i Italije nisu došla slučajno.',
          'Treća stvar je mirnoća. U intervjuima rijetko obećava i ne traži izgovore. Nismo se uvijek slagali s njegovim izmjenama, posebno protiv Švicarske kad je sredina terena potpuno stala, ali rezultat mu daje pravo na povjerenje.',
          'Ostaje ono što još niko nije uradio: plasman na Evropsko prvenstvo. BiH je jedna od rijetkih reprezentacija koje su dva puta igrale na Mundijalu, a nijednom na Euru. To je sljedeći ispit.',
        ] },
        { type: 'facts', title: 'Barbarez u brojkama', rows: [
          ['Golovi za HSV u Bundesligi', '65'], ['Najbolja sezona (2000/01)', '22 gola'], ['Godine s kapitenskom trakom', '2004–2006'], ['Zadnji klub', 'Bayer Leverkusen'],
        ] },
        { type: 'faq', title: 'Pitali ste o selektoru', items: [
          ['Je li Barbarez prije BiH vodio neki veliki klub?', 'Nije. Reprezentacija mu je prvi veliki trenerski posao, zato je imenovanje i izazvalo toliko rasprave.'],
          ['Gdje je igrao na terenu?', 'Najčešće kao drugi napadač, ali i iza špica ili na lijevom krilu. Imao je dobar udarac i bio opasan u skoku.'],
          ['Je li još neki selektor BiH vodio ekipu na Mundijalu?', 'Jeste, Safet Sušić 2014. u Brazilu. Barbarez je drugi.'],
        ] },
        { type: 'quotes', title: 'Čitaoci o Barbarezu', items: [
          ['Edin F.', 'Živio sam u Hamburgu kad je igrao. Djeca su nosila njegov broj, i ona koja nisu znala gdje je Bosna. Poslije bi me na poslu pitali za Mostar, pa sam im crtao kartu na salveti.', 'Hamburg'],
          ['Suada R.', 'Nisam vjerovala u njega kao selektora i to sam glasno govorila. Povlačim, ali samo pola, zbog one izmjene protiv Švicarske.', 'Mostar'],
          ['Kemal B.', 'Najviše mi se sviđa što poslije poraza ne traži krivca među igračima. To se vidi i na njima.', 'Kakanj'],
        ] },
      ],
      tip: 'Barbarezov put je dobar odgovor djetetu koje misli da je sve propalo ako ga sa četrnaest ne pozovu u veliku školu fudbala. Ljudi sazrijevaju različitom brzinom.',
    },
{
      slug: 'zmajevi-2014', img: 'zmajevi', name: 'Zmajevi u Brazilu: Svjetsko prvenstvo 2014.', cat: 'Historija', meta: '6 min čitanja', by: 'Redakcija', date: '3. 12. 2026.',
      desc: 'Prvi nastup reprezentacije BiH na velikom takmičenju.',
      intro: 'Reprezentacija Bosne i Hercegovine prvi put je zaigrala na Svjetskom prvenstvu 2014. u Brazilu. Do tada su kvalifikacije za velika takmičenja bile priča o „zamalo”: 2003. nam je falio gol protiv Danske, a 2009. i 2011. zaustavio nas je Portugal u baražu.',
      facts: [['Godina', '2014.'], ['Domaćin', 'Brazil'], ['Selektor', 'Safet Sušić'], ['Kapiten na turniru', 'Emir Spahić']],
      sections: [
        { title: 'Put do Brazila', items: [
          'Žrijeb nas je stavio u grupu G s Grčkom, Slovačkom, Litvanijom, Latvijom i Lihtenštajnom. Na papiru su Grci bili glavni protivnik i tako je i bilo.',
          'Od avgusta 2012. do avgusta 2013. reprezentacija je imala niz od devet utakmica bez poraza i popela se na 13. mjesto FIFA rang-liste, najviše do tada.',
          'Protiv Lihtenštajna u septembru 2012. pobijedili smo 8:1, a Edin Džeko je s tri gola postao najbolji strijelac u historiji reprezentacije.',
          'Plasman je potvrđen 15. oktobra 2013. pobjedom protiv Litvanije. Grčku smo ostavili iza sebe zahvaljujući boljoj gol-razlici.',
          'Džeko je u kvalifikacijama postigao deset golova. Uz njega su najviše nosili Vedad Ibišević, Miralem Pjanić, Zvjezdan Misimović i golman Asmir Begović.',
        ] },
        { title: 'Tri utakmice koje se ne zaboravljaju', items: [
          'Argentina na Marakani, 15. juna. Gol za njih pao je nakon dvije minute i devet sekundi, autogol Seada Kolašinca, najbrži autogol u historiji svjetskih prvenstava. Messi je povisio, a Ibišević je pet minuta prije kraja smanjio na 1:2. To je prvi naš gol na Mundijalu.',
          'Nigerija u Cuiabi, 21. juna. Džekin gol poništen je zbog ofsajda kojeg nije bilo, a sudija Peter O’Leary je to kasnije i priznao. Nigerija je zatim dala gol, a Džeko je u nadoknadi pogodio stativu.',
          'Iran u Salvadoru, 25. juna. Već smo bili ispali, ali se igralo punim srcem: Džeko, Pjanić i Avdija Vršajević za 3:1.',
        ] },
      ],
      blocks: [
        { type: 'table', title: 'Grupa F u Brazilu', head: ['Utakmica', 'Datum', 'Rezultat'], rows: [
          ['Argentina – BiH', '15. 6.', '2:1'], ['Nigerija – BiH', '21. 6.', '1:0'], ['BiH – Iran', '25. 6.', '3:1'],
        ], note: 'Dalje su otišle Argentina i Nigerija.' },
        { type: 'text', title: 'Šta je ostalo poslije', text: [
          'Sjećamo se čaršije u junu te godine: zastave na balkonima, na haubama, na dječijim biciklima. Kafići su iznosili televizore na ulicu, a utakmica s Argentinom počela je u ponoć po našem vremenu pa se sutradan na posao išlo na pola.',
          'Sportski gledano, Nigerija je utakmica koju i danas vrtimo. Jedan ispravno priznat gol i sve bi moglo ići drugačije, ali to se ne može dokazati i nećemo se praviti da može. Ono što se može reći: ekipa je bila sposobna igrati s bilo kim u grupi.',
          'Već u kvalifikacijama za Euro 2016. krenulo je loše, sa samo dva boda u prve četiri utakmice. Sušić je u novembru 2014. smijenjen, a naslijedio ga je Mehmed Baždarević. Na sljedeći Mundijal čekalo se dvanaest godina.',
        ] },
        { type: 'faq', title: 'Kratka pitanja o 2014.', items: [
          ['Ko je dao prvi gol za BiH na Svjetskom prvenstvu?', 'Vedad Ibišević, protiv Argentine, kao igrač s klupe. Dodao mu je Senad Lulić.'],
          ['Koliko je golova BiH dala na turniru?', 'Četiri: jedan Argentini i tri Iranu.'],
          ['Je li BiH ranije igrala na velikom takmičenju?', 'Nije, ni na Svjetskom ni na Evropskom prvenstvu. Igrači iz BiH jesu, ali u dresu Jugoslavije.'],
        ] },
        { type: 'quotes', title: 'Juni 2014. po vašim porukama', items: [
          ['Almir S.', 'Radio sam treću smjenu i Argentinu slušao na telefonu u džepu. Kad je Ibišević dao gol, poslovođa je ugasio traku na minut i niko nije pitao zašto.', 'Zenica'],
          ['Nejra K.', 'Imala sam osam godina. Sjećam se da mi je amidža nacrtao zastavu na obrazu i da sam zaspala prije poluvremena. Obraz je ujutro bio na jastuku.', 'Cazin'],
          ['Damir L.', 'Poništeni gol protiv Nigerije još me nervira. Vratio sam snimak možda dvadeset puta, kao da će se ovaj put priznati.', 'Sarajevo'],
          ['Hatidža M.', 'Nisam pratila fudbal ni prije ni poslije, ali taj mjesec sam znala sva imena. Komšiluk je bio kao jedna kuća.', 'Gradačac'],
        ] },
      ],
      tip: 'Ako tražite snimke, krenite od posljednja dva gola protiv Irana. Tu se najbolje vidi kako je ta ekipa znala igrati kad joj se skine teret.',
    },
    {
      slug: 'bilino-polje', img: 'football-bilino', name: 'Bilino polje: stadion na kojem se protivnik osjeća tijesno', cat: 'Historija', meta: '5 min čitanja', by: 'Mirza B.', date: '27. 11. 2026.',
      desc: 'Zeničke tribine uz samu liniju i zašto ih reprezentacija voli.',
      intro: 'Ko je jednom stajao na Bilinom polju zna o čemu pričamo. Nema atletske staze, tribine su uz teren, a kornerska zastavica je na par koraka od prvog reda. Za reprezentaciju je to godinama bio dom, a 31. marta 2026. tu je izbačena Italija.',
      facts: [['Otvoren', '1972.'], ['Kapacitet', '13.694 sjedećih'], ['Domaćin', 'NK Čelik'], ['Oblik', 'pravougaoni, engleski']],
      sections: [
        { title: 'Kako je nastao', items: [
          'Čelik je osnovan 1945. i prvo je igrao na glini, na mjestu blizu današnjeg stadiona, uz rijeku Bosnu. Imao je jednu drvenu tribinu.',
          'Pedesetih godina klub se preselio na Blatušu, odakle je 1966. izborio Prvu ligu Jugoslavije.',
          'Kad je postalo jasno da grad željezare treba veći i bolji stadion, novo Bilino polje podignuto je za manje od godinu dana. Otvoreno je 1972, a otprilike u to vrijeme Čelik je dva puta zaredom osvajao Mitropa kup.',
          'Nekoliko godina kasnije stadion je proglašen najljepšim u Jugoslaviji.',
        ] },
        { title: 'Zašto ga zovu neugodnim', items: [
          'Teren je okružen tribinama sa svih strana i zvuk se ne gubi. Kad cijela istočna strana krene pjevati, na drugoj se ne čuje sudijska pištaljka.',
          'Od sredine devedesetih pa do 2006. reprezentacija je na oko petnaest utakmica u Zenici ostala neporažena.',
          'Stadion je manji od Koševa, pa se karte za velike utakmice planu za nekoliko sati. Za finale baraža protiv Italije u zvaničnom izvještaju stoji 9.500 gledalaca.',
        ] },
      ],
      blocks: [
        { type: 'steps', title: 'Kako mi idemo na utakmicu u Zenicu', items: [
          ['Krenite ranije', 'Za reprezentaciju računajte da će gužva na ulazu u grad biti i sat prije onoga što očekujete. Mi iz Sarajeva obično krenemo tri sata pred početak.'],
          ['Auto ostavite dalje', 'Parking uz sam stadion nestaje prvi. Deset do petnaest minuta pješke je sasvim u redu, a poslije utakmice brže izađete.'],
          ['Topla jakna i u septembru', 'Dolina Bosne uveče zna biti vlažna i hladna. Djeci ponesite kapu.'],
          ['Ulaz i karta', 'Na karti piše strana i ulaz. Ne idite naokolo stadiona na pamet, jer se kretanje između tribina pred utakmicu ograničava.'],
          ['Poslije sudijskog zvižduka', 'Ako niste u žurbi, sačekajte deset minuta na mjestu. Igrači često dođu pozdraviti tribine, a izlaz bude lakši.'],
        ] },
        { type: 'gallery', title: 'Bilino polje iz dva ugla', items: [
          ['football-bilinopano', 'Pogled na istočnu tribinu za vrijeme ligaške utakmice'],
          ['football-huddle', 'Reprezentacija u krugu, Zenica 2026.'],
        ] },
        { type: 'quotes', title: 'Zeničani kažu', items: [
          ['Samir D.', 'Moj dedo je nosio cigle kad se gradilo, bar tako kaže. Ne znam je li istina, ali mu ne smijem proturječiti.', 'Zenica'],
          ['Azra H.', 'Stanujem blizu i po buci znam rezultat prije nego ga vidim na telefonu.', 'Zenica'],
        ] },
        { type: 'text', title: 'Prva utakmica i kasniji gosti', text: [
          'Stadion je praktično otvoren evropskim finalom: 4. oktobra 1972. Čelik je na novom Bilinom polju igrao revanš finala Mitropa kupa protiv Fiorentine i uzeo trofej drugu godinu zaredom. Godinu ranije isti kup osvojen je na neutralnom terenu, u Goriziji. Stariji Zeničani vole reći da novi dom teško da je mogao bolje početi.',
          'Čelik je za Jugoslavije igrao sedamnaest sezona u prvoj ligi, a iz kluba su izašli Elvir Bolić, Mirsad Hibić i Mladen Krstajić. Poslije teških godina, ispadanja 2020. i silaska čak u četvrti rang, navijači koji sami biraju upravu vratili su ga u Premijer ligu. Povremeno na ovom travnjaku igra i ragbi reprezentacija, što malo ko izvan Zenice zna.',
        ] },
        { type: 'faq', title: 'Pitanja prije puta u Zenicu', items: [
          ['Vidi li se dobro iz prvih redova?', 'Blizu ste terenu, ali ograda i stubovi znaju smetati. Sredina tribine, nekoliko redova više, najbolje je mjesto.'],
          ['Ima li krova?', 'Nisu sve tribine jednako zaklonjene. Ako je najavljena kiša, ponesite kabanicu s kapuljačom, ne kišobran.'],
          ['Može li dijete od šest godina?', 'Može, mi smo vodili i mlađe. Ponesite mu čepiće za uši jer je buka zaista jaka.'],
        ] },
      ],
      tip: 'Za ligašku utakmicu Čelika karte su lakše dostupne i atmosferu možete osjetiti bez gužve kakva prati reprezentaciju.',
    },
    {
      slug: 'klubovi-i-stadioni', img: 'stadion', name: 'Najstariji klubovi i stadioni u BiH', cat: 'Historija', meta: '6 min čitanja', by: 'Redakcija', date: '21. 11. 2026.',
      desc: 'Od Zrinjskog do Čelika: klubovi s decenijama tradicije i vjernim navijačima.',
      intro: 'Fudbal se u Bosni i Hercegovini igra više od jednog vijeka. Mnogi klubovi imaju navijačke tradicije koje se prenose s oca na sina i s majke na kćerku, i godine osnivanja se znaju napamet. Ovdje smo skupili one koje smo mogli provjeriti na više mjesta.',
      facts: [['Najstariji klub', 'Zrinjski (1905.)'], ['Najveći stadion', 'Koševo'], ['Derbi', 'Sarajevo – Željezničar'], ['Na slici', 'Gradski stadion, Banja Luka']],
      sections: [
        { title: 'Zrinjski, Mostar, 1905.', items: [
          'Počeo je kao đački klub u vrijeme Austro-Ugarske, a ime Zrinjski nosi od 1912.',
          'Od 1945. do 1992. nije smio djelovati. Obnovljen je devedesetih, a prvu titulu Premijer lige uzeo je 2005.',
          'U sezoni 2023/24. postao je prvi klub iz BiH u grupnoj fazi jednog evropskog takmičenja. Protiv AZ Alkmaara gubio je na poluvremenu 0:3 i pobijedio 4:3.',
        ] },
        { title: 'Radnički klubovi dvadesetih', items: [
          'Sloboda Tuzla osnovana je krajem oktobra 1919. Prvo ime društva bilo je po piscu Maksimu Gorkom.',
          'Željezničar su 1921. osnovali radnici željezničke radionice. Za loptu i dresove sami su skupljali novac.',
          'Velež je nastao 26. juna 1922. i nosi ime po planini iznad Mostara.',
          'Borac Banja Luka osnovan je 4. jula 1926, a ime mu je predložio književnik Veselin Masleša.',
        ] },
        { title: 'Klubovi iz četrdesetih', items: [
          'Čelik Zenica osnovan je 16. juna 1945. Ime odgovara gradu željezare.',
          'FK Sarajevo formiran je 24. oktobra 1946. spajanjem sarajevskih klubova Udarnik i Sloboda, a u prvim mjesecima zvao se Torpedo.',
        ] },
      ],
      blocks: [
        { type: 'table', title: 'Stadioni na kojima igraju', head: ['Stadion', 'Grad', 'Domaćin', 'Napomena'], rows: [
          ['Koševo', 'Sarajevo', 'Sarajevo', 'Otvaranje Zimskih olimpijskih igara 1984.'],
          ['Grbavica', 'Sarajevo', 'Željezničar', 'Otvorena 1953, zovu je Dolina ćupova'],
          ['Bilino polje', 'Zenica', 'Čelik', 'Otvoreno 1972.'],
          ['Pod Bijelim Brijegom', 'Mostar', 'Zrinjski', 'Do 1992. na njemu je igrao Velež'],
          ['Rođeni', 'Mostar', 'Velež', 'Novi dom Veleža'],
          ['Tušanj', 'Tuzla', 'Sloboda', 'Reflektori od 1979.'],
          ['Gradski stadion', 'Banja Luka', 'Borac', 'Teren otvoren 1937.'],
        ] },
        { type: 'gallery', title: 'Šest stadiona', items: [
          ['football-kosevo', 'Koševo gledano s Trebevića'], ['football-grbavica', 'Grbavica za vrijeme utakmice sa Slobodom, 2017.'], ['football-bijeli', 'Stadion pod Bijelim Brijegom'],
          ['football-rodjeni', 'Rođeni, dom Veleža'], ['football-tusanj', 'Tribina Tušnja u Tuzli'], ['football-bilinopano', 'Bilino polje'],
        ] },
        { type: 'text', title: 'O godinama i nadimcima', text: [
          'Godine osnivanja kod nas znaju biti povod za raspravu. Klubovi su mijenjali imena, spajali se i prekidali rad, pa jedna stranica piše jedno, a druga drugo. Uzimali smo datum koji sam klub slavi i koji se slaže s najmanje još jednim izvorom.',
          'Nadimke ne prevodimo i ne popravljamo: Željo su Plavi, Sarajevo su bordo-bijeli, a u Zenici se za Čelik kaže jednostavno Čelik i sve je jasno. Čelik je, uzgred, klub u kojem upravu biraju sami članovi.',
        ] },
        { type: 'table', title: 'Trofeji prije Premijer lige', head: ['Klub', 'Šta i kada'], rows: [
          ['Sarajevo', 'prvak Jugoslavije 1967. i 1985.'], ['Željezničar', 'prvak Jugoslavije 1972.'], ['Velež', 'Kup Jugoslavije 1981. i 1986.'], ['Borac', 'Kup Jugoslavije 1988, Mitropa kup 1992.'], ['Čelik', 'Mitropa kup 1971. i 1972.'], ['Sloboda', 'finale Kupa Jugoslavije 1971.'],
        ] },
        { type: 'text', title: 'Borac i drugoligaško čudo', text: [
          'Posebno izdvajamo 1988. godinu. Borac je tada igrao u drugoj ligi, a pod trenerom Husnijom Fazlićem osvojio je Kup Jugoslavije. Nijednom drugom drugoligašu to nije pošlo za rukom dok je to takmičenje postojalo.',
          'Veležu su zlatne godine osamdesete. Mladi Meho Kodro tek je ulazio u prvi tim, a Sergej Barbarez se upisao u njegovu školu. Kasnije je klub ostao bez starog stadiona, dva puta ispadao iz lige i vratio se, a 2022. osvojio je Kup BiH.',
        ] },
        { type: 'quotes', title: 'Iz naših gradova', items: [
          ['Muhamed Z.', 'U Tuzli ne možete reći „samo Sloboda”. Sloboda je dedo, babo i ja, a sad i mala, iako ona još misli da je to park.', 'Tuzla'],
          ['Vesna T.', 'Otac je 1988. išao na finale. Šal s te utakmice stoji u ormaru i niko ga ne smije prati.', 'Banja Luka'],
        ] },
        { type: 'text', title: 'Šta još želimo dopuniti', text: [
          'Ovaj spisak nije potpun i ne pravi se da jeste. Fale nam klubovi iz manjih mjesta koji imaju skoro stotinu godina, a nemaju ni stranicu na internetu. Ako je vaš takav, pošaljite nam godinu i nešto čime se to može potvrditi.',
        ] },
      ],
      tip: 'Godine osnivanja uvijek provjeri na stranici samog kluba. Neki klubovi imaju više datuma zbog preimenovanja i prekida rada.',
    },
{
      slug: 'zagrijavanje', img: 'sport-zagrijavanje', icon: 'cone', name: 'Zagrijavanje prije treninga: vodič za roditelje', cat: 'Za djecu', meta: '5 min čitanja', by: 'Amela S.', date: '14. 11. 2026.',
      desc: 'Petnaest minuta koje čuvaju mišiće i dobro raspoloženje.',
      intro: 'Djeca često žele odmah da igraju. Razumijemo ih, i mi smo takvi bili, ali dijete koje iz auta pravo potrči za loptom lakše istegne nogu. Kratko zagrijavanje koje liči na igru rješava i to i onu početnu nervozu kod najmlađih.',
      facts: [['Trajanje', '10–15 minuta'], ['Uzrast', '6–12 godina'], ['Potrebno', 'lopta, 8 čunjeva']],
      sections: [
        { title: 'Naš redoslijed na treningu', ordered: true, items: [
          'Lagano trčanje oko terena, dva do tri minute. Ko može pričati dok trči, trči dobrim tempom.',
          'Krugovi rukama i ramenima, pa naginjanje u stranu i okretanje trupa. Po deset puta, bez žurbe.',
          'Kretanje kroz čunjeve: bočno, unazad, s podizanjem koljena i s petama prema stražnjici. Svaka vrsta dvaput tamo i nazad.',
          'Igra „led i vatra”: na „led” se stane na jednoj nozi, na „vatra” se sprinta pet koraka. Ravnoteža se vježba, a niko ne primijeti da vježba.',
          'Dodavanja u paru u pokretu, unutrašnjom stranom stopala, prvo sporo pa sve brže.',
          'Na kraju tri kratka ubrzanja na desetak metara, svako malo brže od prethodnog.',
        ] },
        { title: 'Roditelji, imajte na umu', items: [
          'Dijete treba imati vodu uz sebe i ljeti i zimi. Po hladnom vremenu djeca zaborave da piju.',
          'Obuća mora odgovarati podlozi: za travu jedne kopačke, za umjetnu travu druge, a za dvoranu patike s ravnim đonom.',
          'Po zimi je bolje obući više tankih slojeva nego jednu debelu jaknu koju će skinuti poslije pet minuta.',
          'Kad dijete kaže da ga boli, stanite. Ako boli i sutradan ili šepa, javite se ljekaru, a trenera obavijestite.',
          'Ne derite se s ograde. Trener daje upute, a vi navijate.',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Šta kaže FIFA 11+ Kids', text: [
          'Međunarodna federacija ima gotov program zagrijavanja za djecu od 7 do 13 godina koji se zove FIFA 11+ Kids. Traje otprilike 15 do 20 minuta, ima sedam vježbi i preporučuje se barem dvaput sedmično, umjesto običnog zagrijavanja. Vježbe se odnose na ravnotežu, snagu trupa i na to kako pravilno pasti.',
          'U ispitivanjima je kod djece koja su ga redovno radila bilo znatno manje povreda nego kod one koja su se zagrijavala po starom. Priručnik s nacrtima vježbi može se naći na internetu i mi ga preporučujemo trenerima u manjim klubovima, gdje nema kondicionog trenera.',
        ] },
        { type: 'table', title: 'Kad skratiti, a kad produžiti', head: ['Situacija', 'Šta radimo'], rows: [
          ['Ispod pet stepeni', 'Duže trčanje i više kretanja, bez stajanja u redu'], ['Vrućina preko 30 stepeni', 'Kraće zagrijavanje u hladu, pauza za vodu poslije svake vježbe'], ['Djeca dolaze sa sporta iz škole', 'Preskočiti dio trčanja, zadržati ravnotežu i dodavanja'], ['Prva utakmica poslije raspusta', 'Sve po redu i bez sprintova na hladno'],
        ] },
        { type: 'quotes', title: 'Roditelji s ograde', items: [
          ['Haris Č.', 'Ja sam mislio da je zagrijavanje gubljenje vremena dok nisam vidio kako se mali raduje igri „led i vatra”.', 'Sarajevo'],
          ['Emina B.', 'Kod nas je problem voda. Flaša se vrati puna svaki put.', 'Bihać'],
        ] },
        { type: 'faq', title: 'Pitanja iz svlačionice', items: [
          ['Treba li djeci statičko istezanje prije treninga?', 'Kod malih ne insistiramo. Prije igre radije radimo istezanje u pokretu, a mirno istezanje ostavimo za kraj.'],
          ['Šta ako dijete kasni na zagrijavanje?', 'Ne ide pravo u igru. Protrči dva kruga, uradi nekoliko vježbi sa strane i onda se priključi. Traje tri minute i niko se ne ljuti.'],
          ['Koliko vode tokom treninga?', 'Po nekoliko gutljaja na svakoj pauzi, i ljeti češće. Nije potrebno ništa posebno osim obične vode.'],
          ['Je li potrebno zagrijavanje i za igru na ulici?', 'Niko neće stajati u red pred zgradom. Ali i pet minuta dodavanja u paru prije prvog šuta je bolje nego ništa.'],
          ['Smije li dijete trenirati prehlađeno?', 'Ako ima temperaturu, ne. Kod blage hunjavice bez temperature pratite kako se osjeća, a za sve ozbiljnije pitajte ljekara.'],
        ] },
      ],
      tip: 'Zagrijavanje je najbolje kad liči na igru. Djeca ga tada rade i bez opomene, a trener ne mora brojati do deset po pet puta.',
    },
    {
      slug: 'edin-dzeko', img: 'dzeko', name: 'Edin Džeko: napadač iz Sarajeva', cat: 'Igrači', meta: '6 min čitanja', by: 'Dino K.', date: '12. 11. 2026.',
      desc: 'Od Željezničara do Premier lige i 73 gola za reprezentaciju.',
      intro: 'Edin Džeko rođen je 1986. u Sarajevu. U Željezničaru su ga prvo gledali kao veznog igrača i mnogima je bio previsok i nespretan. Danas je najbolji strijelac i igrač s najviše nastupa u historiji reprezentacije BiH, a od 2. oktobra 2026. više ne igra za državni tim.',
      facts: [['Rođen', '17. 3. 1986.'], ['Pozicija', 'napadač'], ['Reprezentacija', '152 nastupa, 73 gola'], ['Klub', 'Schalke 04']],
      sections: [
        { title: 'Karijera, klub po klub', items: [
          'Željezničar (2003–2005): počeci, uglavnom na sredini terena.',
          'Teplice i Ústí nad Labem (2005–2007): u Češkoj je postao napadač. U sezoni 2006/07. dao je 13 golova.',
          'Wolfsburg (2007–2011): prvak Njemačke 2009. s 26 golova, a sljedeće sezone najbolji strijelac lige s 22.',
          'Manchester City (2011–2015): dva naslova prvaka Engleske, 2012. i 2014.',
          'Roma (2015–2021): u sezoni 2016/17. najbolji strijelac Serie A s 29 golova.',
          'Inter (2021–2023), pa Fenerbahçe (2023–2025) i Fiorentina (2025).',
          'Schalke 04 (od januara 2026): pomogao im je da se vrate u Bundesligu i u avgustu produžio ugovor.',
        ] },
        { title: 'Trenuci koje pamtimo', items: [
          'Volej protiv Turske na debiju 2. juna 2007, za izjednačenje pred poluvrijeme u pobjedi 3:2.',
          'Gol za Manchester City protiv QPR-a u 92. minuti posljednjeg kola 2012, neposredno prije Agüerovog koji je donio titulu.',
          'Četiri gola Tottenhamu na White Hart Laneu u avgustu 2011.',
          'Izjednačenje u Cardiffu u martu 2026, kojim je otvorio put do penala.',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Dijamant iz Otoke', text: [
          'Nadimak „Bosanski dijamant” dao mu je komentator Marjan Mijajlović 2009. tokom utakmice s Belgijom u Genku. Ostao je.',
          'Priča o 25.000 eura, koliko je Željezničar dobio za njega od češkog kluba, prepričava se na svakoj drugoj kahvi. Trener Jiří Plíšek, koji ga je vodio u Sarajevu, vidio je ono što drugi nisu i preporučio ga kod kuće. Jedan od direktora kluba kasnije je rekao da su tada mislili kako su dobili na lutriji. Poslije se pokazalo da je Teplice napravio posao života.',
          'Van terena govori pet jezika, završio je Fakultet sporta i tjelesnog odgoja u Sarajevu i od 2009. je UNICEF-ov ambasador, prvi iz naše zemlje.',
        ] },
        { type: 'table', title: 'Velika takmičenja i kvalifikacije', head: ['Godina', 'Šta se dogodilo'], rows: [
          ['2009.', 'Devet golova u kvalifikacijama za Mundijal, baraž s Portugalom'], ['2012.', 'Rekorder reprezentacije po golovima'], ['2014.', 'Gol Iranu na Svjetskom prvenstvu, kasnije kapiten'], ['2017.', 'Prvi Bosanac i Hercegovac s 50 golova za državni tim'], ['2024.', 'Najstariji strijelac reprezentacije, protiv Holandije'], ['2026.', 'Drugi Mundijal i oproštaj protiv Švedske'],
        ] },
        { type: 'faq', title: 'Džeko u pitanjima', items: [
          ['Igra li Džeko i dalje?', 'Da, klupski igra za Schalke. Oprostio se samo od reprezentacije, u utakmici Lige nacija sa Švedskom.'],
          ['Koliko je golova dao za BiH?', 'Sedamdeset i tri u 152 nastupa. Drugi na listi je daleko iza njega.'],
          ['Je li igrao u finalu Lige prvaka?', 'Jeste, 2023. s Interom protiv svog bivšeg kluba Manchester Cityja. Inter je izgubio 0:1.'],
        ] },
        { type: 'text', title: 'Oproštaj od dresa', text: [
          'Trećeg septembra 2026. Džeko je objavio da će utakmica Lige nacija sa Švedskom biti njegova posljednja za državni tim. Drugog oktobra izašao je u 62. minuti, a saigrači i protivnici napravili su mu špalir. Ko nije imao knedlu u grlu, taj gleda neki drugi sport.',
          'Devetnaest godina prošlo je od debija do tog izlaska s terena. U međuvremenu je zabio protiv velikih i malih, promašio i neke koje ne bi smio, nosio traku dvanaest godina i dva puta nas odveo na Mundijal. Teško je zamisliti napad bez njega, a mlađi će morati.',
        ] },
        { type: 'quotes', title: 'Za kraj, od vas', items: [
          ['Armin H.', 'Sin mi se zove Edin. Žena kaže da je po dedi, i jeste, ali dedo je pristao da se malo dijeli.', 'Ilidža'],
          ['Zehra P.', 'Nikad nisam vidjela da neko toliko mirno stoji pred penal, pa i kad promaši.', 'Živinice'],
        ] },
      ],
      tip: 'Mladi napadači od Džeke mogu naučiti jednu stvar koju je lako reći, a teško uraditi: kad ne ide, i dalje dolazi na lopte u šesnaestercu.',
    },
    {
      slug: 'osnovna-pravila', img: 'sport-pravila', icon: 'whistle', name: 'Osnovna pravila fudbala', cat: 'Pravila', meta: '5 min čitanja', by: 'Redakcija', date: '5. 11. 2026.',
      desc: 'Teren, igrači, trajanje i bodovanje: sve što početnik treba znati.',
      intro: 'Fudbal ima malo osnovnih pravila, pa ga je lako početi igrati. Teže je s detaljima oko kojih se svi svađamo na kahvi poslije utakmice. Ovdje su osnove, onako kako ih objašnjavamo djeci na treningu, i nekoliko novijih izmjena koje stariji navijači često ne znaju.',
      facts: [['Igrača', '11 po timu, najmanje 7'], ['Trajanje', '2 × 45 min'], ['Penal', '11 metara'], ['Gol', '7,32 × 2,44 m']],
      sections: [
        { title: 'Osnove', items: [
          'Utakmica se igra dva poluvremena po 45 minuta, s pauzom od najviše 15 minuta. Sudija dodaje vrijeme izgubljeno na zamjene, povrede i slavlja.',
          'Svaki tim ima na terenu 11 igrača, a jedan od njih je golman. Ako tim spadne ispod sedam, utakmica se ne nastavlja.',
          'Pobjeđuje tim koji postigne više golova. Gol se računa tek kad cijela lopta pređe cijelu gol-liniju između stativa i ispod prečke.',
          'Rukom loptu smije igrati samo golman, i to samo u svom šesnaestercu. Nije mu dozvoljeno ni kad mu saigrač namjerno vrati loptu nogom.',
        ] },
        { title: 'Kako se igra nakon prekida', items: [
          'Aut: kad lopta pređe uzdužnu liniju, protivnik je ubacuje objema rukama, iza i preko glave, s nogama na tlu.',
          'Korner: kad odbrambeni igrač zadnji dodirne loptu koja pređe njegovu gol-liniju.',
          'Udarac od gola: kad napadač pošalje loptu preko gol-linije.',
          'Slobodni udarac: poslije prekršaja. Direktni se smije pucati pravo na gol, a kod indirektnog sudija drži ruku podignutu i loptu mora dirnuti još neko.',
        ] },
      ],
      blocks: [
        { type: 'table', title: 'Teren u brojkama', head: ['Dio terena', 'Mjera'], rows: [
          ['Dužina', '90 do 120 m'], ['Širina', '45 do 90 m'], ['Kazneni prostor', '16,5 m od stative i od gol-linije'], ['Golmanov prostor', '5,5 m'], ['Krug na sredini', 'poluprečnik 9,15 m'], ['Lopta', 'obim 68–70 cm, 410–450 g'],
        ], note: 'Za međunarodne utakmice dozvoljene mjere terena su uže. Djeca igraju na manjim terenima s manjim golovima.' },
        { type: 'text', title: 'Novije izmjene koje vrijedi znati', text: [
          'Od 2025. golman smije držati loptu u rukama najviše osam sekundi. Posljednjih pet sekundi sudija pokazuje prstima, a ako golman zakasni, protivnik dobiva korner. Ranije je pravilo bilo šest sekundi i indirektni udarac, i skoro ga niko nije sudio.',
          'Od 2022. u većini takmičenja dozvoljeno je pet zamjena po timu, uz tri prekida za njihovo uvođenje. Od 2024. postoji i dodatna zamjena zbog potresa mozga, a svaka ekipa mora imati kapitena s trakom.',
        ] },
        { type: 'faq', title: 'Pitanja s tribine', items: [
          ['Je li aut kad lopta samo dirne liniju?', 'Nije. Lopta mora cijela prijeći liniju, po zemlji ili u zraku.'],
          ['Može li se dati gol direktno iz auta?', 'Ne može. Ako lopta iz auta uđe u protivnički gol, sudi se udarac od gola.'],
          ['Smije li golman uzeti loptu rukom iz auta saigrača?', 'Ne smije. To je indirektni slobodni udarac za protivnika.'],
          ['Šta znači dva žuta kartona?', 'Drugi žuti na istoj utakmici povlači crveni. Ekipa ostaje s igračem manje do kraja.'],
        ] },
        { type: 'steps', title: 'Kako počinje i nastavlja se igra', items: [
          ['Novčić', 'Sudija i kapiteni prije utakmice bacaju novčić. Ko dobije, bira hoće li birati gol na koji napada ili izvesti početni udarac.'],
          ['Početni udarac', 'S centra, a lopta smije u bilo kojem pravcu. Protivnici stoje izvan srednjeg kruga, najmanje 9,15 m. Gol je moguće dati direktno.'],
          ['Poslije gola', 'Ekipa koja je primila gol ponovo kreće s centra.'],
          ['Sudijska lopta', 'Kad sudija prekine igru bez prekršaja, na primjer zbog povrede, lopta se spušta jednom igraču ekipe koja ju je zadnja dodirnula. Ostali stoje bar četiri metra dalje.'],
          ['Drugo poluvrijeme', 'Timovi mijenjaju strane, a početni udarac izvodi ekipa koja ga nije izvela na početku.'],
        ] },
        { type: 'text', title: 'Oprema koju pravila traže', text: [
          'Svaki igrač mora imati dres s rukavima, šorc, čarape, štitnike za potkoljenice i obuću. Golman se bojom mora razlikovati od ostalih i od sudije. Nakit se skida, i nije dovoljno prelijepiti ga trakom.',
        ] },
      ],
      tip: 'Najbolji način da dijete nauči pravila je da gleda utakmicu s nekim ko ih zna objasniti bez vikanja na sudiju.',
    },
    {
      slug: 'kontrola-lopte', img: 'sport-kontrola', icon: 'ball', name: 'Pet vježbi za kontrolu lopte kod kuće', cat: 'Za djecu', meta: '5 min čitanja', by: 'Amela S.', date: '2. 11. 2026.',
      desc: 'Za vježbu je dovoljna lopta i malo prostora u dvorištu.',
      intro: 'Kontrola lopte se uči ponavljanjem, a ne objašnjavanjem. Pet vježbi ispod radimo s djecom od šest godina pa naviše, i sve se mogu raditi u dvorištu, garaži ili na parkingu ispred zgrade dok nema auta. Trebaju vam lopta, zid i nekoliko plastičnih boca.',
      facts: [['Potrebno', 'lopta, zid, 5 boca'], ['Trajanje', '15–20 minuta'], ['Uzrast', 'od 6 godina']],
      sections: [
        { title: 'Vježbe', ordered: true, items: [
          'Dodavanje zidu: udaraj loptu u zid unutrašnjom stranom stopala i zaustavi je prije sljedećeg dodavanja. Deset puta desnom, deset lijevom.',
          'Slalom: postavi pet boca na po jedan korak razmaka i vodi loptu oko njih. Prvo polako i gledajući u loptu, kasnije s podignutom glavom.',
          'Žongliranje: ispusti loptu iz ruku, udari je jednom nogom i uhvati. Kad to ide, dva udarca pa hvatanje, i tako redom.',
          'Prvi dodir: baci loptu uvis i jednim dodirom je spusti ispred sebe, stopalom ili butinom.',
          'Kvadrat: od četiri boce napravi kvadrat od dva koraka i vodi loptu unutra, mijenjajući pravac na svaki pljesak.',
        ] },
        { title: 'Kako mjeriti napredak', items: [
          'Zapiši broj žonglera bez pada lopte svake nedjelje. Ne očekuj skok iz dana u dan.',
          'Za slalom mjeri vrijeme telefonom. Ako dijete obori bocu, dodaj dvije sekunde.',
          'Kod zida broji čista zaustavljanja od deset pokušaja.',
        ] },
      ],
      blocks: [
        { type: 'table', title: 'Plan za jednu sedmicu', head: ['Dan', 'Vježbe', 'Minuta'], rows: [
          ['Ponedjeljak', 'zid i slalom', '15'], ['Srijeda', 'žongliranje i prvi dodir', '15'], ['Petak', 'kvadrat i zid slabijom nogom', '20'], ['Vikend', 'igra s drugarima, bez mjerenja', 'koliko hoće'],
        ] },
        { type: 'text', title: 'Slabija noga', text: [
          'Skoro svako dijete ima nogu koju izbjegava. Mi kažemo: slabija noga nije kazna, nego igračka koju još nisi naučio. Ako na kraju svake vježbe doda samo pet dodira tom nogom, do proljeća se vidi razlika.',
          'Ne ispravljajte sve odjednom. Danas gledajte gdje mu stoji stopalo pored lopte, sljedeći put koljeno iznad lopte. Kad se ispravlja pet stvari, dijete ne popravi nijednu.',
        ] },
        { type: 'quotes', title: 'Od mladih čitalaca (uz dozvolu roditelja)', items: [
          ['Harun, 9 godina', 'Došao sam do dvanaest žonglera. Babo kaže da je on mogao trideset, ali neće da pokaže.', 'Visoko'],
          ['Ilma, 10 godina', 'Zid je najbolji jer uvijek vrati loptu.', 'Konjic'],
        ] },
        { type: 'faq', title: 'Kad zapne', items: [
          ['Dijete stalno gleda u loptu. Kako da digne glavu?', 'Ne vičite „gledaj gore”. Dignite ruku s nekoliko prstiju dok vodi loptu i neka vam kaže broj. Glava se digne sama.'],
          ['Ljuti se kad mu lopta pobjegne.', 'Uzmite mekšu ili manju loptu i skratite razmak do zida. Kad opet bude imao pet dobrih dodira zaredom, vratite razmak.'],
          ['Komšije se žale na udaranje u zid.', 'Dogovorite vrijeme, recimo od pet do šest poslijepodne, i koristite loptu s manje zraka. Ili zid zamijenite klupom položenom na bok.'],
          ['Nema dvorište, samo stan.', 'Dodiri đonom naizmjenično lijevom i desnom, bez udaranja, mogu se raditi i na tepihu. Sto puta zaredom je dobar trening.'],
          ['Kada da preskočimo?', 'Kad je bolesno, neispavano ili mu se jednostavno ne da. Jedan propušten dan ne kvari ništa, a natjerano vježbanje kvari volju.'],
        ] },
        { type: 'text', title: 'Kako smo mi učili', text: [
          'Niko od nas nije imao čunjeve. Gol su bile dvije jakne, slalom su bile cigle, a zid iza zgrade imao je nacrtan krug kredom koji bi svaka kiša oprala. Ne pišemo to da bismo rekli da je nekad bilo bolje. Pišemo da znate da oprema nije uslov.',
          'Jedino što je onda bilo više, a danas fali, jeste vrijeme provedeno s loptom bez odraslih. Ako dijete ima drugara i komad ledine, pustite ih da sami prave pravila. Tu se nauči ono što se na treningu ne može.',
        ] },
        { type: 'text', title: 'Za roditelja koji nikad nije igrao', text: [
          'Ne morate znati ništa o fudbalu da biste bili dobar partner. Dodajte loptu rukom, brojte naglas i pustite dijete da vas uči. Kad objašnjava vama, ponavlja sebi.',
        ] },
      ],
      tip: 'Radije vježbaj petnaest minuta svaki dan nego sat vremena jednom sedmično.',
    },
{
      slug: 'miralem-pjanic', img: 'pjanic', name: 'Miralem Pjanić: igrač koji vidi igru', cat: 'Igrači', meta: '5 min čitanja', by: 'Dino K.', date: '30. 10. 2026.',
      desc: 'Kako je dječak iz Tuzle postao jedan od najboljih izvođača slobodnih udaraca.',
      intro: 'Miralem Pjanić rođen je 1990. u Tuzli, a porodica se preselila u Luksemburg dok je bio sasvim mali. Tamo je naučio fudbal, u Francuskoj postao profesionalac, a u Italiji jedan od najboljih veznih igrača Evrope. Kopačke je okačio 2025. godine.',
      facts: [['Rođen', '2. 4. 1990.'], ['Pozicija', 'vezni igrač'], ['Za BiH', '115 nastupa, 18 golova'], ['Karijera', '2007–2025']],
      sections: [
        { title: 'Od Schifflangea do Barcelone', items: [
          'Sa sedam godina upisao se u FC Schifflange 95. Otac, koji je i sam igrao, pratio ga je na treninge.',
          'U omladinsku školu Metza stigao je s četrnaest, a za prvi tim debitovao 18. augusta 2007. protiv Paris Saint-Germaina.',
          'Lyon (2008–2011): naslijedio je broj i dio posla slavnog Juninha. U prvoj sezoni slomio je fibulu i izostao dva mjeseca.',
          'Roma (2011–2016): dvije sezone zaredom bio među najboljim asistentima Serie A, a 2015/16. dao je i deset ligaških golova.',
          'Juventus (2016–2020): četiri naslova prvaka Italije, dva kupa i finale Lige prvaka 2017.',
          'Barcelona (od 2020), posudba u Beşiktaşu, pa Sharjah i CSKA iz Moskve.',
        ] },
        { title: 'Reprezentacija', items: [
          'U mlađim kategorijama igrao je za Luksemburg, a za seniore je izabrao BiH i debitovao 2008.',
          'Na Mundijalu 2014. asistirao je Džeki za prvi gol protiv Irana i sam postigao drugi.',
          'Od reprezentacije se oprostio 2024. godine.',
        ] },
      ],
      blocks: [
        { type: 'steps', title: 'Kako mi vježbamo slobodni udarac', items: [
          ['Lopta', 'Namjesti je tako da ventil gleda prema tebi. Sitnica, ali pomaže da svaki put udaraš u isto mjesto.'],
          ['Zalet', 'Tri do četiri koraka pod uglom, ne u pravoj liniji. Posljednji korak duži.'],
          ['Stajna noga', 'Pored lopte, na širinu šake, s vrhom stopala prema mjestu gdje želiš da lopta ide.'],
          ['Udarac', 'Unutrašnji dio hrpta stopala ispod sredine lopte, pa noga nastavi prema gore i preko tijela.'],
          ['Ponavljanje', 'Deset udaraca iz istog mjesta, zapiši koliko ih je preko zida i u okvir. Tek onda pomjeri loptu.'],
        ] },
        { type: 'text', title: 'Zašto smo ga voljeli gledati', text: [
          'Pjanić nije bio najbrži ni najjači na terenu, a rijetko je izgubio loptu. Prije nego što je primi, već zna gdje će s njom. To djeci pokazujemo kad kažu da nisu dovoljno visoka.',
          'Njegove slobodne udarce mnogi ubrajaju među najbolje u novijoj historiji. Najviše volimo one s ivice šesnaesterca, gdje golman stoji dobro, a lopta svejedno prođe.',
          'Za reprezentaciju smo ponekad htjeli da bude hrabriji u posljednjem pasu, a on je igrao sigurno ono što ekipa traži. Vjerovatno je imao pravo.',
        ] },
        { type: 'gallery', title: 'Pjanić na terenu', items: [
          ['football-pjanic18', 'U dresu Juventusa protiv Real Madrida, prijateljska utakmica 2018.'],
          ['football-korner', 'Kornerska zastavica, mjesto s kojeg je često kretala naša najbolja akcija'],
        ] },
        { type: 'faq', title: 'Kratko o Pjaniću', items: [
          ['Igra li još?', 'Ne. Poslije CSKA iz Moskve 2025. godine završio je igračku karijeru.'],
          ['Zašto je odrastao u Luksemburgu?', 'Porodica se tamo preselila dok je bio sasvim mali, pa je prve treninge imao u klubu iz Schifflangea.'],
        ] },
        { type: 'quotes', title: 'Šta pamtite o Pjaniću', items: [
          ['Lana Š.', 'Ja sam iz Tuzle i imali smo u razredu troje koji su se kleli da su mu rodbina. Bar dvoje je lagalo.', 'Tuzla'],
          ['Vedran A.', 'Bio sam na tribini kad je pogodio iz slobodnjaka. Čovjek pored mene, potpuni stranac, poljubio me u čelo.', 'Sarajevo'],
          ['Amir Đ.', 'Gledao sam ga u Torinu 2017. Dva sata hladnoće, a on cijelo vrijeme igra kao da mu je toplo i da nikud ne žuri.', 'Italija'],
        ] },
        { type: 'text', title: 'Šta mladi mogu uzeti od njega', text: [
          'Prije nego mu lopta dođe, Pjanić je već pogledao preko ramena, i to po nekoliko puta. Ta navika ne traži ni snagu ni visinu. Na treningu je vježbamo tako da trener iza leđa diže prste, a igrač mora reći broj prije prvog dodira.',
          'Druga stvar je strpljenje s jednostavnim pasom. Ne mora svaka lopta biti ona zbog koje tribina ustane.',
        ] },
      ],
      tip: 'Slobodne udarce vježbaj tako da gađaš određeni ugao gola, ne samo „negdje u gol”. Objesi maramu u rašlje i gađaj maramu.',
    },
    {
      slug: 'sarajevski-derbi', img: 'football-kosevo', name: 'Sarajevski derbi: Željo i Sarajevo u brojkama', cat: 'Historija', meta: '6 min čitanja', by: 'Emir H.', date: '28. 10. 2026.',
      desc: 'Od 1954. do danas, sa izjednačenim brojem pobjeda.',
      intro: 'Sarajevski derbi je utakmica zbog koje se u gradu pomjeraju svadbe i rođendani. Zovu ga i vječiti derbi. Ono što ga čini posebnim je ravnoteža: poslije svih tih godina u svim takmičenjima oba kluba imaju isti broj pobjeda.',
      facts: [['Prvi ligaški', '1954.'], ['Svih utakmica', '161'], ['Pobjede', '49 : 49'], ['Neriješeno', '63']],
      sections: [
        { title: 'Kako je počelo', items: [
          'Željezničar je stariji, osnovan 1921. kao radnički klub. Sarajevo je nastalo 1946. s idejom da predstavlja grad na državnom nivou, pa je u njega dovedeno mnogo najboljih igrača.',
          'U prvim godinama klubovi su bili u različitim ligama i igrali su prijateljske utakmice.',
          'Prvi ligaški susret bio je 1954. i Sarajevo je dobilo 6:1. To je i danas najveća pobjeda u ligaškim derbijima.',
        ] },
        { title: 'Zapisi koji se pamte', items: [
          'Najveća posjeta: oko 55.000 gledalaca na Koševu, 10. marta 1982.',
          'Jedini het-trik u ligaškim derbijima dao je Radmilo Mihajlović, 7. septembra 1986, kad je Željezničar pobijedio 4:1.',
          'Najviše nastupa ima Slobodan Janjuš, 21, od toga 16 za Želju i 5 za Sarajevo.',
          'Po šest golova imaju Asim Ferhatović Hase i Dželaludin Muharemović.',
          'Najduži niz bez poraza je jedanaest derbija i dijele ga: Sarajevo od juna 1963. do decembra 1968, a Željo od oktobra 2000. do aprila 2006.',
        ] },
      ],
      blocks: [
        { type: 'table', title: 'Ligaški derbiji (do 24. oktobra 2026.)', head: ['Ishod', 'Broj'], rows: [
          ['Pobjede Sarajeva', '41'], ['Pobjede Željezničara', '41'], ['Neriješeno', '59'], ['Ukupno odigrano', '141'], ['Gol-razlika', '161 : 156 za Sarajevo'],
        ], note: 'Kup i ostala zvanična takmičenja povećavaju ukupan broj na 161 utakmicu.' },
        { type: 'text', title: 'Hase', text: [
          'Ne može se pisati o derbiju bez Asima Ferhatovića. Rođen 1933, za Sarajevo je zaigrao kao mladić 1952. i ostao do 1967, osim kratkog boravka u Fenerbahçeu. Dao je 198 golova u 422 utakmice, a u sezoni 1963/64. bio najbolji strijelac jugoslavenske lige s 19.',
          'Kad se oprostio, novine su napisale „Jedan je Hase!”. Stadion na Koševu danas nosi njegovo ime, a o njemu je i Zabranjeno pušenje snimilo pjesmu „Nedjelja kad je otišao Hase”.',
        ] },
        { type: 'quotes', title: 'Iz dvije kuće', items: [
          ['Kenan S.', 'Moj brat je za Sarajevo. Na dan derbija ručamo odvojeno, majka se ljuti, a sutra sve po starom.', 'Sarajevo, Grbavica'],
          ['Alma V.', 'Prvi put sam išla s ocem na Koševo. Ne sjećam se rezultata, sjećam se da mi je kupio košpice.', 'Sarajevo'],
          ['Nihad T.', 'Gledam iz Malmöa. Svaki derbi mi vrati miris pečenih kestena ispred stadiona, iako ga vjerovatno izmišljam.', 'Švedska'],
        ] },
        { type: 'table', title: 'Dva kluba, uporedo', head: ['Stavka', 'Željezničar', 'Sarajevo'], rows: [
          ['Osnovan', '1921.', '1946.'], ['Boja', 'plava', 'bordo i bijela'], ['Stadion', 'Grbavica', 'Koševo'], ['Prvak Jugoslavije', '1972.', '1967. i 1985.'], ['Titule Premijer lige', '5', '4'],
        ] },
        { type: 'text', title: 'Dan derbija', text: [
          'Grad se na dan derbija ponaša drugačije. Od podneva se po tramvajima vide šalovi, pred pekarama stoje grupice koje raspravljaju o sastavu, a u porodicama s dva dresa ručak se pomjera ranije da se izbjegne tema.',
          'Rezultat nerijetko ne prati formu. Ekipa koja je sedmicama igrala loše zna baš u derbiju odigrati najbolju utakmicu sezone, i zato se niko ozbiljan ne hvali unaprijed. Pedeset i devet ligaških remija govori koliko su često jedni drugima pokvarili račune.',
          'Van terena se nalazimo na istim mjestima. Među nama ima i plavih i bordo, i dogovor je da se na dan utakmice grupna poruka ugasi do sutra.',
          'Dogovor je dosad prekršen nekoliko puta, uvijek od strane onoga čiji je klub upravo poveo.',
        ] },
        { type: 'text', title: 'Košpicari, pitari i Manijaci', text: [
          'Navijači plavih sa južne tribine Grbavice zovu se Manijaci, a stariji među njima košpicari. Na Koševu se starija ekipa sa istočne strane naziva pitarima. Nadimci su nastali iz zezanja, onog sitnog, koje ova dva kluba njeguju bolje od ijednog drugog para u državi.',
          'Derbi je i međunarodno primijećen: britanski magazin FourFourTwo uvrstio ga je među pedeset najvećih na svijetu.',
        ] },
      ],
      tip: 'Ako vodite dijete na derbi, birajte tribinu s porodicama i dođite ranije. Ulazak pred samu utakmicu s malim djetetom nije ugodan.',
    },
    {
      slug: 'ofsajd', img: 'sport-ofsajd', icon: 'whistle', name: 'Ofsajd objašnjen jednostavno', cat: 'Pravila', meta: '4 min čitanja', by: 'Redakcija', date: '26. 10. 2026.',
      desc: 'Najčešće pitanje na tribinama, objašnjeno u tri koraka.',
      intro: 'Ofsajd je pravilo koje najviše zbunjuje početnike, a često i nas koji gledamo trideset godina. Zapravo je jednostavno kad ga se razloži na korake. Ispod su koraci, izuzeci i nekoliko situacija zbog kojih se najviše viče.',
      facts: [['Pravilo', 'broj 11'], ['Zadužen', 'asistent sa zastavicom'], ['Kazna', 'indirektni udarac']],
      sections: [
        { title: 'Tri koraka', ordered: true, items: [
          'Pogledaj trenutak kad saigrač zadnji put dodirne loptu. Sve što se desi poslije nije važno.',
          'Provjeri je li napadač tada bliže protivničkoj gol-liniji i od lopte i od pretposljednjeg protivnika. Golman se računa kao protivnik kao i svi ostali.',
          'Ako jeste i nalazi se u protivničkoj polovini, u ofsajdnoj je poziciji. To još nije prekršaj: sudi se tek ako se uključi u igru.',
        ] },
        { title: 'Kad nema ofsajda', items: [
          'Kad igrač primi loptu direktno iz auta, kornera ili udarca od gola.',
          'Kad je u svojoj polovini terena ili tačno na liniji sredine.',
          'Kad je u ravni s pretposljednjim protivnikom ili s loptom.',
          'Kad mu loptu namjerno doda protivnik, a ne saigrač.',
        ] },
        { title: 'Ruke se ne računaju', items: [
          'Pri procjeni se gledaju glava, tijelo i noge. Ruke, i kod golmana, ne ulaze u računicu.',
        ] },
      ],
      blocks: [
        { type: 'table', title: 'Situacije s tribine', head: ['Šta se vidi', 'Presuda'], rows: [
          ['Napadač stoji sam iza odbrane, ali lopta ide drugom', 'Nema prekršaja dok se ne umiješa'], ['Stoji ispred golmana i zaklanja mu pogled', 'Ofsajd, ometa protivnika'], ['Odbija se od stative do njega, bio je u ofsajdu kod udarca', 'Ofsajd, stekao prednost'], ['Primi loptu iz auta duboko iza odbrane', 'Sve čisto'], ['Krene iz svoje polovine dok saigrač dodaje', 'Sve čisto'],
        ] },
        { type: 'text', title: 'Zašto zastavica kasni', text: [
          'Na utakmicama s video-provjerom asistenti često čekaju da se akcija završi pa tek onda podignu zastavicu. Razlog je jednostavan: ako zvižduk prekine napad koji je bio čist, to se ne može popraviti. Ako se čeka, gol se može poništiti naknadno. Nervira, ali ima smisla.',
          'Kod djece mi to ne radimo. Na treningu sudi onaj ko vidi, a ako se ne slažemo, lopta se vraća nazad i igra se dalje. Poenta je da djeca nauče gledati liniju, a ne da se uče prepirati.',
          'Roditelje uz teren molimo da ne presuđuju, jer se ukoso s desetak metara linija ne vidi kako treba.',
        ] },
        { type: 'gallery', title: 'Na liniji', items: [
          ['football-zastavica', 'Asistent sa zastavicom, onaj na kojeg se svi ljute'],
        ] },
        { type: 'steps', title: 'Kako naučiti dijete da vidi ofsajd', items: [
          ['Dvije boce kao linija', 'Jedna boca pored igrača, druga preko terena. Linija postane nešto što se vidi, a ne priča.'],
          ['Zamrzni sliku', 'Na trenutak dodavanja viknete „stop”. Svi stanu tamo gdje jesu i zajedno gledate ko je gdje.'],
          ['Uloge se mijenjaju', 'Svako dijete po dva puta bude asistent sa zastavicom od papira. Kad sam sudiš, vidiš koliko je brzo.'],
          ['Tek onda bez stajanja', 'Poslije nekoliko treninga igrajte normalno i zaustavite samo kad je očito. Ne treba sve sjeći na centimetar.'],
        ] },
        { type: 'faq', title: 'Još nekoliko nedoumica', items: [
          ['Je li ofsajd ako je napadač samo jednom nogom ispred?', 'Jeste, ako je bilo koji dio tijela kojim se smije dati gol bliži gol-liniji od pretposljednjeg protivnika.'],
          ['Šta ako golman izađe daleko iz gola?', 'Onda „pretposljednji protivnik” mogu biti dva odbrambena igrača, ili jedan i golman. Broje se dva igrača, ne nazivi pozicija.'],
          ['Gdje se izvodi udarac za ofsajd?', 'Tamo gdje se igrač uključio u igru, čak i ako se vratio u svoju polovinu.'],
        ] },
        { type: 'text', title: 'Priča s našeg treninga', text: [
          'Jedan dječak od osam godina pitao je zašto ne smije čekati kod protivničkog gola kad mu je tamo najlakše. Amela ga je pustila da čeka cijelu jednu igru. Zabio je četiri gola i na kraju sam rekao da to nije zabavno jer niko drugi nije dirao loptu.',
          'Bolje objašnjenje smisla pravila nismo čuli. Ofsajd postoji da bi igra ostala igra svih, a ne nadmetanje ko će dalje ispucati i ko će duže čekati.',
        ] },
      ],
      tip: 'Kad nisi siguran, posmatraj asistenta, a ne loptu. On stalno prati liniju posljednje odbrane.',
    },
{
      slug: 'safet-susic', img: 'susic', name: 'Safet Sušić: čarobnjak iz Sarajeva', cat: 'Igrači', meta: '5 min čitanja', by: 'Redakcija', date: '18. 10. 2026.',
      desc: 'Najpoznatiji bosanskohercegovački fudbaler prošlog vijeka i selektor reprezentacije.',
      intro: 'Safet Sušić, svima Pape, rođen je 1955. u Zavidovićima. Igrao je za FK Sarajevo i Paris Saint-Germain, gdje ga navijači pamte kao jednog od najboljih koje su ikad imali. Kasnije je kao selektor odveo reprezentaciju na prvi Mundijal. Malo ko je u našem fudbalu dva puta ostavio takav trag.',
      facts: [['Rođen', '13. 4. 1955.'], ['Za Jugoslaviju', '54 nastupa, 21 gol'], ['Za PSG', '344 utakmice'], ['Selektor BiH', '2009–2014']],
      sections: [
        { title: 'Zavidovići, Sarajevo, Pariz', items: [
          'Počeo je u Krivaji iz rodnih Zavidovića, a 1972. prešao u omladinski pogon Sarajeva.',
          'Za prvi tim Sarajeva zaigrao je 1973. U sezoni 1979/80. bio je najbolji strijelac jugoslavenske prve lige sa 17 golova, a 1979. proglašen je fudbalerom godine.',
          'U PSG je otišao u decembru 1982. Već u proljeće osvojio je Kup Francuske, s golom u finalu protiv Nantesa.',
          'Prvaci Francuske bili su 1986, prvi put u historiji kluba. Za PSG je upisao 85 golova i 95 asistencija.',
          'Posljednju sezonu odigrao je u drugoligašu Red Star iz okoline Pariza, pa se 1992. povukao.',
        ] },
        { title: 'Dres Jugoslavije', items: [
          'Dva svjetska prvenstva, 1982. u Španiji i 1990. u Italiji, i Evropsko prvenstvo 1984.',
          'Tri gola Italiji u Zagrebu u junu 1979, pa tri Argentini, tada svjetskom prvaku, u septembru iste godine.',
          'Godine 1990, s 35 godina, bio je među najboljima u ekipi Ivice Osima koja je stigla do četvrtfinala.',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Kao trener', text: [
          'Trenerski put krenuo je iz Cannesa, a onda se uglavnom vodio po Turskoj. Na klupu BiH sjeo je krajem 2009. i prvi meč, prijateljski protiv Gane u Sarajevu, dobio 2:1.',
          'Prve kvalifikacije, za Euro 2012, donijele su mnogo kritike i baraž s Portugalom. Sljedeće su donijele Brazil. Sušić nije volio duge konferencije ni velike riječi, a igrači su kod njega dobivali slobodu u napadu.',
          'Poslije lošeg starta kvalifikacija za Euro 2016. rastali su se u novembru 2014. Kasnije je s Akhisarsporom osvojio Turski superkup 2018.',
        ] },
        { type: 'facts', title: 'Priznanja', rows: [
          ['Fudbaler godine u Jugoslaviji', '1979.'], ['Zlatni igrač BiH (UEFA, 50 godina)', '2003.'], ['Najbolji igrač PSG-a svih vremena (France Football)', '2010.'], ['Trener godine u BiH', '2013.'],
        ] },
        { type: 'gallery', title: 'Iz pariškog perioda', items: [
          ['football-susicpsg', 'Sušić s loptom protiv Juventusa, Kup pobjednika kupova, novembar 1983.'],
        ] },
        { type: 'quotes', title: 'Stariji čitaoci se sjećaju', items: [
          ['Fadil O.', 'Na Koševu sam ga gledao kao dječak. Kad je dobio loptu, cijela tribina je ustala prije nego je išta uradio.', 'Sarajevo'],
          ['Senad R.', 'Radio sam u Francuskoj osamdesetih. Kad su čuli odakle sam, odmah su spominjali Sušića, pa sam dva dana bio glavni na poslu.', 'Zavidovići'],
        ] },
        { type: 'faq', title: 'Pitanja o Papetu', items: [
          ['Je li Sušić igrao za reprezentaciju BiH?', 'Nije. Igrao je za reprezentaciju Jugoslavije, jer je BiH tada bila njen dio. Za BiH je bio selektor.'],
          ['Je li bilo još fudbalera u porodici?', 'Stariji brat Sead igrao je fudbal, a bratov sin Tino-Sven Sušić bio je s njim na Mundijalu u Brazilu.'],
          ['Ima li knjiga o njemu?', 'Ima roman „Safet Sušić Pape” Zlatka Topčića iz 2007. godine.'],
        ] },
        { type: 'text', title: 'Saigrači o njemu', text: [
          'Darko Pančev, koji je s njim igrao u reprezentaciji Jugoslavije, rekao je da bi ostali trebali plaćati da igraju u istoj ekipi s Papetom i da je za napadača bio pravo blago. Njegove lopte su, kaže, znale pogoditi napadača prije nego što je ovaj shvatio da dolaze.',
          'Takvi opisi objašnjavaju zašto se u Parizu i danas njegov broj asistencija spominje češće od golova. U vrijeme kad asistencije niko nije posebno ni brojao, on ih je dijelio po pet na utakmici, kao protiv Bastije u septembru 1984.',
          'Nama mlađima ostali su snimci, često mutni. I na njima se vidi ono o čemu stariji pričaju: primi loptu leđima, napravi jedan pokret tijelom i protivnik ode na pogrešnu stranu. Dino to pušta djeci na telefonu prije vježbe driblinga.',
        ] },
      ],
      tip: 'Sušić je bio poznat po driblingu i dodavanju, a ne po snazi. Na treningu vježbajte dodavanje unutrašnjom i vanjskom stranom, s obje noge.',
    },
    {
      slug: 'zeljo-1985', img: 'football-grbavica', name: 'Željo 1985: tri minute do finala Kupa UEFA', cat: 'Historija', meta: '6 min čitanja', by: 'Mirza B.', date: '9. 10. 2026.',
      desc: 'Najbolja evropska sezona jednog bosanskohercegovačkog kluba.',
      intro: 'Pitajte bilo kojeg starijeg navijača Željezničara za 24. april 1985. i vidjet ćete kako se zamisli. Grbavica puna, 2:0 protiv Videotona, i samo nekoliko minuta do finala protiv Real Madrida. A onda gol u 87. minuti. Ovo je priča o ekipi koja je ipak otišla dalje nego iko od nas prije i poslije nje.',
      facts: [['Takmičenje', 'Kup UEFA 1984/85.'], ['Trener', 'Ivica Osim'], ['Domet', 'polufinale'], ['Ukupno s Videotonom', '3:4']],
      sections: [
        { title: 'Put do polufinala', items: [
          'Sliven (Bugarska): poraz 0:1 u gostima, pa 5:1 u Sarajevu.',
          'Sion (Švicarska): 2:1 kod kuće i 1:1 u gostima.',
          'Universitatea Craiova (Rumunija): 0:2 u gostima, a onda 4:0 kod kuće, preokret o kojem se još priča.',
          'Dinamo Minsk (Sovjetski Savez): 2:0 kod kuće i 1:1 u gostima.',
        ] },
        { title: 'Polufinale protiv Videotona', items: [
          'Prva utakmica u Székesfehérváru, 10. aprila: Videoton 3:1. Gol za Želju dao je Haris Škoro i ostavio nadu.',
          'Revanš na Grbavici, 24. aprila, pred oko 25.000 ljudi. Edin Bahtić je pogodio već u petoj minuti, Edin Ćurić u 72. i rezultat 2:0 vodio je Želju u finale po golovima u gostima.',
          'U 87. minuti Csuhay je smanjio na 2:1. Ukupno 4:3 za Mađare. Oni su u finalu izgubili od Real Madrida.',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Ekipa i vrijeme', text: [
          'Ivica Osim vodio je Želju od 1978. i gradio ekipu uglavnom od vlastite djece. Do tada je s njom već bio treći u Jugoslaviji i igrao finale Kupa 1981. Nije to bila ekipa skupih pojačanja nego momaka koji su se poznavali s Grbavice.',
          'Klub je i ranije znao put po Evropi. U sezoni 1971/72. stigao je do četvrtfinala Kupa UEFA, iste godine osvojio prvenstvo Jugoslavije, pa sljedeće jeseni igrao Kup prvaka protiv engleskog Derby Countyja. Tada su domaće utakmice igrane na Koševu jer se Grbavica obnavljala osam godina.',
        ] },
        { type: 'table', title: 'Željo u sezoni 1984/85, kolo po kolo', head: ['Protivnik', 'Ukupno', 'Ishod'], rows: [
          ['Sliven', '5:2', 'prolaz'], ['Sion', '3:2', 'prolaz'], ['Universitatea Craiova', '4:2', 'prolaz'], ['Dinamo Minsk', '3:1', 'prolaz'], ['Videoton', '3:4', 'eliminacija'],
        ] },
        { type: 'quotes', title: 'Bili smo tamo', items: [
          ['Mustafa K.', 'Poslije Csuhayevog gola nastala je takva tišina da sam čuo tramvaj s druge strane Miljacke.', 'Sarajevo'],
          ['Ljubica M.', 'Muž je došao kući i nije htio večerati. To se u našem braku desilo jednom.', 'Hrasno'],
        ] },
        { type: 'gallery', title: 'Grbavica nekad i sad', items: [
          ['football-grbavica60', 'Naselje Grbavica šezdesetih godina, sa stare razglednice'],
          ['football-kosevo', 'Koševo, gdje je Željo igrao dok se Grbavica obnavljala'],
        ] },
        { type: 'faq', title: 'Pitaju mlađi čitaoci', items: [
          ['Šta znači prolaz po golovima u gostima?', 'Ako je ukupan rezultat bio izjednačen, prolazio je onaj ko je dao više golova na tuđem terenu. UEFA je to pravilo ukinula od 2021.'],
          ['Zašto je finale s Realom toliko značilo?', 'Real Madrid je i tada bio najveće ime, a klub iz BiH nikad nije igrao evropsko finale. Nije ni poslije.'],
          ['Postoje li snimci?', 'Postoje dijelovi prijenosa i kratki sažeci. Kvalitet je onakav kakav je bio televizor tih godina, ali se tribina vidi sasvim dovoljno.'],
          ['Šta je bilo s Osimom poslije?', 'Godinu kasnije preuzeo je reprezentaciju Jugoslavije i s njom stigao do četvrtfinala Mundijala 1990.'],
        ] },
        { type: 'text', title: 'Zašto se to više neće lako ponoviti', text: [
          'Tada su najbolji igrači iz Jugoslavije rijetko odlazili vani prije kraja dvadesetih, pa je klub mogao godinama graditi istu ekipu. Danas talentovan dječak ode s osamnaest ili ranije, i trener svako ljeto slaže sve ispočetka.',
          'To ne znači da je nemoguće. Zrinjski je 2023. pokazao da naš klub može u grupnu fazu i uzeti bodove jačima od sebe. Od grupne faze do polufinala je dug put, ali bar znamo da vrata nisu zaključana.',
          'Mirza, koji ovo piše, te večeri nije bio na stadionu. Priču zna od oca, koji je svaki put ispriča malo drugačije, ali kraj je uvijek isti.',
        ] },
      ],
      tip: 'Ako imate u porodici nekoga ko je bio na stadionu te večeri, snimite mu priču. Ta generacija polako odlazi, a detalji se gube.',
    },
    {
      slug: 'ivica-osim', img: 'sport-osim', icon: 'trophy', name: 'Ivica Osim: trener kojeg su slušali od Grbavice do Japana', cat: 'Igrači', meta: '6 min čitanja', by: 'Emir H.', date: '2. 10. 2026.',
      desc: 'Od matematike i driblinga do selektora Jugoslavije i Japana.',
      intro: 'Ivica Osim, Švabo, rođen je u Sarajevu 6. maja 1941, a umro 1. maja 2022. Bio je odličan igrač, ali ga većina nas pamti kao trenera i kao čovjeka koji je u dvije rečenice mogao reći više nego drugi u satu.',
      facts: [['Rođen', '6. 5. 1941.'], ['Umro', '1. 5. 2022.'], ['Za Jugoslaviju', '16 nastupa, 8 golova'], ['Studirao', 'matematiku']],
      sections: [
        { title: 'Igrač', items: [
          'U Željezničaru je počeo 1959. i važio za driblera kojeg je teško zaustaviti.',
          'S Jugoslavijom je igrao na Olimpijskim igrama 1964. u Tokiju i na Evropskom prvenstvu 1968, gdje je ekipa stigla do finala, a on uvršten u idealni tim turnira.',
          'Kao stranac igrao je kratko u Holandiji, pa duže u Francuskoj: Strasbourg, Valenciennes i Sedan.',
        ] },
        { title: 'Trener', items: [
          'Željezničar (1978–1986): treće mjesto u prvenstvu, finale Kupa i polufinale Kupa UEFA.',
          'Jugoslavija (1986–1992): četvrtfinale Svjetskog prvenstva 1990, ispali na penale od Argentine, veći dio utakmice s igračem manje.',
          'Partizan (1991/92) i Panathinaikos (1992–1994): kup s oba kluba.',
          'Sturm iz Graza (1994–2002): prvak Austrije 1998. i 1999, više puta pobjednik kupa i Liga prvaka.',
          'JEF United (2003–2006): Liga kup Japana 2005. Zatim selektor Japana od 2006. dok ga u novembru 2007. nije zaustavio moždani udar.',
        ] },
      ],
      blocks: [
        { type: 'text', title: 'Zašto ga zovu učiteljem', text: [
          'Osim je tražio da igrači misle i trče u isto vrijeme. Trening mu je bio pun vježbi u kojima se pravila mijenjaju u hodu, pa niko ne može igrati napamet. U Japanu su po njemu pisali knjige, a mlađi treneri i danas prepričavaju njegove odgovore na konferencijama.',
          'Od aprila 2011. do kraja 2012. bio je predsjednik komiteta koji je vodio naš savez dok je BiH bila suspendovana iz međunarodnih takmičenja. Malo ko drugi bi mogao okupiti sve oko istog stola.',
          'Kad je 1992. dao ostavku na mjesto selektora, uradio je to teška srca. Reprezentacija je tada važila za jednu od jačih ekipa koje su se kvalifikovale za Euro.',
        ] },
        { type: 'table', title: 'Trofeji sa Sturmom', head: ['Takmičenje', 'Godine'], rows: [
          ['Prvenstvo Austrije', '1998, 1999'], ['Kup Austrije', '1996, 1997, 1999'], ['Superkup Austrije', '1996, 1998, 1999'],
        ] },
        { type: 'faq', title: 'Pitanja o Osimu', items: [
          ['Je li Osim bio igrač Sarajeva?', 'Nije. U Sarajevu je igrao samo za Željezničar, gdje je i počeo trenersku karijeru.'],
          ['Ko mu je sin u fudbalu?', 'Amar Osim, koji je igrao, a kasnije postao uspješan trener.'],
        ] },
        { type: 'quotes', title: 'Uspomene čitalaca', items: [
          ['Hamdija S.', 'Sina sam prvi put odveo na Grbavicu na utakmicu omladinaca. Od tada pita kad idemo opet, a ja se pravim da mi je teško.', 'Sarajevo'],
          ['Faruk B.', 'Živimo u Grazu. Ovdje ga ljudi spominju s osmijehom i dan-danas, a kad kažemo da smo iz Sarajeva, razgovor traje duže.', 'Graz'],
          ['Nusret A.', 'Njegove izjave nisu bile za naslove, trebalo ih je dvaput pročitati. Tek onda skontaš da te lijepo izribao.', 'Zenica'],
        ] },
        { type: 'text', title: 'Osim i Grbavica', text: [
          'Za Željine navijače on nije samo trener iz jedne dobre decenije. To je čovjek koji je na Grbavici počeo kao dječak iz željezničarske porodice, otac mu je radio kao mašinista na željeznici, i koji se klubu vraćao i kad je imao mnogo veće adrese.',
          'Kad danas gledamo ekipe koje vole loptu i ne boje se igrati iz odbrane, često se sjetimo njegovih. Imale su manje novca od protivnika, a nisu se tako ponašale.',
        ] },
        { type: 'text', title: 'Matematičar na klupi', text: [
          'Studirao je matematiku i često je govorio o fudbalu kao o zadatku koji ima više rješenja. Nije volio kad igrač izvede samo ono što mu je nacrtano na tabli.',
          'U redakciji se oko njega rijetko svađamo, što je kod nas prava rijetkost. Emir čuva isječke njegovih intervjua u staroj fascikli i kaže da ih prelista kad mu trening s djecom krene naopako. Obično nađe rečenicu koja ga spusti na zemlju.',
        ] },
      ],
      tip: 'Trenerima početnicima preporučujemo jednu njegovu naviku: poslije treninga pitati igrače šta su razumjeli, a ne samo šta su uradili.',
    },
    {
      slug: 'penal', img: 'sport-penal', icon: 'whistle', name: 'Penal: šta smije golman, a šta izvođač', cat: 'Pravila', meta: '5 min čitanja', by: 'Redakcija', date: '22. 9. 2026.',
      desc: 'Jedanaesterac od prekršaja do serije poslije produžetaka.',
      intro: 'Poslije marta 2026. kod nas svi znaju šta znači serija penala. Ipak, na pitanje smije li golman krenuti s linije ili šta biva kad izvođač poskoči i dva puta zakači loptu, na tribini dobijete tri različita odgovora.',
      facts: [['Udaljenost', '11 m'], ['Ostali igrači', 'najmanje 9,15 m od tačke'], ['Serija', 'po 5 udaraca']],
      sections: [
        { title: 'Kada se sudi', items: [
          'Kad igrač u svom kaznenom prostoru napravi prekršaj za koji bi inače bio direktni slobodni udarac: obaranje, držanje, igranje rukom.',
          'Mjesto prekršaja nije bitno. Bilo gdje unutar šesnaesterca, lopta ide na bijelu tačku.',
        ] },
        { title: 'Izvođač', items: [
          'Mora se unaprijed znati ko puca.',
          'Smije zastajkivati i varati u zaletu, ali ne smije lažirati udarac kad je zalet završen.',
          'Lopta mora krenuti naprijed. Ako udari stativu i vrati se, ne smije je ponovo dirnuti prije nekog drugog.',
          'Od 2025: ako slučajno dodirne loptu dva puta i da gol, penal se ponavlja. Ako promaši, protivnik dobiva indirektni udarac, a u seriji se računa kao promašaj.',
        ] },
        { title: 'Golman', items: [
          'Stoji na gol-liniji okrenut prema izvođaču i ne dira stative, prečku ni mrežu.',
          'U trenutku udarca barem dio jednog stopala mora biti na liniji ili u njenoj ravni.',
          'Smije se kretati lijevo i desno po liniji, mahati rukama i skakati u mjestu.',
        ] },
      ],
      blocks: [
        { type: 'steps', title: 'Kako ide serija poslije produžetaka', items: [
          ['Žrijeb', 'Sudija novčićem određuje gol na koji se puca, a drugim bacanjem ko bira hoće li pucati prvi.'],
          ['Ko smije pucati', 'Samo igrači koji su na terenu kad utakmica završi. Ekipe se izjednače po broju.'],
          ['Pet na pet', 'Naizmjence. Serija se prekida čim jedna strana više ne može biti stignuta.'],
          ['Ako je izjednačeno', 'Puca se po jedan udarac dok jedna ekipa ne povede poslije istog broja pokušaja.'],
          ['Niko dvaput prije reda', 'Svi koji imaju pravo moraju pucati prije nego što iko puca drugi put.'],
        ] },
        { type: 'table', title: 'Dvije naše serije iz 2026.', head: ['Utakmica', 'Poslije 120 min', 'Penali'], rows: [
          ['Wales – BiH, Cardiff', '1:1', '2:4'], ['BiH – Italija, Zenica', '1:1', '4:1'],
        ] },
        { type: 'faq', title: 'Sporne situacije', items: [
          ['Golman krene s linije, a lopta ode pored gola. Ponavlja li se?', 'U pravilu ne, ako golman time nije uticao na izvođača.'],
          ['Saigrač uleti u kazneni prostor prije udarca i ne dira loptu?', 'Sudija reaguje samo ako je to imalo uticaja na ishod.'],
          ['Može li se penal dodati saigraču?', 'Može, ako lopta ide naprijed, a saigrač uđe u prostor tek nakon udarca.'],
        ] },
        { type: 'text', title: 'Šta se dešava u glavi', text: [
          'Penal nije samo tehnika. Od sredine terena do bijele tačke ima četrdesetak metara i to je najduža šetnja u fudbalu. Golman tu nema šta izgubiti, svi očekuju gol, a izvođač nosi cijelu tribinu na leđima.',
          'Zato treneri savjetuju rutinu: ista namještena lopta, isti broj koraka, jedan duboki udah i udarac bez gledanja u golmana. Rutina ne garantuje gol, ali ne ostavlja mjesta za predomišljanje.',
          'Kad dijete promaši, prvo što treba čuti od vas je da je imalo hrabrosti stati na tačku. Analiza može sutra, a može i nikad.',
        ] },
        { type: 'quotes', title: 'Vaši penali', items: [
          ['Sead M.', 'Na turniru mjesnih zajednica promašio sam odlučujući penal 1996. Komšija me i danas pozdravlja sa „kud si ono gledao”.', 'Lukavac'],
          ['Ajla K.', 'Kćerka brani na golu i kaže da najviše voli penale, jer ako primi, niko nije ljut na nju. Ima deset godina i već sve razumije.', 'Brčko'],
        ] },
        { type: 'text', title: 'Vježba za trening', text: [
          'Podijelite gol trakom na tri dijela. Svako dijete prije zaleta tiho kaže treneru koji dio gađa. Bod se dobija samo za pogođen dio, a ne za bilo kakav gol. Golmani u istoj vježbi uče čekati udarac umjesto da se unaprijed bace.',
          'Na kraju zamijenite uloge, pa neka i golmani pucaju. Poslije toga manje komentarišu tuđe promašaje.',
        ] },
      ],
      tip: 'Djeci na treningu ne govorite gdje da pucaju. Neka odluče prije zaleta i ne mijenjaju. Najviše penala se promaši kad se predomisliš na pola puta.',
    },
    {
      slug: 'lopta-i-kopacke', img: 'football-stare', name: 'Lopta i kopačke za dijete: šta kupiti, a šta ne', cat: 'Za djecu', meta: '5 min čitanja', by: 'Amela S.', date: '11. 9. 2026.',
      desc: 'Veličina lopte, vrsta đona i nekoliko stvari na kojima se može uštedjeti.',
      intro: 'Svake jeseni dobijamo isto pitanje: dijete krenulo na fudbal, šta mu treba? Manje nego što piše na reklamama. Ispod je ono što smo sami naučili, često na skupljim greškama, kupujući svojoj djeci i sestrićima.',
      facts: [['Lopta do 8 godina', 'broj 3'], ['Od 8 do 12', 'broj 4'], ['Stariji', 'broj 5']],
      sections: [
        { title: 'Lopta', items: [
          'Manja i lakša lopta za mlađe nije igračka: dijete je lakše zaustavi i ne boji je se.',
          'Za dvorište i beton uzmite loptu s debljim omotačem; lakirane ljepotice se brzo oljušte.',
          'Pumpajte prema oznaci na lopti, obično pored ventila. Tvrda kao kamen ne pomaže nikome.',
        ] },
        { title: 'Kopačke po podlozi', items: [
          'Prava trava: čepovi srednje dužine, oznaka FG.',
          'Umjetna trava: više kratkih čepova, oznaka AG ili TF. Dugi čepovi na vještačkoj travi opterećuju koljena.',
          'Dvorana: ravan đon koji ne ostavlja tragove, oznaka IC.',
        ] },
        { title: 'Štitnici i ostalo', items: [
          'Štitnici za potkoljenice obavezni su na utakmicama. Uzmite one koji ne klize, a čarape preko njih moraju ih pokrivati.',
          'Lančići, satovi i naušnice skidaju se prije treninga.',
          'Rukavice za golmana tek kad dijete zaista želi stajati na golu duže od mjesec dana.',
        ] },
      ],
      blocks: [
        { type: 'table', title: 'Gdje štedjeti, a gdje ne', head: ['Stvar', 'Naš savjet'], rows: [
          ['Kopačke', 'Srednja klasa je dovoljna. Bitnija je veličina od modela.'], ['Dres kluba', 'Lijep poklon, za trening nepotreban'], ['Štitnici', 'Ne kupovati najtanje'], ['Lopta', 'Jedna pristojna traje dvije godine'], ['Torba', 'Bilo koja s odvojenim dijelom za obuću'],
        ] },
        { type: 'text', title: 'Veličina kopačke', text: [
          'Ne kupujte dva broja veće „da potraje”. Palac treba imati otprilike prst prostora, a peta ne smije klizati. Probajte uvijek u čarapama za trening i neka dijete u prodavnici potrči i naglo stane.',
          'Stare kopačke starijeg brata su u redu ako đon nije iskrivljen i čepovi nisu pohabani na jednu stranu.',
        ] },
        { type: 'gallery', title: 'Kopačke kroz decenije', items: [
          ['football-kopacke', 'Džekine kopačke Adidas Predator, snimljene u Singapuru'],
          ['football-korner', 'Kornerska zastavica'],
          ['football-loptamreza', 'Lopte iza gola, obavezan prizor poslije svakog treninga'],
        ] },
        { type: 'quotes', title: 'Iskustva roditelja', items: [
          ['Sanela D.', 'Kupila sam kopačke za travu, a oni treniraju na vještačkoj. Poslije mjesec dana čepovi k’o olovke.', 'Banja Luka'],
          ['Elvir J.', 'Broj tri je pravo otkriće. Mala ga napokon zaustavi, a ne pobjegne mu pod auto.', 'Travnik'],
        ] },
        { type: 'steps', title: 'Kako probamo kopačke u prodavnici', items: [
          ['Poslije podne', 'Noge su tada malo veće nego ujutro, pa nećete kupiti tijesne.'],
          ['U čarapama za trening', 'I sa štitnicima ako idu uz čarapu. Tanka ljetna čarapa vara.'],
          ['Pertle do kraja', 'Zavežite kao za utakmicu, pa tek onda pitajte je li udobno.'],
          ['Trk i kočenje', 'Nekoliko brzih koraka, nagli stop i promjena pravca. Peta ne smije iskakati.'],
          ['Pogled na đon', 'Čepovi trebaju odgovarati podlozi na kojoj trenira većinu godine, a ne onoj gdje igra jednom mjesečno.'],
        ] },
        { type: 'faq', title: 'Još sitnica o opremi', items: [
          ['Treba li dijete imati svoju loptu?', 'Vrijedi je imati. Dijete koje ima loptu kod kuće dodiruje je svaki dan, i to se vidi brže nego bilo koji kamp.'],
          ['Kako čistiti loptu?', 'Vlažnom krpom i malo blagog sapuna, pa sušenje na sobnoj temperaturi. Ne ostavljajte je u autu po suncu.'],
          ['Kad mijenjati štitnike?', 'Kad puknu ili postanu prekratki. Trebaju pokrivati veći dio potkoljenice.'],
        ] },
        { type: 'text', title: 'Koliko to sve košta', text: [
          'Cijene se mijenjaju, pa ih ne pišemo. Naš red prioriteta je ovaj: prvo patike ili kopačke po mjeri, zatim štitnici, onda lopta. Sve ostalo može sačekati rođendan.',
          'Pitajte u klubu postoji li zamjena opreme među roditeljima. Djeca prerastu kopačke prije nego ih pohabaju, pa u svlačionici često ima sasvim dobrih pari koji čekaju manju nogu.',
          'I još nešto što smo naučili teže: ne dajte skupu opremu kao nagradu za dobru igru. Bolje da dijete zna kako kopačke ima zato što trenira, a ne zato što je dalo gol. Onda poslije loše utakmice nema osjećaj da ih nije zaslužilo.',
        ] },
      ],
      tip: 'Operite i osušite kopačke poslije blata, ali nikako na radijatoru. Koža popuca, a ljepilo popusti.',
    },
/*ITEMS*/
  ],
  catText: {
    'Historija': 'Ovdje su tekstovi o velikim godinama: Mundijali 2014. i 2026, Željina evropska proljeća, sarajevski derbi, Bilino polje i godine osnivanja klubova. Kad god možemo, provjeravamo datume i rezultate na više mjesta, a gdje se izvori ne slažu, to i napišemo. Ako ste bili na nekoj od utakmica i pamtite drugačije, javite nam.',
    'Igrači': 'Portreti ljudi koje smo gledali uživo ili preko starih snimaka: od Sušića i Osima do Pjanića, Džeke i Barbareza. Ne pravimo rang-liste ko je najbolji svih vremena, jer se oko toga posvađamo već na prvoj kahvi. Zanima nas kako je neko došao do velikog fudbala i šta je na tom putu radio drugačije od drugih.',
    'Pravila': 'Pravila objašnjena bez sudijskog rječnika, za navijače i za roditelje koji stoje uz ogradu. Fudbalska pravila se mijenjaju češće nego što mislimo, pa uz novije izmjene pišemo od koje godine vrijede. Za službeno tumačenje uvijek je mjerodavan tekst Pravila igre, a ne naš sažetak.',
    'Za djecu': 'Vježbe, zagrijavanje i oprema za najmlađe. Sve što predlažemo isprobali smo na vlastitim treninzima ili s djecom iz naših porodica. Nismo ljekari ni kondicioni treneri, pa za povrede i posebne zdravstvene situacije pitajte stručnjaka. Za sve ostalo dovoljni su lopta, malo prostora i strpljenje.',
/*CATTEXT*/
  },
  about: { title: 'O nama', text: [
    'Arena 387 je sportski portal nekoliko prijatelja koji uz sport odrastaju, pa i stare. Ime je pozivni broj Bosne i Hercegovine. Pišemo o historiji naših klubova, o igračima koje pamtimo, o pravilima igre i o tome kako djeci približiti loptu a da im se ne ogadi.',
    'Krenuli smo u proljeće 2019. godine, poslije jedne rasprave na kahvi o tome ko je dao koji gol i koje godine. Nismo se mogli složiti, provjerili smo, ispostavilo se da je troje od nas četvero griješilo. Od tada zapisujemo.',
    'Emir H. je iz Sarajeva i najviše piše o historiji i derbijima. Ima kutiju s ulaznicama koju njegova supruga prijeti baciti svako proljeće. Dino K. piše o igračima i jedini među nama gleda strane lige redovno. Mirza B. je iz Zenice, voli stadione i fotografiše tribine prije nego teren. Amela S. trenira najmlađe u jednom malom klubu i zahvaljujući njoj imamo rubriku za djecu koja nije samo teorija.',
    'Ne živimo od ovoga. Svi imamo druge poslove, pa tekstovi izlaze kad stignemo, obično dva ili tri mjesečno, a ljeti i tokom velikih takmičenja nešto češće. Ne obećavamo rezultate uživo ni vijesti iz sata u sat. Za to postoje portali, a mi volimo pisati kad se prašina slegne.',
    'Kako nastaje jedan tekst: neko predloži temu, napiše prvu verziju, a onda je još jedan od nas pročita i provjeri brojke. Datume, rezultate i godine osnivanja uzimamo iz službenih izvještaja, stranica klubova i saveza te enciklopedijskih izvora, i tražimo da se poklope. Kad se ne poklope, napišemo da se ne poklapaju.',
    'Mišljenja su naša i ne moraju biti vaša. Nismo ničiji službeni glasnik, ne pripadamo nijednom klubu kao organizaciji i ne primamo novac od klubova, sponzora ni oglašivača. Među nama ima navijača i Željezničara i Sarajeva i Čelika, pa se o nekim rečenicama glasa.',
    'Fotografije na blogu uglavnom su s Wikimedia Commonsa, gdje ih ljudi dijele pod slobodnim licencama. Spisak autora je na stranici Fotografije u dnu svake stranice. Ako imate stare slike s tribina koje biste podijelili pod takvom licencom, rado ćemo ih objaviti i potpisati.',
    'Imamo i savjete za najmlađe: kako se zagrijati, kako vježbati kod kuće i kako uživati u igri. Fudbal je najljepši kad je igra, i to se trudimo ne zaboraviti ni kad pišemo o penalima.',
'Šta nas najviše raduje? Kad se javi neko ko je stvarno bio tamo. Jedan čitalac nam je ispravio minutu gola iz sjećanja i bio u pravu, drugi je poslao fotografiju programa utakmice koji je četrdeset godina stajao u kuharici njegove mame. Takve sitnice ne možete naći pretragom.',
    'Ne znamo sve i ne pravimo se. Ženski fudbal, niže lige i futsal pratimo slabo, i to je rupa koju bismo voljeli popuniti s nekim ko te teme poznaje. Ako ste to vi, na stranici Kako nam pisati piše kako da se javite.',
'Na blogu nema iskačućih prozora ni odbrojavanja prije teksta. Stranica je namjerno jednostavna, jer mnogi nas čitaju na telefonu u autobusu ili na tribini između dva poluvremena. Pišemo tako da se tekst može prekinuti na pola i nastaviti sutra.',
    'Hvala što čitate. Vidimo se na nekoj tribini, vjerovatno onoj gdje puše.',
/*ABOUT*/
  ] },
  footer: '© 2019–2026 Arena 387. Tekstovi su naši, fotografije s Wikimedia Commons uz navedene autore.',
  list: { title: 'Datumi koje pamtimo', rows: [
    ['Željezničar prvak Jugoslavije', '1972.'], ['Velež osvaja Kup Jugoslavije', '1981. i 1986.'], ['Sarajevo prvak Jugoslavije', '1967. i 1985.'], ['Borac osvaja Kup kao drugoligaš', '1988.'],
    ['Prva službena utakmica reprezentacije, Tirana', '30. 11. 1995.'], ['Plasman na prvi Mundijal', '15. 10. 2013.'], ['Ibiševićev prvi mundijalski gol', '15. 6. 2014.'],
    ['Penali protiv Italije u Zenici', '31. 3. 2026.'], ['Prva nokaut utakmica, protiv SAD-a', '1. 7. 2026.'], ['Džekin oproštaj od reprezentacije', '2. 10. 2026.'],
/*LIST*/
  ] },
  home: [
    { type: 'table', title: 'Klubovi o kojima najviše pišemo', head: ['Klub', 'Od', 'Stadion', 'PL'], rows: [
      ['Zrinjski (Mostar)', '1905.', 'Bijeli Brijeg', '9'],
      ['Sloboda (Tuzla)', '1919.', 'Tušanj', '0'],
      ['Željezničar (Sarajevo)', '1921.', 'Grbavica', '5'],
      ['Velež (Mostar)', '1922.', 'Rođeni', '0'],
      ['Borac (Banja Luka)', '1926.', 'Gradski', '4'],
      ['Čelik (Zenica)', '1945.', 'Bilino polje', '0'],
      ['FK Sarajevo', '1946.', 'Koševo', '4'],
    ], note: 'Od: godina osnivanja. PL: titule od osnivanja Premijer lige 2000. godine, zaključno sa sezonom 2025/26. Van tabele Široki Brijeg ima dvije, a Modriča i Leotar po jednu. Jugoslavenske i ranije titule nisu uračunate.' },
    { type: 'cards', title: 'Stadioni i priče s njih', intro: 'Nismo bili na svima ove sezone, ali na svakom smo bar jednom sjedili. Kliknite za cijelu priču.', items: [
      { title: 'Bilino polje', img: 'football-bilino', meta: 'Zenica, od 1972.', text: 'Tribine uz samu liniju, istočna strana koja pjeva i večer kad je Italija otišla kući. Kako mi idemo na utakmicu i gdje ostavljamo auto.', href: '#/clanak/bilino-polje' },
      { title: 'Grbavica', img: 'football-grbavica', meta: 'Sarajevo, od 1953.', text: 'Dolina ćupova i revanš s Videotonom 1985. Priča o ekipi Ivice Osima koju dio grada još nije prebolio.', href: '#/clanak/zeljo-1985' },
      { title: 'Koševo', img: 'football-kosevo', meta: 'Sarajevo', text: 'Olimpijski stadion iz 1984, dom Sarajeva i mjesto s najvećom posjetom derbija. Ime nosi Asim Ferhatović Hase.', href: '#/clanak/sarajevski-derbi' },
      { title: 'Bijeli Brijeg', img: 'football-bijeli', meta: 'Mostar', text: 'Planina iza gola i crkveni toranj preko puta. Danas domaćin Zrinjskom, nekad Veležu iz njegovih najboljih godina.', href: '#/clanak/klubovi-i-stadioni' },
      { title: 'Tušanj', img: 'football-tusanj', meta: 'Tuzla', text: 'Betonska tribina, reflektori od 1979. i Sloboda koja je 1971. igrala finale Kupa Jugoslavije protiv Crvene zvezde.', href: '#/clanak/klubovi-i-stadioni' },
      { title: 'Rođeni', img: 'football-rodjeni', meta: 'Mostar', text: 'Novi dom Veleža s pogledom na brda. Manji od Bijelog Brijega, ali crvena tribina se vidi izdaleka.', href: '#/clanak/klubovi-i-stadioni' },
    ] },
    { type: 'text', title: 'Šta ima novo', text: [
      'Decembar je kod nas mjesec sređivanja. Zimska pauza je počela, pa imamo vremena za tekstove koji traže više kopanja. Ovih dana dovršavamo priču o Mundijalu 2026. s vašim komentarima, a na listi za proljeće su Velež iz osamdesetih i Borac koji je 1988. kao drugoligaš osvojio Kup Jugoslavije.',
      'Ako imate programe utakmica, stare ulaznice ili fotografije s tribina iz tih godina, javite se. Ne trebamo originale, dobra slika telefonom je sasvim dovoljna, uz dozvolu da je objavimo i vaše ime kakvo želite da piše.',
      'Jedna molba: kad nađete grešku u datumu ili rezultatu, napišite i odakle imate tačan podatak. Lakše nam je provjeriti i ispraviti isti dan.',
    ] },
    { type: 'table', title: 'Kutak za pravila: šta se viče, a šta piše', head: ['S tribine', 'Pravilo kaže'], rows: [
      ['„Ofsajd, iz auta je!”', 'Iz auta nema ofsajda, kao ni iz kornera i udarca od gola.'],
      ['„Ruka u ofsajdu!”', 'Ruke se pri procjeni ofsajda ne računaju, ni golmanove.'],
      ['„Golman je krenuo s linije!”', 'Dovoljno je da dio jednog stopala bude na liniji ili u njenoj ravni kad se puca.'],
      ['„Drži loptu već pola sata!”', 'Od 2025. golman ima osam sekundi, poslije toga je korner za protivnika.'],
      ['„Lopta je prešla, pola joj je unutra!”', 'Gol ili aut su tek kad cijela lopta pređe cijelu liniju.'],
      ['„Vrati golmanu!”', 'Može, ali je golman tada ne smije uzeti rukom ako mu je namjerno dodana nogom.'],
    ] },
    { type: 'gallery', title: 'Iz albuma', items: [
      ['football-qatar', 'Seattle, 24. juna 2026: himne prije utakmice s Katarom'],
      ['football-huddle', 'Zenica, dogovor u krugu'],
      ['football-susicpsg', 'Pape protiv Juventusa 1983.'],
      ['football-pjanic18', 'Pjanić protiv Reala 2018.'],
      ['football-grbavica60', 'Grbavica na staroj razglednici'],
      ['football-kopacke', 'Džekine kopačke'],
      ['football-korner', 'Ugao terena i zastavica'],
      ['football-zastavica', 'Posao koji niko ne hvali'],
      ['football-loptamreza', 'Poslije treninga'],
    ] },
    { type: 'quotes', title: 'Iz komentara čitalaca', items: [
      ['Adnan P.', 'Tekst o Željinoj 1985. pročitao sam ocu naglas. Ispravio vas je samo jednom: kaže da je bilo hladnije nego što se piše.', 'Sarajevo'],
      ['Mirela G.', 'Sin ima sedam godina i vježbe sa zidom radimo već mjesec. Komšije se ne žale, još.', 'Doboj'],
      ['Ramiz H.', 'Napišite nešto i o nižim ligama. Kod nas se nedjeljom skupi dvjesto ljudi i to je isto fudbal.', 'Gračanica'],
      ['Jasmin Š.', 'Za Koševo dodajte da se sa gornjih redova vidi pola grada. Meni je to bilo važnije od rezultata.', 'Sarajevo'],
      ['Dženana A.', 'Napokon sam shvatila ofsajd. Muž mi to objašnjava deset godina i uvijek se naljuti.', 'Mostar'],
      ['Goran M.', 'Čelik je bio i ostao. Pišite više o Zenici, niste svi iz Sarajeva.', 'Zenica'],
      ['Edin F.', 'Gledao sam Barbareza uživo u Hamburgu. Trčao je kao da mu plaćaju po metru.', 'Njemačka'],
    ] },
    { type: 'faq', title: 'Pitaju nas čitaoci', items: [
      ['Objavljujete li rezultate uživo?', 'Ne. Pišemo priče i objašnjenja, a rezultate ubacujemo tek kad su zvanični.'],
      ['Mogu li predložiti temu?', 'Naravno. Najdraže su nam teme iz manjih klubova i gradova, gdje ima šta zapisati, a niko to nije uradio.'],
      ['Smijem li koristiti vaš tekst za školski rad?', 'Smijete, uz navođenje bloga i datuma članka. Za ozbiljnije radove provjerite i izvore koje sami koristimo.'],
      ['Zašto nema transfer vijesti?', 'Mijenjaju se svaki sat i pola ih se nikad ne desi. To ostavljamo drugima.'],
      ['Imate li rubriku o ženskom fudbalu?', 'Još nemamo. Želimo je raditi kako treba, s nekim ko tu ligu prati redovno. Ako ste to vi, javite se.'],
      ['Koliko često izlaze novi tekstovi?', 'Dva do tri mjesečno, češće kad igra reprezentacija.'],
    ] },
/*HOME*/
  ],
  pages: [
    { slug: 'pravila-igre', title: 'Pravila igre za navijače', blocks: [
      { type: 'text', title: 'Zašto ova stranica', text: [
        'Službena Pravila igre objavljuje IFAB i imaju sedamnaest poglavlja. Niko od nas ih ne čita pred spavanje, ali se na tribini raspravlja kao da smo ih svi napisali. Ovdje smo izdvojili ono o čemu se najviše viče, običnim jezikom. Ako se naš sažetak i službeni tekst razlikuju, važi službeni tekst.',
        'Takmičenja mogu sama propisati neke stvari, na primjer trajanje poluvremena kod mlađih kategorija ili broj zamjena u nižim ligama. Zato ono što važi u Ligi prvaka ne mora važiti na nedjeljnoj utakmici vašeg komšije.',
      ] },
      { type: 'facts', title: 'Sedamnaest pravila, ukratko', rows: [
        ['1 do 4', 'teren, lopta, igrači, oprema'], ['5 i 6', 'sudija i njegovi asistenti'], ['7 i 8', 'trajanje i početak igre'], ['9 i 10', 'lopta u igri, ishod'], ['11 i 12', 'ofsajd, prekršaji'], ['13 i 14', 'slobodni udarci i penal'], ['15 do 17', 'aut, udarac od gola, korner'],
      ] },
      { type: 'table', title: 'Direktni ili indirektni udarac', head: ['Šta je urađeno', 'Sudi se'], rows: [
        ['Udaranje, saplitanje, guranje, naskakanje', 'direktni, u šesnaestercu penal'],
        ['Držanje protivnika', 'direktni'],
        ['Namjerno igranje rukom', 'direktni'],
        ['Ofsajd', 'indirektni'],
        ['Golman uzme namjerno vraćenu loptu', 'indirektni'],
        ['Opasna igra bez kontakta, na primjer visoka noga', 'indirektni'],
        ['Ometanje golmana dok izbacuje loptu', 'indirektni'],
      ], note: 'Kod indirektnog udarca sudija drži ruku podignutu dok lopta ne dirne još nekog ili ne izađe iz igre.' },
      { type: 'steps', title: 'Kako sudija daje prednost', items: [
        ['Vidi prekršaj', 'Ne zvižduče odmah nego procjenjuje ima li ekipa koja je oštećena bolju priliku ako se igra nastavi.'],
        ['Pokaže prednost', 'Ispruži obje ruke naprijed. To znači: vidio sam, igrajte.'],
        ['Prati nekoliko sekundi', 'Ako se prednost ne ostvari, može se vratiti i suditi prvobitni prekršaj.'],
        ['Karton poslije', 'Ako je prekršaj bio za karton, pokazuje ga na prvom prekidu. Igrač ne izbjegne kaznu zato što je igra tekla.'],
      ] },
      { type: 'faq', title: 'Kartoni', items: [
        ['Za šta je žuti karton?', 'Za nesportsko ponašanje, prigovaranje sudiji, odugovlačenje, nepoštivanje udaljenosti kod prekida i uporno kršenje pravila.'],
        ['Za šta je direktni crveni?', 'Na primjer za grubu igru, pljuvanje, sprječavanje očite prilike za gol rukom ili prekršajem, i uvredljive riječi.'],
        ['Može li trener dobiti karton?', 'Može. Od 2019. kartoni se pokazuju i članovima stručnog štaba na klupi.'],
        ['Smije li isključeni igrač sjediti na klupi?', 'Ne. Mora napustiti teren i tehnički prostor.'],
        ['Ko smije razgovarati sa sudijom?', 'Kapiten. Posljednjih godina sudije sve strože vraćaju ostale igrače koji se skupe oko njih.'],
      ] },
      { type: 'text', title: 'Kako mi gledamo na sudije', text: [
        'Među nama je jedan koji je sudio omladinske utakmice dvije sezone i od tada se ne dere na sudije. Kaže da se odluka donosi za pola sekunde, iz jednog ugla, dok ti neko s ograde objašnjava da si slijep.',
        'Ne kažemo da sudija ne griješi. Griješi, i to nekad baš na vašu štetu. Ali dijete koje vas gleda s tribine uči kako se ponaša prema nekome ko je pogriješio. To vrijedi više od jednog neopravdanog kornera.',
      ] },
      { type: 'text', title: 'Izmjene svake godine', text: [
        'IFAB uglavnom jednom godišnje donosi izmjene koje na snagu stupaju ljeti, prije nove sezone. Zato ono što ste naučili prije deset godina možda više ne važi: danas golman ima osam sekundi da pusti loptu iz ruku, trener može dobiti karton, a ekipa ima pet zamjena. Kad primijetimo novu izmjenu koja se tiče i amaterskog fudbala, dopunimo ovu stranicu.',
      ] },
    ] },
    { slug: 'rjecnik', title: 'Mali fudbalski rječnik', blocks: [
      { type: 'text', title: 'Riječi s tribine i terena', text: [
        'Kod nas se govori mješavina službenih izraza, starih riječi iz njemačkog i engleskog i onoga što se izmisli na licu mjesta. Dio ovih riječi mlađi više ne koriste, a mi ih volimo. Ako znate neku iz svog kraja koja nedostaje, pošaljite je s primjerom rečenice.',
      ] },
      { type: 'table', title: 'Od A do D', head: ['Riječ', 'Šta znači'], rows: [
        ['Aut', 'Ubacivanje lopte rukama sa strane terena. Stariji kažu i „autić” za kratko ubacivanje.'],
        ['Bek', 'Odbrambeni igrač, najčešće uz aut liniju: desni bek, lijevi bek.'],
        ['Bunar', 'Lopta provučena protivniku kroz noge. Onaj kome se desi to ne zaboravlja cijeli dan.'],
        ['Centaršut', 'Dodavanje s krila pred gol, visoko ili po zemlji.'],
        ['Dribling', 'Prolazak pored protivnika s loptom u nogama.'],
        ['Dupli pas', 'Dodaš saigraču i odmah trčiš da ti vrati iza leđa protivnika.'],
      ] },
      { type: 'table', title: 'Od F do M', head: ['Riječ', 'Šta znači'], rows: [
        ['Faul', 'Prekršaj. Riječ iz engleskog koju razumije i dijete od tri godine.'],
        ['Felš', 'Udarac koji lopti daje rotaciju pa ona skreće u letu.'],
        ['Gol-razlika', 'Razlika datih i primljenih golova. U Brazil nas je odvela baš ona.'],
        ['Korner', 'Udarac iz ugla. „Tri kornera, penal” je pravilo samo na ulici.'],
        ['Krilo', 'Igrač koji igra uz aut liniju u napadu.'],
        ['Libero', 'Posljednji odbrambeni igrač bez zaduženja na jednog protivnika. Danas skoro nestao.'],
        ['Mrtvi ugao', 'Gornji ugao gola do kojeg golman teško stiže. U narodu poznatiji kao „rašlje”.'],
      ] },
      { type: 'table', title: 'Od N do Ž', head: ['Riječ', 'Šta znači'], rows: [
        ['Nadoknada', 'Vrijeme koje sudija dodaje na kraju poluvremena.'],
        ['Produžeci', 'Dva dijela po 15 minuta kad nokaut utakmica završi neriješeno.'],
        ['Šesnaesterac', 'Kazneni prostor, nazvan po 16,5 metara.'],
        ['Špic', 'Najistureniji napadač. Džeko je većinu karijere bio upravo to.'],
        ['Stativa', 'Uspravni dio okvira gola. Vodoravni je prečka.'],
        ['Zicer', 'Prilika koju je teže promašiti nego iskoristiti, a ipak se promaši.'],
        ['Živi zid', 'Igrači poredani između lopte i gola kod slobodnog udarca.'],
      ] },
      { type: 'faq', title: 'Sporne riječi', items: [
        ['Fudbal ili nogomet?', 'Obje riječi su ispravne i obje se kod nas koriste. Mi pišemo fudbal jer tako govorimo. Nazive klubova ostavljamo onako kako ih klub piše.'],
        ['Jedanaesterac ili penal?', 'Isto je. Na tribini penal, u zapisniku kazneni udarac.'],
        ['Šta je „petarda”?', 'Pet golova na jednoj utakmici, uglavnom primljenih od protivnika kojeg niste shvatili ozbiljno.'],
        ['Zašto „derbi”?', 'Riječ je došla iz engleskog, a danas znači utakmicu dva rivala, najčešće iz istog grada.'],
      ] },
      { type: 'text', title: 'Rečenice koje smo čuli', text: [
        '„Ma on ti je igrao u drugoj ligi, a ti mu pričaš.” „Sudija, gdje ti je druga zastavica?” „Dodaj, nisi sam!” „Ko je na stativi?” Ovo posljednje viče svaki golman kod kornera, a niko se ne javi.',
        'Ako imate svoju omiljenu, pošaljite. Najbolje ćemo dodati na ovu stranicu uz ime mjesta odakle dolaze.',
      ] },
      { type: 'table', title: 'Riječi koje polako nestaju', head: ['Riječ', 'Šta znači'], rows: [
        ['Halfo', 'Nekad igrač sredine terena, od engleskog half.'], ['Golgeter', 'Strijelac koji se ne pita je li gol lijep.'], ['Fliper', 'Situacija u kojoj lopta odskače od nogu pred golom.'], ['Kopanje', 'Igra bez plana, samo da lopta ide dalje od svog gola.'], ['Čvaka', 'Kad igrač sam sebi namjesti priliku pa je upropasti.'],
      ], note: 'Značenja su onakva kakva smo ih čuli kod kuće i na tribinama. U vašem kraju mogu biti drugačija.' },
    ] },
{ slug: 'za-roditelje-i-trenere', title: 'Za roditelje i trenere', blocks: [
      { type: 'text', title: 'Kako mi radimo s najmlađima', text: [
        'Ovu stranicu uglavnom piše Amela, koja subotom i utorkom drži trening za djecu od šest do deset godina. Nema tu velike nauke. Ima sat i četvrt, petnaestak djece, jedna torba čunjeva i roditelji uz ogradu koji bi svi htjeli dati pokoji savjet.',
        'Osnovno pravilo kod nas je da svako dijete dodirne loptu što više puta. Red od deset djece koji čeka na jedan šut je izgubljeno vrijeme. Zato pravimo male grupe i male golove, a velika utakmica na cijelom terenu je nagrada, ne trening.',
        'Do desete godine ne vodimo tabelu i ne proglašavamo najboljeg strijelca. Djeca sama znaju rezultat do posljednjeg gola, ali to je njihova stvar.',
      ] },
      { type: 'table', title: 'Kako izgleda naš trening', head: ['Dio', 'Šta radimo', 'Minuta'], rows: [
        ['Dolazak', 'slobodna igra loptom, ko stigne ranije', '10'],
        ['Zagrijavanje', 'igre s čunjevima i parovima', '15'],
        ['Tehnika', 'dodavanje, prvi dodir, vođenje u malim grupama', '20'],
        ['Male igre', 'tri na tri ili četiri na četiri, mali golovi', '20'],
        ['Kraj', 'skupljanje opreme i kratak razgovor u krugu', '10'],
      ] },
      { type: 'steps', title: 'Prvi trening novog djeteta', items: [
        ['Upoznavanje', 'Kažemo mu imena dvoje djece koja će mu biti par. Ne tražimo da se predstavi pred svima.'],
        ['Gledanje je dozvoljeno', 'Ako hoće prvih deset minuta samo stajati uz roditelja, neka stoji. Obično samo uđe kad vidi da se niko ne smije.'],
        ['Jedan zadatak', 'Prvog dana tražimo samo da zaustavi loptu prije nego je udari.'],
        ['Kraj na lijepo', 'Pred kraj mu namjestimo priliku da da gol. Nije varanje, to je pozivnica za sljedeći put.'],
      ] },
      { type: 'text', title: 'Roditelji uz ogradu', text: [
        'Najčešće vičete ono što trener upravo pokušava odučiti: „Puci!” kad dijete treba dodati, „Izbij!” kad treba pokušati primiti. Dijete tada sluša vas, jer ste glasniji i jer ide s vama kući.',
        'Na putu kući nemojte odmah analizirati. Pitajte je li bilo zabavno i šta je naučilo. Ako hoće pričati o promašaju, pričaće samo. Ako ne, pustite ga da pojede nešto i gleda kroz prozor.',
        'Pohvalite trud koji ste vidjeli, sasvim određeno. „Vratio si se po loptu kad si je izgubio” vrijedi više od „bravo”.',
      ] },
      { type: 'faq', title: 'Pitanja roditelja', items: [
        ['S koliko godina upisati dijete?', 'Kad samo pokazuje želju. Kod nas najmlađi imaju pet ili šest godina i više se igraju nego treniraju.'],
        ['Je li normalno da dijete neće biti golman?', 'Sasvim. Do desete godine svi probaju na golu po pet minuta, i niko ne ostaje tamo ako ne želi.'],
        ['Šta nositi zimi?', 'Više tankih slojeva, rukavice, kapu i suhu majicu za poslije. Trening na otvorenom prekidamo ako je teren zaleđen.'],
        ['Koliko treninga sedmično?', 'Za najmlađe dva su dovoljna. Ostalo neka bude igra ispred zgrade i drugi sportovi.'],
        ['Dijete hoće odustati. Šta sad?', 'Pitajte zašto. Često je razlog jedna osoba u grupi ili strah od utakmice, a ne fudbal. To se da riješiti razgovorom s trenerom.'],
      ] },
      { type: 'text', title: 'Kad krene utakmica', text: [
        'Na prvim turnirima svako dijete igra, i to približno jednako. Ne držimo najslabije na klupi da bismo dobili pehar od plastike. Ako se zbog toga izgubi, izgubi se, a u povratku se jede sladoled kao i kad se pobijedi.',
      ] },
      { type: 'text', title: 'Jedna molba trenerima', text: [
        'Ako radite s djecom i imate vježbu koja kod vas uvijek upali, opišite nam je u pet rečenica. Skupljamo ih i najbolje ćemo objaviti uz mjesto i klub.',
      ] },
    ] },
    { slug: 'kako-pisemo', title: 'Kako pišemo i ispravke', blocks: [
      { type: 'text', title: 'Šta objavljujemo', text: [
        'Objavljujemo tri vrste tekstova: priče o prošlosti, portrete ljudi i praktične savjete o pravilima i treningu. Ne objavljujemo glasine o transferima, neprovjerene priče iz svlačionica niti bilo šta o privatnom životu igrača što sami nisu javno rekli.',
        'Ne primamo ni reklame uz tekstove. Stranicu otvaraju i djeca, i želimo da im je bez brige možete dati u ruke.',
        'Kad se nešto ne može provjeriti, a previše je dobro da ga preskočimo, napišemo jasno da je to priča koja se prepričava i da za nju nemamo potvrdu.',
      ] },
      { type: 'steps', title: 'Put jednog teksta', items: [
        ['Tema', 'Neko je predloži u našoj grupi, često nakon komentara čitaoca.'],
        ['Prva verzija', 'Autor napiše tekst i uz svaku brojku zapiše odakle je.'],
        ['Provjera', 'Drugi čovjek provjeri datume, rezultate, imena i godine osnivanja. Tražimo dva nezavisna izvora.'],
        ['Čitanje naglas', 'Smiješno zvuči, ali tako se čuju rečenice koje niko ne bi izgovorio.'],
        ['Objava i datum', 'Uz tekst stoji datum i ko ga je pisao. Kad ga kasnije bitno mijenjamo, datum se pomjera.'],
      ] },
      { type: 'table', title: 'Izvori kojima vjerujemo, i koliko', head: ['Izvor', 'Kako ga koristimo'], rows: [
        ['Službeni izvještaji utakmica', 'za rezultate, strijelce i posjetu'], ['Stranice klubova i saveza', 'za godine i nazive, uz oprez kod vlastitih zasluga'], ['Stare novine i programi', 'odlični za atmosferu i sastave, ponekad griješe u minutima'], ['Enciklopedije na internetu', 'kao polazište, nikad kao jedini izvor'], ['Sjećanja čitalaca', 'dragocjena, ali ih označavamo kao sjećanja'],
      ] },
      { type: 'text', title: 'Greške i ispravke', text: [
        'Griješimo. Najčešće u godinama i u tome ko je kome dodao. Kad nam javite i kad provjerimo, ispravimo tekst i na dnu kratko napišemo šta je bilo pogrešno, bez skrivanja.',
        'Ako mislite da je neki tekst nepravedan prema vama ili nekome koga poznajete, pišite nam s objašnjenjem. Takve poruke čitamo prve i odgovaramo na njih i kad se na kraju ne složimo.',
        'Fotografije skinute s Wikimedia Commonsa imaju navedenog autora i licencu. Ako ste autor i smatrate da je nešto navedeno pogrešno, ispravićemo isti dan kad to vidimo.',
      ] },
      { type: 'faq', title: 'O našim tekstovima', items: [
        ['Koristite li tuđe tekstove?', 'Ne prenosimo ih. Kad se na nečiji rad oslanjamo, to i kažemo.'],
        ['Zašto ispod nekih tekstova stoji „Redakcija”?', 'Kad ga je pisalo ili dopunjavalo više nas, pa bi bilo nepravedno pripisati jednom.'],
        ['Mogu li i ja napisati gostujući tekst?', 'Možete. Pošaljite prijedlog teme i nekoliko rečenica o tome šta imate. Gostujući tekst prolazi istu provjeru kao naši i potpisujemo ga imenom i prvim slovom prezimena.'],
      ] },
      { type: 'text', title: 'Šta smo naučili na svojim greškama', text: [
        'Prvih godina smo vjerovali svemu što se ponavlja na više stranica. Onda smo shvatili da pola njih prepisuje jedna od druge. Danas tražimo izvor koji je nastao nezavisno, na primjer izvještaj s utakmice, a ne još jedan tekst s istom rečenicom.',
        'Druga lekcija: nikad brojku iz glave. Emir je dvije sedmice branio godinu jednog finala i bio promašio za jednu. Od tada i on otvori izvor prije nego što se zakune.',
        'Treća: kad se klubovi i navijači ne slažu oko datuma, ne sudimo mi. Napišemo obje verzije i ko koju zastupa.',
      ] },
      { type: 'text', title: 'Kad tekst zastari', text: [
        'Portrete igrača koji još igraju pregledamo poslije svake sezone. Stare priče ne diramo osim ako se pojavi nova građa.',
      ] },
    ] },
    { slug: 'pisite-nam', title: 'Kako nam pisati', blocks: [
      { type: 'text', title: 'Poruke idu preko stranice', text: [
        'Nemamo redakciju u koju se može svratiti, niti telefon za čitaoce. Sve poruke primamo preko same stranice, kroz obrazac za komentare ispod članaka.',
        'Obrazac je posljednjih sedmica isključen jer su ga zatrpale reklamne poruke. Otvaramo ga povremeno, obično za vikend poslije objave novog teksta, i tada čitamo sve što stigne. Kad je zatvoren, ispod članka ne vidite ništa i to nije greška na vašem telefonu.',
        'Ne tražimo registraciju. Dovoljno je ime kojim želite biti potpisani i mjesto, ako ga želite navesti. Ne šaljite nam brojeve telefona, adrese ni slike dokumenata, ne trebaju nam.',
      ] },
      { type: 'steps', title: 'Šta se dešava s vašom porukom', items: [
        ['Stigne', 'Komentar ne izlazi odmah. Prvo ga neko od nas pročita.'],
        ['Pročitamo', 'Obično u roku od sedmice. Ljeti i oko praznika zna potrajati duže.'],
        ['Objavimo ili odgovorimo', 'Komentare koji dodaju nešto priči stavljamo na stranicu, ponekad skraćene, ali bez mijenjanja smisla.'],
        ['Ili preskočimo', 'Uvrede, reklame i tuđe privatne podatke ne objavljujemo ni u kojem slučaju.'],
      ] },
      { type: 'table', title: 'Za koju stvar šta napisati', head: ['Ako se radi o', 'Napišite'], rows: [
        ['Grešci u tekstu', 'naslov članka, pogrešnu rečenicu i tačan podatak s izvorom'],
        ['Staroj fotografiji', 'ko ju je snimio, kada i gdje, i smijemo li je objaviti'],
        ['Prijedlogu teme', 'o kome ili čemu i zašto baš sada'],
        ['Gostujućem tekstu', 'nekoliko rečenica o temi i šta imate kao građu'],
        ['Saradnji s klubom ili školom fudbala', 'ime kluba, mjesto i uzrast djece'],
        ['Uklanjanju vašeg komentara', 'datum, ime pod kojim je objavljen i članak'],
      ] },
      { type: 'faq', title: 'Česta pitanja o porukama', items: [
        ['Odgovarate li svima?', 'Trudimo se, ali nas je četvero. Na pitanja odgovaramo, na pohvale se uglavnom samo nasmijemo i sačuvamo ih.'],
        ['Primate li reklame i plaćene tekstove?', 'Ne. Ni klubove, ni prodavnice opreme ne reklamiramo za novac.'],
        ['Možete li objaviti rezultate našeg turnira?', 'Ako je riječ o dječijem ili rekreativnom turniru, rado ćemo ga spomenuti u pregledu, bez imena djece.'],
        ['Mogu li vas pratiti na mrežama?', 'Za sada ne. Jedino mjesto gdje objavljujemo je ova stranica, i to nam sasvim odgovara.'],
        ['Koliko dugo čuvate poruke?', 'One koje objavimo ostaju uz članak. Ostale brišemo kad ih riješimo, obično u roku od dva mjeseca.'],
      ] },
      { type: 'text', title: 'Djeca i komentari', text: [
        'Ako dijete hoće nešto poručiti, neka to uradi zajedno s roditeljem. Dječije poruke objavljujemo samo s imenom i godinama, nikad s prezimenom, školom ili slikom. Tako smo se dogovorili od prvog dana i od toga ne odstupamo.',
      ] },
      { type: 'text', title: 'Kako napisati da stignemo brže odgovoriti', text: [
        'Jedna poruka neka bude o jednoj stvari. Ako imate i ispravku i prijedlog teme, pošaljite ih odvojeno, jer ih obično rješavaju različiti ljudi. U prvoj rečenici napišite o kojem je članku riječ.',
        'Ne brinite za pravopis. Poruke čitamo, ne ocjenjujemo. Ako komentar objavimo, sitne greške u kucanju popravimo, a način na koji pričate ostavimo vaš. Poruke pisane samo velikim slovima ćemo prekucati, da se ne čini da vičete.',
      ] },
      { type: 'text', title: 'Stare slike i programi', text: [
        'Ako nam želite pokazati album, program utakmice ili isječak iz novina, prvo to opišite u poruci: šta je, iz koje godine i otprilike koliko toga ima. Onda ćemo se dogovoriti kako da stigne do nas u digitalnom obliku. Originale ne tražimo i ne preuzimamo, neka ostanu kod vas i vaše porodice.',
        'Uz svaku objavljenu sliku stoji od koga je, osim ako izričito kažete da želite ostati neimenovani.',
      ] },
    ] },
    { slug: 'cesta-pitanja', title: 'Česta pitanja', blocks: [
      { type: 'faq', title: 'O blogu', items: [
        ['Ko stoji iza Arene 387?', 'Četvero prijatelja: Emir, Dino, Mirza i Amela. Više o nama piše na stranici O nama.'],
        ['Zašto baš „Arena 387”?', '387 je pozivni broj Bosne i Hercegovine, a arena je mjesto gdje se igra. Pišemo o svim sportovima, ali uvijek s pogledom odavde.'],
        ['Plaća li se čitanje?', 'Ne plaća se i nema pretplate. Nema ni iskakanja prozora s reklamama.'],
        ['Zašto pišete ijekavicom, a ne kako se govori na tribini?', 'Citate ostavljamo kako su izgovoreni. Ostalo pišemo tako da razumije i onaj ko nije iz naše ulice.'],
        ['Koliko je stariji tekst još tačan?', 'Uz svaki stoji datum. Brojke o igračima koji još igraju mijenjaju se brzo, pa ih gledajte kao stanje na dan objave.'],
      ] },
      { type: 'faq', title: 'O fudbalu, najčešće pitano', items: [
        ['Koliko je puta BiH igrala na Svjetskom prvenstvu?', 'Dva puta, 2014. u Brazilu i 2026. u Kanadi, SAD-u i Meksiku. Naše utakmice 2026. igrane su u Kanadi i SAD-u.'],
        ['Je li BiH igrala na Evropskom prvenstvu?', 'Još nije. Najbliže je bila u kvalifikacijama za 2004, kad je falio jedan gol, i kasnije u baražima.'],
        ['Ko je najbolji strijelac reprezentacije?', 'Edin Džeko sa 73 gola u 152 nastupa. Od reprezentacije se oprostio u oktobru 2026.'],
        ['Koji je klub najstariji?', 'Zrinjski iz Mostara, osnovan 1905.'],
        ['Koji klub ima najviše titula Premijer lige?', 'Zrinjski, devet, zaključno sa sezonom 2025/26. Slijedi Željezničar s pet, pa Sarajevo i Borac s po četiri.'],
        ['Koliko klubova igra u Premijer ligi?', 'Deset od sezone 2025/26. Dva posljednja ispadaju.'],
        ['Ko je prvi klub iz BiH koji je bio u grupi evropskog takmičenja?', 'Zrinjski, u Konferencijskoj ligi 2023/24.'],
      ] },
      { type: 'faq', title: 'O korištenju stranice', items: [
        ['Kako da nađem tekst o nekom igraču?', 'Upišite prezime u polje za pretragu na vrhu. Pretraga gleda naslove i sadržaj tekstova.'],
        ['Zašto neki članci imaju crtež umjesto slike?', 'Kad nemamo fotografiju pod slobodnom licencom koja stvarno odgovara temi, radije stavimo crtež nego tuđu sliku.'],
        ['Radi li stranica na starom telefonu?', 'Trebala bi na svakom pregledniku iz posljednjih nekoliko godina. Tekstovi su lagani i brzo se učitaju i na slabijoj mreži.'],
        ['Mogu li odštampati članak za trening?', 'Naravno. Vježbe i tabele su baš zato napisane kratko.'],
        ['Kako da znam da je izašao novi tekst?', 'Najnoviji su uvijek na vrhu početne stranice. Nemamo bilten, ne želimo vam puniti sanduče.'],
      ] },
      { type: 'text', title: 'Nije ovdje vaše pitanje?', text: [
        'Pošaljite ga kroz obrazac za komentare kad je otvoren. Kako to radi piše na stranici Kako nam pisati. Ako se isto pitanje pojavi više puta, dodamo ga ovdje s odgovorom.',
      ] },
      { type: 'faq', title: 'O djeci i treningu', items: [
        ['Koja veličina lopte za dijete od sedam godina?', 'Broj tri. Od osme do dvanaeste godine broj četiri, a poslije peta, kao za odrasle.'],
        ['Koliko dugo da traje zagrijavanje?', 'Deset do petnaest minuta. Program FIFA 11+ Kids traje nešto duže, petnaest do dvadeset.'],
        ['Držite li vi školu fudbala koju možemo upisati?', 'Ne vodimo školu pod imenom bloga. Amela trenira u malom klubu, a upise ne primamo preko stranice.'],
        ['Mogu li vježbe koristiti na času tjelesnog?', 'Naravno, za to su i napisane. Javite nam kako je prošlo.'],
      ] },
      { type: 'text', title: 'Kad se ne slažete s odgovorom', text: [
        'Javite nam. Nekoliko odgovora na ovoj stranici nastalo je upravo tako što nas je neko ispravio.',
      ] },
    ] },
{ slug: 'privatnost', title: 'Privatnost i kolačići', blocks: [
      { type: 'text', title: 'Ukratko', text: [
        'Ovo je mali blog i ne želimo znati ko ste. Ne tražimo registraciju, nemamo reklama, ne prodajemo podatke i ne koristimo alate koji vas prate s jedne stranice na drugu. Ne ubacujemo dugmad društvenih mreža koja bi trećim firmama javljala šta čitate.',
        'Ispod objašnjavamo, bez pravničkog jezika, šta se ipak dešava kad otvorite stranicu, šta ostaje na vašem uređaju i šta radimo s porukom koju nam pošaljete.',
      ] },
      { type: 'table', title: 'Šta ostaje na vašem uređaju', head: ['Stvar', 'Čemu služi'], rows: [
        ['Kopija stranica i slika u pregledniku', 'da se drugi put učitaju brže i na slabijoj mreži'],
        ['Jedna mala postavka prikaza', 'da preglednik zapamti kako je stranica zadnji put bila prikazana'],
        ['Historija preglednika', 'uobičajena historija vašeg preglednika, mi do nje nemamo pristup'],
        ['Kolačići za reklame i praćenje', 'ne postavljamo ih'],
      ], note: 'Sve ovo možete obrisati u postavkama preglednika, pod podacima o stranicama. Blog će i poslije toga raditi.' },
      { type: 'text', title: 'Server i pretraga', text: [
        'Kao i svaki server na internetu, i onaj na kojem je blog bilježi tehničke podatke o zahtjevu, poput adrese uređaja, vremena i stranice koja je zatražena. To služi da stranica radi i da se vide kvarovi. Mi te zapise ne povezujemo s imenima.',
        'Pretraga traži po tekstovima bloga. Ono što upišete vidi se u adresi stranice s rezultatima, pa time ostaje i u historiji vašeg preglednika. Ako dijelite uređaj s ukućanima i ne želite da vide šta ste tražili, obrišite historiju kao i inače.',
        'Linkovi na stranici s autorima fotografija vode na Wikimedia Commons. Kad ih otvorite, važe njihova pravila, a ne naša.',
      ] },
      { type: 'steps', title: 'Vaša poruka', items: [
        ['Šta prikupljamo', 'Ime kojim se potpisujete, mjesto ako ga napišete i sam tekst poruke.'],
        ['Zašto', 'Da odgovorimo, ispravimo tekst ili objavimo komentar, ako to želite.'],
        ['Ko vidi', 'Nas četvero. Nikome drugom ne prosljeđujemo.'],
        ['Koliko dugo', 'Neobjavljene poruke brišemo kad ih riješimo, najčešće u roku od dva mjeseca.'],
        ['Kako povući', 'Pošaljite kroz obrazac datum i ime pod kojim je komentar objavljen i uklonit ćemo ga.'],
      ] },
      { type: 'faq', title: 'Pitanja o privatnosti', items: [
        ['Zašto nema prozora za prihvatanje kolačića?', 'Zato što ne postavljamo kolačiće za praćenje ni reklame, pa nemamo za šta tražiti pristanak.'],
        ['Jesu li imena čitalaca u komentarima prava?', 'Objavljujemo ime i prvo slovo prezimena, onako kako ste se potpisali ili skraćeno.'],
        ['Šta s fotografijama djece?', 'Fotografije djece s treninga ne objavljujemo. Ni kad roditelji ponude.'],
        ['Hoće li se ova pravila mijenjati?', 'Ako nešto promijenimo, na primjer uvedemo bilten, prvo ćemo to ovdje napisati s datumom.'],
      ] },
      { type: 'text', title: 'Zadnja izmjena', text: [
        'Ovu stranicu smo zadnji put pregledali u novembru 2026. godine. Ako nešto nije jasno, pitajte nas kroz obrazac za komentare. Radije ćemo odgovoriti na jedno pitanje viška nego da neko ostane u nedoumici.',
      ] },
      { type: 'text', title: 'Ako čitate na tuđem uređaju', text: [
        'Na zajedničkom računaru ili telefonu preglednik pamti posjećene stranice kao i za svaki drugi sajt. Ako to ne želite, koristite privatni prozor preglednika ili na kraju obrišite historiju. Ništa posebno za ovaj blog ne treba raditi.',
      ] },
      { type: 'text', title: 'Djeca na blogu', text: [
        'Rubrika za djecu je pisana za roditelje i trenere. Od djece ne tražimo nikakve podatke, a kad objavimo dječiju poruku, stoji samo ime i broj godina, i to uz dozvolu roditelja. Roditelj može u svakom trenutku zatražiti da poruku uklonimo, bez obrazloženja.',
      ] },
    ] },
    { slug: 'uslovi', title: 'Uslovi korištenja', blocks: [
      { type: 'text', title: 'Šta je ovaj blog', text: [
        'Arena 387 je nekomercijalni sportski portal koji vodi nekoliko prijatelja. Čitanje je besplatno. Korištenjem stranice prihvatate ova jednostavna pravila. Ako vam neko od njih ne odgovara, slobodno nam to napišite.',
        'Blog nije službena stranica nijednog kluba, saveza ni takmičenja. Imena klubova i takmičenja koristimo samo da bismo o njima pisali.',
      ] },
      { type: 'text', title: 'Tačnost sadržaja', text: [
        'Trudimo se da podaci budu tačni i provjeravamo ih prije objave, ali greške se dešavaju, a brojke o igračima i klubovima koji još igraju brzo zastare. Sadržaj dajemo onakav kakav jeste i ne možemo garantovati da je bez grešaka. Za službene podatke obratite se savezu ili klubu.',
        'Savjeti o vježbanju, zagrijavanju i opremi su iskustvo roditelja i rekreativnih trenera, a ne stručno ni ljekarsko uputstvo. Ako dijete ima zdravstvenu teškoću ili povredu, prije treninga pitajte ljekara.',
      ] },
      { type: 'table', title: 'Šta smijete s našim tekstovima', head: ['Želite', 'Može li'], rows: [
        ['Podijeliti link', 'da, bez pitanja'],
        ['Citirati nekoliko rečenica', 'da, uz naziv bloga i link'],
        ['Odštampati vježbe za trening ili čas', 'da, za djecu koju trenirate'],
        ['Prenijeti cijeli članak na drugu stranicu', 'samo ako nas prvo pitate'],
        ['Koristiti tekst u reklami', 'ne'],
        ['Koristiti fotografije', 'prema licenci navedenoj uz svaku na stranici Fotografije'],
      ] },
      { type: 'text', title: 'Komentari', text: [
        'Komentari prolaze pregled prije objave. Ne objavljujemo uvrede po nacionalnoj, vjerskoj ili bilo kojoj drugoj osnovi, reklame, sumnjive linkove ni tuđe lične podatke. Navijačko peckanje je dobrodošlo dok je duhovito i dok se odnosi na fudbal.',
        'Slanjem komentara dozvoljavate nam da ga objavimo na blogu, po potrebi skraćenog. Možete u svakom trenutku zatražiti da ga uklonimo.',
      ] },
      { type: 'faq', title: 'Ostalo', items: [
        ['Šta ako stranica ne radi?', 'Pokušajte ponovo kasnije. Ne obećavamo da će biti dostupna u svakom trenutku, održavamo je u slobodno vrijeme.'],
        ['Odgovarate li za stranice na koje vodite?', 'Ne. Linkove biramo pažljivo, ali sadržaj drugih stranica nije u našim rukama.'],
        ['Mogu li se uslovi mijenjati?', 'Mogu. Nova verzija važi od dana kad je ovdje objavimo.'],
        ['Koje pravo važi?', 'Blog vodimo iz Bosne i Hercegovine i primjenjuju se njeni propisi.'],
      ] },
      { type: 'text', title: 'Zadnja izmjena', text: [
        'Uslovi su zadnji put dopunjeni u septembru 2026, kada smo dodali dio o gostujućim tekstovima i komentarima djece.',
      ] },
      { type: 'text', title: 'Gostujući tekstovi i fotografije', text: [
        'Kad nam pošaljete tekst ili fotografiju, potvrđujete da su vaši ili da imate dozvolu onoga ko ih je napravio. Autor ostajete vi. Nama dajete pravo da ih objavimo na blogu, uz vaše ime onako kako ste ga naveli, i da tekst uredimo radi jasnoće. Veće izmjene pokažemo vam prije objave.',
        'Fotografije na kojima se jasno prepoznaju djeca ne objavljujemo, bez obzira na dozvolu. Stare timske slike odraslih objavljujemo ako se za njih zna ko ih je snimio ili čiji su bile.',
        'Objavljen prilog možete povući. Javite nam koji je i uklonit ćemo ga čim poruku pročitamo, najkasnije u roku od dvije sedmice.',
      ] },
      { type: 'text', title: 'Nazivi i grbovi', text: [
        'Nazivi klubova, saveza i takmičenja pripadaju njihovim vlasnicima. Grbove ne koristimo kao svoj znak i ne pravimo se da nas je iko od njih ovlastio. Ako neko iz kluba smatra da smo nešto prikazali pogrešno, rado ćemo to čuti i provjeriti.',
      ] },
      { type: 'text', title: 'Pitanja o uslovima', text: [
        'Ako neka rečenica zvuči nejasno, pitajte. Radije ćemo je napisati jednostavnije nego braniti.',
      ] },
    ] },
/*PAGES*/
  ],
}
