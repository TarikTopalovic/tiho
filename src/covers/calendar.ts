import type { Item, ShellCover } from '.'
import type { Block } from './types'
import { hhmm, sun } from './calendarCalc'

const names = ['Januar', 'Februar', 'Mart', 'April', 'Maj', 'Juni', 'Juli', 'August', 'Septembar', 'Oktobar', 'Novembar', 'Decembar']
const days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
const seasons = ['zima', 'zima', 'proljeće', 'proljeće', 'proljeće', 'ljeto', 'ljeto', 'ljeto', 'jesen', 'jesen', 'jesen', 'zima']
const icons = ['snow', 'snow', 'partly', 'rain', 'partly', 'sunny', 'sunny', 'sunny', 'partly', 'rain', 'fog', 'snow']
const slugs = ['januar', 'februar', 'mart', 'april', 'maj', 'juni', 'juli', 'august', 'septembar', 'oktobar', 'novembar', 'decembar']

type M = { intro: string; holidays: string; list: string[]; rows: [string, string][]; tip?: string }
const m: M[] = [
  { intro: 'Januar počinje praznicima, a onda slijedi najduži dio zime. Dani su kratki, jutra su mračna i ljudi većinom sjede kod kuće. U gradovima u kotlinama često je magla do podne.',
    holidays: '1. i 2. januar, 7. januar, 9. januar (RS)',
    list: ['1. i 2. januar su neradni dani u cijeloj zemlji.', '7. januar je pravoslavni Božić.', '9. januar je Dan Republike Srpske, praznik u RS.', 'Poslije praznika većina škola i ureda radi normalno.'],
    rows: [['Prozori i vrata', 'provjeri ima li propuha, traka od gume košta nekoliko maraka'], ['Sjeme', 'kupi ga sada dok je izbor, za rasad u februaru ili martu'], ['Led ispred ulaza', 'posipaj čim padne, ne čekaj da se uhvati']],
    tip: 'Ako brojila pišeš sam, zapiši stanje 1. januara. Lakše je kasnije nešto dokazati.' },
  { intro: 'Februar je najkraći mjesec, a zima već popušta. Dani su primjetno duži nego u januaru, ali snijeg i mraz još znaju doći. Poslije mraznih jutara često dođu i prvi topli, sunčani dani.',
    holidays: 'nema državnih praznika',
    list: ['Februar ima 28 dana, a svake četvrte godine 29.', 'Nema državnih praznika, pa je mjesec za posao ili za zimovanje.', 'Prestupna godina je ona koja se dijeli sa četiri, osim punih stotina koje se ne dijele sa četiristo.'],
    rows: [['Orezivanje voća', 'jabuke i kruške po suhom danu, bez jakog mraza'], ['Rasad paprike', 'sije se u kući krajem mjeseca, na toplo i svijetlo'], ['Zimske zalihe', 'pogledaj šta je ostalo u špajzu i šta treba dokupiti']] },
  { intro: 'Mart je prvi proljetni mjesec, ali vrijeme to ne zna. Jedan dan je sunce u bašti, drugi dan mokar snijeg. Na kraju mjeseca pomjera se sat.',
    holidays: '1. mart (FBiH)',
    list: ['1. mart je Dan nezavisnosti, praznik u FBiH.', 'Posljednje nedjelje u martu sat se pomjera za jedan sat naprijed.', 'Oko 20. marta je proljetna ravnodnevica, dan i noć su podjednako dugi.', 'Ramazanski bajram ili Uskrs mogu pasti u mart, zavisno od godine.'],
    rows: [['Rasad paradajza', 'u kući, na najsvjetlijem prozoru'], ['Prvi izlazak u baštu', 'ne gazi zemlju dok je mokra, sačekaj suh dan'], ['Sat', 'pomjeri ga u subotu uvečer da ne zaboraviš']],
    tip: 'Kad se sat pomjeri, prvih par jutara je teško. Lakše je ako navečer ranije ugasiš svjetlo.' },
  { intro: 'April je mjesec cvjetanja i prvih dužih dana. Često pada kiša, a poslije nje izađe sunce, pa kišobran ostaje pri ruci. Uskrs najčešće pada u april.',
    holidays: 'Uskrs i Uskrsni ponedjeljak (po godini)',
    list: ['Katolički i pravoslavni Uskrs ponekad padnu u isti dan, a ponekad su razmaknuti nedjelju do pet.', 'Uskrsni ponedjeljak je neradan za vjernike koji slave.', 'Mrazevi poslije cvjetanja mogu uništiti rod, pa voćke treba pratiti noćne temperature.'],
    rows: [['Krompir', 'sadi se kad se zemlja ugrije, često u drugoj polovini mjeseca'], ['Cvjetovi voća', 'za hladnu noć pokrij mlade grane tankom folijom'], ['Livada', 'prvo košenje obično u maju, sad samo počisti granje']] },
  { intro: 'Maj je mjesec zelenila i sve duže svjetlosti. U bašti se napokon radi puno, a vikendom se već ide na rijeke i planine. Zna biti i kišovit.',
    holidays: '1. i 2. maj; moguće Uskrs ili bajram',
    list: ['1. i 2. maj su Praznik rada, neradni dani u cijeloj zemlji.', 'Mnogi taj vikend idu na roštilj u prirodu.', 'Kurban-bajram i Uskrs ponekad padnu u maj.', 'Noći u višim krajevima i dalje mogu biti hladne.'],
    rows: [['Paradajz i paprika napolje', 'kad prođu hladne noći, obično poslije sredine mjeseca'], ['Košenje', 'prva košnja trave kad naraste do koljena'], ['Sezona kupanja', 'rijeke su još hladne, jezera i bazeni se tek otvaraju']] },
  { intro: 'Juni ima najduže dane u godini. Sunce izlazi prije pet, a zalazi poslije osam navečer. Trešnje i jagode su na pijaci, a u školama kreće ljetni raspust.',
    holidays: 'nema državnih praznika',
    list: ['Oko 21. juna je ljetni solsticij, najduži dan u godini.', 'Većina škola završava nastavu sredinom mjeseca.', 'Pljuskovi s grmljavinom su česti popodne, pogotovo u brdima.'],
    rows: [['Zalijevanje', 'ujutro ili uvečer, ne u podne'], ['Trešnje i jagode', 'sezona je kratka, kupuj sedmično'], ['Zaštita od sunca', 'šešir i voda, naročito djeci']],
    tip: 'Za najduži dan idi na neko mjesto s pogledom na zapad. Svjetlo traje do skoro pola devet.' },
  { intro: 'Juli je najtopliji i najsuši mjesec u većem dijelu zemlje. Gradovi se prazne, a more, rijeke i planine pune. Zalijevanje bašte postaje svakodnevni posao.',
    holidays: 'nema državnih praznika',
    list: ['U Hercegovini dani preko 35 stepeni nisu rijetki.', 'U šumama je velika opasnost od požara, ne pali vatru napolju.', 'Poslije jakih pljuskova rijeke se zamute i narastu, pa kupanje odgodi.'],
    rows: [['Zalijevanje', 'svaki dan ili jednom dubinski, malč pomaže'], ['Paprike i paradajz', 'počinju rađati, beri redovno'], ['Voda u autu', 'ne ostavljaj djecu ni životinje u zatvorenom autu']] },
  { intro: 'August je kraj ljeta, ali ne i vrućine. Ljudi su na godišnjem, a u bašti počinje berba. Kraj mjeseca donosi prve hladnije noći u planinskim krajevima.',
    holidays: 'nema državnih praznika',
    list: ['Prva polovina mjeseca je najtoplija.', 'Pred kraj mjeseca kreću pripreme za školu: knjige, torbe, tenisice.', 'U nekim godinama padne prvi jači pljusak poslije sušnog ljeta.'],
    rows: [['Paprike za ajvar', 'beru se krajem mjeseca, najviše u septembru'], ['Zimnica', 'počinje s kiselim paprikama i krastavcima'], ['Dinje i lubenice', 'sada su najslađe i najjeftinije']] },
  { intro: 'Septembar je kod nas mjesec povratka: škola, posao i rutina. Vrijeme je često najljepše u godini, toplo po danu i svježe ujutro. Počinje berba i zimnica.',
    holidays: 'nema državnih praznika',
    list: ['Škola obično počinje 1. septembra, zavisno od kantona i entiteta.', 'Oko 23. septembra je jesenja ravnodnevica.', 'Berba grožđa i šljiva za pekmez.'],
    rows: [['Ajvar', 'pečenje paprika, mnogi to rade u dvorištu prvih sedmica'], ['Šljive i pekmez', 'kad se šljiva olabavi sa grane, vrijeme je'], ['Orezivanje ruža', 'ostavi za oktobar']],
    tip: 'Za ajvar računaj dan za pečenje i dan za mljevenje. Komšije dođu i pomognu, a ti im vratiš tegle.' },
  { intro: 'Oktobar je mjesec lišća i prvih hladnih jutara. Dani se brzo skraćuju, a poslije pomjeranja sata mrak pada oko pet. Magla se vraća u kotline.',
    holidays: 'nema državnih praznika',
    list: ['Posljednje nedjelje u oktobru sat se pomjera za jedan sat unazad.', 'Prvi mrazevi su mogući u planinskim mjestima.', 'Berba oraha i kestena.'],
    rows: [['Zimske gume', 'stavi ih prije prvog snijega, ne tek kad pokliza'], ['Peć i dimnjak', 'očisti prije sezone grijanja'], ['Cvijeće u saksijama', 'unesi u kuću prije prvih mrazeva']] },
  { intro: 'Novembar je sivi mjesec. Kiša, magla i rano veče. Ipak, mnogi ga vole zbog prvih toplih čorbi i pečenih kestena. Praznici su dva, i svaki važi samo u jednom entitetu.',
    holidays: '21. novembar (RS), 25. novembar (FBiH)',
    list: ['21. novembar je Dan Okvirnog sporazuma, praznik u RS.', '25. novembar je Dan državnosti, praznik u FBiH.', 'Prvi snijeg često padne krajem mjeseca na planinama.'],
    rows: [['Zimska oprema', 'gume, lopata, strugač za staklo'], ['Ruže', 'pokrij korijen granjem ili zemljom'], ['Grijanje', 'drva i ugalj naruči prije prvih jačih hladnoća']] },
  { intro: 'U decembru se rano smrkava, a snijeg je moguć već od prvih dana. Katolički Božić je 25. decembra, a pred kraj mjeseca skoro svi traže slobodan dan.',
    holidays: '25. decembar',
    list: ['25. decembar je katolički Božić.', 'Oko 21. decembra je zimski solsticij, najkraći dan u godini.', 'Pred Novu godinu radnje rade kraće ili su zatvorene.'],
    rows: [['Dimnjak i peć', 'pogledaj ih prije velikih hladnoća, ne usred njih'], ['Putovanja', 'gume, lanci i rezervni dan'], ['Računi', 'iskoristi mirne dane da sve to pregledaš']],
    tip: 'Najkraći dan je dobar povod da zamijeniš pregorjelu sijalicu u hodniku. Sunca ima svega osam sati.' },
]

