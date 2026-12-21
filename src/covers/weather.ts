import type { Cover } from '.'
import { CITIES } from './forecast'
import type { Block } from './types'
// @ts-ignore -- the server's type check reads this file without Vite's *.css types

type City = { high?: number[]; low?: number[]; mean?: number[]; rain: number[]; intro: string; source: string; facts: [string, string][]; blocks: Block[] }
const wiki = 'U tabeli su za svaki mjesec prosječna najviša dnevna temperatura, prosječna najniža i ukupne padavine u milimetrima.'

const cities: Record<string, City> = {
  sarajevo: {
    high: [4.1, 6.6, 11.5, 16.5, 21.4, 25.4, 27.8, 28.3, 22.5, 17.3, 10.6, 4.3], low: [-2.9, -1.9, 1.4, 5.1, 9, 12.6, 14.2, 14.3, 10.4, 6.5, 2.8, -1.7], rain: [68.3, 67.3, 66.7, 78.1, 88.7, 87.8, 75.1, 62.9, 89.3, 91.4, 84.9, 89],
    source: wiki + ' Prosjeci su za period od 1991. do 2020, prema klimatskoj tabeli za Sarajevo na engleskoj Wikipediji. Najhladnije je u januaru, najtoplije u augustu, a najviše kiše u prosjeku donese oktobar.',
    intro: 'Sarajevo leži u kotlini na nešto više od 500 metara, sa planinama sa tri strane. Zbog toga ovdje dva komšiluka mogu imati različito jutro: u Čengić Vili magla, na Vratniku sunce. Prognozu gledaj za grad, a za gore dodaj svoju pamet.',
    facts: [['Najtopliji mjesec', 'August'], ['Rekordna vrućina', '40,0 °C'], ['Rekordna hladnoća', '−26,4 °C']],
    blocks: [
      { type: 'text', title: 'Kakvo je vrijeme kroz godinu', text: [
        'Zima počne tiho, obično krajem novembra, prvim mokrim snijegom koji se na cesti odmah otopi, a na Trebeviću ostane. Januar je najhladniji: prosječno jutro je oko tri stepena ispod nule, ali u vedrim noćima poslije snijega živa zna pasti i na minus petnaest. Tada je najgore rano ujutro, na stanici, dok sunce još nije prešlo brdo.',
        'Proljeće je kratko i hirovito. U aprilu se desi da u ponedjeljak sjediš u bašti u majici, a u četvrtak pada susnježica. Ko sadi paradajz na balkonu, čeka da prođe sredina maja. Ljeto je ugodnije nego u Mostaru ili Banjoj Luci: dani su topli, ali noći se spuste na dvanaest do četrnaest stepeni i stan se može prozračiti. Septembar i prva polovina oktobra najčešće su najljepši dio godine, suho jutro i toplo popodne.',
        'Inverzija je sarajevska zimska priča. Kad nema vjetra, hladan zrak legne na dno kotline i tu ostane danima. Grad je sivo i hladno, a na Bjelašnici vedro i nekoliko stepeni toplije. U takvim danima zrak je loš, pa trčanje i duge šetnje s malom djecom ostavi za vrijeme kad puhne vjetar ili padne kiša.',
      ] },
      { type: 'table', title: 'Šta obući u Sarajevu', head: ['Doba', 'Ujutro', 'Po danu'], rows: [
        ['Zima', 'Debela jakna, kapa, obuća koja ne klizi', 'Isto, samo bez kape kad sunce izađe'],
        ['Proljeće', 'Jakna i duksa', 'Duksa, kišobran u torbi'],
        ['Ljeto', 'Tanka duksa ili košulja', 'Majica; šešir za Baščaršiju u podne'],
        ['Jesen', 'Jakna, zatvorene cipele', 'Lagani slojevi koji se skidaju'],
      ] },
      { type: 'gallery', title: 'Kuda za vikend', items: [['weather-sarajevo-2','Sarajevo iz zraka'],['weather-sarajevo-3','Pogled na grad s brda']] },
      { type: 'faq', title: 'Pitaju nas o Sarajevu', items: [
        ['Zašto prognoza kaže sunčano, a ja vidim maglu?', 'Model računa vrijeme za tačku od nekoliko kilometara i često ne uhvati tanak sloj magle na dnu kotline. Ako je noć bila vedra i mirna, a zima je, računaj na sivo jutro makar do deset ili jedanaest sati.'],
        ['Koliko je hladnije na Bjelašnici?', 'Grubo pravilo je oko šest stepeni na svaki kilometar visine, a vrh Bjelašnice je preko 1.500 metara iznad grada. To je skoro deset stepeni razlike, uz vjetar koji čini svoje. Kod inverzije pravilo se okrene i gore bude toplije.'],
        ['Kada pada prvi snijeg?', 'Ne postoji datum. Zna zabijeliti već u oktobru na planinama, a u gradu se prvi ozbiljan snijeg najčešće čeka u decembru.'],
      ] },
      { type: 'quotes', title: 'Čitaoci javljaju', items: [
        ['Amra H.', 'Živim na Mojmilu i kad god dole na Otoci piše magla, kod mene je već granulo. Gledam prognozu, pa kroz prozor.', 'januar 2026.'],
        ['Senad K.', 'Za Trebević ponesem jaknu i u julu. Jednom nisam i pamtim.', 'juli 2026.'],
      ] },
    ],
  },
  'banja-luka': {
    high: [6.1, 8.9, 14, 19, 23.4, 27.3, 29.5, 29.8, 24, 18.6, 12.4, 6.7], low: [-2.5, -1.7, 1.8, 5.9, 10.3, 14.2, 15.8, 15.6, 11.3, 7, 3.1, -1.2], rain: [73.3, 68.4, 80, 88.9, 104, 101.8, 81, 75.4, 107.9, 84.8, 90.3, 91.7],
    source: wiki + ' Prosjeci su za period od 1991. do 2020, prema engleskoj Wikipediji. Banja Luka u godini skupi oko metar kiše i otopljenog snijega, a najmokriji mjeseci su septembar, maj i juni.',
    intro: 'Banja Luka je nisko, na oko 160 metara, na mjestu gdje Vrbas izlazi iz klisure u ravnicu. Ljeta su topla i sparna, a kestenovi i lipe u centru tada se isplate više nego ijedan klima uređaj.',
    facts: [['Najtopliji mjesec', 'August'], ['Najkišovitiji', 'Septembar'], ['Sunca u julu', 'oko 286 sati']],
    blocks: [
      { type: 'text', title: 'Ljeto, zima i ono između', text: [
        'Od juna do augusta prosječno popodne je preko dvadeset sedam stepeni, a za toplotnih talasa i preko trideset pet. Sparina je veći problem od same temperature: poslije kiše zrak se ne ohladi, nego postane težak. Tada se ljudi spuste na Vrbas. Voda u rijeci i u augustu je hladna, pa ko ulazi, neka ulazi polako, i nek pazi na brzinu toka poslije pljuskova uzvodno.',
        'Zime su blaže nego u Sarajevu po brojkama, ali vlažne. Jutro od minus dva uz maglu zna biti neugodnije od suhih minus deset na planini. Snijeg u gradu dođe i ode, rijetko leži sedmicama, a u brdima prema Manjači i Čemernici je druga stvar.',
        'Jesen je ovdje duga i obično zahvalna za hodanje. Oktobar ima prosječno oko osamnaest i po stepeni po danu, što je taman za kružni put uz rijeku bez znojenja.',
      ] },
      { type: 'steps', title: 'Vruć dan u gradu, kako ga proživjeti', items: [
        ['Do devet sati', 'Obavi pijacu i sve što traži hodanje. Zrak je tada oko dvadeset stepeni i još ima hlada na zapadnim stranama ulica.'],
        ['Od podne do pet', 'Roletne spuštene, prozori zatvoreni. Voda, lubenica, i bez teške hrane.'],
        ['Predvečer', 'Šetnja uz Vrbas i kod Kastela, gdje se od vode osjeti dašak hladnijeg zraka.'],
        ['Noću', 'Kad vani padne ispod dvadeset i četiri, otvori sve i napravi promaju.'],
      ] },
      { type: 'gallery', title: 'Uz Vrbas', items: [['weather-banja-luka-2','Vrbas kroz grad'],['weather-banja-luka-3','Obala Vrbasa']] },
      { type: 'faq', title: 'Često o Banjoj Luci', items: [
        ['Treba li zimi računati na poledicu?', 'Da, naročito na mostovima i uz rijeku poslije vedre noći. Vlaga s Vrbasa se uhvati na asfaltu i kad prognoza pokazuje nula ili jedan stepen iznad.'],
        ['Šta znači kad prognoza kaže pljuskovi?', 'Kratka i jaka kiša koja ne zahvati nužno cijeli grad. Na Borku može liti, a u Lazarevu biti suho.'],
      ] },
      { type: 'quotes', title: 'Čitaoci javljaju', items: [
        ['Dragana M.', 'Otkad gledam padavine po danima, veš sušim na balkonu samo kad tri dana zaredom piše nula. Manje nerviranja.', 'maj 2026.'],
        ['Emir S.', 'U augustu mi je najbitnija noćna temperatura. Ako je preko dvadeset, spavam na podu.', 'august 2026.'],
      ] },
    ],
  },
  mostar: {
    high: [9.3, 11.6, 15.8, 20.1, 25.1, 29.8, 33, 33.5, 27.2, 21.5, 15.1, 10.1], low: [2.7, 3.4, 6.2, 9.3, 13.5, 17.4, 20, 20.3, 15.8, 11.7, 7.5, 3.9], rain: [142.3, 125.3, 118.8, 122.8, 92.6, 70.6, 55.9, 58.1, 137.2, 151, 188.8, 181.4],
    source: wiki + ' Prosjeci su za period od 1991. do 2020, prema engleskoj Wikipediji. Obrati pažnju na odnos ljeta i jeseni: juli ima oko 56 milimetara, novembar preko tri puta više.',
    intro: 'Mostar je šezdesetak metara iznad mora i zatvoren brdima, pa ljeti kamen upija toplotu cijeli dan i vraća je cijelu noć. Zima je blaga, ali mokra, i tada ume zapuhati bura.',
    facts: [['Najtopliji mjesec', 'August'], ['Najkišovitiji', 'Novembar'], ['Sunca u julu', 'oko 334 sata']],
    blocks: [
      { type: 'text', title: 'Vrućina i bura', text: [
        'U julu i augustu prosječni maksimum je oko trideset tri stepena, a četrdeset nije nikakva vijest. Noći se rijetko spuste ispod dvadeset. Ako dolaziš u posjetu, Stari most i čaršiju obiđi prije devet ujutro ili poslije šest, kad je i svjetlo za slike bolje. Kamen na mostu je uglačan i klizav i kad je suh, a po kiši pogotovo.',
        'Bura je suh, hladan i mahovit sjeveroistočni vjetar koji se spušta s planina. U Mostaru je najčešća zimi i u rano proljeće. Temperatura od sedam stepeni uz buru od šezdeset kilometara na sat osjeća se kao da je ispod nule. Saksije s balkona tada skloni, a kišobran ni ne nosi, ionako će se okrenuti.',
        'Proljeće počne ranije nego drugdje u zemlji. Bademi i smokve su prvi znak, a trešnje sa hercegovačkih stabala stignu na pijacu već krajem maja. Jesen donosi prve prave kiše poslije suhog ljeta i tada Neretva brzo naraste.',
      ] },
      { type: 'table', title: 'Koje doba za posjetu', head: ['Mjeseci', 'Za', 'Mana'], rows: [
        ['April i maj', 'hodanje, izlet na Bunu', 'kišni dani'],
        ['Juni', 'duge večeri', 'već vruće u podne'],
        ['Juli i august', 'kupanje i sladoled', 'vrućina i gužva'],
        ['Septembar', 'toplo, a podnošljivo', 'kraj mjeseca pokvari kiša'],
        ['Decembar do februar', 'mir u čaršiji', 'kiša i bura'],
      ] },
      { type: 'gallery', title: 'Mostar u slikama', items: [['weather-mostar-2','Stari grad i Neretva'],['weather-mostar-3','Stari most noću']] },
      { type: 'faq', title: 'Pitanja o Mostaru', items: [
        ['Pada li u Mostaru snijeg?', 'Rijetko i kratko. Prosjek je nekoliko snježnih dana u cijeloj zimi, i obično se otopi isti dan. Kad ipak napada, grad stane.'],
        ['Zašto toliko kiše, a grad djeluje suh?', 'Kiša padne u jesen i zimu, često u velikim količinama odjednom, i brzo ode kroz krš. Ljeti je gotovo nema, pa bašta bez zalijevanja ne preživi.'],
      ] },
      { type: 'quotes', title: 'Čitaoci javljaju', items: [
        ['Lejla B.', 'Kod nas se ljeti ne pita hoće li biti vruće, nego koliko je noću. Po tome znam hoćemo li spavati.', 'juli 2026.'],
        ['Ivan P.', 'Buru ne vjerujem po temperaturi. Pogledam vjetar, pa biram jaknu.', 'februar 2026.'],
      ] },
    ],
  },
  tuzla: {
    high: [5.5, 8.2, 13.1, 18.2, 22.6, 26.1, 28.3, 28.8, 23.5, 18.7, 12.5, 6], low: [-3, -2.1, 1.3, 5.2, 9.4, 13.2, 14.5, 14.4, 10.3, 6.3, 2.5, -1.8], rain: [58.1, 53.5, 59.4, 71.9, 101.9, 115.4, 95.6, 69.8, 76.6, 78.6, 70.4, 68.3],
    source: wiki + ' Prosjeci su za period od 1991. do 2020, prema engleskoj Wikipediji. Juni je u Tuzli najmokriji, sa oko 115 milimetara, a februar najsuhlji.',
    intro: 'Tuzla je u blago zatvorenoj dolini Jale, na nešto iznad 200 metara. Zimi se magla i dim znaju zadržati, a ljeti grad ima ono što malo ko u unutrašnjosti ima: slana jezera usred mjesta.',
    facts: [['Najtopliji mjesec', 'August'], ['Najkišovitiji', 'Juni'], ['Rekordna hladnoća', '−25,8 °C']],
    blocks: [
      { type: 'text', title: 'Godina u Tuzli', text: [
        'Januar ima prosječnu jutarnju temperaturu od minus tri stepena, među najnižima na ovoj stranici. Kad se poslije snijega razvedri, noći znaju biti oštre i auto ujutro treba deset minuta struganja. Mirni zimski dani donose i loš zrak, pa prognozu vjetra gledamo s nadom.',
        'Kraj proljeća i početak ljeta su kišni. Popodnevni pljuskovi s grmljavinom u maju i junu dolaze brzo, pa za izlet na Konjuh ili Majevicu treba krenuti rano i vratiti se prije tri sata. Juli i august su suhlji i tada sezona na Panonskim jezerima radi punom snagom.',
        'Septembar je miran i topao. U oktobru se ujutro pojavi magla po dolinama Spreče i Jale, a na brdima je vedro. Ko ima voćnjak, zna da šljiva za pekmez dozrijeva baš tada, i da se posao radi po suhom.',
      ] },
      { type: 'cards', title: 'Za ljetni i zimski dan', items: [
        { title: 'Kad je preko trideset', text: 'Na jezera idi ujutro, ponesi slatku vodu za piće i tuširanje, i peškir na koji možeš leći, jer se pijesak i kamen ugriju tako da peku.' },
        { title: 'Kad je magla', text: 'Vozi sa kratkim svjetlima, ne dugim. Na Konjuhu je tada često sunčano, pa se isplati pola sata puta.' },
        { title: 'Kad grmi', text: 'Skloni se s otvorene livade i ne stoj pod usamljenim drvetom. Pljusak obično prođe za sat.' },
      ] },
      { type: 'gallery', title: 'Tuzla u slikama', items: [['weather-tuzla-2','Trg slobode'],['weather-tuzla-3','Na trgu, vedar dan']] },
      { type: 'quotes', title: 'Čitaoci javljaju', items: [
        ['Mirza D.', 'Djeca me pitaju hoćemo li na Pannonicu čim prognoza pokaže tri sunca zaredom. Ja gledam i noćnu, zbog vode ujutro.', 'juni 2026.'],
        ['Nedim A.', 'Zimi mi je najkorisnija kolona za vjetar. Ako je ispod pet kilometara na sat tri dana, znam kakav će biti zrak.', 'januar 2026.'],
      ] },
      { type: 'faq', title: 'O Tuzli pitaju', items: [
        ['Kada počinje sezona kupanja?', 'Zavisi od godine i od uprave kompleksa, obično na početku ljeta. Po vremenu, prije sredine juna voda i jutra znaju biti svježi.'],
        ['Koliko vrijedi prognoza za Konjuh?', 'Naša je za grad. Na planini računaj nekoliko stepeni hladnije, više vjetra i raniji pljusak.'],
      ] },
    ],
  },
  zenica: {
    high: [4.9, 8.6, 13.9, 19.1, 23.7, 27.6, 29.7, 30.1, 24.5, 19, 11.7, 5.3], low: [-2.8, -1.8, 1.5, 5.2, 9.4, 13.2, 14.7, 14.6, 10.9, 6.9, 2.9, -1.5], rain: [54.7, 54.1, 54.6, 69.4, 80.5, 86.9, 83.9, 60.3, 80.3, 70.8, 77.3, 69.4],
    source: wiki + ' Prosjeci su za period od 1991. do 2020, prema engleskoj Wikipediji. Zenica je među suhljim gradovima na ovoj stranici: godišnje oko 840 milimetara.',
    intro: 'Zenica leži u kotlini rijeke Bosne, okružena brdima koja zimi zadržavaju zrak na mjestu. Ljeti je, iznenadit ćeš se, toplija od Sarajeva za skoro dva stepena po danu.',
    facts: [['Najtopliji mjesec', 'August'], ['Najkišovitiji', 'Juni'], ['Godišnje padavina', 'oko 840 mm']],
    blocks: [
      { type: 'text', title: 'Šta treba znati o zeničkom vremenu', text: [
        'Zimska jutra su ovdje ozbiljna stvar. Hladan zrak se spusti niz padine i ostane uz rijeku, pa je na Carini i oko Bosne hladnije nego gore po naseljima. Kad je nekoliko dana bez vjetra, magla se miješa s dimom i sunce se vidi tek iz Vepra ili sa Smetova. Djeci i starijima tada ne prija duža šetnja po dnu doline.',
        'Proljeće dolazi nešto ranije nego u Sarajevu. Krajem marta popodne već ima četrnaest stepeni u prosjeku, ali jutra su i dalje oko nule do dva, pa se rasad još drži unutra. Ljeto je toplo i podnošljivo, s hladnim noćima od oko četrnaest stepeni koje spašavaju stanove na zadnjim spratovima.',
        'Za izlet po vrućini narod ide na Smetove, desetak kilometara od centra, gdje je nekoliko stepeni svježije i ima hladovine. Za kišnog dana put tamo zna biti blatnjav, pa patike ostavi i obuj nešto s đonom.',
      ] },
      { type: 'table', title: 'Zenica naspram Sarajeva, najviše dnevne', head: ['Mjesec', 'Zenica', 'Sarajevo'], rows: [
        ['Januar', '4,9°', '4,1°'], ['April', '19,1°', '16,5°'], ['Juli', '29,7°', '27,8°'], ['Oktobar', '19,0°', '17,3°'],
      ], note: 'Dvjesto metara niže znači toplije popodne, ali ne i toplije jutro: zimski minimumi su skoro isti.' },
      { type: 'gallery', title: 'Uz rijeku Bosnu', items: [['weather-zenica-2','Bosna u jesen'],['weather-zenica-3','Zenička ulica']] },
      { type: 'faq', title: 'Pitanja o Zenici', items: [
        ['Zašto je magla baš ujutro?', 'Noću se tlo hladi, a s njim i zrak pri tlu, dok vlaga iz rijeke nema kud. Kad sunce ugrije padine, magla se podigne. Zimi nekad ne uspije do mraka.'],
        ['Da li se isplati nositi kišobran u junu?', 'Da. Juni je najmokriji mjesec i pljuskovi su česti popodne.'],
      ] },
      { type: 'quotes', title: 'Čitaoci javljaju', items: [
        ['Haris Č.', 'Prvo pogledam minimum za noć. Ako je minus, uveče stavim karton na šofersku.', 'decembar 2026.'],
        ['Sabina R.', 'Na Smetovima sam u avgustu nosila duksu, a dole trideset jedan.', 'august 2026.'],
      ] },
    ],
  },
  bihac: {
    high: [4, 6.5, 11.2, 16.3, 21, 24.2, 26.7, 26.2, 22.6, 16.9, 10.6, 5.3], low: [-3.7, -1.7, 1.2, 5.1, 9.1, 12.2, 13.3, 13, 10.3, 6.5, 2.3, -1.9], rain: [85.8, 90.8, 99.2, 115, 116.3, 109, 105.9, 109.5, 107.9, 109.6, 146.2, 113.6],
    source: wiki + ' Za Bihać engleska Wikipedia daje prosjeke za period od 1961. do 1990, dakle stariji niz nego kod drugih gradova. Današnja ljeta su toplija od ovih brojki, pa ih čitaj kao odnos među mjesecima.',
    intro: 'Bihać je na Uni, u zapadnom dijelu zemlje, gdje kiše padne više nego bilo gdje drugdje na sjeveru. Zato je rijeka puna, brda zelena, a kišobran stalna oprema.',
    facts: [['Najtopliji mjesec', 'Juli'], ['Najkišovitiji', 'Novembar'], ['Rekordna hladnoća', '−29,2 °C']],
    blocks: [
      { type: 'text', title: 'Kiša, rijeka i snijeg', text: [
        'Godišnje u Bihaću padne oko metar i tri stotine milimetara. Nijedan mjesec nije stvarno suh, ni juli ni august, pa raft i kampovanje planiraj s rezervnim danom. Poslije jačih kiša Una se zamuti i naraste, a tada iskusni skiperi sami odgode spust.',
        'Voda Une je hladna i usred ljeta. Kad je na obali trideset, kupanje je kratko i osvježava do kosti. Na Štrbačkom buku se od vodene prašine stvara svježina, a staze i ograde budu mokre i klizave.',
        'Zima je oštrija nego što visina od dvjesto metara obećava. Snijeg u prosjeku pada šesnaest dana u januaru, a kad se poslije njega razvedri, noćni minus zna biti dvocifren. Cesta preko Grabeža i prema Petrovcu tada traži zimske gume i vremena više nego ljeti.',
      ] },
      { type: 'steps', title: 'Kako planirati dan na Uni', items: [
        ['Pogledaj dva dana unazad', 'Jaka kiša uzvodno mijenja rijeku i kad je nad gradom vedro.'],
        ['Kreni ujutro', 'Popodne su ljetni pljuskovi češći, a parkinzi puniji.'],
        ['Ponesi suhu odjeću', 'Majica i čarape u kesi koja ne propušta vodu. Uvijek nešto pokisne.'],
        ['Obuća koja se može namočiti', 'Sandale s kaišem, ne japanke, i nikad nove patike.'],
      ] },
      { type: 'gallery', title: 'Una i okolina', items: [['weather-bihac-2','Štrbački buk'],['weather-bihac-3','Kaskade na Uni']] },
      { type: 'faq', title: 'Pitanja o Bihaću', items: [
        ['Kad je Una najljepša?', 'Po našem ukusu krajem maja i u junu, kad ima dosta vode, a zelenilo je svježe. U kasno ljeto je mirnija i providnija.'],
        ['Koliko je hladnije na Plješevici?', 'Osjetno. Vrhovi su preko 1.600 metara, pa snijeg tamo ostaje i kad u gradu već cvjeta.'],
      ] },
      { type: 'quotes', title: 'Čitaoci javljaju', items: [
        ['Anel V.', 'U novembru ne gledam hoće li padati, nego koliko. Preko trideset milimetara znači da ne idem pecati.', 'novembar 2026.'],
        ['Jasmina T.', 'Gosti iz Mostara se uvijek čude jorganu u julu.', 'juli 2026.'],
      ] },
    ],
  },
  bijeljina: {
    high: [5.4, 8.2, 13.6, 19, 23.7, 27.5, 29.5, 30, 24.5, 19, 12.2, 6], low: [-2.4, -1.4, 2.1, 6.4, 11, 14.9, 16.3, 16, 11.6, 7, 3, -1.1], rain: [54.8, 46, 55.3, 59.6, 83.2, 87.1, 69.1, 56.9, 62.9, 65, 60.2, 58.8],
    source: wiki + ' Prosjeci su za period od 1991. do 2020, prema engleskoj Wikipediji. Februar ima svega 46 milimetara, a juni skoro dvostruko više.',
    intro: 'Bijeljina je u Semberiji, ravnici između Drine i Save, na oko 90 metara. Ovdje se vrijeme vidi izdaleka, vjetar ima slobodan prolaz, a za poljoprivredu je svaki milimetar kiše bitan.',
    facts: [['Najtopliji mjesec', 'August'], ['Najsuhlji', 'Februar'], ['Rekordna vrućina', '43,0 °C']],
    blocks: [
      { type: 'text', title: 'Vrijeme u ravnici', text: [
        'Ljeto u Semberiji je otvoreno i vruće. Nema brda da napravi hlad predvečer, a polja cijeli dan upijaju sunce. Prosječni maksimum u augustu je trideset stepeni, a zabilježeno je i četrdeset tri. Povrtlari zalijevaju rano ujutro ili kasno uveče, jer voda u podne ispari prije nego stigne do korijena.',
        'Zimi najviše smeta košava i uopšte istočni vjetar koji donosi hladan zrak iz Panonije. Tada minus od pet stepeni djeluje kao petnaest. Magla nad poljima u novembru i decembru zna biti toliko gusta da se ne vidi sljedeći stub.',
        'Kiše ima manje nego u brdskim gradovima. Suša u julu i augustu nije rijetka, pa kukuruz i paprika bez navodnjavanja pate. Zato se ovdje prognoza padavina čita pažljivije nego prognoza temperature.',
      ] },
      { type: 'table', title: 'Baštenski podsjetnik po mjesecima', head: ['Mjesec', 'Posao', 'Na šta paziti'], rows: [
        ['Mart', 'grašak, mladi luk', 'noćni mraz'],
        ['Maj', 'rasad paprike i paradajza napolje', 'pljusak sa gradom'],
        ['Juli', 'berba paprike, zalijevanje', 'suša'],
        ['Septembar', 'ajvar i turšija', 'ostaje dovoljno suhih dana'],
        ['Novembar', 'zaštita smokve i rozmarina', 'prvi jači mraz'],
      ], note: 'Ovo je iskustvo iz naših bašta, ne stručni savjet. Vaša parcela može kasniti ili raniti.' },
      { type: 'faq', title: 'Pitaju nas iz Semberije', items: [
        ['Kada je posljednji proljetni mraz?', 'Najčešće početkom aprila, ali zna iznenaditi i kasnije. Ako prognoza pokazuje minimum ispod tri stepena uz vedro nebo, pokrij rasad, jer pri tlu je hladnije nego na visini gdje se mjeri.'],
        ['Zašto kiša često zaobiđe grad?', 'Ljetni pljuskovi su mali i jaki. Jedno selo dobije trideset milimetara, susjedno kap. Model to vidi samo kao vjerovatnoću.'],
      ] },
      { type: 'quotes', title: 'Čitaoci javljaju', items: [
        ['Milan J.', 'Plastenik otvaram po prognozi, zatvaram po osjećaju. Zasad paprika ne prigovara.', 'maj 2026.'],
        ['Zehra O.', 'Kad piše vjetar preko trideset, veš pričvrstim sa duplo štipaljki.', 'mart 2026.'],
      ] },
    ],
  },
  brcko: {
    high: [4.8, 7.4, 12.4, 17.6, 22.1, 25.9, 27.9, 28.2, 22.8, 17.7, 11.5, 5.5], low: [-3.1, -1.9, 1.9, 6.7, 11.6, 15.6, 17.6, 17.7, 13.2, 8.4, 3.4, -1.4], rain: [57.8, 58.6, 68.5, 75.3, 91.8, 94, 80.6, 63.9, 72.3, 63.7, 65.2, 65.1],
    source: wiki + ' Za Brčko nismo našli mjernu klimatsku tabelu, pa smo prosjeke izračunali iz arhive Open-Meteo (reanaliza, 1991 do 2020). To su modelske vrijednosti: dobre za poređenje mjeseci, a od termometra u bašti mogu se razlikovati za stepen ili dva.',
    intro: 'Brčko leži na desnoj obali Save, u ravnoj Posavini. Rijeka daje vlagu i jutarnju maglu, a ravnica ljeti vrućinu koja ne popušta do kasno u noć.',
    facts: [['Najtopliji mjesec', 'August'], ['Najkišovitiji', 'Juni'], ['Rijeka', 'Sava']],
    blocks: [
      { type: 'text', title: 'Sava i vrijeme oko nje', text: [
        'Uz rijeku je sve malo drugačije. U jesen i zimi magla se digne sa vode i zna držati obalu do podne, dok je kilometar dalje već vedro. Ljeti isti taj vodeni pojas čini noći sparnim, pa komarci imaju svoju sezonu od juna do septembra.',
        'Vodostaj Save ne zavisi samo od kiše nad Brčkom, nego od svega što pada uzvodno, u Sloveniji, Hrvatskoj i zapadnoj Bosni. Zato rijeka zna rasti i po lijepom danu, obično u proljeće kad se tope snjegovi i u kasnu jesen. Za vodostaj gledaj hidrološke službe, ne našu prognozu.',
        'Proljeće je ovdje rano i blago. U aprilu je prosječni maksimum blizu osamnaest stepeni, pa se voćke rascvjetaju prije nego u Sarajevu, i zato ih kasni mraz više i pogodi.',
      ] },
      { type: 'cards', title: 'Četiri dana koja se prepoznaju', items: [
        { title: 'Maglovit novembarski', text: 'Na putu uz rijeku kreni sporije. Do podne se obično podigne, a popodne bude desetak stepeni.' },
        { title: 'Julska sparina', text: 'Ako noćna temperatura ostane iznad dvadeset, spavaćoj sobi treba promaja oko pet ujutro, kad je vani najhladnije.' },
        { title: 'Proljetni pljusak', text: 'Nailazi sa zapada, traje kratko i ostavi miris lipe i blato na stazi uz nasip.' },
        { title: 'Suh zimski s istočnim vjetrom', text: 'Sunce vara. Kapa i rukavice, naročito na mostu.' },
      ] },
      { type: 'faq', title: 'Pitanja o Brčkom', items: [
        ['Zašto se vaši prosjeci razlikuju od onoga što pamtim?', 'Pamtimo krajnosti, a prosjek ih izravna. Uz to, ovo su modelske vrijednosti za širu tačku, ne za centar grada koji noću bude topliji od okolnih polja.'],
        ['Da li je u Brčkom toplije nego u Tuzli?', 'Po ovim brojkama, ljetna jutra su toplija za dva do tri stepena, popodneva su slična. Zimi je razlika mala.'],
      ] },
      { type: 'quotes', title: 'Čitaoci javljaju', items: [
        ['Adnan P.', 'Ribarim na Savi i najviše gledam pritisak i vjetar, a ovdje bar vidim hoće li duvati.', 'april 2026.'],
        ['Kristina B.', 'Magla mi je jedini razlog da krenem na posao ranije.', 'novembar 2026.'],
      ] },
    ],
  },
  trebinje: {
    high: [10.5, 11.7, 14.9, 18.5, 23.6, 28.5, 31.5, 31.9, 26, 21.3, 16.1, 11.6], low: [2.3, 2.8, 5.6, 8.8, 12.9, 17.4, 19.8, 20, 15, 11.3, 7.5, 3.6], rain: [164.4, 157.6, 150.2, 110.4, 83.6, 62.6, 51.8, 68.3, 137.6, 182.4, 206.7, 200.6],
    source: wiki + ' Prosjeci su za period od 1991. do 2020, prema engleskoj Wikipediji. Od oktobra do marta Trebinje dobije veći dio godišnjih oko 1.580 milimetara.',
    intro: 'Trebinje je na krajnjem jugu, tridesetak kilometara od mora, na Trebišnjici. Sunca ima na pretek, zime su blage, a kad krene jesenja kiša, pada ozbiljno.',
    facts: [['Najtopliji mjesec', 'August'], ['Najkišovitiji', 'Novembar'], ['Sunca u julu', 'oko 336 sati']],
    blocks: [
      { type: 'text', title: 'Mediteran u unutrašnjosti', text: [
        'Ljeto je dugo. Od juna do septembra se živi vani, na pijaci pod platanima ujutro i uz rijeku predvečer. Podne je za hlad. Ko hoda po kamenu, neka računa da je tlo toplije od zraka za deset i više stepeni, što se posebno odnosi na šape pasa.',
        'Zima je najblaža među gradovima na ovoj stranici: prosječni januarski maksimum je deset i po stepeni. To ne znači da je uvijek ugodno. Bura i ovdje zna puhati, a vlažnih dana bude mnogo. Od decembra do februara kišna jakna vrijedi više od tople.',
        'Proljeće stiže rano. Mimoze i bademi procvjetaju dok sjeverniji krajevi još čiste snijeg, a u aprilu je prosječno preko osamnaest stepeni po danu.',
      ] },
      { type: 'table', title: 'Šta obući u Trebinju', head: ['Doba', 'Obuća', 'Odjeća'], rows: [
        ['Ljeto', 'sandale, ne tanki đon', 'svijetli pamuk i šešir'],
        ['Jesen', 'cipele koje ne propuštaju vodu', 'kišna jakna s kapuljačom'],
        ['Zima', 'čvrst đon za mokar kamen', 'srednje topla jakna protiv vjetra'],
        ['Proljeće', 'patike', 'duksa ujutro, majica popodne'],
      ] },
      { type: 'gallery', title: 'Uz Trebišnjicu', items: [['weather-trebinje-2','Arslanagića most'],['weather-trebinje-3','Most noću']] },
      { type: 'faq', title: 'Pitanja o Trebinju', items: [
        ['Ima li snijega?', 'Rijetko u gradu i kratko. Na okolnim brdima i prema Bileći zna zabijeliti, pa za put na sjever provjeri cestu.'],
        ['Kada je najbolje doći?', 'Maj i septembar. Toplo je, a ne gori. U novembru ponesi strpljenje i gumene čizme.'],
      ] },
      { type: 'quotes', title: 'Čitaoci javljaju', items: [
        ['Stefan R.', 'U julu mi vaša kolona za vjetar kaže hoće li večera na terasi biti podnošljiva.', 'juli 2026.'],
        ['Nina K.', 'Došli smo u februaru iz Tuzle i pili kafu vani u džemperu. Djeca nisu vjerovala.', 'februar 2026.'],
      ] },
    ],
  },
  travnik: {
    mean: [-1, 0.6, 3.9, 8.6, 13.3, 17, 19, 18.9, 14.3, 9.6, 4.8, -0.2], rain: [63.9, 68.9, 59.3, 76.8, 94.9, 91.2, 87.5, 69.6, 106.8, 94.4, 111.4, 106.2],
    source: 'Za Travnik smo našli samo srednje mjesečne temperature (dan i noć zajedno) i padavine, prema tabeli na engleskoj Wikipediji. Zato ovdje nema posebno najviše i najniže. Grubo, ljetno popodne je osjetno toplije od tog prosjeka, a jutro osjetno hladnije.',
    intro: 'Travnik je u uskoj dolini Lašve, na 514 metara, odmah ispod Vlašića. Grad ima svoje vrijeme, a planina iznad njega sasvim drugo, i to se vidi golim okom.',
    facts: [['Najtopliji mjesec', 'Juli'], ['Najkišovitiji', 'Novembar'], ['Planina', 'Vlašić, 1.943 m']],
    blocks: [
      { type: 'text', title: 'Grad ispod Vlašića', text: [
        'Sunce u Travnik ulazi kasnije i izlazi ranije nego u široke doline, jer ga brda zaklanjaju. Zimi to znači duga hladna jutra i led na sjenovitim stepenicama do kasno. U starim mahalama na strmini treba obuća koja drži, ljepota dolazi poslije.',
        'Ljeto je ugodno. Srednja julska temperatura je oko devetnaest stepeni, a uz Plavu vodu se osjeća još svježije, jer izvor hladi zrak oko sebe. Zato se tamo i u najtoplijim danima sjedi s jaknom preko ramena.',
        'Jesen je mokra. Novembar i decembar donose više od sto milimetara svaki, često kao dugu sitnu kišu. Na Vlašiću to već bude snijeg, i skijaši počnu gledati nebo. Put gore zimi traži zimske gume, a u vijavici i strpljenje.',
      ] },
      { type: 'steps', title: 'Prije puta na Vlašić', items: [
        ['Pogledaj vjetar', 'Gore puše jače nego što pokazuje prognoza za grad. Pri jakom vjetru žičare znaju stati.'],
        ['Računaj sedam do devet stepeni manje', 'Toliko otprilike donese visinska razlika do Babanovca i vrhova, osim kod inverzije.'],
        ['Ponesi sunčane naočale', 'Snijeg odbija svjetlo i po oblačnom danu.'],
        ['Vrati se za dana', 'Magla na visoravni pada brzo i tada se staza lako izgubi iz vida.'],
      ] },
      { type: 'gallery', title: 'Travnik u slikama', items: [['weather-travnik-2','Travnik u dolini'],['weather-travnik-3','Šarena džamija, stara razglednica']] },
      { type: 'faq', title: 'Pitanja o Travniku', items: [
        ['Može li se s djecom na Vlašić u oktobru?', 'Može, po suhom i mirnom danu. Obucite ih kao za novembar u gradu i ponesite rezervne čarape.'],
        ['Zašto je zimi u gradu magla, a gore sunce?', 'Inverzija: hladan zrak teži, klizi niz padine i puni dolinu. Iznad njega je topliji i suhlji.'],
      ] },
      { type: 'quotes', title: 'Čitaoci javljaju', items: [
        ['Ajla M.', 'Na Plavoj vodi sam u julu naručila čaj i niko me nije čudno gledao.', 'juli 2026.'],
        ['Senka S.', 'Sir sa Vlašića kupujem kad se ide gore, a prognozu gledam dva dana ranije.', 'oktobar 2026.'],
      ] },
    ],
  },
}

