// More for the football cover: the newer articles, what each article page shows around its text (rubrika, tags, caption,
// related, first comments), the reader poll and the extra pages. Every figure comes from football-data.ts (Wikipedia).
import type { Item } from '.'
import type { Block } from './types'
import { BORAC24, EUROPE, NL4, PREV, REP, STANJE, TABLE, ZRINJSKI25, type Match, type Row } from './football-data.ts'

export const RUBRIKE = ['Premijer liga', 'Reprezentacija', 'Evropa', 'Priče']

const dm = (d: string, year = false) => +d.slice(8) + '. ' + +d.slice(5, 7) + '.' + (year ? ' ' + d.slice(0, 4) + '.' : '')
export const bodovi = (r: Row) => r[1] * 3 + r[2]
const red = (r: Row, n: number) => [n + 1 + '. ' + r[0], String(r[1] + r[2] + r[3]), String(r[1]), String(r[2]), String(r[3]), r[4] + ':' + r[5], String(bodovi(r))]
const izvor = 'Izvor: Wikipedia, stanje ' + STANJE
const tabela = (title: string, rows: Row[]): Block => ({ type: 'table', title, head: ['Klub', 'U', 'P', 'N', 'I', 'G', 'B'], rows: rows.map(red), note: izvor })
const utakmice = (title: string, ms: Match[], year = false): Block => ({ type: 'table', title, head: ['Datum', 'Utakmica', 'Rezultat'], rows: ms.map((m) => [dm(m.date, year), m.home + ' – ' + m.away, (m.score ?? '') + (m.note ? ' (' + m.note + ')' : '')]), note: izvor })
const borac = (m: Match) => m.home === 'Borac' || m.away === 'Borac'

