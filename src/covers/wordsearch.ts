import type { Cover, Item } from '.'
import type { Block } from './types'
// @ts-ignore -- the server's type check reads this file without Vite's *.css types

type Note = { intro: string; blocks: Block[] }
const rows = (title: string, r: [string, string][]): Block => ({ type: 'facts', title, rows: r })
const steps = (title: string, items: [string, string][]): Block => ({ type: 'steps', title, items })
const text = (title: string, ...t: string[]): Block => ({ type: 'text', title, text: t })
const cards = (title: string, items: [string, string, string?][]): Block => ({ type: 'cards', title, items: items.map(([t, x, meta]) => ({ title: t, text: x, meta })) })
const table = (title: string, head: string[], r: string[][], note?: string): Block => ({ type: 'table', title, head, rows: r, note })
const quotes = (title: string, items: [string, string, string?][]): Block => ({ type: 'quotes', title, items })
const faq = (title: string, items: [string, string][]): Block => ({ type: 'faq', title, items })

const notes: Record<string, Note> = {
  'voce-1': {
    intro: 'Prva osmosmjerka koju smo stavili na stranicu i još uvijek ona s koje preporučujemo da se krene. Osam plodova koje svako zna iz bašte ili s pijace, bez skrivalica i bez čudnih riječi. Ako igrate s djetetom, pustite ga da prvo glasno pročita popis. Dodirnite prvo, pa zadnje slovo riječi.',
    blocks: [
      rows('Osam riječi i šta o njima znamo', [
        ['JABUKA', 'Najstrpljivije voće u podrumu. Zimske sorte, ako se beru rukom i slažu da se ne dodiruju, dočekaju mart. Stara bosanska petrovača, nasuprot tome, mora se pojesti odmah, čim stigne oko Petrovdana.'],
        ['KRUŠKA', 'Bere se malo prije pune zrelosti i dozrijeva u kući. Ako je čekate da omekša na grani, ose će biti brže od vas. Karamut i lubeničarka su imena koja ćete čuti od starijih.'],
        ['ŠLJIVA', 'Od požegače se kuha pekmez koji ne traži šećer. Traje to satima, u velikom kotlu, uz drvenu mješalicu i nekoga ko se ne da od vatre. Suhe šljive su nekad bile važan izvozni proizvod Bosne.'],
        ['TREŠNJA', 'Rana, kratka i slatka. Sezona u Hercegovini počne sedmicama prije nego u brdima centralne Bosne, pa pijaca u maju miriše na Stolac i Mostar prije nego na naše krošnje.'],
        ['VIŠNJA', 'Kisela rođaka trešnje. Sirovu je jedu samo hrabri, ali u soku i na piti nema zamjene. Koštice se vade ukosnicom, a majica poslije toga ide pravo u pranje.'],
        ['BRESKVA', 'Voli toplotu i ne voli kasni mraz. Kora s maljama je znak sorte, a ne mane. Zrelu prepoznate po mirisu kraj peteljke, ne po crvenoj boji.'],
        ['KAJSIJA', 'Cvjeta među prvima, zato neke godine nema nijedne. Kad rodi, džem od kajsija skuha se brzo i ostane narandžast ako se ne pretjera s vatrom.'],
        ['GROŽĐE', 'Kod nas najčešće s čardaka iznad avlije. Jedna loza uz južni zid davala je hlad cijelo ljeto i nekoliko kila grožđa u septembru.'],
      ]),
      text('Kako smo je složili', 'U ovoj mreži ima jedna sitna zamka: TREŠNJA i VIŠNJA dijele zadnja tri slova, pa oko lako stane na pogrešnoj. Kad nađete ŠNJ, pogledajte šta je ispred, prije nego dodirnete. Slično je sa Š i Ž: u brzini se čitaju kao S i Z, a ovdje su posebna slova i posebna polja.', 'Prosječno vrijeme koje nam javljaju čitaoci je između četiri i deset minuta. Sat iznad mreže broji od prvog dodira, ali ga ne morate gledati. Ova se rješava uz kafu, ne protiv nje.'),
    ],
  },
  'voce-2': {
    intro: 'Druga voćna mješa sočno s mirisnim: lubenica i dunja, limun i malina. Riječi su različitih dužina, od pet do osam slova, pa je dobro krenuti od najduže. Kad nju nađete, ostale se gube manje.',
    blocks: [
      cards('Od lubenice do banane', [
        ['LUBENICA', 'Dobra se poznaje po žutoj mrlji na mjestu gdje je ležala i po tupom zvuku kad je kucnete. Zelenkasto bijela mrlja znači da je ubrana rano.', '8 slova'],
        ['SMOKVA', 'Raste iz pukotina u hercegovačkom kršu kao da joj zemlja ne treba. Neke sorte rode dvaput: krupne rane plodove u junu i sitnije, slađe, pred jesen.', '6 slova'],
        ['MALINA', 'Traži hladnije noći, pa je ima po brdima istočne i srednje Bosne. Ne peri je dok je ne budeš jeo, jer upije vodu i raspadne se.', '6 slova'],
        ['JAGODA', 'Ona iz bašte je manja od uvozne i miriše iz drugog kraja sobe. Slama ispod plodova čuva ih od blata i puževa.', '6 slova'],
        ['NARANDŽA', 'Zimski gost. Pazite na DŽ: u mreži su to dva polja, D pa Ž, iako je u azbuci i abecedi jedno slovo.', '8 slova'],
        ['LIMUN', 'Uz čaj, preko salate i na ribi. Ako ga prije cijeđenja kotrljate dlanom po stolu, da više soka.', '5 slova'],
        ['DUNJA', 'Sirova je tvrda i trpka, kuhana postaje drugo voće. Stavlja se na ormar da miriše soba, i to je običaj koji se ne objašnjava.', '5 slova'],
        ['BANANA', 'Jedina s popisa koja ovdje ne raste. Ima tri ista slova A na svakom drugom mjestu, pa se u mreži otkrije po ritmu.', '6 slova'],
      ]),
      text('Mala napomena o smjerovima', 'Neko nam je pisao da je LIMUN tražio deset minuta, a bio mu je napisan od zadnjeg slova prema prvom. To je dozvoljeno i namjerno: svaka riječ može ići u bilo kojem od osam smjerova. Kad zapnete, umjesto prvog slova tražite zadnje.'),
    ],
  },
  'voce-3': {
    intro: 'Treća voćna nosi devet riječi i posvećena je zimnici. Voće je poznato, ali ih je jedno više i križaju se gušće, pa je označena kao teška. Uz svaku riječ napisali smo šta se od nje u našim kućama sprema za zimu.',
    blocks: [
      table('Šta ide u tegle i kada', ['Plod', 'Najčešće se sprema', 'Kada'], [
        ['KRUŠKA', 'kompot od polovica', 'august i septembar'], ['KAJSIJA', 'džem i sok', 'juli'], ['JAGODA', 'slatko od cijelih plodova', 'kraj maja i juni'],
        ['DUNJA', 'slatko i kitnikez', 'oktobar'], ['LIMUN', 'kriške u medu', 'zima, kad ga ima najviše'], ['JABUKA', 'sušeni kolutovi', 'septembar i oktobar'],
        ['SMOKVA', 'džem ili sušenje na suncu', 'august'], ['MALINA', 'gusti sok', 'juli'], ['ŠLJIVA', 'pekmez', 'septembar'],
      ]),
      steps('Slatko od jagoda, kako ga pravi naša tetka', [
        ['Jagode', 'Kilogram sitnih, tvrdih i suhih. Krupne i mekane ostavite za kolač.'],
        ['Šećer', 'Kilogram šećera i dvije čaše vode, kuhati dok sirup ne počne vući tanku nit.'],
        ['Spajanje', 'Jagode spustiti u vreli sirup, skinuti pjenu kašikom i kuhati na tihoj vatri petnaestak minuta, bez miješanja. Posudu samo protresite.'],
        ['Limun', 'Pred kraj sok od pola limuna, da boja ostane crvena i da se ne ušećeri.'],
        ['Tegle', 'Ohladiti pod vlažnom krpom, sipati u suhe tegle i držati u mraku. Služi se uz čašu hladne vode, kašičica po gostu.'],
      ]),
      text('Gdje ljudi najčešće zapnu', 'Devet riječi u sto polja znači da se slova dijele. Jedno K može pripadati i KRUŠKI i SMOKVI, a jedno A skoro svima. Kad precrtate riječ, polja ostanu obojena, ali to ne znači da su potrošena. Gledajte kroz boju.', 'JABUKA i JAGODA počinju istim slogom JA. Ako se pod prstom ukaže JA, provjerite treće slovo prije nego krenete dalje.'),
      quotes('Uz ovu nam pišu', [['Sanela G.', 'Riješila sam je dok se kompot hladio. Dunju sam tražila najduže, a stajala je na stolu ispred mene.', 'oktobar 2026.'], ['Zlatko M.', 'Deveta riječ uvijek pobjegne. Kod mene MALINA, svaki put.', 'august 2026.']]),
    ],
  },
  'voce-4': {
    intro: 'Šumski i divlji plodovi, za one koji jesen provode s korpom. Neke od ovih riječi djeca danas rjeđe čuju, pa je ovo dobra prilika za razgovor s nanom. Ima i kratkih, od četiri slova, koje se vole sakriti.',
    blocks: [
      cards('Šta raste uz stazu', [
        ['BOROVNICA', 'Niski grmić na visinama, najčešće na kiselom tlu ispod smrča. Ubrati kilogram znači dobro jutro posla. Prsti i usne ostanu plavi.'],
        ['KUPINA', 'Uz svaku ogradu i zapušten put. Crna nije uvijek i zrela: zrela se sama odvoji od peteljke. Trnje čeka neoprezne rukave.'],
        ['DRIJEN', 'Žuti cvjetići u rano proljeće, prije lista, a crveni duguljasti plodovi tek pred kraj ljeta. Drvo je toliko tvrdo da se od njega nekad pravio alat.'],
        ['ŠIPAK', 'Plod divlje ruže. Čaj od šipka i pekmez bogati su vitaminom C. Sjemenke i dlačice unutra treba dobro izvaditi ili procijediti, inače grebu.'],
        ['GLOG', 'Sitni crveni plodovi na trnovitom grmu. Brašnjavi su i blagi, više se suše za čaj nego jedu sa grane.'],
        ['OSKORUŠA', 'Rijetko i dugovječno stablo. Plod se jede tek kad omekša i posmeđi, do tada steže usta. Ko zna za neku oskorušu, obično ne govori gdje je.'],
        ['LJEŠNIK', 'Zelena kapica se povuče kad je zreo. Vjeverice to znaju ranije od ljudi, pa ne kasnite.'],
        ['ZOVA', 'Od cvjetova se u maju pravi sok, od crnih bobica kasnije pekmez. Sirove bobice i zeleni dijelovi nisu za jelo.'],
      ]),
      text('Pravilo starih berača', 'Ne beri ono što ne prepoznaješ sa sigurnim imenom, i ostavi nešto na grani za druge i za ptice. Uz cestu s mnogo saobraćaja ne beremo ništa.', 'Kod rješavanja: ZOVA i GLOG imaju po četiri slova i lako se slučajno pojave u pogrešnom redu. Precrtat će se samo ona koju smo sakrili ili ona s istim slovima na pravoj liniji.'),
      faq('Kratko o berbi', [['Kada se bere šipak?', 'Od kraja septembra, a mnogi čekaju prvi mraz jer tada omekša.'], ['Može li se borovnica zamrznuti?', 'Može, suha i neoprana, u jednom sloju, pa tek onda u kesu.']]),
    ],
  },
  'voce-5': {
    intro: 'Voće koje nam dolazi izdaleka, a zimi puni tezge. Nazivi su kratki i neobični, pa mreža ima drugačiji ritam: dosta slova O i N, malo naših kvačica. Dobra za one koje Č i Ć umore.',
    blocks: [
      table('Južno voće na jednom mjestu', ['Plod', 'Sezona kod nas', 'Kako znati da je dobar'], [
        ['MANDARINA', 'novembar do januar', 'kora se lako odvaja'], ['ANANAS', 'oko novogodišnjih praznika', 'miriše pri dnu'], ['KIVI', 'cijela zima', 'blago popušta pod prstom'],
        ['NAR', 'oktobar i novembar', 'težak za svoju veličinu'], ['GREJP', 'zima', 'glatka i napeta kora'], ['POMELO', 'zima', 'jak miris i kad nije otvoren'],
        ['MANGO', 'promjenjivo', 'mekan kraj peteljke, sladak miris'], ['AVOKADO', 'cijele godine', 'tamniji i malo mekši'],
      ]),
      steps('Kako se čisti nar bez prskanja', [
        ['Kruna', 'Odrežite vrh s krunicom tako da se vide bijele pregrade.'],
        ['Zarezi', 'Po pregradama plitko zarežite koru odozgo prema dnu, pet ili šest puta.'],
        ['Otvaranje', 'Povucite kriške rukama. Otvorit će se kao cvijet.'],
        ['U vodi', 'Zrnca odvajajte u zdjeli s vodom. Kožica ispliva, zrna potonu, a zid ostane čist.'],
      ]),
      text('Uz rješavanje', 'NAR ima samo tri slova, najmanje od svih riječi na stranici. Takve se ne traže prve. Precrtajte MANDARINA i AVOKADO, pa će se preostalim poljima oko brže kretati.', 'Ako nađete NAR unutar duže riječi, pogledajte da li je to baš onaj koji smo sakrili. Kad se slova poklope na ravnoj liniji, igra ga prizna gdje god stajao.', 'Kod djece koja tek čitaju ova mreža prolazi bolje nego što bi se reklo: MANGO, KIVI i NAR nemaju nijedno slovo s kvačicom, a sličice tih plodova znaju iz trgovine. Zamolite ih da prije igre kažu koje su probali.'),
    ],
  },
  'voce-6': {
    intro: 'Orašasti plodovi i ostalo što se grize uz dugu zimsku večer. Jedna riječ je duga osam slova, a jedna četiri, i obje se rado sakriju po dijagonali.',
    blocks: [
      rows('Iz zdjele na stolu', [
        ['ORAH', 'Stablo koje se sadi za unuke. Plod je zreo kad zelena ljuska pukne. Oljušteni orasi brzo užegnu, pa ih držite u hladnom.'],
        ['LJEŠNIK', 'Kratko popečen u rerni, pa protrljan krpom da spadne kožica. Tada miriše cijela kuhinja.'],
        ['BADEM', 'U Hercegovini cvjeta kad drugdje još puše hladno. Gorki bademi se ne jedu.'],
        ['KESTEN', 'Krajina ima poznate šume pitomog kestena, a u Cazinu i okolini znaju mu posvetiti i čitavu manifestaciju. Zarežite ga prije pečenja, inače puca.'],
        ['PISTAĆI', 'Zeleni i skupi. U mreži su prepoznatljivi po kombinaciji ST i slovu Ć na kraju riječi.'],
        ['KIKIRIKI', 'Strogo uzevši, mahunarka, raste pod zemljom. Tri slova K i četiri slova I čine ga lakim plijenom.'],
        ['GROŽĐICA', 'Suho grožđe. Prije kolača potopite u mlaku vodu ili čaj, da ne potonu na dno.'],
        ['HURMA', 'Uz iftar, sa čašom vode. Kupuje se u kutijama i nestaje prije nego što se sjetiš da si je kupio.'],
      ]),
      text('Mala bilješka o alergijama', 'Kad pravite kolač za goste, recite ima li u njemu oraha ili lješnika, i kad se ne vide. Jedna rečenica za stolom, a nekome znači mnogo.', 'Za one koji broje slova: u ovoj mreži tražite Ž i Đ jedno uz drugo. Takvog para nema nigdje osim u GROŽĐICI.'),
      quotes('Sa čitalačke klupe', [['Edina F.', 'Kikiriki sam našla za tri sekunde, badem za tri minute. Ne pitajte.', 'decembar 2026.'], ['Mustafa H.', 'Unuk mi čita slova, ja tražim. Tako ide brže i niko ne spava na kauču.', 'januar 2026.']]),
    ],
  },
  'voce-7': {
    intro: 'Ova nije o sortama nego o poslu oko voća: od kalema u rano proljeće do kompota u zimu. Riječi su kratke, ali međusobno slične, pa se treba strpiti.',
    blocks: [
      steps('Godina u voćnjaku kroz ovih osam riječi', [
        ['VOĆNJAK', 'Može biti pet stabala iza kuće. Važno je da imaju sunca i da se među njima može proći s korpom i ljestvama.'],
        ['KALEM', 'Grančica plemenite sorte spojena na divlju podlogu. Radi se pred kretanje sokova, oštrim nožem i čistim rukama. Spoj se veže i premaže voskom.'],
        ['CVIJET', 'April je mjesec nade i brige. Jedna noć ispod nule može odnijeti cijelu godinu.'],
        ['GRANA', 'Pod teretom ploda treba joj podupirač, rašlja od lijeske. Slomljena grana se reže glatko, da rana brže zaraste.'],
        ['ROD', 'Voćke često rode obilno svake druge godine. Ko to zna, ne ljuti se na praznu jabuku.'],
        ['BERBA', 'Po suhom danu, s peteljkom, bez trešnje grana. Udaren plod ide odmah na sto, zdrav u podrum.'],
        ['PEKMEZ', 'Šljive, vatra, kazan i cijeli dan. Gotov je kad kašika ostavi trag po dnu koji se ne zatvara.'],
        ['KOMPOT', 'Zimsko piće uz pitu. Voće u tegle, preliti vodom s malo šećera, pa kuhati na pari dvadesetak minuta.'],
      ]),
      text('Zašto su kratke riječi teže', 'ROD ima tri slova i može se sakriti u bilo kojem kutu. Nađite prvo VOĆNJAK: ima Ć i NJ, kombinaciju koju nijedna druga riječ u mreži nema. Zatim PEKMEZ, zbog Z na kraju. Ostalo dolazi samo.'),
      quotes('Ko kalemi, taj zna', [['Ramiz Đ.', 'Sin mi je stariju jabuku htio posjeći. Sad na njoj rode tri sorte.', 'mart 2026.'], ['Jelena S.', 'Pekmez kuhamo u dvorištu kod komšinice. Svako donese svoje šljive i svoju stolicu.', 'septembar 2026.']]),
    ],
  },

  'gradovi-bih-1': {
    intro: 'Osam gradova koje zna svaki osnovac. Dobra prva geografska: ko ne zna gdje je neki od njih, ispod ima po nekoliko redova o svakom. Imena su pisana bez razmaka, pa Banju Luku tražite kao jednu riječ.',
    blocks: [
      cards('Osam gradova, osam rijeka i priča', [
        ['SARAJEVO', 'Glavni grad na Miljacki. Na Baščaršiji sebilj, a iznad grada Žuta tabija s koje se gleda zalazak. Domaćin Zimskih olimpijskih igara 1984.', 'Miljacka'],
        ['BANJALUKA', 'Grad na Vrbasu s tvrđavom Kastel. U mreži ima devet slova i jedno je od rijetkih imena s J i K tako blizu.', 'Vrbas'],
        ['MOSTAR', 'Stari most je sagrađen 1566, srušen 1993. i obnovljen 2004. godine. Od 2005. je na popisu svjetske baštine.', 'Neretva'],
        ['TUZLA', 'So se ovdje vadi od davnina, i samo ime se veže za tursku riječ za so. Danas ima slana jezera u centru.', 'Jala'],
        ['ZENICA', 'Željezara je decenijama određivala ritam grada. Nizvodno čuva ulaz u klisuru stari Vranduk.', 'Bosna'],
        ['BIHAĆ', 'Grad na Uni, blizu Štrbačkog buka i nacionalnog parka. Zadnje slovo je Ć, ne Č, i to je česta greška u pisanju.', 'Una'],
        ['BRČKO', 'Posavski grad s posebnim statusom distrikta. Nekad važna luka na Savi za izvoz suhih šljiva.', 'Sava'],
        ['TRAVNIK', 'Vezirski grad, rodno mjesto Ive Andrića, koji mu je posvetio roman Travnička hronika.', 'Lašva'],
      ]),
      text('Savjet za ovu mrežu', 'Počnite od SARAJEVA i BANJALUKE. Dvije najduže riječi zauzimaju toliko polja da ostale dobiju jasne granice. TUZLA se nađe po Z, a BRČKO po Č, koje u ovoj osmosmjerci nema nigdje drugo među traženim riječima.'),
    ],
  },
  'gradovi-bih-2': {
    intro: 'Drugi krug po zemlji, od Semberije do Hercegovine i Livanjskog polja. Nazivi s G, J i Đ umiju izgledati kao slučajna slova, pa čitajte polako.',
    blocks: [
      table('Gdje su i po čemu ih pamtimo', ['Grad', 'Kraj', 'Znak raspoznavanja'], [
        ['BIJELJINA', 'Semberija', 'ravnica i povrće'], ['TREBINJE', 'istočna Hercegovina', 'platani i Trebišnjica'], ['PRIJEDOR', 'sjeverozapad', 'rijeka Sana, blizu Kozare'],
        ['DOBOJ', 'sjever', 'tvrđava Gradina i željeznički čvor'], ['GORAŽDE', 'istok', 'mostovi na Drini'], ['JAJCE', 'srednja Bosna', 'vodopad Plive usred grada'],
        ['LIVNO', 'jugozapad', 'livanjski sir'], ['VISOKO', 'centar', 'kožarski zanat i rijeka Bosna'],
      ]),
      text('Jajce, malo duže', 'U Jajcu se Pliva obrušava u Vrbas vodopadom koji se vidi s glavne ceste. Nešto uzvodno su Plivska jezera i mali drveni mlinovi na sitnim kanalima, među najfotografisanijim prizorima u zemlji. Grad pamti i drugo zasjedanje AVNOJ-a, u novembru 1943. godine.'),
      steps('Redoslijed koji nam se pokazao dobrim', [
        ['Imena s rijetkim slovom', 'GORAŽDE ima Ž, PRIJEDOR dva suglasnika na početku. Te upadaju u oči.'],
        ['Dugačke', 'BIJELJINA ima devet slova i JE pa LJ. Teško ju je promašiti kad se ukaže prvi slog.'],
        ['Kratke na kraju', 'JAJCE i DOBOJ se najčešće kriju po dijagonali.'],
      ]),
      quotes('Ko je odakle', [['Dženana K.', 'Mama je iz Livna pa sam nju zvala da gleda. Našla je samo Livno i vratila se ručku.', 'mart 2026.'], ['Boris T.', 'Svaki put tražim Doboj zadnji, a tamo sam rođen.', 'juni 2026.']]),
    ],
  },
  'gradovi-bih-3': {
    intro: 'Treća gradska je za one koji su prošli prve dvije bez muke. Mjesta su manja, a dva imena imaju Č i Ć. Pazite, u ovoj igri kvačica i crtica nisu ukras.',
    blocks: [
      rows('Manja mjesta, velike razlike', [
        ['KONJIC', 'Na Neretvi, sa starom kamenom ćuprijom. Konjičko drvorezbarstvo upisano je 2017. na UNESCO-ov popis nematerijalne baštine.'],
        ['CAZIN', 'U Krajini, među brežuljcima. U blizini je stari grad Ostrožac visoko nad Unom.'],
        ['ZVORNIK', 'Na Drini, s ostacima srednjovjekovne tvrđave na brdu iznad grada.'],
        ['TESLIĆ', 'Poznat po Banji Vrućici, kamo se dolazi na toplu vodu i mir.'],
        ['BUGOJNO', 'U gornjem toku Vrbasa, okruženo planinama. Polazna tačka za izlete prema Kupresu i Raduši.'],
        ['STOLAC', 'Na Bregavi. U blizini je Radimlja, nekropola stećaka, koji su kao baština upisani na UNESCO-ov popis 2016.'],
        ['GRADAČAC', 'Iznad grada stoji stara gradina s kulom Husein-kapetana Gradaščevića. Kraj je poznat i po šljivama.'],
        ['MAGLAJ', 'Stari grad i džamije u dolini rijeke Bosne. Ime kao da najavljuje jutra u dolini.'],
      ]),
      text('Zamke', 'GRADAČAC ima osam slova i tri puta slovo A. Ljudi ga često vide od kraja prema početku i ne prepoznaju. Tražite par ČA. KONJIC i ZVORNIK imaju NJ odnosno RN, pa se isplati pogledati svako N u mreži i osam polja oko njega.'),
    ],
  },
  'gradovi-bih-4': {
    intro: 'Hercegovačka. Od mora u Neumu do jezera oko Bileće i Jablanice. Puna je slova J i U, koja se lijepo nadovezuju jedno na drugo.',
    blocks: [
      cards('Jug u osam riječi', [
        ['NEUM', 'Jedini grad Bosne i Hercegovine na moru. Kratak naziv, ali tri samoglasnika od četiri slova.'],
        ['ČAPLJINA', 'U donjem toku Neretve. Nedaleko je Hutovo blato, močvara u koju ptice selice svraćaju na put.'],
        ['LJUBUŠKI', 'U blizini je vodopad Kravica na Trebižatu, ljeti pun kupača, u proljeće pun vode.'],
        ['POSUŠJE', 'Kraški kraj na zapadu, na putu prema Blidinju i njegovim pašnjacima.'],
        ['GACKO', 'Visoko polje, svježe noći i dobar kajmak o kojem svi iz Gacka govore.'],
        ['NEVESINJE', 'Prostrano polje ispod planina. Zime su ovdje oštre iako je Hercegovina.'],
        ['BILEĆA', 'Uz veliko akumulacijsko jezero na Trebišnjici.'],
        ['JABLANICA', 'Jezero na Neretvi i mnogi stajališni restorani uz cestu koji peku jagnjetinu na ražnju.'],
      ]),
      text('Uz mrežu', 'LJUBUŠKI počinje sa LJ, i to su dva polja. Ako tražite samo J, nećete pogriješiti, ali krenite od U jer ih ima dva u istoj riječi. NEUM se zna sakriti unutar slučajnih slova, pa ga ne tražite po sluhu nego po redovima.'),
      quotes('Putnici pišu', [['Amina Š.', 'Ovu rješavamo u autu na putu za Neum, dok muž vozi. Signal nestane, stranica ostane.', 'juli 2026.'], ['Goran V.', 'Nevesinje sam našao unazad i tri puta provjerio da ne varam.', 'april 2026.']]),
    ],
  },
  'gradovi-bih-5': {
    intro: 'Krajina, Posavina i dio sjevera. Kratko KLJUČ i BUŽIM uz duže GRADIŠKA i SREBRENIK. Mreža je ispunjena do ruba, pa ne preskačite krajnje redove.',
    blocks: [
      table('Osam mjesta i njihove vode', ['Mjesto', 'Uz šta leži', 'Za upamtiti'], [
        ['KLJUČ', 'Sana', 'stari grad na stijeni'], ['BUŽIM', 'Krajina', 'ostaci stare tvrđave'], ['DRVAR', 'Unac', 'šume i hladna voda'], ['GRADIŠKA', 'Sava', 'prelaz preko rijeke'],
        ['DERVENTA', 'Ukrina', 'mirna posavska varoš'], ['MODRIČA', 'Bosna', 'blizu ušća u Savu'], ['ORAŠJE', 'Sava', 'ravnica i vrbe'], ['SREBRENIK', 'sjeveroistok', 'tvrđava na strmoj stijeni'],
      ]),
      text('Zašto je tvrđava u Srebreniku posebna', 'Stoji na uskoj stijeni s provalijom sa tri strane, a do nje vodi drveni most. Spada među najstarije sačuvane utvrde u Bosni i vrijedi penjanja, makar samo zbog pogleda na Majevicu. Ponesite cipele koje ne klize.'),
      steps('Kad ne ide', [
        ['Pogledajte uglove', 'Duge riječi često počinju u uglu i idu dijagonalno.'],
        ['Potražite Č i Ž', 'KLJUČ i BUŽIM imaju po jedno rijetko slovo.'],
        ['Okrenite smjer', 'Čitajte red zdesna nalijevo. Mnoge riječi tada same iskoče.'],
      ]),
      quotes('Iz Krajine i okoline', [['Almir B.', 'Bužim u osmosmjerki, prvi put u životu. Snimio sam ekran i poslao raji.', 'maj 2026.'], ['Tanja R.', 'Gradiška mi je bila najlakša jer živim tamo, a Ključ najteži.', 'februar 2026.']]),
    ],
  },
  'gradovi-bih-6': {
    intro: 'Istočna i sjeveroistočna Bosna. Imena s OL, AD i ICE na kraju vole se ukrstiti. Najduže su VLASENICA i VIŠEGRAD, od njih krenite.',
    blocks: [
      rows('Od Drine do Spreče', [
        ['VIŠEGRAD', 'Most Mehmed-paše Sokolovića, građen u 16. stoljeću, od 2007. je na popisu svjetske baštine. O njemu je Andrić napisao roman Na Drini ćuprija.'],
        ['FOČA', 'Na ušću Ćehotine u Drinu. Odatle se kreće na splavarenje Tarom.'],
        ['ROGATICA', 'Na padinama ispod Romanije, među pašnjacima i šumama.'],
        ['VLASENICA', 'Brdski gradić u istočnoj Bosni, sa svježim ljetima.'],
        ['OLOVO', 'Poznato po toploj vodi i banji u dolini. Ime čuva uspomenu na staro rudarenje.'],
        ['KLADANJ', 'Šume Konjuha i izvor koji zovu Muška voda, o kojem se pričaju priče.'],
        ['ŽIVINICE', 'Kraj Tuzle, ovdje je i tuzlanski aerodrom.'],
        ['LUKAVAC', 'Industrijski grad uz jezero Modrac, omiljeno među ribolovcima.'],
      ]),
      text('O ovoj mreži', 'FOČA ima samo četiri slova, ali nosi Č, koje je lako uočiti. KLADANJ i LUKAVAC imaju po dva slova A ili K i često ih vidimo kao obične nizove. Ako ih ne nalazite, čitajte mrežu kao novine, red po red, pa zatim kolone.'),
      faq('Uz istočnu Bosnu', [['Zašto su imena bez razmaka?', 'Mreža nema mjesta za razmak. Sva imena s dvije riječi pisali bismo spojeno.'], ['Da li je bitno koji smjer?', 'Nije. Dovoljno je dodirnuti prvo i zadnje slovo, ili zadnje pa prvo.']]),
    ],
  },
  'gradovi-bih-7': {
    intro: 'Srednja Bosna i Rama. Manja mjesta s dugim zanatskim pamćenjem: rudari, kovači, banje. Teža je od ostalih jer se imena slično završavaju.',
    blocks: [
      steps('Obilazak po redu, kao da se vozite', [
        ['KAKANJ', 'Rudnik uglja i cementara uz rijeku Bosnu, grad navikao na smjene.'],
        ['VAREŠ', 'Stari rudarski grad. U planinama iznad njega su ostaci Bobovca, kraljevskog grada srednjovjekovne Bosne.'],
        ['KISELJAK', 'Ime dolazi od kisele, mineralne vode po kojoj je kraj poznat.'],
        ['FOJNICA', 'Franjevački samostan čuva Ahdnamu sultana Mehmeda II iz 1463. Tu je i banjsko lječilište.'],
        ['KREŠEVO', 'Mjesto kovača. Zvuk čekića nekad je bio dio svakog jutra.'],
        ['VITEZ', 'U dolini Lašve, na putu između Zenice i Travnika.'],
        ['BUSOVAČA', 'Mala varoš u istoj dolini, među brdima prekrivenim voćnjacima.'],
        ['PROZOR', 'Uz Ramsko jezero, koje izgleda kao da ga je neko razlio među zelene brežuljke.'],
      ]),
      text('Gdje pazite', 'VITEZ i PROZOR imaju Z, KREŠEVO i VAREŠ dijele REŠ i ŠE. Nemojte precrtavati prije nego provjerite cijelu riječ. Ako vam igra ne prizna par dodira, niste dodirnuli kraj baš te riječi nego susjedno polje.'),
    ],
  },

  'zivotinje-1': {
    intro: 'Šumska družina, od medvjeda do ježa. Kratke riječi VUK, ZEC i JEŽ nose po tri slova i znaju biti tvrdoglavije od dugih. Djeca ovu najviše vole.',
    blocks: [
      cards('Ko živi u našoj šumi', [
        ['MEDVJED', 'Najveća zvijer naših planina. Zimu uglavnom prespava, a u jesen jede žir, bukvicu i šumsko voće da nakupi zalihe.', 'sedam slova'],
        ['LISICA', 'Snalazi se i uz sela i uz gradove. Glavni plijen su joj miševi i voluharice, pa nije samo štetočina.', 'šest slova'],
        ['JELEN', 'Mužjak svake godine odbacuje rogove i izraste nove. Na jesen se čuje rika.', 'pet slova'],
        ['VEVERICA', 'Zakopava zalihe i dio zaboravi. Tako iz zaboravljenog lješnika nikne nova lijeska.', 'osam slova'],
        ['SRNA', 'Sitnija od jelena, plaha i brza. Lane s pjegama nađeno u travi ne treba dirati, majka je blizu.', 'četiri slova'],
        ['ZEC', 'Ne kopa rupu kao kunić. Spašava se brzinom i naglim skretanjem.', 'tri slova'],
        ['VUK', 'Živi u čoporu i pređe velike razdaljine za jednu noć. Čovjeka u pravilu izbjegava.', 'tri slova'],
        ['JEŽ', 'Noćni šetač kroz baštu, jede puževe i bube. Mlijeko mu ne davati, smeta mu.', 'tri slova'],
      ]),
      text('Kako s djetetom', 'Neka dijete prvo nacrta jednu od životinja, pa je onda traži. Kod nas to produži igru za pola sata, a to je u kišno popodne dobitak. Kad nađe JEŽA, podsjetite da je Ž drugo slovo od Z, i to je najbolja lekcija o kvačicama koju znamo.'),
    ],
  },
  'zivotinje-2': {
    intro: 'Rjeđi stanovnici: oni koje većina nije vidjela uživo. Borsuk je drugo ime za jazavca, a puh je onaj sivi spavalica s velikim očima.',
    blocks: [
      table('Gdje se kreću i kada', ['Životinja', 'Stanište', 'Najaktivnija'], [
        ['ORAO', 'litice i planinski pašnjaci', 'danju'], ['SOKO', 'stijene i otvoren prostor', 'danju'], ['DABAR', 'mirne rijeke s vrbama', 'u sumrak i noću'], ['VIDRA', 'čiste vode', 'noću'],
        ['BORSUK', 'šuma i rub polja', 'noću'], ['DIVOKOZA', 'strmi krš', 'danju'], ['RIS', 'velike mirne šume', 'u sumrak'], ['PUH', 'bukove šume, tavani', 'noću'],
      ]),
      rows('Po jedna zanimljivost', [
        ['ORAO', 'Gnijezdo na istoj litici koristi godinama i svake ga godine dograđuje.'], ['SOKO', 'Sivi soko u obrušavanju je najbrža životinja na svijetu, preko 300 kilometara na sat.'],
        ['DABAR', 'Zubi mu rastu cijeli život, pa mora glodati drvo da ih troši.'], ['VIDRA', 'Znak da je voda dobra: gdje nema ribe i čistoće, nema ni nje.'],
        ['BORSUK', 'Jazbine imaju više ulaza i koriste ih generacije.'], ['DIVOKOZA', 'Papci s mekanom sredinom drže je na stijeni na kojoj mi ne bismo stajali.'],
        ['RIS', 'Ima čuperke dlake na ušima i vrlo rijetko se viđa.'], ['PUH', 'Zimski san može trajati više od pola godine.'],
      ]),
      text('Savjet za traženje', 'ORAO i SOKO imaju po dva slova O, a RIS i PUH tri slova ukupno. Počnite od DIVOKOZE, najduže: osam slova u ravnoj liniji teško je ne vidjeti kad oko uhvati KOZA na kraju.'),
    ],
  },
  'zivotinje-3': {
    intro: 'Domaće dvorište. Riječi su poznate, ali gusto složene: mnogo slova K i A, pa se oko lako vara. Zato je ova označena kao teška.',
    blocks: [
      steps('Jutro u avliji, redom kojim se hrane', [
        ['PATKA', 'Prva viče. Treba joj voda dovoljno duboka da opere kljun i oči, makar korito.'], ['GUSKA', 'Čuva dvorište bolje od psa i pamti ko joj se zamjerio.'],
        ['ĆURKA', 'Traži prostor i suho sklonište. Mladi su joj osjetljivi na vlagu.'], ['KRAVA', 'Muze se dvaput dnevno, u isto vrijeme. Ne voli promjene.'],
        ['OVCA', 'Ide gdje i ostale. Šiša se u kasno proljeće.'], ['KOZA', 'Popne se na sve, pa i na auto. Brsti grm prije trave.'],
        ['KONJ', 'Spava i stojeći. Kopita traže čišćenje i potkivača.'], ['MAGARAC', 'Nije tvrdoglav nego oprezan: stane kad nije siguran u put.'],
      ]),
      text('Na popisu su KONJ i KOZA', 'Počinju s KO, a KONJ se završava na NJ, koje ima dva polja. Kad nađete KO, ne dodirujte odmah: pogledajte treće slovo. Isto vrijedi za KRAVA i PATKA, koje se obje završavaju na VA odnosno KA.'),
      quotes('Uz ovu nam pišu', [['Hamza Č.', 'Magaraca sam našao odmah, patku tražio dvadeset minuta. Poslije mi je rekla žena.', 'februar 2026.'], ['Ljilja N.', 'Nana je sve znala po imenima, pa je dodala da fali mačka.', 'august 2026.']]),
    ],
  },
  'zivotinje-4': {
    intro: 'Ptice koje viđamo s prozora. Ova je lijepa za rano jutro, dok vani još cvrkuće. Jedna riječ ima devet slova i provlači se preko cijele mreže.',
    blocks: [
      cards('Ko leti iznad krovova', [
        ['RODA', 'Vraća se u rano proljeće na isto gnijezdo, na stubu ili dimnjaku.'], ['LASTAVICA', 'Gnijezdo lijepi od blata pod strehom. Zimuje u Africi.'],
        ['SJENICA', 'Zimi rado dolazi na hranilicu. Voli suncokret, ne hljeb.'], ['VRABAC', 'Uvijek u društvu i uvijek uz ljude.'],
        ['SOVA', 'Lovi nečujno zahvaljujući mekom perju. Glavu okreće gotovo unazad.'], ['DJETLIĆ', 'Bubnja po deblu i za hranu i da javi ko tu stanuje.'],
        ['KUKAVICA', 'Jaje polaže u tuđe gnijezdo. Njen glas se broji kao znak da je proljeće stiglo.'], ['ČVORAK', 'Imitira glasove, pa i zvonjavu. U jesen leti u jatima koja mijenjaju oblik.'],
      ]),
      text('Hranilica, ako je postavljate', 'Zimi stavljajte neslane sjemenke, na mjesto do kojeg mačka ne doskoči, i ne prestajte usred mraza, jer su se ptice već navikle. U proljeće prestanite postepeno. Posudu s vodom mijenjajte, a zimi provjerite da se nije zaledila.'),
      steps('Za rješavanje', [['LASTAVICA', 'Krenite od nje, najduža je.'], ['DJETLIĆ', 'Traži se po Ć na kraju i DJ na početku.'], ['SOVA i RODA', 'Kratke, obično se pokažu posljednje.']]),
    ],
  },
  'zivotinje-5': {
    intro: 'Rijeke i bare: ribe, žaba i rak. Dobra za ribolovce, koji će pola riječi naći prije nego pročitaju popis.',
    blocks: [
      table('Ko gdje pliva', ['Stanovnik', 'Voda', 'Po čemu se zna'], [
        ['PASTRMKA', 'hladne brze rijeke', 'crvene tačke'], ['ŠARAN', 'mirne i tople vode', 'brkovi uz usta'], ['SOM', 'duboke rijeke', 'velika glava i dugi brkovi'], ['ŠTUKA', 'bare i spore rijeke', 'duga njuška i oštri zubi'],
        ['LIPLJEN', 'čiste planinske rijeke', 'visoko leđno peraje'], ['ŽABA', 'bare i potoci', 'večernji koncert'], ['RAK', 'čisti potoci', 'hoda i unazad'], ['MLADICA', 'Una, Drina i druge čiste rijeke', 'najveća među pastrmkama'],
      ]),
      text('Mladica, riječna kraljica', 'Kod nas je zovu i glavatica u rođačkom smislu, ali nisu isto: glavatica je pastrmka Neretve. Mladica živi u hladnim brzim rijekama, može narasti preko metra i sporo se obnavlja, pa je zaštićuju lovostajem. Ko ide na vodu, neka provjeri pravila ribolovačkog društva prije nego zabaci.'),
      steps('Tihi način rješavanja', [['Š prije svega', 'ŠARAN i ŠTUKA imaju Š na početku. Nađite sva Š i pogledajte okolo.'], ['Tri slova', 'SOM i RAK ostavite za kraj.'], ['Unazad', 'PASTRMKA se često pojavi od kraja prema početku, pa potražite AKM.']]),
      quotes('Sa obale', [['Faruk Z.', 'Lipljena sam ulovio jednom i pustio ga. Ovdje sam ga bar zadržao.', 'juni 2026.'], ['Ivana D.', 'Sin je rekao da rak nije riba. U pravu je, i ne fali nam ništa.', 'juli 2026.']]),
    ],
  },
  'zivotinje-6': {
    intro: 'Sitni svijet: pčele, mravi, leptiri. Ima ih svuda, samo treba sjesti na travu i pričekati. Riječi su kratke i ima ih mnogo na istom prostoru.',
    blocks: [
      rows('Mali, a zaposleni', [
        ['PČELA', 'Radilica ljeti živi svega nekoliko sedmica i za to vrijeme napravi tek kašičicu meda, ako i toliko.'], ['BUMBAR', 'Leti i po hladnijem vremenu kad pčele sjede u košnici, pa oprašuje voćke kad nema drugih.'],
        ['MRAV', 'Nosi teret mnogostruko teži od sebe. Trag mirisa vodi ostale do mrvice na stolu.'], ['LEPTIR', 'Prije nego poleti bio je gusjenica i čahura.'],
        ['SKAKAVAC', 'Pjeva trljajući noge o krila. Toplije večeri znače brži ritam.'], ['SVITAC', 'Svijetli da bi našao par. Sve ih je manje gdje ima jake ulične rasvjete.'],
        ['PAUK', 'Nije kukac: ima osam nogu. Mreža mu je lakša i jača nego što izgleda.'], ['PUŽ', 'Kućicu nosi sa sobom i izlazi poslije kiše.'],
      ]),
      text('Kad djeca pitaju smiju li dirati', 'Gledati da, hvatati u teglu nakratko i s rupicama na poklopcu, pa pustiti gdje su nađeni. Pčelu i bumbara ne dirati. Puža prenijeti sa staze u travu je mala usluga koju djeca pamte.'),
      faq('Sitna pitanja', [['Zašto Ž u PUŽ?', 'Jer bez kvačice dobijete PUZ. U mreži su Z i Ž dva različita slova.'], ['Ima li svitaca u gradu?', 'Ima ih po zapuštenim baštama i uz potoke, gdje je noću mrak.']]),
    ],
  },
  'zivotinje-7': {
    intro: 'Mladunčad. Ova je za najmlađe i za bake koje znaju sve nazive. Pokušajte uz svaku riječ reći kako se zove majka, to je mala igra uz igru.',
    blocks: [
      table('Mladunče i majka', ['Mladunče', 'Majka', 'Kako se oglašava'], [
        ['TELE', 'krava', 'muče'], ['JAGNJE', 'ovca', 'bleji'], ['JARE', 'koza', 'mekeće'], ['PILE', 'kokoš', 'pijuče'],
        ['ŽDRIJEBE', 'kobila', 'rže'], ['MAČE', 'mačka', 'mijauče'], ['ŠTENE', 'kuja', 'cvili'], ['LANE', 'srna', 'tiho pišti'],
      ]),
      cards('Šta im treba u prvim danima', [
        ['TELE', 'Prvo majčino mlijeko, gušće i žuće od običnog, daje mu otpornost.'], ['JAGNJE', 'Ustaje već prvog sata i traži majku po glasu.'],
        ['JARE', 'Penje se čim prohoda. Kamen u dvorištu mu je igralište.'], ['PILE', 'Toplota prije svega, lampa iznad kutije dok ne dobije perje.'],
        ['ŽDRIJEBE', 'Staje na noge za sat do dva i od prvog dana prati kobilu.'], ['MAČE', 'Rađa se zatvorenih očiju i otvara ih poslije sedmice i nešto.'],
        ['ŠTENE', 'Spava veći dio dana. Ne odvajati od majke prije osam sedmica.'], ['LANE', 'Leži mirno u travi. Ako ga vidite, odmaknite se i ne dirajte.'],
      ]),
      text('Uz mrežu', 'ŽDRIJEBE ima osam slova i Ž na početku, pa je najlakše. LANE i PILE imaju po četiri slova i L, i tu se treba zaustaviti i provjeriti prvo slovo.'),
    ],
  },
}

