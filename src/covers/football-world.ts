import type { Item } from '.'

// Arena 387: guides to the sports, leagues and places a reader in BiH follows. They explain how a league or a sport
// works and what our people did in it. They are not news, so nothing here can go stale or put words in anyone's mouth.
const g = (cat: string, slug: string, img: string | undefined, icon: string, name: string, desc: string, intro: string, facts: [string, string][], parts: [string, string[]][]): Item => ({
  slug, img, icon, name, cat, desc, intro, facts, meta: '3 min čitanja', by: 'Redakcija', date: '20. 12. 2026.',
  sections: parts.map(([title, items]) => ({ title, items })),
})

export const worldItems: Item[] = [
  // Evropske lige
  g('Evropske lige', 'premier-league', 'arena-premier', 'ball', 'Premier liga: vodič za početnike', 'Engleska, 20 klubova, 38 kola. Najgledanija liga na svijetu.',
    'Premier liga je prva engleska liga od 1992. godine. Igra se od avgusta do maja, a utakmice se kod nas gledaju subotom i nedjeljom popodne.',
    [['Država', 'Engleska'], ['Klubova', '20'], ['Kola', '38'], ['Ispadaju', '3 kluba']],
    [['Kako funkcioniše', ['Svako igra sa svakim dvaput, kod kuće i u gostima.', 'Pobjeda donosi 3 boda, neriješeno 1.', 'Prva četiri, a nekad i pet klubova, idu u Ligu prvaka.', 'Posljednja tri ispadaju u Championship.']]]),
  g('Evropske lige', 'la-liga', 'arena-laliga', 'ball', 'La Liga: Španija', '20 klubova, Real Madrid i Barcelona, i El Clásico dvaput godišnje.',
    'Španska liga je poznata po tehničkom fudbalu i velikim derbijima. El Clásico između Reala i Barcelone gleda se u cijelom svijetu.',
    [['Država', 'Španija'], ['Klubova', '20'], ['Kola', '38'], ['Najveći derbi', 'El Clásico']],
    [['Šta pratiti', ['El Clásico: Real Madrid i Barcelona.', 'Madridski derbi: Real i Atlético.', 'Baskijski derbi: Athletic Bilbao i Real Sociedad.']]]),
  g('Evropske lige', 'bundesliga', 'arena-bundesliga', 'ball', 'Bundesliga: Njemačka', '18 klubova, pune tribine i najjeftinije karte među velikim ligama.',
    'Bundesliga ima najveći prosjek gledalaca u Evropi. Klubovi su većinom u vlasništvu članova, po pravilu „50+1”.',
    [['Država', 'Njemačka'], ['Klubova', '18'], ['Kola', '34'], ['Ispadaju', '2, a treći ide u baraž']],
    [['Zanimljivo', ['Pravilo 50+1: članovi kluba drže većinu glasova.', 'Južna tribina u Dortmundu prima oko 25.000 ljudi.', 'Zimska pauza traje oko tri sedmice.']]]),
  g('Evropske lige', 'serie-a', 'arena-seriea', 'ball', 'Serie A: Italija', '20 klubova, taktika i stari stadioni. Ovdje su igrali Džeko i Pjanić.',
    'Italijanska liga je poznata po taktici i odbrani. Za BiH je posebna jer su u njoj godinama igrali Edin Džeko i Miralem Pjanić.',
    [['Država', 'Italija'], ['Klubova', '20'], ['Kola', '38'], ['Najveći derbi', 'Derby della Madonnina']],
    [['Naši u Italiji', ['Edin Džeko igrao je za Romu i Inter.', 'Miralem Pjanić igrao je za Romu i Juventus.', 'San Siro dijele Milan i Inter.']]]),
  g('Evropske lige', 'ligue-1', undefined, 'ball', 'Ligue 1: Francuska', '18 klubova, mladi igrači i liga iz koje se ide dalje.',
    'Francuska liga je škola za mlade igrače. Mnogi zvijezde su tu počeli pa otišli u Englesku ili Španiju. Safet Sušić je legenda Paris Saint-Germaina.',
    [['Država', 'Francuska'], ['Klubova', '18'], ['Kola', '34'], ['Naša legenda', 'Safet Sušić, PSG']],
    [['Šta pratiti', ['Le Classique: PSG i Marseille.', 'Derbi Rone: Lyon i Saint-Étienne.']]]),
  g('Evropske lige', 'liga-prvaka', 'arena-ucl', 'trophy', 'Liga prvaka: kako se igra', '36 klubova u jednoj tabeli, pa nokaut faza do finala.',
    'Od sezone 2024/25. Liga prvaka ima novi format: umjesto grupa, svih 36 klubova je u jednoj ligi i igra po osam utakmica.',
    [['Klubova', '36'], ['Utakmica u ligi', '8 po klubu'], ['Dalje idu', 'prvih 24'], ['Finale', 'krajem maja']],
    [['Korak po korak', ['Prvih osam ide direktno u osminu finala.', 'Od 9. do 24. mjesta igraju doigravanje.', 'Od osmine finala igra se kod kuće i u gostima, a finale je jedna utakmica.']]]),

  // NBA
  g('NBA', 'nba-pocetnici', 'arena-nba', 'trophy', 'NBA za početnike', '30 timova, 82 utakmice, plej-of na četiri pobjede.',
    'NBA je najjača košarkaška liga na svijetu. Utakmice se igraju u Americi, pa kod nas počinju kasno noću ili rano ujutro.',
    [['Timova', '30'], ['Utakmica', '82 po timu'], ['Sezona', 'oktobar – juni'], ['Finale', 'na 4 pobjede']],
    [['Kako funkcioniše', ['Dvije konferencije, Istok i Zapad, po 15 timova.', 'Najboljih šest iz svake ide u plej-of, a od 7. do 10. mjesta igra se dodatni turnir.', 'Svaka runda plej-ofa igra se dok neko ne dobije četiri utakmice.']]]),
  g('NBA', 'nasi-u-nba', 'arena-nurkic', 'trophy', 'Naši u NBA ligi', 'Jusuf Nurkić, Mirza Teletović i drugi koji su igrali u najjačoj ligi.',
    'Nekoliko košarkaša iz BiH igralo je u NBA ligi. Najpoznatiji su centar Jusuf Nurkić iz Tuzle i krilo Mirza Teletović iz Mostara.',
    [['Jusuf Nurkić', 'centar, iz Tuzle'], ['Mirza Teletović', 'krilo, iz Mostara'], ['Draft', 'Nurkić 2014.']],
    [['Ukratko', ['Jusuf Nurkić igrao je za Denver, Portland, Phoenix i Utah.', 'Mirza Teletović igrao je za Brooklyn, Phoenix i Milwaukee i bio poznat po šutu za tri poena.']]]),
  g('NBA', 'kk-bosna-1979', undefined, 'trophy', 'KK Bosna: prvak Evrope 1979.', 'Sarajevski klub koji je osvojio Kup evropskih prvaka.',
    'U aprilu 1979. KK Bosna je u Grenoblu pobijedila Emerson Varese i postala prvak Evrope. Trener je bio Bogdan Tanjević.',
    [['Godina', '1979.'], ['Finale', 'Grenoble'], ['Trener', 'Bogdan Tanjević'], ['Dvorana danas', 'Skenderija']],
    [['Zašto je važno', ['To je najveći uspjeh nekog bh. košarkaškog kluba.', 'U finalu je Mirza Delibašić bio jedan od najboljih igrača.']]]),

  // NHL
  g('NHL', 'nhl-pocetnici', 'arena-nhl', 'trophy', 'NHL za početnike', '32 tima, 82 utakmice i Stanley Cup na kraju.',
    'NHL je najjača hokejaška liga, s timovima iz SAD-a i Kanade. Hokej je brz, a utakmica traje tri trećine po 20 minuta.',
    [['Timova', '32'], ['Utakmica', '82 po timu'], ['Trofej', 'Stanley Cup'], ['Trećine', '3 × 20 min']],
    [['Osnovna pravila', ['Na ledu je po pet igrača i golman.', 'Za prekršaj se ide na klupu za kazne, obično dvije minute.', 'Ako je neriješeno, igra se produžetak pa penali.']]]),
  g('NHL', 'zetra', 'arena-zetra', 'trophy', 'Zetra: dvorana iz 1984.', 'Olimpijska dvorana u Sarajevu, gdje se klizalo i igrao hokej.',
    'Zetra je izgrađena za Zimske olimpijske igre 1984. Uništena je u ratu i obnovljena 1999. Danas nosi ime Juan Antonio Samaranch.',
    [['Grad', 'Sarajevo'], ['Otvorena', '1982.'], ['Obnovljena', '1999.']],
    [['Danas', ['U Zetri se održavaju koncerti, utakmice i klizanje za građane.']]]),

  // Zimski sportovi
  g('Zimski sportovi', 'skijanje-bih', 'arena-jahorina', 'trophy', 'Skijanje u BiH: Jahorina, Bjelašnica, Vlašić', 'Tri planine, staze za početnike i za iskusne.',
    'Sezona traje otprilike od decembra do marta. Jahorina je najveće skijalište, Bjelašnica je blizu Sarajeva, a Vlašić je iznad Travnika.',
    [['Jahorina', 'najveća, kod Pala'], ['Bjelašnica', '25 km od Sarajeva'], ['Vlašić', 'kod Travnika'], ['Sezona', 'decembar – mart']],
    [['Savjeti', ['Za prvi put uzmite instruktora, makar sat-dva.', 'Radnim danom je manje gužve.', 'Kaciga je obavezna za djecu.']]]),
  g('Zimski sportovi', 'sarajevo-1984', 'arena-1984', 'trophy', 'Sarajevo 1984: Zimske olimpijske igre', 'XIV Zimske olimpijske igre i prva olimpijska medalja Jugoslavije na snijegu.',
    'U februaru 1984. Sarajevo je bilo domaćin Zimskih olimpijskih igara. Jure Franko osvojio je srebro u veleslalomu na Bjelašnici, a maskota je bio Vučko.',
    [['Datum', '8. – 19. 2. 1984.'], ['Maskota', 'Vučko'], ['Planine', 'Jahorina, Bjelašnica, Igman, Trebević']],
    [['Gdje se šta igralo', ['Jahorina: alpsko skijanje za žene.', 'Bjelašnica: alpsko skijanje za muškarce.', 'Igman: skijaški skokovi i nordijsko skijanje.', 'Trebević: bob i sankanje.']]]),
  g('Zimski sportovi', 'bjelasnica', 'arena-bjelasnica', 'trophy', 'Bjelašnica: olimpijska planina', 'Staza Olimpijska i sela iznad oblaka.',
    'Na Bjelašnici su 1984. vozili muški alpski skijaši. Ljeti je planina puna planinara i biciklista, a sela Lukomir i Umoljani su na samo sat vožnje.',
    [['Visina', '2.067 m'], ['Od Sarajeva', '25 km'], ['Ljeti', 'planinarenje, bicikl']],
    [['Ljeti i zimi', ['Zimi: skijanje i noćno skijanje.', 'Ljeti: planinarenje do Lukomira.']]]),

  // Ljetni sportovi
  g('Ljetni sportovi', 'skokovi-stari-most', 'arena-mostar', 'trophy', 'Skokovi sa Starog mosta', 'Mostar, oko 21 metar do Neretve. Tradicija stara stoljećima.',
    'Svakog ljeta skakači skaču sa Starog mosta u hladnu Neretvu. Tradicionalno takmičenje održava se krajem jula, a skače se „na lastu” ili „na noge”.',
    [['Grad', 'Mostar'], ['Visina', 'oko 21 m'], ['Takmičenje', 'krajem jula'], ['Rijeka', 'Neretva']],
    [['Važno', ['Skaču samo obučeni skakači, članovi kluba Mostari.', 'Voda je hladna i ljeti, oko 12 stepeni.']]]),
  g('Ljetni sportovi', 'rafting', 'arena-rafting', 'trophy', 'Rafting: Una, Neretva, Vrbas, Drina', 'Četiri rijeke za spust gumenim čamcem, od mirnih do divljih.',
    'BiH je jedno od najboljih mjesta za rafting u Evropi. Banja Luka je 2009. bila domaćin Svjetskog prvenstva u raftingu.',
    [['Una', 'Bihać, slapovi'], ['Vrbas', 'Banja Luka'], ['Neretva', 'Konjic'], ['Drina', 'Foča']],
    [['Prije spusta', ['Uvijek idite s licenciranim vodičem.', 'Prsluk i kaciga su obavezni.', 'Najbolje je od maja do septembra.']]]),
  g('Ljetni sportovi', 'sjedeca-odbojka', 'arena-odbojka', 'trophy', 'Sjedeća odbojka: zlato za BiH', 'Reprezentacija koja je osvojila zlato na Paraolimpijskim igrama.',
    'Reprezentacija BiH u sjedećoj odbojci jedna je od najboljih na svijetu. Zlato je osvojila na Paraolimpijskim igrama u Atini 2004. i Londonu 2012.',
    [['Zlato', 'Atina 2004., London 2012.'], ['Sport', 'odbojka u sjedećem položaju'], ['Igrača', '6 na terenu']],
    [['Pravila ukratko', ['Mreža je niža, 1,15 m za muškarce.', 'Igrač pri udarcu ne smije podići karlicu s poda.']]]),
]

/** The clubs of BiH, for the BiH tab: club, city and ground. */
export const clubs: [string, string][] = [
  ['FK Sarajevo', 'Sarajevo · Koševo'], ['FK Željezničar', 'Sarajevo · Grbavica'], ['HŠK Zrinjski', 'Mostar · pod Bijelim brijegom'], ['FK Velež', 'Mostar · Vrapčići'],
  ['FK Borac', 'Banja Luka · Gradski stadion'], ['NK Široki Brijeg', 'Široki Brijeg · Pecara'], ['FK Sloboda', 'Tuzla · Tušanj'], ['KK Bosna', 'Sarajevo · Skenderija'],
  ['KK Igokea', 'Aleksandrovac · košarka'], ['RK Izviđač', 'Ljubuški · rukomet'],
]