export const NEW_ITEMS: Item[] = [
  {
    slug: 'jesen-2026', img: 'football-kosevo', name: 'Jesen u Premijer ligi: Borac prvi, Zrinjski dva boda iza', cat: 'Premijer liga', meta: '5 min čitanja', by: 'Dino K.', date: '21. 12. 2026.',
    desc: 'Poslije 18 kola liga je otišla na zimsku pauzu. Ko je gdje i koje brojke su obilježile jesen.',
    intro: 'Zimska pauza je počela tačno na polovini sezone. Borac vodi sa 47 bodova, Zrinjski ga prati sa 45, a treće Sarajevo već zaostaje 13 bodova za Zrinjskim.',
    facts: [['Odigrano', '18 od 36 kola'], ['Vodi', 'Borac, 47 bodova'], ['Strijelac', 'Bilbija, 13 golova'], ['Nastavak', 'početak februara 2027.']],
    sections: [
      { title: 'Na vrhu', items: [
        'Borac je na svom terenu dobio svih devet utakmica. Jesenas je upisao 15 pobjeda, dva remija i jedan poraz, uz gol razliku 40:14.',
        'Zrinjski je primio najmanje golova u ligi, samo deset, i ima jedan poraz. Dva boda razlike znače da se proljeće počinje gotovo od nule.',
        'Sarajevo je treće sa 32 boda. Od četvrtog do sedmog mjesta razlika je samo jedan bod: BSK, Široki Brijeg i Čelik imaju po 20, a Radnik 19.',
      ] },
      { title: 'Na dnu', items: [
        'Sloga je posljednja sa 12 bodova i nije pobijedila na svom terenu. Jesenas je imala i niz od devet poraza.',
        'Željezničar je deveti sa 16 bodova. U gostima nije pobijedio nijednom, a imao je i 11 utakmica zaredom bez pobjede. Velež je osmi sa 17 bodova.',
        'Ispadaju dva posljednja kluba, pa bi sada to bili Željezničar i Sloga. Do kraja ima još 18 kola.',
      ] },
      { title: 'Strijelci', items: [
        'Nemanja Bilbija iz Zrinjskog ima 13 golova, saigrač Antonio Ilić 11, Danilo Teodorović iz Radnika 10, a Luka Juričić iz Borca devet.',
        'Anes Mašić iz Čelika postigao je dva hat-trika: protiv Veleža 28. augusta (3:0) i protiv Radnika 11. septembra (3:2). Mario Ćuže iz Zrinjskog zabio je tri gola u pobjedi 6:2 kod Sloge 11. oktobra.',
        'Golman Zrinjskog Goran Karačić osam puta nije primio gol, više od bilo kojeg drugog golmana.',
      ] },
      { title: 'Jesen u brojkama', items: [
        'U 90 utakmica postignuto je 228 golova. Domaćini su pobijedili 44 puta, gosti 24 puta, a 22 utakmice završile su neriješeno.',
        'Najviše golova palo je na utakmici BSK – Radnik, koja je završila 4:4. Najveće gostujuće pobjede su 5:1 Zrinjskog kod Radnika i 6:2 kod Sloge.',
        'Na tribinama je bilo 248.747 gledalaca, u prosjeku 2.764 po utakmici. Najposjećenija je bila utakmica Sarajevo – Željezničar 2:0, 24. oktobra, s 19.800 ljudi.',
      ] },
    ],
    blocks: [tabela('Tabela poslije 18 kola', TABLE)],
  },
  {
    slug: 'liga-nacija-2026', img: 'football-huddle', name: 'Jedanaest bodova u Ligi nacija i baraž s Danskom', cat: 'Reprezentacija', meta: '4 min čitanja', by: 'Emir H.', date: '21. 12. 2026.',
    desc: 'Tri pobjede, dva remija i poraz: reprezentacija je druga u grupi i igra baraž za Ligu A.',
    intro: 'Jesen reprezentacije svela se na šest utakmica Lige nacija. Sa 11 bodova završili smo drugi, iza Švedske, i u martu igramo baraž protiv Danske.',
    facts: [['Grupa', 'B4, drugo mjesto'], ['Bilans', '3 pobjede, 2 remija, 1 poraz'], ['Golovi', '10:7'], ['Baraž', 'Danska, 25. i 28. marta 2027.']],
    sections: [
      { title: 'Šest utakmica', items: [
        '25. septembra u Poljskoj bilo je 0:0. Tri dana kasnije u Rumuniji smo pobijedili 4:2, golovima Gigovića, Muharemovića, Tabakovića i Mahmića.',
        '2. oktobra na Bilinom polju igrali smo 1:1 sa Švedskom, a izjednačio je Alajbegović u 80. minuti. Tri dana kasnije Bašić je iz penala u 84. minuti donio pobjedu 1:0 protiv Poljske.',
        '14. novembra u Švedskoj izgubili smo 3:2, uz golove Gigovića i Kolašinca. Sezonu smo zatvorili 17. novembra u Zenici pobjedom 2:1 protiv Rumunije: Rumunija je povela u šestoj minuti, a Tahirović i Bajraktarević okrenuli su rezultat.',
      ] },
      { title: 'Šta slijedi', items: [
        'Druga mjesta iz grupa lige B igraju baraž protiv ekipa iz lige A. Mi smo na redu protiv Danske: prvi susret je 25. marta 2027. na Bilinom polju, a revanš 28. marta u Danskoj.',
        'Prije toga, 10. januara, na rasporedu je prijateljska utakmica s Ujedinjenim Arapskim Emiratima. Sljedeći pravi ispit dolazi u junu, kad počinju kvalifikacije za Euro 2028.',
      ] },
    ],
    blocks: [tabela('Tabela grupe B4', NL4), utakmice('Naše utakmice u Ligi nacija', REP.filter((m) => m.comp === 'Liga nacija'))],
  },
  {
    slug: 'borac-evropa-2026', img: 'stadion', name: 'Borac u Evropi: od Levskog do Rige', cat: 'Evropa', meta: '5 min čitanja', by: 'Dino K.', date: '20. 12. 2026.',
    desc: 'Četrnaest utakmica, kvalifikacije do kraja i ligaška faza Konferencijske lige bez nastavka.',
    intro: 'Od 7. jula do 17. decembra Borac je odigrao 14 evropskih utakmica. Kroz kvalifikacije je stigao do ligaške faze Konferencijske lige, ali tri boda nisu bila dovoljna za nastavak.',
    facts: [['Utakmica', '14'], ['Ligaška faza', '1 pobjeda, 5 poraza'], ['Bodovi', '3'], ['Golovi u ligaškoj fazi', '5:14']],
    sections: [
      { title: 'Kvalifikacije', items: [
        'Sezona je počela u Ligi prvaka, u prvom pretkolu: 1:1 kod kuće i 0:4 u Sofiji protiv Levskog. Time je Borac prešao u kvalifikacije za Konferencijsku ligu.',
        'Tamo je prvo prošao moldavski Petrocub, 3:0 i 3:3, pa bjeloruski ML Vitebsk: 1:0 kod kuće i 1:2 u gostima poslije produžetaka, a penale je dobio 4:2.',
        'U posljednjoj rundi bio je bolji od islandskog Víkingura, dvaput 3:1. Juričić je u prvoj utakmici dao dva gola.',
      ] },
      { title: 'Ligaška faza', items: [
        '15. oktobra Borac je izgubio 2:1 u Atini od Panathinaikosa, a gol za goste dao je Jojić. 22. oktobra pobijedio je KuPS 2:0, golovima Savića i Deketa, i to mu je ostala jedina pobjeda. Slijedio je poraz 0:2 kod Mjällbyja.',
        '26. novembra protiv Atalante Borac je poslije pola sata vodio 2:0, golovima Juričića i Deketa. Atalanta je od 86. minute zabila tri gola, a drugi je u 90. minuti dao Sead Kolašinac, kapiten naše reprezentacije.',
        'Posljednja dva kola donijela su poraz 1:0 kod Heart of Midlothiana (10. decembra) i 0:6 protiv Rige (17. decembra).',
      ] },
      { title: 'Šta ostaje', items: [
        'Sa tri boda Borac je izvan društva koje nastavlja evropsko takmičenje. Ostaju mu domaća takmičenja, a u ligi je poslije jeseni prvi.',
      ] },
    ],
    blocks: [utakmice('Sve evropske utakmice Borca 2026/27', EUROPE.filter(borac))],
  },
  {
    slug: 'euro-2028', icon: 'ball', name: 'Euro 2028: naša grupa i raspored kvalifikacija', cat: 'Reprezentacija', meta: '3 min čitanja', by: 'Redakcija', date: '20. 12. 2026.',
    desc: 'Italija, Albanija, Finska i Andora: ko su nam suparnici i kad igramo.',
    intro: 'Žrijeb za kvalifikacije za Euro 2028. odredio nam je grupu K. UEFA je raspored potvrdila 7. decembra 2026, dan poslije žrijeba.',
    facts: [['Grupa', 'K'], ['Suparnici', 'Italija, Albanija, Finska, Andora'], ['Prva utakmica', '11. juna 2027.'], ['Posljednja', '16. novembra 2027.']],
    sections: [
      { title: 'Kako se ide dalje', items: [
        'Pobjednik grupe ide direktno na Euro. Drugoplasirani ide direktno ako je među osam najboljih drugoplasiranih, a ostala četiri idu u baraž. U baraž idu i neke ekipe preko Lige nacija.',
        'To su posljednje kvalifikacije u kojima se igra grupna faza. Buduće kvalifikacije, počevši od onih za Svjetsko prvenstvo 2030, imat će drugačiji format.',
      ] },
      { title: 'Stara poznanica', items: [
        'Italiju smo upravo sreli: 31. marta 2026. na Bilinom polju igrali smo u finalu baraža za Mundijal 1:1, a penale smo dobili 4:1. U kvalifikacijama za Euro igramo s njom 11. juna 2027. kod kuće i 30. septembra u gostima.',
      ] },
    ],
    blocks: [{ type: 'table', title: 'Naš raspored u grupi K', head: ['Datum', 'Utakmica'], rows: REP.filter((m) => m.comp.startsWith('Kvalifikacije za Euro')).map((m) => [dm(m.date, true), m.home + ' – ' + m.away]), note: izvor }],
  },
  {
    slug: 'kako-igra-liga', icon: 'whistle', name: 'Kako se igra Premijer liga: deset klubova i 36 kola', cat: 'Premijer liga', meta: '4 min čitanja', by: 'Redakcija', date: '19. 12. 2026.',
    desc: 'Format lige, bodovi, ko ide u Evropu i ko ispada, uz spisak svih prvaka od 2000.',
    intro: 'Premijer liga Bosne i Hercegovine igra se od 2000. godine. Od sezone 2025/26. u njoj je deset klubova i svaki s ostalima igra četiri puta.',
    facts: [['Klubova', '10'], ['Kola', '36'], ['Ispadaju', 'posljednja dva'], ['Sezona 2026/27.', '7. 8. 2026. do 30. 5. 2027.']],
    sections: [
      { title: 'Raspored', items: [
        'Svaki klub igra sa svakim četiri puta, dva puta kod kuće i dva puta u gostima, ukupno 36 utakmica. Sezona 2026/27. počela je 7. augusta, zimska pauza traje od sredine decembra do početka februara, a posljednje kolo je 30. maja 2027.',
      ] },
      { title: 'Bodovi i izjednačenje', items: [
        'Pobjeda donosi tri boda, remi jedan, poraz nula. Ako su klubovi izjednačeni na mjestu koje odlučuje o prvaku, evropskim takmičenjima ili ispadanju, prvo se gledaju bodovi iz međusobnih utakmica. Za ostala mjesta prvo odlučuje ukupna gol razlika, pa broj postignutih golova.',
      ] },
      { title: 'Šta se osvaja', items: [
        'Prvak ide u prvo pretkolo Lige prvaka. Osvajač Kupa počinje u drugom pretkolu Konferencijske lige, a drugoplasirani i trećeplasirani klub u prvom pretkolu.',
        'Dva posljednja kluba ispadaju u niži rang, a zamjenjuju ih dva kluba iz drugog ranga, iz Prve lige Federacije BiH i Prve lige Republike Srpske.',
      ] },
      { title: 'Nekoliko činjenica', items: [
        'Prve dvije sezone igrali su samo klubovi iz Federacije BiH, a klubovi iz Republike Srpske priključili su se u sezoni 2002/03. Željezničar, Sarajevo, Zrinjski i Široki Brijeg jedini su klubovi koji nikad nisu ispali. Do danas je u ligi igralo 41 klub.',
      ] },
    ],
    blocks: [{ type: 'table', title: 'Prvaci od 2000.', head: ['Klub', 'Titule', 'Godina završetka sezone'], rows: [
      ['Zrinjski', '9', '2005, 2009, 2014, 2016, 2017, 2018, 2022, 2023, 2025'], ['Željezničar', '5', '2001, 2002, 2010, 2012, 2013'],
      ['Borac', '4', '2011, 2021, 2024, 2026'], ['Sarajevo', '4', '2007, 2015, 2019, 2020'],
      ['Široki Brijeg', '2', '2004, 2006'], ['Leotar', '1', '2003'], ['Modriča', '1', '2008'],
    ], note: 'Godina je kraj sezone: 2026 znači sezonu 2025/26. ' + izvor }],
  },
  {
    slug: 'alajbegovic', img: 'football-alajbegovic', name: 'Kerim Alajbegović: od Kölna i Salzburga do Juventusa', cat: 'Reprezentacija', meta: '4 min čitanja', by: 'Dino K.', date: '19. 12. 2026.',
    desc: 'Rođen 2007, već s Mundijalom iza sebe i dresom Juventusa.',
    intro: 'Kerim Alajbegović rođen je 21. septembra 2007. u Kölnu. Igra kao krilni napadač, za reprezentaciju BiH igra od 2025, a od 2026. nosi dres Juventusa.',
    facts: [['Rođen', '21. 9. 2007, Köln'], ['Pozicija', 'krilo'], ['Klub', 'Juventus'], ['Reprezentacija', '19 utakmica, 3 gola']],
    sections: [
      { title: 'Klubovi', items: [
        'Profesionalnu karijeru počeo je u Red Bull Salzburgu, za koji je u ligi odigrao 28 utakmica i postigao devet golova. U Juventus je prešao 2026. godine.',
        'Prema podacima s Wikipedije iz decembra 2026, u Juventusu ima 15 ligaških nastupa i dva gola.',
      ] },
      { title: 'U dresu reprezentacije', items: [
        'Za seniorsku reprezentaciju debitovao je 2025. godine i do sada je odigrao 19 utakmica, uz tri gola.',
        'Bio je među igračima koji su pogodili u penalima protiv Italije u finalu baraža, 31. marta 2026. Na Svjetskom prvenstvu zabio je Kataru u Seattleu 24. juna, u 29. minuti, a u Ligi nacija izjednačio je protiv Švedske 2. oktobra, u 80. minuti.',
      ] },
    ],
  },
  {
    slug: 'kolasinac', img: 'football-kolasinac', name: 'Sead Kolašinac: kapiten iz Karlsruhea', cat: 'Reprezentacija', meta: '4 min čitanja', by: 'Dino K.', date: '18. 12. 2026.',
    desc: 'Od Schalkea i Arsenala do Atalante, s kapitenskom trakom reprezentacije.',
    intro: 'Sead Kolašinac rođen je 20. juna 1993. u Karlsruheu. Igra na poziciji štopera, kapiten je reprezentacije BiH i član Atalante.',
    facts: [['Rođen', '20. 6. 1993, Karlsruhe'], ['Pozicija', 'štoper'], ['Klub', 'Atalanta'], ['Reprezentacija', '74 utakmice']],
    sections: [
      { title: 'Klubovi', items: [
        'Karijeru je počeo u Schalkeu 04, gdje je od 2012. do 2017. odigrao 94 ligaške utakmice. Od 2017. do 2022. igrao je za Arsenal, uz posudbu Schalkeu 2021. Potom je prešao u Marseille, a 2023. u Atalantu.',
      ] },
      { title: 'U reprezentaciji', items: [
        'Prije reprezentacije BiH igrao je za njemačke mlade selekcije. Za A reprezentaciju BiH debitovao je 2013, a igrao je na Svjetskim prvenstvima 2014. i 2026.',
        'Pogodio je u Švedskoj u Ligi nacija 14. novembra 2026. Dvanaest dana kasnije, 26. novembra, u 90. minuti zabio je za Atalantu protiv Borca u ligaškoj fazi Konferencijske lige.',
      ] },
    ],
  },
  {
    slug: 'sezona-2025-26', icon: 'trophy', name: 'Sezona 2025/26: Borac po četvrti put prvak', cat: 'Premijer liga', meta: '4 min čitanja', by: 'Emir H.', date: '18. 12. 2026.',
    desc: 'Prva sezona s deset klubova: titula četiri kola prije kraja, Juričić sa 27 golova i dva kluba koja ispadaju.',
    intro: 'Prva sezona s deset klubova počela je 26. jula 2025, a završila 26. maja 2026. Svako je sa svakim igrao četiri puta, ukupno 36 utakmica.',
    facts: [['Prvak', 'Borac'], ['Bodovi', '86'], ['Prvi strijelac', 'Juričić, 27 golova'], ['Ispali', 'Posušje i Rudar']],
    sections: [
      { title: 'Titula', items: [
        'Borac je naslov osigurao četiri kola prije kraja i tako skinuo s trona Zrinjski, branioca titule. To je četvrta titula Banjalučana u Premijer ligi, poslije 2011, 2021. i 2024.',
        'Borac je skupio 86 bodova, uz 76 postignutih i 20 primljenih golova. Zrinjski je bio drugi sa 71, a Sarajevo treće sa 65.',
      ] },
      { title: 'Strijelci i rekordi', items: [
        'Luka Juričić iz Borca bio je prvi strijelac sa 27 golova. Nemanja Bilbija imao je 13, a Mato Stanić iz Širokog Brijega 11.',
        'Najveća pobjeda na domaćem terenu bila je Borac – Rudar 6:0, 27. jula 2025.',
      ] },
      { title: 'Ko je ispao', items: [
        'Posušje i Rudar iz Prijedora ispali su iz lige. Njihova mjesta u sezoni 2026/27. zauzeli su Čelik iz Zenice i BSK iz Banje Luke.',
      ] },
    ],
    blocks: [tabela('Konačna tabela 2025/26', PREV)],
  },
  {
    slug: 'mostarski-derbi', img: 'football-bijeli', name: 'Mostarski derbi: Zrinjski i Velež od 1922. do danas', cat: 'Premijer liga', meta: '5 min čitanja', by: 'Emir H.', date: '17. 12. 2026.',
    desc: 'Najstariji veliki derbi u zemlji: dva kluba, dva stadiona i jedan grad.',
    intro: 'Zrinjski i Velež dijele grad, a mostarski derbi je najstariji veliki derbi u Bosni i Hercegovini. Prvi put su se sreli 1922. godine.',
    facts: [['Prvi derbi', '1922.'], ['Zrinjski osnovan', '1905.'], ['Velež osnovan', '1922.'], ['Kup 2026.', 'Zrinjski, 2:1 u zbiru']],
    sections: [
      { title: 'Stari derbi', items: [
        'Zrinjski je osnovan 1905, a Velež 1922. Britanski magazin FourFourTwo uvrstio je mostarski derbi na svoju listu 50 najvećih derbija na svijetu.',
      ] },
      { title: 'Dvije historije', items: [
        'Velež je u Jugoslaviji imao svoje najbolje godine i dvaput osvojio Kup Jugoslavije, 1981. i 1986. Zrinjski je poslije Drugog svjetskog rata bio zabranjen i obnovljen je tek devedesetih.',
        'Danas Zrinjski igra pod Bijelim Brijegom, a Velež na stadionu Rođeni u Vrapčićima. U Premijer ligi su se prvi put sastali 2000. godine.',
      ] },
      { title: 'Posljednji susreti', items: [
        'Jesenas su u ligi odigrana dva derbija: Velež – Zrinjski 0:0 i Zrinjski – Velež 2:0.',
        'U maju 2026. igrali su finale Kupa. Zrinjski je pobijedio 1:0 pod Bijelim Brijegom i remizirao 1:1 na Rođenom, pa je u zbiru bio bolji 2:1.',
      ] },
    ],
  },
  {
    slug: 'bilbija', img: 'football-bilbija', name: 'Nemanja Bilbija, najbolji strijelac u historiji Premijer lige', cat: 'Premijer liga', meta: '4 min čitanja', by: 'Dino K.', date: '16. 12. 2026.',
    desc: 'Od Borca preko Srbije, Splita i Koreje do Mostara.',
    intro: 'Nemanja Bilbija najbolji je strijelac u historiji Premijer lige BiH. Ove jeseni opet je prvi na listi strijelaca, sa 13 golova.',
    facts: [['Rođen', '2. 11. 1990, Banja Luka'], ['Pozicija', 'napadač'], ['Klub', 'Zrinjski'], ['Reprezentacija', '6 utakmica, 2018–2023']],
    sections: [
      { title: 'Počeci', items: [
        'Rođen je 2. novembra 1990. u Banjoj Luci. U akademiju Borca ušao je 2000, a za prvi tim debitovao je 8. novembra 2008. protiv Posušja. Prvi gol u profesionalnoj karijeri postigao je 7. marta 2009. protiv Orašja.',
      ] },
      { title: 'Put do Mostara', items: [
        'U januaru 2010. prešao je u srbijansku Vojvodinu, a u Borac se vraćao na posudbe. Od 2013. do 2015. igrao je za Sarajevo, a zatim za splitski RNK Split.',
        'U februaru 2016. potpisao je za Zrinjski. Poslije kratkog boravka u južnokorejskom Gangwonu 2019. vratio se u Mostar. Prema Wikipediji, od povratka ima 189 ligaških utakmica i 136 golova za Zrinjski.',
      ] },
      { title: 'Reprezentacija i ova jesen', items: [
        'Za reprezentaciju BiH debitovao je 2018, a do 2023. imao je šest nastupa.',
        'U finalu Kupa u maju 2026. zabio je u obje utakmice protiv Veleža, u 38. minuti prve i u 4. minuti druge.',
      ] },
    ],
  },
  {
    slug: 'celik-bsk', img: 'football-bilinopano', name: 'Nova lica u ligi: Čelik i BSK', cat: 'Premijer liga', meta: '4 min čitanja', by: 'Mirza B.', date: '16. 12. 2026.',
    desc: 'Zenički Čelik se vratio među deset najboljih, a banjalučki BSK je prvak Prve lige Republike Srpske.',
    intro: 'Dva kluba su ove sezone stigla iz drugog ranga: zenički Čelik i banjalučki BSK. Oba su jesen završila s po 20 bodova, u sredini tabele.',
    facts: [['Čelik osnovan', '16. juna 1945.'], ['Čelik u tabeli', '6. mjesto, 20 bodova'], ['BSK u tabeli', '4. mjesto, 20 bodova'], ['Najgolovnija utakmica jeseni', 'BSK – Radnik 4:4']],
    sections: [
      { title: 'Čelik', items: [
        'Klub su 16. juna 1945. osnovali borci iz Drugog svjetskog rata, a ime je predložio Zdenko Mazanek, kao simbol snage i veze s radnicima zeničke metalurgije.',
        'Čelik je 17 sezona igrao u Prvoj ligi Jugoslavije, dvaput je osvojio Mitropa kup i od 1994. do 1997. tri puta zaredom bio prvak BiH. Kup BiH osvojio je 1995. i 1996.',
        'Iz Premijer lige prvi put je ispao u sezoni 2019/20. Čelik je jedini klub u zemlji u vlasništvu navijača: članovi demokratski biraju upravu.',
      ] },
      { title: 'BSK', items: [
        'Banjalučki sportski klub prošle je sezone osvojio Prvu ligu Republike Srpske. Od 2003. do 2006. zvao se BSK Crni Đorđe.',
        'Jesen je završio kao četvrti, sa 20 bodova i gol razlikom 22:25. Izdvaja se remi 4:4 s Radnikom, najgolovnija utakmica jeseni.',
      ] },
      { title: 'Zenica', items: [
        'Čelikov domaći teren je Bilino polje, na kojem igra i reprezentacija BiH. Jesenas je Anes Mašić iz Čelika postigao dva hat-trika, što jesenas nije uspjelo nikome drugom.',
      ] },
    ],
  },
  {
    slug: 'kup-2026', img: 'football-rodjeni', name: 'Kup 2026: mostarsko finale i dva Bilbijina gola', cat: 'Premijer liga', meta: '3 min čitanja', by: 'Emir H.', date: '15. 12. 2026.',
    desc: 'Zrinjski je u finalu Kupa dobio Velež 2:1 u zbiru.',
    intro: 'Finale Kupa BiH 2026. bilo je mostarska priča: Zrinjski i Velež igrali su dvije utakmice u sedam dana, a Zrinjski je pobijedio 2:1 u zbiru.',
    facts: [['Finale', 'Zrinjski – Velež'], ['Prva utakmica', '6. 5. 2026, 1:0'], ['Revanš', '13. 5. 2026, 1:1'], ['Ukupno', '2:1 za Zrinjski']],
    sections: [
      { title: 'Prva utakmica', items: [
        'Igrana je 6. maja pod Bijelim Brijegom pred 7.200 gledalaca. Nemanja Bilbija je u 38. minuti postigao jedini gol.',
      ] },
      { title: 'Revanš', items: [
        '13. maja na stadionu Rođeni, pred 6.600 gledalaca, Bilbija je pogodio već u 4. minuti. Velež je izjednačio tek u šestoj minuti sudijske nadoknade, golom Spahića, što nije bilo dovoljno za preokret.',
      ] },
      { title: 'Šta donosi Kup', items: [
        'Osvajač Kupa počinje evropsku sezonu u drugom pretkolu Konferencijske lige. Zrinjski je ljeto 2026. počeo protiv islandskog Valura.',
      ] },
    ],
  },
  {
    slug: 'zrinjski-evropa-2025', icon: 'ball', name: 'Zrinjski 2025/26: ligaška faza i baraž protiv Crystal Palacea', cat: 'Evropa', meta: '3 min čitanja', by: 'Dino K.', date: '14. 12. 2026.',
    desc: 'Šest utakmica ligaške faze Konferencijske lige i dva baraža protiv engleskog kluba.',
    intro: 'Prošle jeseni Zrinjski je igrao u ligaškoj fazi Konferencijske lige, a zimu je dočekao u baražu protiv Crystal Palacea.',
    sections: [
      { title: 'Ligaška faza', items: [
        '2. oktobra Zrinjski je kod kuće dobio Lincoln Red Imps 5:0. Poslije toga su stigli porazi kod Mainza (0:1) i Dynama iz Kijeva (0:6), pa pobjeda nad Häckenom 2:1, poraz od Rakówa 0:1 i remi 1:1 s Rapidom iz Beča.',
      ] },
      { title: 'Baraž', items: [
        'U februaru 2026. igrao je baraž za osminu finala protiv Crystal Palacea: 1:1 kod kuće, gol Abramovića, i 0:2 u Londonu.',
      ] },
    ],
    blocks: [utakmice('Zrinjski u Evropi 2025/26', ZRINJSKI25, true)],
  },
  {
    slug: 'borac-2024-25', icon: 'ball', name: 'Borac 2024/25: osmina finala Konferencijske lige', cat: 'Evropa', meta: '3 min čitanja', by: 'Dino K.', date: '13. 12. 2026.',
    desc: 'Šest utakmica ligaške faze, pa Olimpija i Rapid u nokaut fazi.',
    intro: 'U sezoni 2024/25. Borac je u Konferencijskoj ligi stigao do osmine finala. Zaustavio ga je bečki Rapid, poslije produžetaka.',
    sections: [
      { title: 'Ligaška faza', items: [
        'Borac je počeo remijem 1:1 s Panathinaikosom, pa pobijedio APOEL 1:0 u gostima. Slijedili su poraz 0:2 kod Víkingura iz Reykjavíka, pobjeda 2:1 nad LASK-om, poraz 0:3 kod Shamrock Roversa i 0:0 s Omonijom.',
      ] },
      { title: 'Nokaut faza', items: [
        'Protiv ljubljanske Olimpije Ogrinec je u 91. minuti prve utakmice zabio jedini gol, a revanš je završio 0:0.',
        'Rapid je u osmini finala bio bolji tek poslije produžetaka: 1:1 kod kuće i 2:1 u Beču. Rapidov pobjednički gol pao je u 96. minuti.',
      ] },
    ],
    blocks: [utakmice('Borac u Evropi 2024/25', BORAC24, true)],
  },
  {
    slug: 'ljeto-2026', icon: 'ball', name: 'Ljeto 2026: Sarajevo, Zrinjski i Velež stali u kvalifikacijama', cat: 'Evropa', meta: '3 min čitanja', by: 'Emir H.', date: '12. 12. 2026.',
    desc: 'Tri kluba ispala su u pretkolima Konferencijske lige, a Borac je stigao do ligaške faze.',
    intro: 'Od četiri predstavnika BiH u evropskim kvalifikacijama ljeta 2026, samo je Borac stigao do ligaške faze. Sarajevo, Zrinjski i Velež ispali su u pretkolima Konferencijske lige.',
    sections: [
      { title: 'Sarajevo', items: [
        'Sarajevo je igralo s finskim Inter Turkuom: 1:1 kod kuće, uz gol Barišića u nadoknadi, i 1:2 u Finskoj.',
      ] },
      { title: 'Zrinjski', items: [
        'Zrinjski je igrao protiv islandskog Valura: 0:1 u Reykjavíku i 2:2 u Mostaru. Bilbija je u revanšu pogodio iz penala u 11. minuti, a Valur se vratio dvama golovima Haraldssona prije pauze.',
      ] },
      { title: 'Velež', items: [
        'Velež je prvo prošao moldavski Milsami, 1:1 i 1:0 u gostima, gdje je jedini gol dao Mešić u 82. minuti. Zatim je stao protiv slovačkog DAC-a: 0:1 i 0:3.',
      ] },
    ],
    blocks: [utakmice('Utakmice ljeta 2026.', EUROPE.filter((m) => !borac(m) && m.date < '2026-09'))],
  },
]