const home: Block[] = [
  steps('Kako se igra na ekranu', [
    ['Izaberite osmosmjerku', 'S popisa gore ili kroz teme. Prva u svakoj temi je lakša.'],
    ['Pročitajte popis riječi', 'Pročitajte ga dvaput. Oko kasnije prepozna ono što je jezik već izgovorio.'],
    ['Dodirnite prvo slovo', 'Polje se uokviri. Ako ste pogriješili, dodirnite ga ponovo.'],
    ['Dodirnite zadnje slovo', 'Ako su na ravnoj liniji i čine riječ s popisa, cijela riječ se oboji i precrta.'],
    ['Na računaru', 'Strelicama se krećete po mreži, Enter ili razmak biraju slovo, a Escape poništava izbor.'],
  ]),
  text('Teme koje imamo', 'Voće je počelo prvo, jer se tako uči čitati i ne može se pogriješiti: svako zna šta je kruška. Uz sorte smo dodali šumske plodove, južno voće s pijace i poslove oko voćnjaka.', 'Gradovi BiH su za one koji vole kartu. Sedam mreža vodi od Neuma do Orašja i od Bihaća do Višegrada, a uz svaku piše po nešto o mjestu. Životinje idu od dvorišta do visokih stijena, pa do bare i livade.'),
  table('Koliko će vam trebati', ['Težina', 'Šta je drugačije', 'Obično traje'], [
    ['Lako', 'prva mreža u temi, poznate riječi', '4 do 8 minuta'], ['Srednje', 'više dijeljenih slova', '8 do 12 minuta'], ['Teško', 'slične riječi i gusto ukrštanje', '10 do 20 minuta'],
  ], 'Procjene po onome što nam javljaju čitaoci. Sat na ekranu je tu samo za vaš lični rekord.'),
  text('Otkud osmosmjerke', 'Zagonetka u kojoj se riječi traže u mreži slova vezuje se za Normana E. Gibata, koji ju je objavio 1. marta 1968. u listu Selenby Digest u gradu Norman, u Oklahomi. Učiteljima se svidjela, počeli su je umnožavati za časove i tako je krenula dalje.', 'Ima i starijih tragova: španski sastavljač zagonetki Pedro Ocón de Oro objavljivao je, kako se navodi, slične „supe od slova“ i ranije. Kod nas je ime osmosmjerka došlo od osam smjerova u kojima riječ može ići, i teško je smisliti tačnije.'),
  cards('Pet navika dobrih rješavača', [
    ['Red po red', 'Ne skačite po mreži. Jedan prolaz odozgo nadolje za prvo slovo jedne riječi.'],
    ['Rijetka slova', 'Ž, Š, Č, Ć, Đ i Z upadaju u oči. Krenite od riječi koje ih imaju.'],
    ['Dupla slova', 'Dva ista slova jedno uz drugo nađu se brže nego dva različita.'],
    ['Dijagonale na kraju', 'Kad ostanu dvije riječi, gotovo uvijek su ukoso.'],
    ['Odmor', 'Pogledajte kroz prozor minutu. Kad se vratite, riječ stoji na sredini kao da je tu cijelo vrijeme.'],
  ]),
  quotes('Iz pisama čitalaca', [
    ['Nura H.', 'Rješavam ih u čekaonici kod zubara. Više nisam sigurna da li me nervira bušilica ili ona jedna riječ koja fali.', 'Sarajevo, januar 2026.'],
    ['Dino K.', 'Sa djedom igram gradove. On zna gdje su, ja ih brže vidim.', 'Bugojno, mart 2026.'],
    ['Lana M.', 'Učiteljica sam u nižim razredima. Životinje prikažem na tabli, djeca se javljaju redom.', 'Tuzla, maj 2026.'],
    ['Rasim O.', 'Fali mi tema o alatima. Ako je napravite, obećavam da ću je riješiti dvaput.', 'Maglaj, septembar 2026.'],
  ]),
  faq('Pitaju nas', [
    ['Mogu li odštampati osmosmjerku?', 'Možete. Dugme „Isprintaj“ ispod mreže daje list za papir i olovku. Vlastitu mrežu složite na stranici Napravi svoju.'],
    ['Pamti li se dokle sam došao?', 'Pronađene riječi ne. Kad zatvorite ili osvježite stranicu, mreža je opet prazna, ali ista. Pamte se samo vaša najbolja vremena, i to na vašem uređaju.'],
    ['Zašto su riječi svaki put na istom mjestu?', 'Tako možete nastaviti razgovor s nekim ko rješava istu i reći mu da pogleda gornji desni ugao.'],
    ['Hoće li biti novih tema?', 'Volimo dodati više mreža u postojeće tri nego otvarati teme koje ne možemo puniti.'],
  ]),
]