const item = (i: number): Item => {
  const d = m[i]
  const s = [1, 15].map((n) => sun(new Date(Date.UTC(2026, i, n)), 43.856, 18.413))
  return {
    slug: slugs[i], icon: icons[i], name: names[i], cat: 'Mjeseci', month: i,
    desc: `${days[i]} dana, ${seasons[i]}`, intro: d.intro,
    facts: [['Dana', i === 1 ? '28 (29 u prestupnoj)' : String(days[i])], ['Godišnje doba', seasons[i]], ['Praznici', d.holidays], ['Sunce, 15.', `${hhmm(s[1].sunrise)} do ${hhmm(s[1].sunset)}`]],
    sections: [{ title: 'Šta je u ovom mjesecu', items: d.list }],
    blocks: [{ type: 'table', title: 'U bašti i oko kuće', head: ['Posao', 'Napomena'], rows: d.rows.map((r) => [...r]) }],
    tip: d.tip,
  }
}

const holidayRows: string[][] = [
  ['Nova godina', '1. i 2. januar', 'cijela zemlja'], ['Dan Republike Srpske', '9. januar', 'RS'], ['Dan nezavisnosti', '1. mart', 'FBiH'],
  ['Praznik rada', '1. i 2. maj', 'cijela zemlja'], ['Dan Okvirnog sporazuma', '21. novembar', 'RS'], ['Dan državnosti', '25. novembar', 'FBiH'],
]