// What each article page shows around its text: rubrika (the section it is filed under), over-title, time, topic tags,
// the photo's caption, and two related articles for the inline POVEZANO boxes. tall: a portrait, drawn square.
export type Meta = { r: string; over: string; time: string; tags: string[]; rel: string[]; cap?: string; tall?: boolean }
const rows: [string, string, string, string, string[], string[], string?, boolean?][] = [
  ['jesen-2026', 'Premijer liga', 'Zimska pauza', '09:40', ['Premijer liga', 'Borac', 'Zrinjski', 'Tabela'], ['sezona-2025-26', 'kako-igra-liga'], 'Stadion Koševo u Sarajevu.'],
  ['liga-nacija-2026', 'Reprezentacija', 'Liga nacija', '08:15', ['Liga nacija', 'Reprezentacija', 'Danska'], ['euro-2028', 'zmajevi-2026'], 'Igrači reprezentacije BiH u krugu na terenu.'],
  ['borac-evropa-2026', 'Evropa', 'Konferencijska liga', '19:30', ['Borac', 'Konferencijska liga', 'Evropa'], ['borac-2024-25', 'kolasinac'], 'Gradski stadion u Banjoj Luci, dom Borca.'],
  ['euro-2028', 'Reprezentacija', 'Kvalifikacije', '11:00', ['Euro 2028', 'Italija', 'Reprezentacija'], ['liga-nacija-2026', 'zmajevi-2026']],
  ['kako-igra-liga', 'Premijer liga', 'Objašnjenje', '12:20', ['Premijer liga', 'Pravila', 'Prvaci'], ['jesen-2026', 'sezona-2025-26']],
  ['alajbegovic', 'Reprezentacija', 'Portret', '09:05', ['Alajbegović', 'Juventus', 'Reprezentacija'], ['zmajevi-2026', 'kolasinac'], 'Kerim Alajbegović na proslavi navijačkih klubova Red Bull Salzburga, januar 2026.', true],
  ['kolasinac', 'Reprezentacija', 'Portret', '18:10', ['Kolašinac', 'Atalanta', 'Kapiten'], ['alajbegovic', 'borac-evropa-2026'], 'Sead Kolašinac, 2015.', true],
  ['sezona-2025-26', 'Premijer liga', 'Pregled sezone', '10:30', ['Borac', 'Premijer liga', 'Tabela'], ['jesen-2026', 'kup-2026']],
  ['mostarski-derbi', 'Premijer liga', 'Derbi', '20:15', ['Zrinjski', 'Velež', 'Mostar'], ['kup-2026', 'sarajevski-derbi'], 'Stadion pod Bijelim Brijegom u Mostaru.'],
  ['bilbija', 'Premijer liga', 'Portret', '17:40', ['Bilbija', 'Zrinjski', 'Strijelci'], ['jesen-2026', 'zrinjski-evropa-2025'], 'Nemanja Bilbija na zagrijavanju prije utakmice Premijer lige, mart 2024.', true],
  ['celik-bsk', 'Premijer liga', 'Novajlije', '09:50', ['Čelik', 'BSK', 'Zenica'], ['bilino-polje', 'jesen-2026'], 'Panorama stadiona Bilino polje u Zenici.'],
  ['kup-2026', 'Premijer liga', 'Kup BiH', '18:25', ['Kup', 'Zrinjski', 'Velež'], ['mostarski-derbi', 'ljeto-2026'], 'Stadion Rođeni u Mostaru, na kojem je igran revanš finala.'],
  ['zrinjski-evropa-2025', 'Evropa', 'Konferencijska liga', '12:00', ['Zrinjski', 'Konferencijska liga', 'Crystal Palace'], ['ljeto-2026', 'bilbija']],
  ['borac-2024-25', 'Evropa', 'Konferencijska liga', '11:30', ['Borac', 'Rapid', 'Konferencijska liga'], ['borac-evropa-2026', 'zrinjski-evropa-2025']],
  ['ljeto-2026', 'Evropa', 'Kvalifikacije', '16:45', ['Sarajevo', 'Zrinjski', 'Velež', 'Kvalifikacije'], ['zrinjski-evropa-2025', 'borac-evropa-2026']],
  ['zmajevi-2026', 'Reprezentacija', 'Svjetsko prvenstvo 2026.', '12:00', ['Mundijal 2026', 'Barbarez', 'Reprezentacija'], ['liga-nacija-2026', 'zmajevi-2014'], 'Himne prije utakmice BiH – Katar u Seattleu, 24. juna 2026.'],
  ['sergej-barbarez', 'Reprezentacija', 'Portret', '10:20', ['Barbarez', 'Selektor', 'HSV'], ['zmajevi-2026', 'kolasinac'], 'Sergej Barbarez.'],
  ['zmajevi-2014', 'Reprezentacija', 'Svjetsko prvenstvo 2014.', '09:15', ['Mundijal 2014', 'Brazil', 'Reprezentacija'], ['zmajevi-2026', 'edin-dzeko'], 'Sa utakmice BiH – Iran na Svjetskom prvenstvu 2014.'],
  ['bilino-polje', 'Priče', 'Stadioni', '18:30', ['Bilino polje', 'Zenica', 'Čelik'], ['celik-bsk', 'zmajevi-2026'], 'Stadion Bilino polje u Zenici.'],
  ['klubovi-i-stadioni', 'Premijer liga', 'Klubovi', '14:05', ['Klubovi', 'Stadioni', 'Premijer liga'], ['jesen-2026', 'mostarski-derbi'], 'Gradski stadion u Banjoj Luci, dom Borca.'],
  ['zagrijavanje', 'Priče', 'Za djecu', '17:00', ['Zagrijavanje', 'Djeca', 'Trening'], ['kontrola-lopte', 'lopta-i-kopacke']],
  ['edin-dzeko', 'Reprezentacija', 'Portret', '11:40', ['Džeko', 'Napadač', 'Reprezentacija'], ['zmajevi-2026', 'miralem-pjanic'], 'Edin Džeko na proslavi osvajanja FA Cupa, Manchester, 2011.'],
  ['osnovna-pravila', 'Priče', 'Pravila igre', '16:10', ['Pravila', 'Za početnike'], ['ofsajd', 'penal']],
  ['kontrola-lopte', 'Priče', 'Za djecu', '19:20', ['Djeca', 'Vježbe', 'Lopta'], ['zagrijavanje', 'lopta-i-kopacke']],
  ['miralem-pjanic', 'Reprezentacija', 'Portret', '13:00', ['Pjanić', 'Veznjak', 'Reprezentacija'], ['edin-dzeko', 'zmajevi-2014'], 'Miralem Pjanić izvodi korner, 2012.'],
  ['sarajevski-derbi', 'Premijer liga', 'Derbi', '08:45', ['Sarajevski derbi', 'Željezničar', 'Sarajevo'], ['mostarski-derbi', 'zeljo-1985'], 'Stadion Koševo u Sarajevu.'],
  ['ofsajd', 'Priče', 'Pravila igre', '15:00', ['Ofsajd', 'Pravila'], ['osnovna-pravila', 'penal']],
  ['safet-susic', 'Priče', 'Portret', '12:30', ['Sušić', 'PSG', 'Historija'], ['ivica-osim', 'zeljo-1985'], 'Safet Sušić, 2013.'],
  ['zeljo-1985', 'Evropa', 'Historija', '10:00', ['Željezničar', 'Kup UEFA', '1985.'], ['sarajevski-derbi', 'ivica-osim'], 'Stadion Grbavica u Sarajevu.'],
  ['ivica-osim', 'Priče', 'Portret', '16:40', ['Osim', 'Željezničar', 'Trener'], ['zeljo-1985', 'safet-susic']],
  ['penal', 'Priče', 'Pravila igre', '09:30', ['Penal', 'Pravila'], ['ofsajd', 'osnovna-pravila']],
  ['lopta-i-kopacke', 'Priče', 'Za djecu', '11:15', ['Lopta', 'Kopačke', 'Oprema'], ['kontrola-lopte', 'zagrijavanje'], 'Razvoj kopački od 1930. do 2002.'],
]
export const META: Record<string, Meta> = Object.fromEntries(rows.map(([slug, r, over, time, tags, rel, cap, tall]) => [slug, { r, over, time, tags, rel, cap, tall }]))