const pages: { slug: string; title: string; blocks: Block[] }[] = [
  { slug: 'dnevna', title: 'Osmosmjerka dana', blocks: [
    text('Jedna za danas', 'Svaki dan stavljamo jednu osmosmjerku naprijed, istu za sve. Sutra dolazi druga, a ako danas riješiš barem jednu, tvoj niz dana raste.', 'Niz i najbolja vremena pamte se samo na tvom uređaju. Nema naloga ni prijave, i niko drugi ih ne vidi.'),
  ] },
  { slug: 'teme', title: 'Teme', blocks: [
    text('Kako biramo teme', 'Riječi uzimamo iz svakodnevnog života: s pijace, sa karte Bosne i Hercegovine i iz dvorišta. Svaka tema ima više mreža, od kojih su prve lakše, a zadnje gušće ukrštene.'),
  ] },
  { slug: 'napravi', title: 'Napravi svoju osmosmjerku', blocks: [
    steps('Kako do dobre mreže', [
      ['Jedna tema', 'Riječi koje nešto veže, kao imena iz porodice ili stvari iz učionice, zabavnije su od nasumičnih.'],
      ['Različite dužine', 'Dvije duže i nekoliko kratkih riječi daju mrežu koja nije ni prelaka ni preteška.'],
      ['Bez razmaka', 'Dvije riječi napiši spojeno ili svaku za sebe.'],
      ['Isprintaj', 'Dugme „Isprintaj“ ispod mreže daje čist list za papir i olovku.'],
    ]),
  ] },
  { slug: 'statistika', title: 'Moji rezultati', blocks: [
    text('Šta se broji', 'Vrijeme počinje od prvog dodira mreže i staje kad nađeš zadnju riječ. Za svaku osmosmjerku čuvamo samo najbolje vrijeme. Dugme za brisanje uklanja sve s ovog uređaja.'),
  ] },
  { slug: 'kako-rjesavati', title: 'Kako rješavati brže', blocks: [
    text('Prvo o strpljenju', 'Osmosmjerka nije takmičenje, i niko ne gleda preko ramena. Ipak, ako volite da ide brže, ima nekoliko navika koje smo skupili od sebe i od onih koji nam pišu. Ne morate ih sve primijeniti. Dovoljna je jedna.'),
    steps('Postupak za mrežu od deset redova', [
      ['Popis po dužini', 'U glavi poredajte riječi od najduže. Duge imaju manje mjesta gdje mogu stati.'],
      ['Jedno slovo, jedan prolaz', 'Uzmite prvo slovo riječi i pređite cijelu mrežu. Kod svakog nađenog pogledajte osam susjeda.'],
      ['Drugo slovo potvrđuje smjer', 'Kad nađete susjeda koji odgovara, smjer je zadan. Nema skretanja, pratite pravu liniju.'],
      ['Provjerite ima li mjesta', 'Ako do ruba mreže ostaje manje polja nego slova u riječi, ta linija nije moguća.'],
      ['Zadnje slovo', 'Ako zapne, krenite od kraja riječi. Unazad napisane riječi tako se nađu odmah.'],
    ]),
    table('Smjerovi i koliko ih lako vidimo', ['Smjer', 'Kako se čita', 'Iskustvo'], [
      ['Udesno', 'kao obična rečenica', 'najlakše'], ['Nadolje', 'od vrha prema dnu', 'lako'], ['Ulijevo', 'unazad', 'srednje'], ['Nagore', 'od dna prema vrhu', 'srednje'],
      ['Dolje desno', 'ukoso', 'srednje'], ['Gore desno', 'ukoso', 'teže'], ['Dolje lijevo', 'ukoso i unazad', 'teže'], ['Gore lijevo', 'ukoso i unazad', 'najteže'],
    ]),
    faq('Kad baš ne ide', [['Ima li rješenja?', 'Nemamo dugme za rješenje. Ostavite, popijte kafu i vratite se.'], ['Da li je sve sigurno u mreži?', 'Jeste. Svaka mreža se provjerava tako da su sve riječi s popisa unutra.'], ['Šta ako nađem riječ dvaput?', 'Dovoljna je jedna. Slučajna kopija kratke riječi se priznaje.']]),
    text('I jedan savjet o ekranu', 'Ako su vam slova sitna, okrenite telefon uspravno i uvećajte prikaz u pregledniku. Na tabletu mreža staje ugodno uz popis, pa se oči manje šetaju gore dolje.', 'Uveče smanjite svjetlinu. Osmosmjerka traži da dugo gledate u isti kvadrat, a blještavo bijela pozadina to brzo naplati suzenjem očiju.'),
  ] },
  { slug: 'za-ucitelje-i-roditelje', title: 'Za učitelje i roditelje', blocks: [
    text('Zašto na času', 'Osmosmjerka tjera dijete da slovo po slovo prati riječ i da razlikuje Č od Ć, Ž od Z. Radi i kao smirivanje poslije odmora, i kao uvod u temu: prije sata o gradovima, mreža s gradovima.', 'Ne ocjenjujte brzinu. Djeca koja sporije čitaju tada odustanu, a cilj je da uživaju u pronalaženju.'),
    steps('Napravite svoju na papiru', [
      ['Tema i riječi', 'Šest do osam riječi iz iste teme, nijedna duža od stranice mreže.'],
      ['Mreža', 'Na karo papiru nacrtajte kvadrat 10 puta 10.'],
      ['Najduža prva', 'Upišite najdužu riječ, obično dijagonalno.'],
      ['Ukrštanja', 'Ostale upisujte tako da dijele slova. Gdje se slova razlikuju, riječ ne ide.'],
      ['Popuna', 'Prazna polja popunite slovima koja se često pojavljuju. Previše Q i X nema smisla u našem jeziku.'],
      ['Provjera', 'Dajte nekome da riješi prije nego umnožite za cijeli razred.'],
    ]),
    table('Po uzrastu', ['Uzrast', 'Mreža', 'Riječi', 'Smjerovi'], [
      ['5 do 6', '6 × 6', '4', 'udesno i nadolje'], ['7 do 8', '8 × 8', '6', 'plus ukoso nadolje'], ['9 do 11', '10 × 10', '8', 'svih osam'], ['12 i više', '12 × 12', '12', 'svih osam, bez popisa'],
    ]),
    faq('Iz zbornice i dnevne sobe', [['Kako je odštampati?', 'Otvorite osmosmjerku i u pregledniku izaberite štampanje. Ako boje smetaju, uključite crno bijeli ispis.'], ['Smijem li je koristiti na času?', 'Smijete, bez naplate. Bilo bi lijepo da piše odakle je.'], ['Ima li velikih slova za slabovidne?', 'Uvećajte prikaz u pregledniku, mreža raste s njim.']]),
    text('Igra poslije igre', 'Kad djeca precrtaju sve, neka od tri riječi sastave jednu rečenicu. Kruška, medvjed i Jajce u istoj rečenici daju priče kakve ne bismo znali izmisliti.', 'Kod kuće: ko prvi nađe riječ, bira šta se kuha za večeru. Upozorenje, biraju uvijek palačinke. Druga varijanta, za mirnije večeri: jedan čita popis, drugi traži, pa se mijenjate. Onaj koji čita nauči da izgovara jasno, a onaj koji traži da sluša do kraja riječi. I niko ne pobjeđuje, što se nekim danima pokaže kao najbolje pravilo.'),
  ] },
  { slug: 'pravila-i-slova', title: 'Pravila i naša slova', blocks: [
    text('Pravila na jednom mjestu', 'Riječ u mreži ide u pravoj liniji: vodoravno, okomito ili dijagonalno, i to u oba smjera. Ne prelama se i ne skreće. Dvije riječi mogu dijeliti slovo ako je ono isto na tom mjestu.', 'Riječ je pronađena kad dodirnete njeno prvo i zadnje slovo, bilo kojim redom. Tada se oboji i precrta na popisu. Igra je gotova kad su precrtane sve.'),
    table('Slova o koja se ljudi spotiču', ['Slovo', 'U mreži', 'Primjer'], [
      ['Č i Ć', 'po jedno polje, različiti', 'ČVORAK, ĆURKA'], ['Š i Ž', 'po jedno polje', 'ŠARAN, ŽABA'], ['Đ', 'jedno polje', 'GROŽĐE'],
      ['LJ', 'dva polja: L pa J', 'BIJELJINA'], ['NJ', 'dva polja: N pa J', 'TREBINJE'], ['DŽ', 'dva polja: D pa Ž', 'NARANDŽA'],
    ], 'U abecedi su LJ, NJ i DŽ jedno slovo, ali ih u mreži pišemo kao dva, jer tako radi većina štampanih osmosmjerki koje smo rješavali.'),
    text('Riječi koje biramo', 'Uzimamo riječi koje se koriste, u jednini kad god može, i imena mjesta onako kako stoje na tablama, samo bez razmaka. Ne biramo riječi koje bi nekoga postidjele ili rastužile. Osmosmjerka je za opuštanje.'),
    faq('Sporna pitanja', [['Zašto BANJALUKA a ne Banja Luka?', 'Razmak bi tražio prazno polje, a ono bi odalo gdje je riječ.'], ['Zašto nema ijekavskih i ekavskih varijanti?', 'Pišemo ijekavicom, kako govorimo.'], ['Šta s imenima s više od deset slova?', 'Ne staju u mrežu od deset polja, pa ih ne stavljamo.']]),
    text('Ako ste našli grešku', 'Dešava se. Jednom smo imali grad napisan bez kvačice i dobili tri poruke prije doručka. Ispravljamo čim primijetimo, a mreža se tada malo presloži, pa ne zamjerite ako riječ više nije tamo gdje ste je pamtili.', 'Sjeme iz kojeg se mreža slaže je broj, i isti broj uvijek daje istu mrežu. Zato dvoje ljudi na dva kraja grada rješava potpuno istu osmosmjerku i mogu se uporediti bez slikanja ekrana.'),
  ] },
  { slug: 'kako-nastaje', title: 'Kako nastaje jedna osmosmjerka', blocks: [
    text('Od kafe do mreže', 'Sve počinje popisom na papiru. Neko predloži temu, ostali dodaju riječi dok ne bude petnaest, pa brišemo one koje su preduge, previše slične ili ih niko mlađi od šezdeset ne poznaje. Ostane osam ili devet.', 'Zatim riječi ubacimo u program koji ih sam rasporedi, od najduže prema najkraćoj. Ako neka ne stane, program javi i mi mijenjamo popis. Mreža se nikad ne objavi s riječju koja nedostaje.'),
    steps('Šta provjeravamo prije objave', [['Pravopis', 'Svaka kvačica, naročito Č i Ć u imenima mjesta.'], ['Dvije iste', 'Da jedna riječ nije sakrivena unutar druge na popisu.'], ['Čitljivost', 'Na najmanjem telefonu koji imamo u kući.'], ['Probni rješavač', 'Nečija mama ili komšija. Ako gunđa duže od dvadeset minuta, ublažimo.']]),
    table('Mreže u brojkama', ['Tema', 'Broj mreža', 'Riječi po mreži'], [['Voće', '7', '8 ili 9'], ['Gradovi BiH', '7', '8'], ['Životinje', '7', '8']]),
    text('Zašto samo tri teme', 'Voljeli bismo alate, jela i stara zanimanja. Ali svaka tema traži da uz riječi napišemo i nešto tačno i vrijedno čitanja, a to traje. Radije sporo i kako treba. Kad budemo imali dovoljno bilješki, dodat ćemo mreže tamo gdje nam ponestane ideja posljednje.'),
    quotes('Probni rješavači o svom poslu', [['Sead A.', 'Meni daju prije svih. Ako ja nađem sve, kažu da je lako. Nisam siguran kako da to shvatim.', 'april 2026.'], ['Mirela J.', 'Vratila sam mrežu jer je u njoj bila riječ koju nikad niko nije izgovorio.', 'oktobar 2026.']]),
  ] },
  { slug: 'privatnost', title: 'Privatnost i kolačići', blocks: [
    text('Kratko i jasno', 'Slovolov nema registraciju, prijavu ni komentare, i ne tražimo vaše ime da biste igrali. Nema reklama, nema alata koji vas prate po drugim stranicama i nema biltena.', 'Ono što označite u mreži ostaje samo na ekranu dok je stranica otvorena. Ne šalje se nikuda i nestaje kad je zatvorite.'),
    text('Šta zna poslužitelj', 'Kao i kod svake internetske stranice, računar koji je isporučuje vidi tehničke podatke potrebne da vam je pošalje, poput IP adrese i vrste preglednika. Mi od toga ne pravimo profile i ne povezujemo ih s onim što rješavate.'),
    text('Djeca', 'Stranicu koriste i djeca. Zato ne postoji mjesto gdje bi mogla ostaviti podatke o sebi, niti veze prema razgovorima s nepoznatima. Ako dijete rješava samo, ne treba ništa podešavati.', 'Preporučujemo ipak ono što bismo preporučili za svaki ekran: dogovor koliko dugo, i pauzu za oči poslije dvije tri mreže.'),
    faq('Pitanja o podacima', [['Koristite li kolačiće za praćenje?', 'Ne.'], ['Mogu li igrati bez interneta?', 'Kad je stranica jednom učitana, igra radi i bez veze, dok je ne zatvorite.'], ['Kako obrisati historiju igranja?', 'Mi je ne čuvamo. Historiju preglednika brišete u njegovim postavkama.'], ['Hoćete li nešto mijenjati?', 'Ako ikad dodamo čuvanje napretka, ostat će na vašem uređaju i napisat ćemo to ovdje.']]),
    text('Pregled teksta', 'Ovaj tekst smo zadnji put pregledali u decembru 2026. Pisali smo ga sami, običnim riječima, jer ne volimo pravne pasuse koje niko ne pročita. Kratak je jer malo toga radimo s podacima: praktično ništa.', 'Ako stranicu dijelite s nekim, vaš napredak mu se neće prikazati, jer ga nema gdje ostati. Jedino što ostaje su trag u historiji preglednika i možda zabrinut pogled ukućana kad ste po treći put tražili istu krušku.'),
  ] },
]