const items: Item[] = [
  ...names.map((_, i) => item(i)),
  { slug: 'drzavni-praznici', icon: 'sunny', name: 'Državni praznici', cat: 'Praznici', desc: 'Neradni dani po entitetima',
    intro: 'U Bosni i Hercegovini praznike određuju entiteti i Brčko distrikt, pa se spisak malo razlikuje od mjesta do mjesta. Ovdje su oni koji imaju stalan datum.',
    facts: [['Za cijelu zemlju', 'Nova godina i Praznik rada'], ['Samo FBiH', '1. mart, 25. novembar'], ['Samo RS', '9. januar, 21. novembar']],
    blocks: [
      { type: 'table', title: 'Stalni datumi', head: ['Praznik', 'Datum', 'Važi za'], rows: holidayRows, note: 'Ako praznik padne u nedjelju, o slobodnom danu odlučuje zakon entiteta i kanton. Provjeri kod poslodavca.' },
      { type: 'text', title: 'Kako nastaje spisak', text: ['Praznici u FBiH, RS i Brčko distriktu uređeni su posebnim zakonima. Zato 1. mart u Sarajevu nije praznik u Banjoj Luci, a 9. januar u Banjoj Luci nije u Mostaru.', 'Škole, banke i javne ustanove imaju svoj raspored, pa se prije puta ili posla na rubnim danima isplati provjeriti.'] },
      { type: 'faq', title: 'Pitanja o praznicima', items: [
        ['Je li 1. maj dva dana?', 'Da, 1. i 2. maj su Praznik rada u cijeloj zemlji.'],
        ['Šta ako praznik padne u subotu?', 'To zavisi od entiteta i poslodavca. Neki daju drugi dan, neki ne.'],
      ] },
    ] },
  { slug: 'vjerski-praznici', icon: 'partly', name: 'Vjerski praznici', cat: 'Praznici', desc: 'Božić, Uskrs i bajrami',
    intro: 'Vjerski praznici se u zemlji slave po tri kalendara. Božić se slavi dva puta, a Uskrs često u dva termina, ponekad s razmakom od sedmicu i više. Bajrami se svake godine pomjeraju za desetak dana.',
    facts: [['Katolički Božić', '25. decembar'], ['Pravoslavni Božić', '7. januar'], ['Uskrs', 'pokretan, mart do maj'], ['Bajrami', 'pokretni, okvirno']],
    blocks: [
      { type: 'table', title: 'Pregled', head: ['Praznik', 'Kada'], rows: [['Božić (katolički)', '25. decembar'], ['Božić (pravoslavni)', '7. januar'], ['Uskrs (katolički)', 'prva nedjelja poslije punog mjeseca nakon 20. marta'], ['Uskrs (pravoslavni)', 'isto pravilo, po julijanskom kalendaru'], ['Ramazanski bajram', 'prvi dan ševala, okvirno'], ['Kurban-bajram', 'deseti dan zul-hidždžeta, okvirno']] },
      { type: 'text', title: 'Okvirni datumi bajrama', text: ['Datumi bajrama na ovoj stranici izračunati su po tabelarnom islamskom kalendaru. Zvanični datum određuje Rijaset Islamske zajednice prema viđenju mlađaka i može se razlikovati za jedan dan.', 'Zato uz bajram na kalendaru uvijek piše okvirno. Za tačan datum pitaj svoju džamiju ili pogledaj saopćenje Rijaseta.'] },
      { type: 'faq', title: 'Pitanja o datumima', items: [
        ['Zašto Uskrs nije uvijek isti dan?', 'Računa se prema punom mjesecu poslije proljetne ravnodnevice. Katolici računaju po gregorijanskom, a pravoslavni po julijanskom kalendaru, pa su često u različite dane.'],
        ['Koliko traje Ramazanski bajram?', 'Tri dana, a Kurban-bajram četiri. Na kalendaru označavamo prvi dan.'],
      ] },
    ] },
  { slug: 'mjesecne-mijene', icon: 'fog', name: 'Mjesečeve mijene', cat: 'Nebo', desc: 'Mlad i pun mjesec kroz godinu',
    intro: 'Mjesec obiđe Zemlju za oko 29 i po dana, pa se mlad i pun mjesec smjenjuju skoro svake dvije sedmice. Na svakom mjesecu u kalendaru naći ćeš datume za Sarajevo.',
    facts: [['Razmak od mladog do punog', 'oko 14 dana i 18 sati'], ['Mjesečeva godina', 'oko 354 dana'], ['Tačnost datuma', 'do jedan dan']],
    blocks: [
      { type: 'text', title: 'Kako računamo', text: ['Datume mijena računamo prosječnim formulama, bez finih ispravki. To obično pogodi dan, a ponekad promaši za jedan.', 'Za posmatranje neba, ribolov ili vjerske potrebe koristi tačnije izvore.'] },
      { type: 'faq', title: 'Pitanja o mjesecu', items: [
        ['Zašto nekad ima dva puna mjeseca u jednom mjesecu?', 'Ciklus traje kraće od kalendarskog mjeseca. Kad pun mjesec padne na početku, drugi stigne pred kraj.'],
        ['Vide li se mijene isto svuda u zemlji?', 'Da, razlika od Sarajeva do Trebinja je zanemariva.'],
      ] },
    ] },
]