const home: Block[] = [
  { type: 'cards', title: 'Tri regije, tri različita dana', intro: 'Bosna i Hercegovina nije velika, ali između Trebinja i Brčkog stane nekoliko klima. Isti zimski utorak može biti kišan i deset stepeni na jugu, maglovit i nula u centru, a suh i vjetrovit na sjeveru. Zato prognozu uvijek gledaj za mjesto u koje ideš, a ne „za Bosnu“.', items: [
    { title: 'Sjever', meta: 'Banja Luka, Bihać, Bijeljina, Brčko', text: 'Ravnica i brežuljci. Ljeta vruća i sparna, zimi prodor hladnog zraka s istoka. Na zapadu, oko Une, kiše ima znatno više nego u Posavini.', href: '#/kategorija/Sjever' },
    { title: 'Centar', meta: 'Sarajevo, Tuzla, Zenica, Travnik', text: 'Doline i kotline s planinama unaokolo. Zimi magla i inverzija, ljeti ugodne noći. Na planini iznad grada vrijeme zna biti potpuno drugačije.', href: '#/kategorija/Centar' },
    { title: 'Jug', meta: 'Mostar, Trebinje', text: 'Utjecaj mora. Vrela suha ljeta, blage zime s mnogo kiše i povremenom burom koja na osjećaj oduzme deset stepeni.', href: '#/kategorija/Jug' },
  ] },
  { type: 'table', title: 'Januar i juli, grad po grad', head: ['Grad', 'Januar', 'Juli', 'Godina, mm'], rows: [
    ['Sarajevo', '4,1° / −2,9°', '27,8° / 14,2°', '950'], ['Banja Luka', '6,1° / −2,5°', '29,5° / 15,8°', '1.038'],
    ['Mostar', '9,3° / 2,7°', '33,0° / 20,0°', '1.445'], ['Tuzla', '5,5° / −3,0°', '28,3° / 14,5°', '920'],
    ['Zenica', '4,9° / −2,8°', '29,7° / 14,7°', '842'], ['Bihać', '4,0° / −3,7°', '26,7° / 13,3°', '1.317'],
    ['Bijeljina', '5,4° / −2,4°', '29,5° / 16,3°', '759'], ['Brčko', '4,8° / −3,1°', '27,9° / 17,6°', '857'],
    ['Trebinje', '10,5° / 2,3°', '31,5° / 19,8°', '1.577'],
  ], note: 'Prosječna najviša i najniža dnevna temperatura. Nizovi nisu svi za isti period, a za Travnik imamo samo srednje vrijednosti; detalji su na stranici svakog grada.' },
  { type: 'steps', title: 'Kako čitati prognozu za pola minute', items: [
    ['Minimum, pa maksimum', 'Jutarnja temperatura odlučuje šta oblačiš kad izlaziš, popodnevna šta ćeš skinuti. Kad je razlika preko petnaest stepeni, računaj na slojeve.'],
    ['Padavine u milimetrima', 'Jedan milimetar je jedna litra vode na kvadratni metar. Do jedan milimetar je jedva vidljivo, pet do deset je pošten kišni dan, preko trideset znači da će oluci raditi prekovremeno.'],
    ['Vjetar', 'Do 15 km/h ga jedva primijetiš. Preko 30 okreće kišobran. Preko 50 nosi saksije i lomi suhe grane.'],
    ['Pogledaj i sutrašnji dan', 'Ako se sutra temperatura ruši za osam stepeni, danas je dan za pranje prozora, a sutra za supu.'],
    ['Ne vjeruj sedmom danu kao prvom', 'Za dva tri dana unaprijed prognoza je uglavnom dobra. Šesti i sedmi dan su nagovještaj, ne obećanje.'],
  ] },
  { type: 'text', title: 'Magla: zašto je u gradu sivo, a gore sija', text: [
    'U mirnoj i vedroj zimskoj noći tlo brzo gubi toplotu. Zrak uz njega se hladi, postaje teži i klizi niz padine na dno doline. Tamo se skupi kao voda u lavoru. Iznad tog hladnog sloja ostane topliji zrak, i to je inverzija: s visinom temperatura raste, umjesto da pada.',
    'Posljedica je poznata svakome u Sarajevu, Zenici, Tuzli ili Travniku. Dole minus tri, magla i miris dima, a pola sata vožnje uzbrdo pet stepeni i plavo nebo. Inverzija popusti kad dođe vjetar ili prođe front s kišom. Zato u prognozi zimi gledamo vjetar pažljivije nego ljeti.',
  ] },
  { type: 'text', title: 'Bura i jugo', text: [
    'Bura je hladan i suh vjetar koji sa sjeveroistoka pada prema moru. U Hercegovini je osjetiš najviše zimi, u udarima, pod vedrim nebom. Poslije nje je zrak čist i vidi se daleko, ali uši bole.',
    'Jugo je njegova suprotnost: topao i vlažan vjetar s jugoistoka koji nosi oblake i dugu kišu. Kad nekoliko dana puše jugo, snijeg na planinama se naglo topi, a rijeke rastu. Stariji kažu da tada i glava boli, što ne umijemo potvrditi mjerenjem, ali ni osporiti za kuhinjskim stolom.',
  ] },
  { type: 'faq', title: 'Česta pitanja', items: [
    ['Koliko često se prognoza osvježava?', 'Stranica povuče nove podatke svaki put kad je otvoriš. Sami modeli se preračunavaju nekoliko puta dnevno.'],
    ['Zašto druga stranica pokazuje drugi broj?', 'Različiti servisi koriste različite modele i različite tačke u gradu. Razlika od dva tri stepena je normalna, naročito u brdima.'],
    ['Šta je „djelimično oblačno“?', 'Sunce i oblaci se smjenjuju. Veš se suši, ali ne tako brzo kao po vedrom.'],
    ['Imate li radar padavina?', 'Nemamo. Držimo se onoga što možemo održavati: trenutna temperatura, sedam dana i mjesečni prosjeci.'],
    ['Ima li mog mjesta?', 'Zasad deset gradova. Za manja mjesta uzmi najbliži grad na sličnoj visini, a ne najbliži po udaljenosti.'],
  ] },
  { type: 'quotes', title: 'Šta nam pišu', items: [
    ['Vesna L.', 'Gledam svako jutro prije nego probudim djecu. Ako minimum ima minus, vadim tople hulahopke i kape iz ormara veče ranije.', 'Sarajevo'],
    ['Fadil H.', 'Meni je važno samo hoće li padati od četvrtka do subote, zbog fasade. Milimetri su mi otkrili da sitna kiša i pljusak nisu isto.', 'Zenica'],
    ['Marija Z.', 'Volim mjesečne prosjeke. Kad biram kad ćemo u Trebinje, to mi kaže više od bilo koje reklame.', 'Banja Luka'],
  ] },
]