// Each puzzle: eight words from its theme in a 10 x 10 grid, generated from the seed (src/covers/puzzle.ts).
const sets: [cat: string, name: string, words: string[]][] = [
  ['Voće', 'Voće', ['JABUKA', 'KRUŠKA', 'ŠLJIVA', 'TREŠNJA', 'VIŠNJA', 'BRESKVA', 'KAJSIJA', 'GROŽĐE']],
  ['Voće', 'Voće', ['LUBENICA', 'SMOKVA', 'MALINA', 'JAGODA', 'NARANDŽA', 'LIMUN', 'DUNJA', 'BANANA']],
  ['Voće', 'Voće', ['KRUŠKA', 'KAJSIJA', 'JAGODA', 'DUNJA', 'LIMUN', 'JABUKA', 'SMOKVA', 'MALINA', 'ŠLJIVA']],
  ['Gradovi BiH', 'Gradovi BiH', ['SARAJEVO', 'BANJALUKA', 'MOSTAR', 'TUZLA', 'ZENICA', 'BIHAĆ', 'BRČKO', 'TRAVNIK']],
  ['Gradovi BiH', 'Gradovi BiH', ['BIJELJINA', 'TREBINJE', 'PRIJEDOR', 'DOBOJ', 'GORAŽDE', 'JAJCE', 'LIVNO', 'VISOKO']],
  ['Gradovi BiH', 'Gradovi BiH', ['KONJIC', 'CAZIN', 'ZVORNIK', 'TESLIĆ', 'BUGOJNO', 'STOLAC', 'GRADAČAC', 'MAGLAJ']],
  ['Životinje', 'Životinje', ['MEDVJED', 'LISICA', 'JELEN', 'VEVERICA', 'SRNA', 'ZEC', 'VUK', 'JEŽ']],
  ['Životinje', 'Životinje', ['ORAO', 'SOKO', 'DABAR', 'VIDRA', 'BORSUK', 'DIVOKOZA', 'RIS', 'PUH']],
  ['Životinje', 'Životinje', ['KRAVA', 'OVCA', 'KOZA', 'KONJ', 'MAGARAC', 'PATKA', 'GUSKA', 'ĆURKA']],
  ['Voće', 'Voće', ['BOROVNICA', 'KUPINA', 'DRIJEN', 'ŠIPAK', 'GLOG', 'OSKORUŠA', 'LJEŠNIK', 'ZOVA']],
  ['Voće', 'Voće', ['MANDARINA', 'ANANAS', 'KIVI', 'NAR', 'GREJP', 'POMELO', 'MANGO', 'AVOKADO']],
  ['Voće', 'Voće', ['ORAH', 'LJEŠNIK', 'BADEM', 'KESTEN', 'PISTAĆI', 'KIKIRIKI', 'GROŽĐICA', 'HURMA']],
  ['Voće', 'Voće', ['VOĆNJAK', 'KALEM', 'CVIJET', 'GRANA', 'ROD', 'BERBA', 'PEKMEZ', 'KOMPOT']],
  ['Gradovi BiH', 'Gradovi BiH', ['NEUM', 'ČAPLJINA', 'LJUBUŠKI', 'POSUŠJE', 'GACKO', 'NEVESINJE', 'BILEĆA', 'JABLANICA']],
  ['Gradovi BiH', 'Gradovi BiH', ['KLJUČ', 'BUŽIM', 'DRVAR', 'GRADIŠKA', 'DERVENTA', 'MODRIČA', 'ORAŠJE', 'SREBRENIK']],
  ['Gradovi BiH', 'Gradovi BiH', ['VIŠEGRAD', 'FOČA', 'ROGATICA', 'VLASENICA', 'OLOVO', 'KLADANJ', 'ŽIVINICE', 'LUKAVAC']],
  ['Gradovi BiH', 'Gradovi BiH', ['KAKANJ', 'VAREŠ', 'KISELJAK', 'FOJNICA', 'KREŠEVO', 'VITEZ', 'BUSOVAČA', 'PROZOR']],
  ['Životinje', 'Životinje', ['RODA', 'LASTAVICA', 'SJENICA', 'VRABAC', 'SOVA', 'DJETLIĆ', 'KUKAVICA', 'ČVORAK']],
  ['Životinje', 'Životinje', ['PASTRMKA', 'ŠARAN', 'SOM', 'ŠTUKA', 'LIPLJEN', 'ŽABA', 'RAK', 'MLADICA']],
  ['Životinje', 'Životinje', ['PČELA', 'BUMBAR', 'MRAV', 'LEPTIR', 'SKAKAVAC', 'SVITAC', 'PAUK', 'PUŽ']],
  ['Životinje', 'Životinje', ['TELE', 'JAGNJE', 'JARE', 'PILE', 'ŽDRIJEBE', 'MAČE', 'ŠTENE', 'LANE']],
]