// "Najčitanije" is an editors' list, there is no counter behind it.
export const POPULAR = ['zmajevi-2026', 'edin-dzeko', 'jesen-2026', 'ofsajd', 'sarajevski-derbi']

// The reader poll: what the others chose before this device did. Own vote is kept on the device (useStored).
export const POLL = { q: 'Kako najčešće pratite utakmice?', options: ['Na stadionu', 'Preko televizije', 'Na telefonu', 'Samo čitam rezultate'], seed: [212, 386, 298, 104] }

// The first comments under an article: name, text, when, likes. They say nothing about any person or club.
type K = [name: string, text: string, when: string, likes: number]
export const COMMENTS: Record<string, K[]> = {
  'jesen-2026': [['Adnan P.', 'Tabela uz tekst je baš pregledna, nema potrebe tražiti je na drugom mjestu.', '21. 12.', 14], ['Mirela G.', 'Zimska pauza dođe taman da se sve ponovo prođe. Hvala na brojkama.', '21. 12.', 9], ['Goran M.', 'Pročitao u autobusu, taman do stanice. Volio bih još ovakvih pregleda.', '21. 12.', 5], ['Dženana A.', 'Hoće li biti i pregled Kupa kad se nastavi?', '21. 12.', 2]],
  'liga-nacija-2026': [['Ramiz H.', 'Dobro je što su svi rezultati na jednom mjestu, pa se ne mora tražiti po portalima.', '21. 12.', 11], ['Jasmin Š.', 'Mart je daleko, ali ću ga čekati. Hvala na rasporedu.', '21. 12.', 6], ['Edin F.', 'Lijepo napisano, i za nekoga ko ne prati baš svaku utakmicu.', '21. 12.', 3]],
  'borac-evropa-2026': [['Armin L.', 'Dobar pregled, sve utakmice u jednoj tabeli.', '20. 12.', 7], ['Vedran K.', 'Najviše me zanimala ligaška faza, hvala što je sve po datumima.', '20. 12.', 4], ['Lana P.', 'Moglo bi se ovako i za druge klubove.', '20. 12.', 3]],
  'kako-igra-liga': [['Kenan Đ.', 'Nisam znao kako se razrješava izjednačenje bodova, sad mi je jasno.', '19. 12.', 10], ['Emina Z.', 'Tabela s prvacima je korisna, ostavit ću je za školski rad.', '19. 12.', 6], ['Nedim J.', 'Super objašnjeno, ovo ću proslijediti prijatelju.', '20. 12.', 2]],
  'alajbegovic': [['Faruk S.', 'Dobar portret, sve na jednom mjestu.', '20. 12.', 6], ['Lejla R.', 'Hvala na pregledu, pročitala sam ga cijelog.', '20. 12.', 2]],
  'sezona-2025-26': [['Esad M.', 'Dobro je što su ispod teksta konačna tabela i strijelci.', '19. 12.', 4], ['Vesna P.', 'Dobar podsjetnik na prošlu sezonu.', '19. 12.', 2]],
  'mostarski-derbi': [['Ante B.', 'Lijepo napisano i bez navijačkog tona, to se rijetko vidi.', '18. 12.', 13], ['Ismet C.', 'Fotografija stadiona odlično pristaje uz tekst.', '18. 12.', 5], ['Marija L.', 'Moglo bi se dodati još starih fotografija, ako ih neko ima.', '19. 12.', 3]],
  'kup-2026': [['Ahmet R.', 'Kratko, jasno i sa svim datumima. Tako treba.', '16. 12.', 4], ['Tea M.', 'Hvala za pregled finala.', '16. 12.', 1]],
  'zmajevi-2026': [['Mustafa K.', 'Pročitao sam sve do kraja, dugo se nisam ovako zaglavio uz tekst.', '17. 12.', 18], ['Amra T.', 'Najviše mi se svidjelo što je sve po redu, s datumima i mjestima.', '17. 12.', 12], ['Nermin B.', 'Poslat ću ovaj tekst ocu koji ne propušta nijednu utakmicu.', '18. 12.', 8], ['Selma D.', 'Fotografije i kratke rečenice, baš kako treba.', '18. 12.', 4]],
  'edin-dzeko': [['Haris V.', 'Čitam ovo sinu uz doručak, lijepo je pisano i jednostavno.', '13. 11.', 7], ['Lejla R.', 'Hvala što ste napisali i o životu van terena.', '13. 11.', 5], ['Samir O.', 'Zanimljivo, kratko i bez suvišnih riječi.', '14. 11.', 2]],
  'ofsajd': [['Dženana A.', 'Napokon sam shvatila ofsajd. Muž mi to objašnjava deset godina, a ovdje je stalo u tri rečenice.', '27. 10.', 22], ['Tarik S.', 'Primjeri su dobri, sad mogu objasniti i djetetu.', '27. 10.', 9], ['Alma M.', 'Možete li dodati crteže? Ovako je odlično, ali bi sa slikama bilo još jasnije.', '28. 10.', 4]],
  'sarajevski-derbi': [['Adnan P.', 'Brojke o derbijima su dobro sređene, ostavljam ih sebi.', '29. 10.', 9], ['Jasmin Š.', 'Za Koševo dodajte da se sa gornjih redova vidi pola grada. Meni je to bilo važnije od rezultata.', '29. 10.', 15], ['Lamija H.', 'Čitala sam ovo u tramvaju, hvala.', '30. 10.', 3]],
  'bilino-polje': [['Goran M.', 'Čelik je bio i ostao. Pišite više o Zenici, niste svi iz Sarajeva.', '28. 11.', 17], ['Dino Š.', 'Panorama je lijepa, zimi to izgleda još bolje.', '28. 11.', 6], ['Aida N.', 'Hvala za tekst, poslala sam ga rodbini u Zenici.', '29. 11.', 4]],
  'kontrola-lopte': [['Mirela G.', 'Sin ima sedam godina i vježbe sa zidom radimo već mjesec. Komšije se ne žale, još.', '4. 11.', 16], ['Emir T.', 'Vježbe su kratke i jasne, taman za dvorište.', '4. 11.', 8], ['Sanela Ž.', 'Hvala, isprintala sam ih za trening.', '5. 11.', 3]],
  'zeljo-1985': [['Adnan P.', 'Tekst o Željinoj 1985. pročitao sam ocu naglas. Ispravio vas je samo jednom: kaže da je bilo hladnije nego što se piše.', '12. 10.', 21], ['Rada V.', 'Lijepo je vidjeti da neko još piše o ovim godinama.', '11. 10.', 7]],
  'safet-susic': [['Rade J.', 'Lijepo je pročitati ovakav portret, hvala.', '19. 10.', 5], ['Nada K.', 'Fotografija je odlična.', '19. 10.', 2]],
  'osnovna-pravila': [['Mehmed L.', 'Ovo bi trebalo biti na svakom igralištu.', '6. 11.', 9], ['Ines B.', 'Hvala, sad mogu odgovoriti djetetu na sva pitanja.', '6. 11.', 4]],
  'penal': [['Zoran A.', 'Jasno objašnjeno, hvala.', '23. 9.', 3], ['Dalila K.', 'Poslala sam link treneru svoje djece.', '24. 9.', 2]],
  'zagrijavanje': [['Sabina H.', 'Vježbe smo isprobali na treningu, djeca su uživala.', '15. 11.', 6], ['Kemal D.', 'Kratko i lijepo napisano.', '15. 11.', 2]],
}