const pages: { slug: string; title: string; blocks: Block[] }[] = [
  { slug: 'po-satu', title: 'Prognoza po satima', blocks: [
    { type: 'text', title: 'Kako koristiti prognozu po satima', text: [
      'Dnevna prognoza kaže da će biti kiše, a prognoza po satima kaže kada. To je razlika između nošenja kišobrana cijeli dan i izlaska na pijacu prije nego počne. Gledaj kolonu s padavinama: postotak kaže koliko je vjerovatno, a milimetri koliko bi moglo pasti.',
      'Prva dva dana su najpouzdanija. Poslije toga satnica je više skica nego raspored, pa za izlet za sedam dana gledaj samo ide li na bolje ili na gore.',
    ] },
  ] },
  { slug: 'deset-dana', title: 'Prognoza za deset dana', blocks: [
    { type: 'text', title: 'Deset dana unaprijed', text: [
      'Do trećeg dana prognoza uglavnom pogodi i temperaturu i vrijeme. Od četvrtog do sedmog dobro pokazuje da li dolazi toplije ili hladnije. Zadnja tri dana su procjena i najčešće se još promijene, zato ih provjeri ponovo kad se približe.',
    ] },
  ] },
  { slug: 'karta', title: 'Karta vremena', blocks: [
    { type: 'text', title: 'Šta pokazuje karta', text: [
      'Na karti su deset gradova i tvoje mjesto, ako dozvoliš lokaciju. Možeš birati temperaturu sada, ukupne padavine za danas ili brzinu vjetra. Dodir na grad otvara njegovu punu prognozu.',
    ] },
  ] },
  { slug: 'kvalitet-zraka', title: 'Kvalitet zraka', blocks: [
    { type: 'table', title: 'Evropski indeks kvaliteta zraka', head: ['Indeks', 'Stanje', 'Šta raditi'], rows: [
      ['0 do 20', 'Dobar', 'Provjetri i uživaj vani.'], ['21 do 40', 'Prihvatljiv', 'Bez posebnih mjera.'], ['41 do 60', 'Umjeren', 'Osjetljivi neka skrate vježbanje vani.'],
      ['61 do 80', 'Loš', 'Trčanje ostavi za drugi dan.'], ['81 do 100', 'Vrlo loš', 'Šetnje skrati, prozore zatvori ujutro.'], ['preko 100', 'Izuzetno loš', 'Ostani unutra koliko možeš.'],
    ], note: 'Vrijednosti dolaze iz modela CAMS preko servisa Open-Meteo; mjerne stanice u tvojoj ulici mogu pokazati drugačije.' },
    { type: 'text', title: 'Zašto je zimi gore', text: [
      'U kotlinama kao što su sarajevska, zenička i tuzlanska zimi se dim iz ložišta i auspuha zadrži pri dnu kad nema vjetra. Hladan zrak leži dolje, topliji stoji iznad njega kao poklopac, i sve što pustimo u zrak ostaje s nama dok ne puhne ili ne padne kiša.',
      'PM2,5 su najsitnije čestice i ulaze najdublje u pluća. Kad je broj visok, prozore otvaraj kratko i oko podne, kad je zrak najčešće nešto bolji.',
    ] },
  ] },
  { slug: 'sunce-i-mjesec', title: 'Sunce i mjesec', blocks: [
    { type: 'text', title: 'Koliko traje dan', text: [
      'Najkraći dan u godini pada oko 21. decembra, kada Sarajevo ima tek nešto manje od devet sati dana. Od tada se svaki dan produži po malo: prvo jedva primjetno, a u martu i do tri minute dnevno. Najduži dan je oko 21. juna i traje više od petnaest sati.',
    ] },
  ] },
  { slug: 'gradovi', title: 'Svi gradovi', blocks: [] },
  { slug: 'kako-citati-prognozu', title: 'Kako čitati prognozu', blocks: [
    { type: 'text', title: 'Prognoza nije obećanje', text: [
      'Brojke na stranicama gradova nastaju tako što računar podijeli atmosferu na kockice i za svaku računa kako će se mijenjati pritisak, temperatura, vlaga i vjetar. Ulazni podaci dolaze sa mjernih stanica, balona, aviona i satelita. Što dalje u budućnost, to se male greške na početku više nagomilaju.',
      'Zato je prognoza za sutra obično pouzdana, za četvrti dan upotrebljiva, a za sedmi dobra samo za opšti utisak: hladi li se ili grije, dolazi li kišni period. Ko zakazuje roštilj za narednu subotu, neka pogleda ponovo u srijedu.',
      'Model ne vidi svaku dolinu. Tačka za koju računa prosječi okolni teren, pa u uskim dolinama jutarnja temperatura zna biti viša nego u stvarnosti, a magla potpuno izostati. Lokalno iskustvo vrijedi i nemoj ga bacati zbog jedne ikone.',
    ] },
    { type: 'table', title: 'Šta znače ikone i riječi', head: ['Natpis', 'Značenje'], rows: [
      ['Vedro', 'nema oblaka ili ih je zanemarivo'], ['Djelimično oblačno', 'sunce i oblaci naizmjenično'], ['Oblačno', 'nebo je uglavnom zatvoreno, kiša nije sigurna'],
      ['Magla', 'vidljivost mala, najčešće ujutro'], ['Rosulja', 'vrlo sitne kapi, kvasi polako'], ['Kiša', 'ravnomjerne padavine'],
      ['Pljuskovi', 'jaka, kratka kiša na mahove'], ['Grmljavina', 'pljusak s munjama, moguć grad'], ['Snijeg', 'padavine u obliku pahulja'],
    ] },
    { type: 'faq', title: 'Sitnice koje zbunjuju', items: [
      ['Zašto piše kiša, a cijeli dan je suho?', 'Ikona dana pokazuje najizraženiju pojavu koju model očekuje, makar trajala sat vremena noću. Milimetri će ti reći koliko je to zapravo.'],
      ['Zašto je subjektivno hladnije od brojke?', 'Vjetar i vlaga. Vlažnih nula stepeni uz vjetar djeluje hladnije od suhih minus pet.'],
      ['Gdje se mjeri temperatura?', 'Meteorološke stanice mjere u hladu, na dva metra iznad tla, u provjetrenoj kućici. Termometar na suncu uz zid pokazat će mnogo više.'],
      ['Zašto minimum pada pred jutro?', 'Tlo gubi toplotu cijelu noć, a sunce je počne vraćati tek po izlasku. Najhladnije je zato malo poslije svitanja.'],
    ] },
    { type: 'steps', title: 'Naš jutarnji redoslijed', items: [
      ['Trenutna temperatura', 'Kaže šta te čeka na vratima.'], ['Padavine danas', 'Kišobran da ili ne.'], ['Sutrašnji minimum', 'Da li večeras pokriti cvijeće i šoferku.'], ['Trend do nedjelje', 'Kad prati veš i kad ići u šumu.'],
    ] },
  ] },
  { slug: 'sta-obuci', title: 'Šta obući po temperaturi', blocks: [
    { type: 'text', title: 'Tabela iz hodnika', text: [
      'Ova stranica je nastala od papira zalijepljenog na ormaru, da se ujutro ne raspravlja. Nije nauka. Neko se smrzava na petnaest, neko u decembru hoda bez kape. Prilagodite sebi, a djeci i starijima dodajte jedan sloj.',
    ] },
    { type: 'table', title: 'Po stepenima', head: ['Vani', 'Odjeća', 'Ne zaboravi'], rows: [
      ['ispod −10°', 'dva sloja ispod debele jakne', 'rukavice, šal preko usta'], ['−10° do 0°', 'zimska jakna, džemper', 'kapa, obuća s narezanim đonom'],
      ['0° do 8°', 'jakna i duksa', 'suhe čarape po kiši'], ['8° do 15°', 'lagana jakna ili debela duksa', 'kišobran u proljeće'],
      ['15° do 22°', 'dugi rukavi', 'nešto za predvečer'], ['22° do 30°', 'pamučna majica', 'voda'], ['preko 30°', 'svijetlo i široko', 'šešir, hlad od 11 do 17 sati'],
    ] },
    { type: 'text', title: 'Slojevi umjesto jedne debele stvari', text: [
      'Tri tanja sloja griju bolje od jednog debelog jer između njih ostaje zrak. Uz to ih možeš skidati. U dolinama gdje je ujutro minus, a u dva popodne dvanaest stepeni, to je razlika između ugodnog i znojnog dana. Pamuk uz kožu je lijep ljeti, ali na planini zimi mokar pamuk hladi. Tada uzmi vunu ili materijal koji se brzo suši.',
      'Obuća je važnija od jakne. Mokre noge pokvare i najtopliji dan. Zimi gledaj đon: glatka potplata i poledica ne idu zajedno, ma kako cipela bila lijepa.',
    ] },
    { type: 'faq', title: 'Pitanja sa ormara', items: [
      ['Kada vaditi zimske stvari?', 'Kad minimum tri dana zaredom padne ispod pet stepeni. Kod nas je to u centralnoj Bosni obično tokom novembra, a u Mostaru tek pred decembar ili nikad do kraja.'],
      ['Treba li kapa na plus pet?', 'Ako puše, treba. Ako je tiho i sunčano, procijeni sam.'],
      ['Šta za djecu u kolicima?', 'Sjedeći dijete se ne grije kretanjem. Pokrivač preko nogu i provjera vrata, ne ruku: ako je vrat topao i suh, dobro je.'],
      ['A za dženazu ili svadbu po zimi?', 'Stoji se dugo. Dvoje čarapa, uložak od vune u cipeli i kaput do koljena pomažu više od tankog sakoa s debelim šalom.'],
    ] },
  ] },
  { slug: 'planine-i-izleti', title: 'Planine i izleti', blocks: [
    { type: 'text', title: 'Gore je drugi dan', text: [
      'Prognoze na ovoj stranici vrijede za gradove. Na planini je u pravilu hladnije, otprilike šest stepeni na svakih hiljadu metara, vjetrovitije i nepredvidljivije. Ljetni oblaci se nad vrhovima razviju prije podne i do dva sata već grmi.',
      'Bjelašnica, Jahorina, Igman i Trebević su sarajevske planine; na prve dvije su se 1984. vozile alpske olimpijske discipline. Travničani imaju Vlašić, Tuzlaci Konjuh i Majevicu, Bišćani Plješevicu, Banjalučani Manjaču, a u Hercegovini su Velež i Prenj, ozbiljan krš bez vode.',
    ] },
    { type: 'table', title: 'Koliko hladnije gore', head: ['U gradu', 'Na 1.200 m', 'Na 2.000 m'], rows: [
      ['30°', 'oko 26°', 'oko 21°'], ['20°', 'oko 16°', 'oko 11°'], ['10°', 'oko 6°', 'oko 1°'], ['0°', 'oko −4°', 'oko −9°'],
    ], note: 'Računato za grad na 500 m, bez inverzije i bez vjetra, koji na osjećaj oduzme još.' },
    { type: 'steps', title: 'Spisak prije polaska', items: [
      ['Prognoza za dva dana', 'Kiša dan ranije znači blato i klizavo kamenje.'],
      ['Rani polazak', 'Na vrhu budite prije podne, naročito od maja do augusta.'],
      ['Ruksak', 'Voda, nešto slano i slatko, jakna protiv vjetra, rezervne čarape, lampa zimi.'],
      ['Reci nekome kuda ideš', 'I kada se vraćaš. To je najstarije planinarsko pravilo.'],
      ['Odustani na vrijeme', 'Magla, grmljavina u daljini ili jak vjetar su dovoljan razlog. Planina čeka.'],
    ] },
    { type: 'faq', title: 'Sa staze', items: [
      ['Šta kad me zatekne grmljavina?', 'Siđi s grebena i vrha, ne sjedi pod usamljenim stablom ni uz metalnu ogradu, i sačekaj da prođe.'],
      ['Mogu li u patikama?', 'Na uređenu šetnicu da. Na kamenu stazu uzmi cipele koje drže gležanj.'],
      ['Gdje provjeriti je li staza prohodna?', 'Kod planinarskog društva u najbližem gradu. Mi to ne pratimo.'],
    ] },
  ] },
  { slug: 'o-podacima', title: 'Odakle podaci', blocks: [
    { type: 'text', title: 'Prognoza', text: [
      'Trenutno stanje i sedmodnevnu prognozu uzimamo od servisa Open-Meteo, koji sabira račune modela nacionalnih meteoroloških službi i nudi ih besplatno pod licencom CC BY 4.0. Tvoj preglednik pita servis direktno kad otvoriš stranicu, jednim zahtjevom za svih deset gradova.',
      'Ako odgovor ne stigne za osam sekundi ili izgleda neispravno, umjesto brojki ćeš vidjeti obavijest i dugme za novi pokušaj. Radije to nego da pokažemo jučerašnje brojke kao današnje.',
    ] },
    { type: 'text', title: 'Mjesečni prosjeci', text: [
      'Klimatske tabele po gradovima prepisane su iz okvira s podacima na engleskoj Wikipediji, koji se za većinu gradova pozivaju na meteorološke službe. Period nije isti svuda: uglavnom 1991 do 2020, za Bihać 1961 do 1990. Za Travnik postoje samo srednje temperature i padavine, a za Brčko smo ih izračunali iz arhive Open-Meteo.',
      'Prosjek za januar ne znači da će svaki januar biti takav. On kaže šta je uobičajeno kroz trideset godina, i dobar je za planiranje: kada krečiti, kada putovati, kad kupiti gume. Za sutra gledaj prognozu.',
    ] },
    { type: 'facts', title: 'Ukratko', rows: [['Izvor prognoze', 'Open-Meteo.com'], ['Broj gradova', '10'], ['Dužina prognoze', '7 dana'], ['Vremenska zona', 'Europe/Sarajevo'], ['Jedinice', '°C, mm, km/h']] },
    { type: 'faq', title: 'O tačnosti', items: [
      ['Našao sam razliku prema državnoj službi.', 'Za upozorenja o poplavama, ledu i olujama vjerodostojne su službene hidrometeorološke službe, ne mi.'],
      ['Zašto nema prognoze po satima?', 'Na telefonu je to duga traka brojeva koju rijetko ko pročita. Možda jednom, sažeto.'],
      ['Smijem li preuzeti vaše tabele?', 'Podaci nisu naši. Uzmite ih s izvora i navedite odakle su, kako licenca traži.'],
    ] },
  ] },
  { slug: 'sezonski-kalendar', title: 'Sezonski kalendar', blocks: [
    { type: 'text', title: 'Godina kako je mi pratimo', text: [
      'Kalendar niže skupljen je iz navika: šta kad provjeravamo i na šta nas vrijeme obično podsjeti. Datumi su okvirni. U Trebinju sve kasni unazad za mjesec, na Vlašiću unaprijed za mjesec.',
    ] },
    { type: 'table', title: 'Mjesec po mjesec', head: ['Mjesec', 'Vrijeme', 'Posao koji čeka'], rows: [
      ['Januar', 'najhladniji, magle', 'paziti na vodovodne cijevi'], ['Februar', 'suh u Posavini, mokar na jugu', 'orezivanje voćki'], ['Mart', 'promjenjiv', 'prvo sijanje'],
      ['April', 'pljuskovi i mraz', 'čuvati rasad'], ['Maj', 'zeleno i kišno', 'sadnja paprike'], ['Juni', 'grmljavine', 'košnja, trešnje'],
      ['Juli', 'vrućina', 'zalijevanje uveče'], ['August', 'suša', 'šljive i prve turšije'], ['Septembar', 'stabilan', 'ajvar, pekmez'],
      ['Oktobar', 'jutarnja magla', 'drva pod krov'], ['Novembar', 'kiša na jugu', 'zimske gume'], ['Decembar', 'prvi ozbiljan snijeg', 'so ili pijesak pred vrata'],
    ] },
    { type: 'text', title: 'Stare uzrečice, s rezervom', text: [
      'Svaka kuća ima svoja pravila: da lastavice nisko lete pred kišu, da bolna koljena najavljuju promjenu, da se po crvenom zalasku čeka lijep dan. Neka od tih zapažanja imaju smisla, jer insekti pred kišu lete niže pa ih i ptice tamo love. Druga su više za razgovor uz kafu.',
      'Jedno provjereno: vedra i mirna noć u rano proljeće opasnija je za voće od oblačne. Oblaci čuvaju toplotu kao jorgan, a bez njih tlo sve preda nebu.',
    ] },
    { type: 'quotes', title: 'Iz sandučeta savjeta', items: [
      ['Hatidža M.', 'Stare najlon čarape navučene na grane mlade smokve spasile su je dvije zime.', 'Trebinje'],
      ['Josip K.', 'Sol na stepenice stavljam uveče, prije leda, a ne ujutro po njemu.', 'Travnik'],
      ['Alma D.', 'Turšiju zatvaram tek kad noći zahlade, inače mi omekša.', 'Tuzla'],
    ] },
  ] },
  { slug: 'privatnost', title: 'Privatnost i kolačići', blocks: [
    { type: 'text', title: 'Šta ne skupljamo', text: [
      'Nemamo korisničke račune, prijavu, komentare ni obrazac za upis. Ne pitamo gdje živiš, a lokaciju koristimo samo ako je ti dozvoliš. Na stranici nema reklama ni alata koji te prate po drugim stranicama.',
      'Ne prodajemo ništa i ne šaljemo biltene, pa nemamo ni spisak na kojem bi se tvoje ime moglo naći.',
    ] },
    { type: 'text', title: 'Šta ide drugome', text: [
      'Da bi prikazala prognozu, stranica iz tvog preglednika šalje zahtjev na api.open-meteo.com s koordinatama deset gradova. Ako dozvoliš lokaciju, šalje i tvoje koordinate, zaokružene na otprilike jedan kilometar, da bi dobila prognozu za to mjesto. Mi ih ne primamo i ne čuvamo. Kao kod svake internetske veze, taj servis vidi IP adresu s koje zahtjev dolazi.',
      'Pravila koja Open-Meteo primjenjuje na takve podatke objavljena su na njegovoj stranici. Ako ne želiš da se zahtjev pošalje, mjesečne prosjeke i tekstove možeš čitati i bez prognoze.',
    ] },
    { type: 'faq', title: 'Kratka pitanja', items: [
      ['Koristite li kolačiće za reklame?', 'Ne. Reklama nema.'],
      ['Treba li mi dozvola za lokaciju?', 'Nije obavezna. Ako je daš, pokazujemo prognozu za mjesto na kojem si; bez nje biraš grad na karti. Dozvolu možeš ukinuti kad god hoćeš u postavkama preglednika.'],
      ['Kako da obrišem podatke o sebi?', 'Kod nas ih nema. Historiju i sačuvane podatke preglednika brišeš u njegovim postavkama.'],
      ['Da li se pravila mijenjaju?', 'Ako dodamo nešto što skuplja podatke, napisat ćemo to ovdje prije nego što uključimo.'],
    ] },
    { type: 'text', title: 'Zašto ovako', text: [
      'Stranica o vremenu treba da se otvori, pokaže broj i pusti te dalje. Sve što bi tražilo tvoje podatke samo bi je usporilo i nama dalo posao čuvanja nečega što nam ne treba. Zadnji put smo ovaj tekst pregledali u decembru 2026.',
    ] },
  ] },
  { slug: 'kontakt', title: 'Kako nas kontaktirati', blocks: [
    { type: 'text', title: 'Poruke idu preko stranice', text: [
      'Sve poruke za Vremenar primamo preko ove stranice. Ne objavljujemo broj telefona, adresu ni e-poštu, jer nas je troje i radimo ovo u slobodno vrijeme. Ne bismo stigli odgovarati na pozive, a ne želimo da neko čeka uzalud.',
      'Obrazac za poruke trenutno je zatvoren dok ne sredimo stare. Kad ga ponovo otvorimo, naći ćeš ga na ovoj stranici. Do tada pogledaj odgovore ispod, većina pitanja se ponavlja iz sezone u sezonu.',
      'Kad obrazac radi, najkorisnije su nam kratke i konkretne poruke: koji grad, koji dan, šta je pisalo i šta se stvarno dogodilo. „Pogriješili ste“ ne možemo provjeriti, a „u Tuzli je u utorak ujutro bila magla do jedanaest, a kod vas sunce“ možemo.',
    ] },
    { type: 'table', title: 'O čemu nam ljudi najčešće pišu', head: ['Tema', 'Šta radimo'], rows: [
      ['Greška u tekstu', 'ispravimo pri sljedećem uređivanju'], ['Prognoza promašila', 'brojke su od servisa, ne mijenjamo ih rukom'], ['Dodajte moj grad', 'zapisujemo prijedlog'],
      ['Savjet iz bašte ili s planine', 'ako se slaže s iskustvom drugih, uvrstimo ga'], ['Fotografija', 'koristimo samo one pod slobodnom licencom'],
    ] },
    { type: 'faq', title: 'Prije nego pošalješ', items: [
      ['Odgovarate li na svaku poruku?', 'Ne stignemo. Čitamo sve, odgovaramo kad imamo šta reći.'],
      ['Objavljujete li poruke čitalaca?', 'Kratke dijelove, i to samo s imenom i prvim slovom prezimena, kad pošiljalac to dozvoli.'],
      ['Primate li oglase?', 'Ne. Stranica je bez reklama i tako ostaje.'],
      ['Gdje da prijavim poplavu ili zaleđen put?', 'Ne nama. Obrati se nadležnim službama u svom mjestu.'],
    ] },
    { type: 'steps', title: 'Kako obrađujemo ispravku', items: [
      ['Zapišemo je', 'Uz datum i grad na koji se odnosi.'], ['Provjerimo', 'Tražimo izvor ili drugu osobu koja zna taj kraj.'], ['Ispravimo', 'Tekst se mijenja bez velike najave.'], ['Ako se ne slažemo', 'Ostavimo kako jeste i sačekamo sljedeću zimu da presudi.'],
    ] },
    { type: 'text', title: 'Kad odgovaramo', text: ['Tekstove uređujemo uglavnom vikendom. Ljeti smo sporiji, jer i mi bježimo od vrućine, a u decembru najbrži, jer tada svi sjedimo unutra.'] },
  ] },
  { slug: 'cesta-pitanja', title: 'Česta pitanja', blocks: [
    { type: 'faq', title: 'O prognozi', items: [
      ['Koliko daleko unaprijed pokazujete?', 'Sedam dana, računajući današnji.'], ['Koliko je pouzdan sedmi dan?', 'Kao smjernica za trend. Za odluke se vrati dva dana prije.'],
      ['Zašto je trenutna temperatura drugačija od moje?', 'Model računa za tačku u gradu, tvoj termometar je na tvom zidu, možda na suncu.'], ['Kada se podaci osvježe?', 'Pri svakom otvaranju stranice.'],
      ['Šta ako vidim obavijest da prognoze nema?', 'Provjeri vezu i pritisni dugme za ponovni pokušaj. Mjesečni prosjeci i tekstovi ostaju vidljivi.'],
    ] },
    { type: 'faq', title: 'O stranici', items: [
      ['Treba li registracija?', 'Ne.'], ['Ima li aplikacija?', 'Nema posebne aplikacije. Stranicu možeš dodati na početni ekran telefona iz izbornika preglednika.'],
      ['Koliko troši interneta?', 'Malo. Prognoza je kratak zahtjev, a fotografije se učitavaju tek kad do njih dođeš.'], ['Zašto nema karte?', 'Karta je teška i spora na starijim telefonima. Zasad ostajemo na tabelama.'],
      ['Mogu li predložiti tekst?', 'Da, pogledaj stranicu Kako nas kontaktirati.'],
    ] },
    { type: 'table', title: 'Jedinice koje koristimo', head: ['Veličina', 'Jedinica', 'Za osjećaj'], rows: [
      ['Temperatura', '°C', '20° je ugodna soba'], ['Padavine', 'mm', '1 mm je litra na kvadratni metar'], ['Vjetar', 'km/h', '30 već smeta kišobranu'], ['Nadmorska visina', 'm n/v', 'iznad mora'],
    ] },
    { type: 'text', title: 'Pitanja na koja nemamo odgovor', text: [
      'Kakvo će biti ljeto, hoće li biti snijega za Novu godinu i kada će prestati padati ovaj mjesec: to ne znamo, i niko pošten to ne zna sedmicama unaprijed. Ono što možemo jeste reći šta je uobičajeno, a to piše u mjesečnim prosjecima za svaki grad.',
      'Druga grupa pitanja tiče se sela i mjesta koja nemamo. Uzmi grad na sličnoj visini u istoj regiji. Za selo na 800 metara iznad Zenice bliži će biti Travnik s oduzetim pokojim stepenom nego sama Zenica.',
      'I treća, najčešća zimi: hoće li cesta preko planine biti čista. Vremenska prognoza kaže samo pada li i koliko je hladno. Stanje na cestama prate službe zadužene za puteve i auto klubovi, i njih provjeri prije polaska.',
    ] },
  ] },
  { slug: 'uslovi', title: 'Uslovi korištenja', blocks: [
    { type: 'text', title: 'Šta je Vremenar', text: [
      'Vremenar je besplatna informativna stranica o vremenu. Korištenjem stranice prihvataš ovo što piše niže. Ako se s nečim ne slažeš, slobodno je nemoj koristiti, a mi ćemo žaliti.',
      'Prognoze su orijentacione i nastaju iz modela. Ne garantujemo da će se ostvariti niti da će stranica uvijek biti dostupna. Za odluke od kojih zavisi imovina, usjev ili putovanje po lošem vremenu, koristi službena upozorenja.',
    ] },
    { type: 'text', title: 'Sadržaj i autorska prava', text: [
      'Tekstove smo napisali sami. Možeš ih navesti u kratkom dijelu uz naziv stranice, ali nemoj prenositi čitave stranice kao svoje.',
      'Prognozni podaci pripadaju servisu Open-Meteo i koriste se pod licencom CC BY 4.0. Fotografije imaju svoje autore i licence, navedene na stranici Fotografije, i za njih vrijede ti uslovi, a ne naši.',
    ] },
    { type: 'table', title: 'Ukratko šta smiješ', head: ['Radnja', 'Može li'], rows: [
      ['Čitati i dijeliti link', 'da'], ['Odštampati za ormar', 'da'], ['Citirati pasus uz izvor', 'da'], ['Kopirati cijele stranice na drugi sajt', 'ne'], ['Automatski preuzimati sadržaj u velikim količinama', 'ne'],
    ] },
    { type: 'text', title: 'Odgovornost i izmjene', text: [
      'Ne odgovaramo za štetu nastalu oslanjanjem na prognozu ili na savjete o odjeći, bašti i izletima. To su iskustva, ne stručne upute.',
      'Uslove možemo mijenjati kad se promijeni način rada stranice. Važi tekst koji je objavljen ovdje. Posljednja izmjena: decembar 2026. Veze prema drugim stranicama navodimo radi izvora i ne upravljamo njihovim sadržajem.',
      'Stranicu mogu koristiti svi uzrasti. Ne tražimo da se predstaviš i ne uzimamo novac ni za šta.',
    ] },
  ] },
]