const items: Item[] = sets.map(([cat, name, words], i) => {
  const n = sets.slice(0, i + 1).filter((s) => s[0] === cat).length
  const slug = `${cat.toLowerCase().replace(/ć|č/g, 'c').replace(/š/g, 's').replace(/ž/g, 'z').replace(/ /g, '-')}-${n}`
  return {
    slug, ...notes[slug],
    icon: 'puzzle', name: `${name} ${n}`, cat, meta: `10 × 10 · ${words.length} riječi`,
    desc: `Pronađi ${words.length} riječi iz teme „${cat}”. Riječi se kriju u svih osam smjerova.`,
    facts: [['Riječi', String(words.length)], ['Veličina', '10 × 10'], ['Težina', n % 3 === 1 ? 'Lako' : n % 3 === 2 ? 'Srednje' : 'Teško']],
    puzzle: { words, size: 10, seed: 1000 + i * 37 },
  }
})

export const wordsearch: Cover = {
  id: 'wordsearch', path: 'osmosmjerka', title: 'Slovolov – osmosmjerke za svaki dan', icon: '🔤', brand: 'Slovolov', tagline: 'Osmosmjerke za svaki dan',
  cats: ['Voće', 'Gradovi BiH', 'Životinje'], unit: ['osmosmjerka', 'osmosmjerke', 'osmosmjerki'],
  kicker: 'Osmosmjerka dana', hero: 'Voće: pronađi svih osam riječi', heroSlug: 'voce-1', cta: 'Igraj odmah',
  heroText: 'Jabuka, kruška, šljiva… Riječi se kriju u svim smjerovima. Za ovu osmosmjerku ti treba desetak minuta i malo strpljenja.',
  section: 'Sve osmosmjerke', search: 'Traži osmosmjerku ili temu…',
  items, home, pages,
  catText: {
    Voće: 'Sedam mreža o voću: od jabuke i šljive iz bašte, preko borovnica i drijena sa šumske staze, do mandarina i narova sa zimske tezge. Jedna je o zimnici, jedna o poslu u voćnjaku. Ko tek počinje, neka otvori prvu. Uz svaku smo napisali šta se s tim plodovima radi u kuhinji ili voćnjaku, pa se ponekad iz igre izađe s planom za pekmez.',
    'Gradovi BiH': 'Gradovi i manja mjesta od Neuma do Orašja, raspoređeni u sedam mreža. Prva ima imena koja svi znaju, kasnije dolaze Kreševo, Bužim i Nevesinje. Imena s dvije riječi pisana su spojeno. Pod svakom mrežom stoje kratke bilješke o mjestima, pa djeca uz traženje nauče i koja rijeka gdje teče.',
    Životinje: 'Sedam mreža o životinjama: šuma, rijetke zvijeri, dvorište, ptice, ribe, sitni kukci i mladunčad. Najmlađi obično krenu od dvorišta ili mladunčadi, a oni koji hoće izazov od rijetkih, gdje se kratke riječi poput RIS i PUH vješto sakriju.',
  },
  about: { title: 'O nama', text: [
    'Slovolov je mala stranica za sve koji vole osmosmjerke. Počeli smo s olovkom i papirom, uz kafu u nedjelju ujutro, a danas ih pravimo za ekran.',
    'Priča je kratka. Jedna od nas je godinama izrezivala osmosmjerke iz novina za svoju majku, koja ih je rješavala crvenom olovkom i čuvala u kutiji od keksa. Kad su novine prestale stizati, napravili smo joj nekoliko mreža sami. Prve su imale greške i riječi koje niko nije mogao naći jer ih nije ni bilo.',
    'Danas stranicu vodi nas dvoje uz pomoć šire rodbine. Jedno smišlja teme i piše bilješke o riječima, drugo se brine da mreža radi na svakom telefonu. Probni rješavači su komšija koji gunđa, učiteljica koja hvata pravopis i jedna nana koja nam kaže kad je nešto presitno.',
    'Svaka osmosmjerka ima jednu temu: voće, gradove naše zemlje, životinje. Riječi su obične, svakodnevne i pisane našim pismom, sa č, ć, š, ž i đ.',
    'Kako radimo: prvo popis riječi, zatim program rasporedi slova, a onda neko od nas riješi mrežu od početka do kraja prije objave. Ako se u punilu slučajno pojavi ružna riječ, mijenjamo broj iz kojeg se mreža slaže i pravimo novu.',
    'Uz mreže pišemo bilješke o riječima koje se traže. Nekad je to recept, nekad nešto o gradu ili ptici. Ako nađete netačnost, ispravit ćemo je, jer nam je draže da neko zna bolje nego da greška ostane godinama.',
    'Nema bodova ni javnih ljestvica. Sat je tu za one koji vole nadmašiti sebe, a ko se sjeo da se odmori, neka ga zaboravi. Koga ometa telefon, neka odštampa mrežu i uzme olovku.',
    'Nema reklama ni naloga. Otvorite, riješite, zatvorite. Ako ste nam zaradili jednu nervozu i dva osmijeha, posao je urađen.',
  ] },
  footer: '© 2026 Slovolov. Sva prava zadržana.',
}