export const NEW_CAT_TEXT: Record<string, string> = {
  'Premijer liga': 'Tabela, strijelci, Kup i klubovi domaćeg prvenstva. Brojke dolaze iz Wikipedije, a uz svaku tabelu piše na koji dan važe.',
  'Reprezentacija': 'Utakmice, igrači i raspored reprezentacije BiH do Eura 2028. Spisak i stručni štab nalaze se na posebnoj stranici.',
  'Evropa': 'Klubovi iz BiH u evropskim takmičenjima: od kvalifikacija do ligaške faze Konferencijske lige.',
  'Priče': 'Portreti, historija i objašnjenja pravila za one koji vole pročitati do kraja.',
}

export const NEW_PAGES = [
  { slug: 'najnovije', title: 'Najnovije', blocks: [] as Block[] },
  { slug: 'tabele', title: 'Tabele', blocks: [
    { type: 'text', title: 'Kako čitati tabelu', text: [
      'U je broj odigranih utakmica, P pobjede, N neriješeno, I porazi, G golovi (postignuti:primljeni), B bodovi. Pobjeda donosi tri boda, remi jedan.',
      'Prvak Premijer lige ide u Ligu prvaka, drugoplasirani i trećeplasirani u Konferencijsku ligu, a posljednja dva kluba ispadaju. Kako se razrješava izjednačenje piše u tekstu o formatu lige.',
    ] },
    { type: 'faq', title: 'Pitanja o tabelama', items: [
      ['Koliko su tabele svježe?', 'Uz svaku piše datum stanja. Sve su preuzete iz Wikipedije, a liga je u zimskoj pauzi do početka februara 2027, pa se do tada ne mijenja.'],
      ['Zašto u Ligi nacija igraju samo četiri ekipe?', 'Liga B ima 16 reprezentacija u četiri grupe po četiri, a svaka ekipa igra šest utakmica.'],
      ['Zašto BiH nije prošla direktno na Svjetsko prvenstvo 2026?', 'U kvalifikacijskoj grupi H Austrija je bila prva, a BiH druga. Druga mjesta išla su u baraž.'],
    ] },
  ] as Block[] },
  { slug: 'rezultati', title: 'Rezultati i raspored', blocks: [
    { type: 'text', title: 'Šta je ovdje', text: [
      'Rezultati i raspored reprezentacije BiH, evropske utakmice naših klubova u sezoni 2026/27. i sve utakmice jesenjeg dijela Premijer lige. Proljetni dio lige počinje početkom februara 2027.',
    ] },
    { type: 'faq', title: 'Kako čitati rezultate', items: [
      ['Šta znači rezultat poput 1:1 (poslije produžetaka, penali 2:4)?', 'Utakmica je ostala neriješena i poslije produžetaka, pa su se izvodili penali. Rezultat penala navodi se redom kao u nazivu utakmice, prvo domaćin.'],
      ['Ko je domaćin?', 'Klub ili reprezentacija koja je navedena prva.'],
    ] },
  ] as Block[] },
  { slug: 'reprezentacija', title: 'Spisak reprezentacije', blocks: [
    { type: 'faq', title: 'Pitanja o spisku', items: [
      ['Ko je selektor?', 'Sergej Barbarez, od aprila 2024. godine.'],
      ['Ko je kapiten?', 'Sead Kolašinac.'],
      ['Zašto se spisak mijenja?', 'Za svaku utakmicu selektor poziva novi spisak. Ovdje je spisak za posljednje utakmice, u novembru 2026.'],
      ['Šta znače brojevi uz imena?', 'Broj utakmica i golova za reprezentaciju na dan stanja, 21. 12. 2026.'],
      ['Gdje je Edin Džeko?', 'Oprostio se od reprezentacije 2. oktobra 2026, sa 152 nastupa i 73 gola.'],
    ] },
  ] as Block[] },
]