const pages: NonNullable<ShellCover['pages']> = [
  { slug: 'o-kalendaru', title: 'O kalendaru', blocks: [
    { type: 'text', title: 'Kako je napravljen', text: [
      'Kalendar mjeseci računa se u pregledniku, svaki put kad otvoriš stranicu. Ništa se ne učitava sa strane, nema prijave i nema podataka koji se šalju.',
      'Današnji dan je označen okvirom. Praznici su obojeni i navedeni ispod tabele, a ispod toga su izlazak i zalazak sunca za Sarajevo i datumi mladog i punog mjeseca.',
    ] },
    { type: 'table', title: 'Kako računamo praznike', head: ['Vrsta', 'Način'], rows: [['Stalni praznici', 'unaprijed poznat datum'], ['Katolički i pravoslavni Uskrs', 'računa se iz godine, različitim kalendarima'], ['Bajrami', 'tabelarni islamski kalendar, okvirno'], ['Mjesečeve mijene', 'prosječne formule, do jedan dan razlike']] },
    { type: 'faq', title: 'Kratka pitanja', items: [
      ['Radi li kalendar za bilo koju godinu?', 'Prikazuje tekuću godinu prema satu na tvom uređaju.'],
      ['Zašto bajrami nisu tačni?', 'Zvanični datum se određuje viđenjem mlađaka. Mi računamo unaprijed, pa je razlika do jedan dan moguća.'],
    ] },
  ] },
  { slug: 'izlazak-i-zalazak-sunca', title: 'Izlazak i zalazak sunca', blocks: [
    { type: 'text', title: 'Za koji grad', text: [
      'Vremena izlaska i zalaska sunca računata su za Sarajevo, po jednačinama NOAA. Za Mostar, Tuzlu ili Banju Luku razlika je nekoliko minuta zbog geografske dužine.',
      'Zimsko i ljetno računanje vremena je uključeno: sat se pomjera posljednje nedjelje u martu i u oktobru.',
    ] },
    { type: 'table', title: 'Okvirno, 15. u mjesecu', head: ['Mjesec', 'Izlazak', 'Zalazak'], rows: names.map((n, i) => { const s = sun(new Date(Date.UTC(2026, i, 15)), 43.856, 18.413); return [n, hhmm(s.sunrise), hhmm(s.sunset)] }) },
    { type: 'faq', title: 'Pitanja o suncu', items: [
      ['Zašto se vremena razlikuju od moje aplikacije?', 'Mi računamo sa pravilom da je gornji rub sunca na horizontu. Druge aplikacije mogu drukčije, razlika je jedan do dva minuta.'],
      ['Koliko se razlikuje na planini?', 'Na višim položajima sunce se vidi ranije i duže, ako ne zaklanja brdo.'],
    ] },
  ] },
]