export const weather: Cover = {
  id: 'weather', path: 'grad', title: 'Vremenar – vrijeme u Bosni i Hercegovini', icon: '⛅', brand: 'Vremenar', tagline: 'Vrijeme za cijelu Bosnu i Hercegovinu',
  cats: ['Sjever', 'Centar', 'Jug'], unit: ['grad', 'grada', 'gradova'],
  kicker: 'Prognoza za sedam dana', hero: 'Vrijeme u Sarajevu', heroSlug: 'sarajevo', cta: 'Pogledaj prognozu',
  heroText: 'Temperatura, padavine i vjetar za narednih sedam dana. Prognoze se osvježavaju svaki put kad otvoriš stranicu.',
  section: 'Gradovi', search: 'Traži grad…',
  items: CITIES.map((c, city) => {
    const d = cities[c.slug]
    const climate: Block = { type: 'climate', title: `Klima po mjesecima: ${c.name}`, high: d.high, low: d.low, mean: d.mean, rain: d.rain }
    return {
      slug: c.slug, icon: 'partly', img: `weather-${c.slug}`, city, name: c.name, cat: c.region, meta: `${c.region} · ${c.alt} m n/v`,
      desc: c.note, intro: d.intro,
      facts: [['Regija', c.region], ['Nadmorska visina', `${c.alt} m`], ...d.facts],
      blocks: [climate, { type: 'text', title: 'Kako čitati ove brojke', text: [d.source] }, ...d.blocks],
    }
  }),
  home, pages,
  catText: {
    Sjever: 'Sjever je ravan ili blago brežuljkast i otvoren prema Panoniji, pa ljeti zna biti sparno, a zimi hladan zrak s istoka dođe bez prepreka. Banja Luka, Bijeljina i Brčko ljeti redovno prelaze 29 stepeni u prosjeku maksimuma. Bihać je druga priča: kiše ima osjetno više nego u Posavini, i to kroz cijelu godinu, a snijeg se u zapadnim brdima zadržava duže nego što bi čovjek očekivao po nadmorskoj visini.',
    Centar: 'Centralna Bosna je zemlja kotlina i dolina. Sarajevo, Zenica i Travnik zimi se ujutro često bude u magli ili niskom oblaku, dok je na planinama iznad njih sunčano. Tuzla je niža i otvorenija prema sjeveru. Razlika između jutra i popodneva ume biti velika i kad je lijepo, pa se slojevi odjeće ovdje isplate više nego jedna debela jakna.',
    Jug: 'Jug je Hercegovina: vrela i suha ljeta, blage i vrlo kišovite zime. Mostar i Trebinje u julu i augustu imaju prosječne maksimume preko 31 stepen, a u novembru padne i po 180 do 200 milimetara kiše. Zimi ne brini toliko za snijeg koliko za buru, koja u dolini Neretve zna biti jaka i jako hladna na osjećaj.',
  },
  about: { title: 'O nama', text: [
    'Vremenar je mala stranica koja pokazuje kakvo će vrijeme biti u većim gradovima Bosne i Hercegovine. Napravili smo je da se na jednom mjestu brzo vidi šta nosiš sutra.',
    'Počelo je od porodične navike: svako jutro neko pita „ima li kiše“, a niko ne zna gdje da pogleda bez deset reklama i videa koji sami krenu. Zato ovdje nema ni jednog ni drugog. Prva verzija imala je samo Sarajevo i jednu rečenicu o kišobranu. Onda su se javili rođaci iz Mostara, pa prijatelji iz Banje Luke, i spisak je narastao na deset gradova.',
    'Stranicu uređuje nas troje, poslije posla. Jedan brine o tome da brojke stižu i da se tabela ne raspadne na telefonu. Drugi piše tekstove o magli, buri i odjeći, i često ih prepravlja kad ga zima demantuje. Treća osoba čita sve naglas prije objave, jer tako najlakše uhvati rečenicu koju niko normalan ne bi izgovorio.',
    'Radimo jednostavno. Prognoza se povlači automatski svaki put kad otvoriš stranicu i ništa u njoj ne mijenjamo rukom. Tekstove mijenjamo rukom, i to rijetko: kad neko ukaže na grešku, kad nauče nas novo pravilo iz svog kraja ili kad na kraju sezone vidimo da je savjet bio loš.',
    'Uz prognozu smo vremenom dopisali ono što smo sami naučili o našim dolinama, magli i buri, i mjesečne prosjeke za svaki grad. Prosjeci pomažu kad planiraš nešto za tri mjeseca unaprijed, što nijedna prognoza ne može.',
    'Podatke o vremenu daje servis Open-Meteo (open-meteo.com), pod licencom CC BY 4.0. Prognoze su orijentacione. Kad nema veze s internetom, stranica to kaže, ali ostaje upotrebljiva.',
    'Mjesečne prosjeke prepisali smo iz klimatskih tabela na Wikipediji, a za Brčko smo ih sami izračunali iz arhive Open-Meteo za period od 1991. do 2020. Fotografije gradova i okoline su s Wikimedia Commons, a autori su navedeni na stranici Fotografije.',
    'Šta nećeš naći: vijesti, iskačuće prozore i naslove o „paklenom talasu“. Kad je vruće, piše da je vruće. Ako nađeš grešku, a moguće je, ispravit ćemo je kod sljedećeg uređivanja.',
  ] },
  footer: '© 2026 Vremenar. Vremenski podaci: Open-Meteo.com (CC BY 4.0).',
}