const home: Block[] = [
  { type: 'text', title: 'Kako koristiti kalendar', text: ['Izaberi mjesec i vidi ga u cijelosti: dane u sedmici, praznike, izlazak i zalazak sunca i mjesečeve mijene.', 'Praznici su podijeljeni po entitetima. Vjerski datumi pomjeraju se svake godine, pa su vjerski bajrami označeni kao okvirni.'] },
  { type: 'faq', title: 'Najčešća pitanja', items: [
    ['Koja je godina na kalendaru?', 'Tekuća, prema satu na tvom uređaju.'],
    ['Šta znači okvirno?', 'Datum je izračunat, a zvanično ga određuje vjerska zajednica i može se razlikovati za jedan dan.'],
  ] },
]

export const calendar: ShellCover = {
  id: 'calendar', path: 'kalendar', title: 'Kalendarko – kalendar za Bosnu i Hercegovinu', brand: 'Kalendarko', tagline: 'Kalendar s praznicima i suncem za cijelu godinu',
  shell: 'tool', mark: ['K', '#b3402a', '#fff'],
  cats: ['Mjeseci', 'Praznici', 'Nebo'], unit: ['stranica', 'stranice', 'stranica'],
  lead: { slug: 'januar', title: 'Kalendar za cijelu godinu', text: 'Mjeseci s praznicima, izlaskom i zalaskom sunca i mjesečevim mijenama za Sarajevo.', cta: 'Otvori kalendar' },
  section: 'Mjeseci i praznici', search: 'Traži mjesec ili praznik…',
  items, home, pages,
  catText: {
    Mjeseci: 'Dvanaest mjeseci tekuće godine. Na svakom je tabela s današnjim danom, praznici, sunce i mjesec.',
    Praznici: 'Praznici u zemlji zavise od entiteta i vjere. Ovdje su stalni datumi, a za pokretne piše kako se računaju.',
    Nebo: 'Mijene mjeseca i dužina dana, računato za Sarajevo.',
  },
  about: { title: 'O nama', text: [
    'Kalendarko je mala stranica s kalendarom za Bosnu i Hercegovinu. Pokazuje mjesece tekuće godine, praznike po entitetima i vjerama, sunce i mjesec.',
    'Napravili smo je jer smo stalno tražili isto: kada je Uskrs, je li ovaj petak radni dan i kad pada mrak. Svaki kalendar je imao ili reklame ili previše podataka.',
    'Sve računamo sami, u pregledniku. Uskrs i bajrami se računaju formulama, a izlazak i zalazak sunca po jednačinama koje se koriste u astronomiji. Za Sarajevo su tačni do minut, za druge gradove do par minuta.',
    'Stranicu uređujemo u slobodno vrijeme, pa nemamo broj telefona ni adresu. Ako nađeš grešku u datumu, pogledaj stranicu O kalendaru.',
  ] },
  footer: '© 2026 Kalendarko. Datumi su okvirni, a za vjerske praznike važi saopćenje vjerske zajednice.',
}
