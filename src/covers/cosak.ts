/// <reference types="vite/client" />
import type { Cover } from '.'
import type { Block } from './types'

type Item = Cover['items'][number]
const text = (title: string, ...p: string[]): Block => ({ type: 'text', title, text: p })
const faq = (title: string, items: [string, string][]): Block => ({ type: 'faq', title, items })
const steps = (title: string, items: [string, string][]): Block => ({ type: 'steps', title, items })
const table = (title: string, head: string[], rows: string[][], note?: string): Block => ({ type: 'table', title, head, rows, note })
const quotes = (title: string, items: [string, string, string?][]): Block => ({ type: 'quotes', title, items })
const gallery = (title: string, items: [string, string][]): Block => ({ type: 'gallery', title, items })
const facts = (title: string, rows: [string, string][]): Block => ({ type: 'facts', title, rows })

const sizes = { label: 'Veličina', values: [{ name: 'Mala, 26 cm' }, { name: 'Srednja, 32 cm', add: 4 }, { name: 'Porodična, 42 cm', add: 9 }] }
const pie = (slug: string, img: string, name: string, price: number, desc: string, allergens: string, sastav: string[], extra: Partial<Item>): Item => ({
  slug, img, name, cat: 'Pizze', price, desc, options: sizes,
  facts: [['Alergeni', allergens], ['Priprema', '15–20 min'], ['Tijesto', '48 sati u hladnjaku'], ['Pečenje', 'krušna peć, bukova drva']],
  sections: [{ title: 'Sastav', items: sastav }], ...extra,
})

const items: Item[] = [
  pie('margherita', 'margherita', 'Margherita', 9, 'Pelat, mozzarella, bosiljak.', 'gluten, mlijeko',
    ['San Marzano pelat, ručno zgnječen', 'fior di latte mozzarella, oko 100 g na srednjoj', 'svježi bosiljak', 'ekstra djevičansko maslinovo ulje', 'prstohvat morske soli u pelatu'], {
    badge: 'Najprodavanije',
    intro: 'Ako nas pitaš po čemu da sudiš pizzeriju, odgovor je ova pizza. Nema kobasice da pokrije loše tijesto ni pet sireva da pokriju loš pelat. Četiri stvari na tijestu i peć koja ne prašta. Kod nas se naruči više nego bilo koja druga, a petkom navečer ode i po šezdeset komada.',
    blocks: [
      text('Šta stavljamo i zašto baš to',
        'Pelat je San Marzano iz konzerve. Znamo da zvuči čudno hvaliti konzervu, ali svježi paradajz iz naše pijace dobar je možda šest sedmica u godini, a ostalo vrijeme je vodenast. Pelat gnječimo rukom, ne blenderom, jer blender samelje sjemenke i sos ode u gorčinu. Ne kuhamo ga. U peći ima dovoljno vremena da se stisne.',
        'Mozzarella je fior di latte, od kravljeg mlijeka. Bivolju smo probali dva ljeta zaredom i odustali, jer pušta toliko vode da sredina pizze ostane mokra. Našu iscijedimo na cjedilu preko noći, narežemo na trake i držimo na hladnom do posljednjeg trenutka.',
        'Bosiljak ide na pizzu prije peći, ispod sira, pa još dva svježa lista kad izađe. Gost koji voli jači miris može tražiti dodatne listove, ne naplaćujemo.'),
      facts('Po veličinama', [['Mala, 26 cm', 'loptica od 180 g, 4 parčeta'], ['Srednja, 32 cm', 'loptica od 250 g, 6 parčadi'], ['Porodična, 42 cm', 'loptica od 450 g, 10 parčadi'], ['Za jednu gladnu osobu', 'srednja'], ['Za dvoje uz desert', 'porodična']]),
      text('Priča o imenu',
        'Priča koju svi pričaju kaže da je napuljski pizzaiolo Raffaele Esposito 1889. ispekao pizzu u bojama italijanske zastave za kraljicu Margheritu Savojsku. Historičari se oko toga spore, jer je slična kombinacija u Napulju pečena i ranije. Nama je svejedno ko je bio prvi. Bitno je da crvena, bijela i zelena zajedno rade.'),
      quotes('Kažu gosti', [
        ['Amina K.', 'Djeca mi ne jedu ništa drugo. Jednom sam naručila bez bosiljka i mlađi je tražio da se vrati list.', 'mart 2026.'],
        ['Haris M.', 'Sredina je mekana, rub napuhan i malo zagoren na tačkama. Tako treba.', 'oktobar 2026.'],
        ['Selma D.', 'Poručite je da jedete odmah. Nakon pola sata u kutiji nije to to.', 'juni 2026.'],
      ]),
    ],
    tip: 'Ako je nosiš kući autom, otvori poklopac kutije za dva prsta. Para izađe, a dno ostane hrskavo.',
  }),
  pie('pizza-mama', 'capricciosa', 'Pizza Mama', 12, 'Pileća šunka, šampinjoni, mozzarella, kuhano jaje.', 'gluten, mlijeko, jaja',
    ['pelat', 'mozzarella', 'pileća šunka', 'šampinjoni', 'kuhano jaje'], {
    order: true,
    intro: 'Ovu pizzu nismo smislili mi nego Emirova mama, koja je prvih godina dolazila subotom da vidi kako radimo i uvijek naručivala isto: „ono sa šunkom, i stavi mi jaje, da se najedem”. Nakon mjesec dana pisalo je na tabli pod njenim imenom i tu je ostalo.',
    blocks: [
      steps('Kako je slažemo', [
        ['Pelat', 'Tanak sloj, tri kruga od sredine prema rubu. Dva prsta ruba ostaju prazna.'],
        ['Sir i šunka', 'Pileća šunka ide ispod dijela mozzarelle, da se ne osuši u peći.'],
        ['Šampinjoni', 'Sječemo ih tanko isto jutro. Sirovi idu na pizzu, ne dinstamo ih prije.'],
        ['Jaje', 'Kuhamo ga deset minuta, hladimo u vodi i režemo na kolutove. Stavljamo ga kad pizza izađe iz peći, jer bi se u peći pretvorilo u gumu.'],
      ]),
      text('Za koga je',
        'Za onoga ko dođe s posla i nije jeo od doručka. Srednja je solidan ručak za jednu osobu, porodična se s jednom salatom lijepo podijeli na troje. Djeca je vole zbog jaja, a roditelji zato što u njoj nema ničeg ljutog ni kiselog.',
        'Ako neko u kući ne jede gljive, možemo ih staviti samo na pola pizze. Napišite to u napomeni ili recite konobaru, ne košta ništa. Isto važi za jaje, koje se može izostaviti cijelo.',
        'Od nje najčešće ostane parče za sutra. Podgrij ga u tavi s poklopcem, na slaboj vatri, četiri do pet minuta. Mikrovalna napravi od tijesta spužvu.'),
      table('Uz šta ide', ['Uz pizzu', 'Zašto'], [['Domaći sok od bazge', 'blag, ne preklapa jaje i šunku'], ['Kisela voda', 'kad je porodična i ljeto'], ['Turska kafa poslije', 'jer je mama tako htjela'], ['Tiramisu za dvoje', 'ako ostane mjesta']]),
      quotes('Iz knjige utisaka', [
        ['Nermin H.', 'Pravo domaće ime i pravi domaći okus. Jaje na pizzi sam prvi put jeo ovdje.', 'januar 2026.'],
        ['Lamija S.', 'Uzimamo porodičnu svakog drugog petka, to nam je postalo pravilo.', 'septembar 2026.'],
        ['Edin P.', 'Šampinjoni se osjete, nisu iz tegle. Vidi se razlika.', 'maj 2026.'],
      ]),
    ],
  }),
  pie('capricciosa', 'capricciosa', 'Capricciosa', 12, 'Šunka, gljive, artičoke, masline.', 'gluten, mlijeko',
    ['pelat', 'mozzarella', 'pileća šunka', 'šampinjoni', 'artičoke iz ulja', 'crne masline bez koštica'], {
    intro: 'Capricciosa je klasik koji svaka pizzerija pravi malo drugačije, pa i mi. Kod nas ima pet stvari preko pelata i nijedna nije tu reda radi. Artičoke i masline daju slano-kiselu notu koju druge pizze na meniju nemaju.',
    blocks: [
      text('O artičokama',
        'Artičoke dolaze iz ulja, u velikim teglama, četvrtine. Prije nego što odu na pizzu, ocijedimo ih i prerežemo još jednom. Cijela četvrtina bi ostala hladna u sredini jer pizza u peći stoji samo minut i po.',
        'Dio gostiju ih nikad nije probao i pita šta su to. To je pupoljak biljke iz porodice glavočika, jede se srce i meki dio listova. Okus je blag, pomalo orašast, a iz ulja i malo kiselkast. Ako se dvoumiš, traži da ti ih stavimo sa strane u posudici.'),
      facts('Šta ide na srednju', [['Pelat', '80 g'], ['Mozzarella', '90 g'], ['Pileća šunka', '60 g'], ['Šampinjoni', '50 g'], ['Artičoke', '4 komadića'], ['Masline', '8 komada']]),
      faq('Česta pitanja o ovoj pizzi', [
        ['Mogu li dobiti bez maslina?', 'Možeš. Umjesto njih rado stavimo malo više gljiva, bez doplate.'],
        ['Je li slana?', 'Jeste malo slanija od Margherite zbog maslina i šunke. Pelat za nju solimo slabije.'],
        ['Ima li koštica u maslinama?', 'Kupujemo otkoštene, ali ponekad se jedna provuče. Grizite pažljivo.'],
        ['Koliko dugo ostane dobra u kutiji?', 'Petnaestak minuta. Gljive puštaju vodu, pa je jedi čim stigne.'],
      ]),
      text('Zašto se tako zove',
        'Capriccio na italijanskom znači hir, mušicu, nešto što ti padne na pamet. Pizza je dobila ime po tome što je na nju išlo ono što je pizzaiolo toga dana htio. Danas je recept prilično ustaljen: šunka, gljive, artičoke i masline. U nekim mjestima ih slažu u četiri odvojena polja i zovu četiri godišnja doba. Mi ih miješamo po cijeloj površini, da svaki zalogaj ima po nešto.'),
      quotes('Gosti o njoj', [['Adnan R.', 'Jedina pizza zbog koje sam zavolio artičoke. Nisam znao ni da ih volim.', 'februar 2026.'], ['Ivana B.', 'Uzimamo je napola s Margheritom. Muž pojede sve masline, meni ostanu gljive i svi zadovoljni.', 'august 2026.']]),
    ],
  }),
  pie('quattro-formaggi', 'formaggi', 'Quattro formaggi', 13, 'Mozzarella, gorgonzola, parmezan, travnički sir.', 'gluten, mlijeko',
    ['mozzarella', 'gorgonzola', 'parmezan', 'travnički sir', 'bez pelata'], {
    intro: 'Bijela pizza, bez pelata. Četvrti sir je travnički, i zbog njega nas ponekad kritikuju oni koji traže fontinu. Ne damo ga. Slan je, ima karakter i pravi se sat i po vožnje od nas.',
    blocks: [
      table('Četiri sira i šta koji radi', ['Sir', 'Odakle', 'Šta daje'], [['Mozzarella', 'kravlje mlijeko', 'rastezljivost i mlijeko'], ['Gorgonzola', 'Lombardija i Pijemont', 'oštrinu i kremu'], ['Parmezan', 'Emilija-Romanja', 'slanost i miris pečenog'], ['Travnički', 'Vlašić i okolina', 'domaći, ovčiji ton']]),
      text('Redoslijed je važan',
        'Prvo ide tanak sloj mozzarelle, da tijesto ima pokrivač. Preko nje gorgonzola u komadićima veličine lješnika, ne razmazana, jer onda cijela pizza ima jedan okus. Travnički sir mrvimo prstima. Parmezan rendamo tek na kraju, kad pizza izađe, da ne zagori.',
        'Travnički sir čuvamo u salamuri i jutros ga izvadimo da se ocijedi. Ako ga direktno iz salamure staviš na pizzu, pusti vodu i presoli sve oko sebe. To smo naučili na teži način, prve zime, kad smo vratili pare za tri pizze u jednoj večeri.',
        'Gorgonzola koju uzimamo je slatka, mlađa varijanta. Ona jača, zrela, lijepa je na dasci sa sirevima, ali na pizzi pregazi sve ostalo. Ako volite jako, recite, imamo i nju kad dođe pošiljka, obično početkom mjeseca.'),
      text('Med, kruška i druge ideje',
        'Na upit stavljamo kašičicu bagremovog meda preko gotove pizze. Zvuči kao desert, a zapravo smiri slanost. Od septembra do novembra, dok traju domaće kruške, nudimo i tanke listiće kruške uz orahe, doplata 1,50 KM. Napominjemo: orasi su alergen, pa to nikad ne stavljamo bez da gost traži.'),
      quotes('Komentari gostiju', [['Dženana V.', 'S medom. Probajte barem jednom prije nego što okrenete nos.', 'novembar 2026.'], ['Mirza T.', 'Teška je, srednja nam je dovoljna za dvoje.', 'april 2026.'], ['Sanela G.', 'Travnički sir na pizzi mi je bio čudan do trećeg zalogaja.', 'juli 2026.']]),
    ],
    tip: 'Uz četiri sira naruči kiselu vodu ili sok od bazge. Kafa poslije, ne uz.',
  }),
  pie('diavola', 'diavola', 'Diavola', 12, 'Ljuta kobasica, feferoni, pelat.', 'gluten, mlijeko',
    ['pelat', 'mozzarella', 'ljuta goveđa kobasica', 'feferoni', 'origano'], {
    badge: 'Ljuto',
    intro: 'Ljuta, ali ne da se hvališ pred društvom pa poslije piješ litar mlijeka. Hoćemo da se osjeti goveđa kobasica i pelat, a ljutina da dođe na kraju zalogaja. Ko hoće jače, ima naše ulje s feferonima na svakom stolu.',
    blocks: [
      text('Kobasica i feferoni',
        'Kobasicu nam pravi mesar s kojim radimo od otvaranja. Čisto juneće meso, slatka i ljuta paprika, bijeli luk, pa sedam dana dimljenja i sušenja. Režemo je na dva milimetra. Deblji kolut ostane tvrd i masan, a tanji izgori na rubovima i zagorča.',
        'Feferoni su ukiseljeni, iz domaće zimnice, i njih pravimo sami svakog septembra. Ove godine smo stavili četrdeset kilograma, prošle trideset i nestalo je već u aprilu, pa smo mjesec dana kupovali gotove i nismo bili sretni.'),
      steps('Ulje s feferonima, ono sa stola', [
        ['Priprema', 'Suhe ljute paprike usitnimo, ali ne u prah, da ostanu listići i sjemenke.'],
        ['Zagrijavanje', 'Maslinovo ulje ugrijemo do oko 100 °C, ne više, inače paprika pocrni.'],
        ['Odmaranje', 'Prelijemo, dodamo režanj bijelog luka i pustimo tri dana na tamnom mjestu.'],
        ['Upotreba', 'Kašičica preko pizze, tek kad stigne na sto. Flašicu od 2 dl prodajemo za 4 KM.'],
      ]),
      table('Ako se dvoumiš koliko ljuto', ['Stepen', 'Šta promijenimo'], [['blago', 'bez feferona, samo kobasica'], ['kako piše', 'četiri do pet feferona na srednjoj'], ['ljuto', 'duplo feferona'], ['po Dini', 'i listići suhe paprike, na vlastitu odgovornost']]),
      quotes('Šta kažu', [['Armin Č.', 'Po Dini. Jednom. Sad uzimam kako piše.', 'mart 2026.'], ['Tarik Z.', 'Kobasica nije ona industrijska, osjeti se dim.', 'oktobar 2026.'], ['Maja L.', 'Pitala sam za blagu i stvarno je bila blaga, hvala.', 'juni 2026.']]),
    ],
    tip: 'Dostavu ljute pizze ne ostavljaj zatvorenu dugo: feferoni puštaju tečnost.',
  }),
  pie('funghi', 'funghi', 'Funghi', 10, 'Šampinjoni, mozzarella, origano.', 'gluten, mlijeko',
    ['pelat', 'mozzarella', 'šampinjoni, narezani isto jutro', 'origano', 'malo bijelog luka u pelatu na upit'], {
    intro: 'Jednostavna pizza za one koji vole gljive i ne žele meso. Kod nas su šampinjoni uvijek svježi. Nikad ne otvaramo konzervu, ni kad dobavljač kasni, radije je toga dana skinemo s menija.',
    blocks: [
      text('Gljive i vlaga',
        'Šampinjon je devet desetina voda, i to je cijeli problem ove pizze. Ne peremo ga pod slavinom nego brišemo vlažnom krpom. Režemo na listiće od tri milimetra i posolimo tek kad pizza izađe iz peći. So na sirovoj gljivi odmah izvlači vodu i od sredine napravi supu.',
        'Od oktobra, ako berač kojeg poznajemo donese vrganje s Majevice, stavljamo ih umjesto pola šampinjona. Toga ima rijetko, najviše desetak dana u sezoni, i napišemo na tabli kraj ulaza. Doplata je 3 KM.'),
      facts('Ukratko', [['Bez mesa', 'da'], ['Bez sira', 'na upit, s više pelata i maslinovim uljem'], ['Bez glutena', 'ne možemo garantovati, brašno je svuda'], ['Najbolje uz', 'rukolu i limun']]),
      faq('Pitanja koja nam postavljaju', [
        ['Je li ovo posna pizza?', 'S mozzarellom nije. Bez sira i s maslinovim uljem jeste, samo recite.'],
        ['Zašto origano, a ne peršun?', 'Peršun u peći pocrni. Možemo ga dodati svježeg na gotovu pizzu.'],
        ['Mogu li dodati šunku?', 'Možeš, 2 KM na srednjoj. Tada je to skoro Capricciosa bez artičoka.'],
      ]),
      quotes('Utisci', [['Emina F.', 'Konačno gljive koje mirišu na gljive.', 'maj 2026.'], ['Kenan J.', 'Uzimam bez sira petkom, rade to bez prevrtanja očima.', 'septembar 2026.'], ['Aida N.', 'S vrganjima u oktobru, vrijedi čekati cijelu godinu.', 'oktobar 2026.']]),
      text('Kako je najradije jedemo',
        'Dino na svoju stavlja šaku rukole i cijedi limun preko, tek na stolu. Emir je jede običnu i kaže da mu ne treba ništa. Ako dolaziš u lokal, probaj sjesti bliže peći: pizza do stola putuje dvadeset sekundi i rub još pucketa.',
        'Za dostavu je ovo jedna od zahvalnijih pizza do pet kilometara. Dalje od toga gljive omekšaju tijesto, pa gostima iz udaljenijih naselja predlažemo da sir zamole malo jače zapečen.'),
    ],
  }),
  pie('calzone', 'calzone', 'Calzone', 12, 'Zatvorena pizza sa šunkom i sirom.', 'gluten, mlijeko',
    ['pileća šunka', 'mozzarella', 'rikota', 'pelat odozgo'], {
    options: undefined,
    intro: 'Preklopljena pizza, velika kao dlan i po. Dolazi samo u jednoj veličini, od loptice tijesta od 280 g. Iznutra je sva od sira, pa je prvi rez uvijek oblak pare. Sačekaj minut, stvarno.',
    blocks: [
      steps('Od loptice do tanjira', [
        ['Razvlačenje', 'Krug od oko 32 cm, malo deblji nego za običnu pizzu, da dno izdrži nadjev.'],
        ['Nadjev na pola', 'Rikota u tankom sloju, preko nje mozzarella i šunka. Dva prsta od ruba ostaju suha.'],
        ['Zatvaranje', 'Preklopimo, pritisnemo rub pa ga podvijemo. Ako ostane i mala rupa, sir iscuri u peći.'],
        ['Ventil', 'Na vrhu zarežemo mali otvor da para ima kuda.'],
        ['Peć', 'Calzone stoji dalje od vatre i peče se oko dva i po minuta, duže od otvorene pizze.'],
        ['Na kraju', 'Žlica toplog pelata, parmezan i list bosiljka.'],
      ]),
      text('Zašto nema veličina',
        'Probali smo malu i porodičnu. Mala nema unutrašnjosti, samo rub, a porodična se u sredini ne ispeče dok vani ne pocrni. Ova mjera je ispala najbolja nakon jedne duge zime pokušaja i mnogo calzona koje smo pojeli sami, u kuhinji, poslije zatvaranja.',
        'Riječ calzone znači nogavica. Po jednom objašnjenju, to je bila pizza koju si mogao jesti stojeći, na ulici, bez da ti nadjev padne na odjeću. Kod nas ga ipak služimo na tanjiru s viljuškom i nožem.'),
      quotes('Ko ga naručuje', [['Jasmin O.', 'Kad sam gladan kao vuk, ovo i ništa drugo.', 'decembar 2025.'], ['Nejra Š.', 'Rikota ga čini laganim, nije ona teška šunka-sir bomba.', 'april 2026.'], ['Faruk A.', 'Za dostavu traži da ga ne režu, ostane topao duplo duže.', 'novembar 2026.']]),
      table('Dodaci po želji', ['Dodatak', 'Doplata'], [['šampinjoni', '1,50 KM'], ['ljuta goveđa kobasica', '2,50 KM'], ['kuhano jaje', '1,00 KM'], ['travnički sir', '2,00 KM']]),
    ],
  }),
  pie('vegetariana', 'pizza-vegetariana', 'Vegetariana', 11, 'Tikvice, paprika, šampinjoni, paradajz.', 'gluten, mlijeko',
    ['pelat', 'mozzarella', 'tikvice', 'pečena paprika', 'šampinjoni', 'svježi paradajz', 'origano'], {
    intro: 'Povrće na pizzi zna biti razočarenje: pola sirovo, pola raskuhano. Zato svako pripremamo posebno prije nego što dođe na tijesto. Ljeti je ovo najčešća narudžba na terasi.',
    blocks: [
      table('Kako pripremamo povrće', ['Povrće', 'Prije peći', 'Sezona'], [['Tikvice', 'tanke ploške, so, deset minuta u cjedilu', 'juni–septembar'], ['Paprika', 'pečena i oguljena', 'august–oktobar'], ['Šampinjoni', 'sirovi, tanko', 'cijelu godinu'], ['Paradajz', 'kolutovi bez sjemenki', 'juli–septembar']]),
      text('Zimi je drugačija',
        'Od novembra do maja domaćih tikvica nema, a uvozne nemaju okus. Tada ih mijenjamo za pečenu bundevu ili brokulu, a paradajz za sušeni iz ulja. To piše na tabli u lokalu. Ako naručuješ telefonom iz navike i očekuješ tikvice, konobar će te upozoriti.',
        'Paprike pečemo same, u istoj peći, rano ujutro dok se ona tek grije. Pedeset paprika stane u tri tepsije. Ogulimo ih dok su tople, posolimo, prelijemo uljem i bijelim lukom. Ono što ne ode na pizzu, pojede osoblje s hljebom.'),
      faq('Kratko', [['Može li bez sira?', 'Može. Tada dodamo više maslinovog ulja i malo pesta, koji sadrži orašaste plodove.'], ['Je li dovoljna za ručak?', 'Srednja jeste, uz salatu. Zasiti manje od pizza s mesom.'], ['Mogu li dodati jaje?', 'Može, kuhano, na gotovu pizzu.']]),
      quotes('S terase', [['Lejla H.', 'Paprika je kao kod moje nane, ne znam kako drugačije reći.', 'august 2026.'], ['Damir V.', 'Ja sam mesožder i uzmem parče od žene svaki put.', 'juli 2026.']]),
    ],
  }),
  pie('basta', 'pizza-rukola', 'Bašta', 14, 'Rukola, cherry paradajz, parmezan, gljive.', 'gluten, mlijeko',
    ['pelat', 'mozzarella', 'šampinjoni', 'cherry paradajz', 'rukola', 'listići parmezana', 'limunova korica'], {
    badge: 'Kućna',
    intro: 'Pizza s imenom naše bašte. Pola se peče, a pola dodaje hladno: rukola, paradajz i parmezan idu tek kad tijesto izađe iz peći. Toplo odozdo, svježe odozgo.',
    blocks: [
      text('Kako je nastala',
        'Ime pizze dolazi od male bašte iza lokala, u kojoj su prve dvije godine rasli bosiljak, rukola i nekoliko strukova cherry paradajza. Bašta je danas većim dijelom terasa, a začini su preseljeni u drvene sanduke uz zid. Od juna do septembra rukola na ovoj pizzi je naša. Ostatak godine kupujemo je na pijaci, utorkom i petkom.',
        'Prvu verziju smo pravili s deset sastojaka. Niko je nije naručio dva puta. Skidali smo jedan po jedan dok nije ostalo ovo, i tek tada je krenula.'),
      steps('Na tanjiru, ovim redom', [['Iz peći', 'Pelat, mozzarella i gljive, minut i po na vatri.'], ['Paradajz', 'Prepolovljeni, posoljeni deset minuta ranije.'], ['Rukola', 'Suha, inače razvodni sir.'], ['Parmezan i limun', 'Listići gulilicom, malo korice i kap ulja.']]),
      facts('Za porodičnu', [['Parčadi', '10'], ['Rukole', 'dvije pune šake'], ['Cherry paradajza', '12 komada'], ['Dostava', 'rukolu šaljemo odvojeno, u kesici']]),
      quotes('Gosti', [['Belma K.', 'Ljetni ručak bez težine u stomaku.', 'juli 2026.'], ['Sead M.', 'Dobro je što rukolu pakuju sa strane, stigne hrskava.', 'maj 2026.'], ['Una P.', 'Limunova korica je ono što je razlikuje od svih drugih.', 'septembar 2026.']]),
      faq('O kućnoj pizzi', [['Zašto je skuplja?', 'Parmezan u listićima i rukola koštaju, a gramaža je veća nego kod drugih.'], ['Može li bez gljiva?', 'Naravno, stavimo više paradajza.']]),
    ],
  }),
  {
    slug: 'lazanje', img: 'lasagne', name: 'Lazanje', cat: 'Tjestenina', price: 11, desc: 'Bolonjez, bešamel, pečeno u zemljanoj posudi.',
    intro: 'Lazanje pravi teta Sena, koja je u kuhinji od 2014. godine i ne dozvoljava da joj iko dira bešamel. Listove razvlačimo sami, sos se kuha tri sata, a svaka porcija se peče u svojoj zemljanoj posudi i dolazi na sto dok još ključa po rubovima.',
    facts: [['Alergeni', 'gluten, mlijeko, jaja, celer'], ['Priprema', '20 min'], ['Porcija', 'oko 420 g'], ['Kada', 'svaki dan od 12 h, dok ima']],
    sections: [{ title: 'Sastav', items: ['domaća tjestenina s jajima', 'juneći bolonjez', 'bešamel s muškatnim oraščićem', 'parmezan'] }],
    blocks: [
      steps('Senin redoslijed', [
        ['Osnova', 'Sitno sjeckani luk, mrkva i celer dinstaju se na maslinovom ulju petnaest minuta.'],
        ['Meso', 'Mljevena junetina, na jakoj vatri, dok ne uhvati boju.'],
        ['Krčkanje', 'Pelat, malo mlijeka i tri sata na najslabijoj vatri, uz povremeno miješanje.'],
        ['Bešamel', 'Puter, brašno i mlijeko u omjeru 50 g, 50 g i 600 ml, pa so i muškat.'],
        ['Slaganje', 'Četiri reda tijesta. Na vrh ide samo bešamel i parmezan.'],
      ]),
      text('Zašto ih nekad nema poslije osam',
        'Svako jutro složimo dvadeset i četiri porcije. Vikendom trideset. Ne podgrijavamo jučerašnje, pa kad nestanu, nestale su. Ako dolaziš s društvom i hoćete svi lazanje, javite se konobaru čim sjednete da vam ih sačuva.',
        'Zemljane posude kupili smo od grnčara iz okoline i svake godine dio popuca, pa ih dopunjavamo. Posuda ostaje vrela i deset minuta nakon peći. Djeci je presipamo u običan tanjir, to radimo i bez traženja.'),
      quotes('O lazanjama', [['Alen B.', 'Rub koji zapeče uz posudu je najbolji dio, stružem ga viljuškom.', 'januar 2026.'], ['Merima T.', 'Nisu slatkaste kao po drugim mjestima. Sos se stvarno kuhao.', 'juni 2026.'], ['Vedran S.', 'Jedna porcija i salata, i ne treba večera.', 'oktobar 2026.']]),
      table('Uz lazanje', ['Prilog', 'Cijena'], [['zelena salata s limunom', '3,00 KM'], ['domaći hljeb iz peći', '1,50 KM'], ['dodatni parmezan', '1,00 KM']]),
    ],
    tip: 'Pusti ih dvije minute da se slegnu. Slojevi ostanu cijeli, a jezik čitav.',
  },
  {
    slug: 'tagliatelle', img: 'pizza-tagliatelle', name: 'Tagliatelle bolognese', cat: 'Tjestenina', price: 10, desc: 'Domaće trake i juneći sos koji se krčka tri sata.',
    intro: 'Isti sos kao za lazanje, ali ovdje dolazi do izražaja sam, bez bešamela. Trake režemo nožem, široke pola prsta, i kuhamo ih po narudžbi, dva i po minuta.',
    facts: [['Alergeni', 'gluten, jaja, mlijeko, celer'], ['Priprema', '12–15 min'], ['Porcija', '110 g svježe tjestenine'], ['Sir', 'parmezan, posebno']],
    sections: [{ title: 'Sastav', items: ['brašno tip 00 i jaja', 'mljevena junetina', 'luk, mrkva, celer', 'pelat i malo mlijeka', 'parmezan'] }],
    blocks: [
      text('Tijesto za trake',
        'Na sto grama brašna ide jedno jaje, i to je cijeli recept. Mijesimo desetak minuta dok ne bude glatko i elastično, pa ga zamotamo i ostavimo pola sata. Poslije ga razvlačimo na mašini do predzadnjeg broja. Ako je preanko, raspadne se u sosu.',
        'Svježa tjestenina se kuha vrlo kratko. Vadimo je minutu prije nego što je gotova i dovršimo u tavi sa sosom i kutlačom vode u kojoj se kuhala. Ta voda ima skrob i veže sos za trake, pa na dnu tanjira ne ostaje masna lokva.',
        'Bolonjska akademija kuhinje zabilježila je svoj recept za ragù pri privrednoj komori u Bologni 1982. godine. Mi ga se ne držimo u svemu. Kod nas je samo junetina, a mlijeko dodajemo na kraju jer omekša kiselinu paradajza.'),
      facts('Koliko sosa pravimo', [['Lonac', '12 litara'], ['Junetine po loncu', '5 kg'], ['Vrijeme na vatri', '3 sata'], ['Koliko traje', 'dva dana, u hladnjaku']]),
      faq('Pitanja', [['Ima li dječija porcija?', 'Ima, pola porcije za 6 KM, s blagim sosom.'], ['Mogu li špagete umjesto traka?', 'Špagete ne kuhamo. Sos se za trake bolje hvata.'], ['Nosite li tjesteninu u dostavu?', 'Da, u posudi s poklopcem, ali je najbolja u lokalu.']]),
      quotes('Komentari', [['Ena M.', 'Dijete od četiri godine pojelo cijelu pola porciju, što je kod nas vijest.', 'april 2026.'], ['Goran K.', 'Sos ne pliva, trake ga drže. Rijetko viđam.', 'septembar 2026.']]),
      text('Kad je najbolja',
        'Između dva i četiri popodne, kad je gužva od ručka prošla i kad kuhar ima vremena da svaku porciju zamota u tavi kako treba. Zimi je naručuju više od pizze, ljeti rjeđe. Ako je sos toga dana skuhan jutros, a ne jučer, reći ćemo vam, jer mnogi tvrde da je drugog dana bolji i mi se s njima slažemo.'),
    ],
  },
  {
    slug: 'gnocchi', img: 'pizza-gnocchi', name: 'Njoki u sosu od paradajza', cat: 'Tjestenina', price: 9, desc: 'Njoki od krompira, pelat, bosiljak i parmezan.',
    intro: 'Njoke pravimo od krompira koji se peče, a ne kuha. Tako ima manje vode, treba manje brašna i njoki ostanu mekani. Sos je isti pelat kao na pizzi, kratko prokuhan s bijelim lukom.',
    facts: [['Alergeni', 'gluten, jaja, mlijeko'], ['Priprema', '12 min'], ['Porcija', 'oko 300 g'], ['Bez mesa', 'da']],
    sections: [{ title: 'Sastav', items: ['krompir pečen u ljusci', 'brašno', 'žumance', 'pelat, bijeli luk, bosiljak', 'parmezan i maslinovo ulje'] }],
    blocks: [
      steps('Kako nastaju njoki', [['Pečenje krompira', 'Sat vremena u ljusci, na 200 °C.'], ['Protiskanje', 'Gulimo dok je vruć i protisnemo, nikad u blenderu jer postane ljepilo.'], ['Zamjes', 'Na kilogram krompira oko 250 g brašna i dva žumanca. Mijesimo što kraće.'], ['Rezanje', 'Valjak debljine palca, komadi od dva centimetra, pa preko viljuške za rebra.'], ['Kuhanje', 'U slanoj vodi dok ne isplivaju, još trideset sekundi i vani.']]),
      text('Zašto ih nema svaki dan',
        'Njoke ne zamrzavamo. Pravimo ih utorkom, četvrtkom i subotom ujutro, i tada stoje na meniju dva dana. Nedjeljom ih obično nema. Ako ste došli zbog njih, pitajte odmah na ulazu.',
        'Stari krompir, onaj brašnasti, najbolji je. Mladi krompir ima previše vode i traži toliko brašna da njoki budu tvrdi kao čepovi. Zato u junu i julu, dok stari krompir nestaje, znamo ih preskočiti po sedmicu dana.',
        'Za one koji ne jedu paradajz postoji varijanta s puterom i žalfijom iz naših sanduka. Nije na meniju, ali je napravimo kad imamo žalfije.'),
      quotes('Šta gosti pišu', [['Nedim H.', 'Mekani, nisu gumeni. To je cijela umjetnost kod njoka.', 'mart 2026.'], ['Sara B.', 'Uzela sam žalfiju i puter, sad to tražim svaki put.', 'novembar 2026.'], ['Ilma D.', 'Sos jednostavan i kiselkast, taman.', 'august 2026.']]),
      table('Varijante', ['Varijanta', 'Cijena', 'Napomena'], [['paradajz i bosiljak', '9,00 KM', 'osnovna'], ['puter i žalfija', '10,00 KM', 'kad ima žalfije'], ['gorgonzola', '11,00 KM', 'bogatija, manja porcija']]),
    ],
  },
  {
    slug: 'tiramisu', img: 'tiramisu', name: 'Tiramisu', cat: 'Deserti', price: 5, desc: 'Mascarpone, espresso, kakao.',
    intro: 'Pravimo ga svako jutro za sljedeći dan, jer mu treba noć u hladnjaku. Piškote se samo okrznu o kafu. Ako se natapaju, desert se do večeri pretvori u kašu.',
    facts: [['Alergeni', 'gluten, mlijeko, jaja'], ['Porcija', '160 g'], ['Kofein', 'da, pravi espresso'], ['Rok', 'jedan dan u hladnjaku']],
    sections: [{ title: 'Sastav', items: ['mascarpone', 'pasterizirana jaja', 'šećer', 'piškote', 'espresso', 'kakao'] }],
    blocks: [
      steps('Jutarnji posao', [['Kafa', 'Skuhamo litar jakog espressa i ohladimo ga do sobne temperature.'], ['Krema', 'Žumanca i šećer umutimo u blijedu pjenu, dodamo mascarpone pa čvrsto umućene bjelance.'], ['Slaganje', 'Red piškota, red kreme, pa opet.'], ['Hlađenje', 'Najmanje osam sati na četiri stepena.'], ['Kakao', 'Posipamo tek pred služenje, inače upije vlagu i potamni.']]),
      text('Odakle je',
        'Oko porijekla tiramisua i danas se spore Veneto i Furlanija. Najčešće se spominje Treviso i restoran Le Beccherie, oko 1970. godine. Ime bi se moglo prevesti kao „podigni me”, valjda zbog kafe i jaja.',
        'Gosti nas pitaju zašto je naš bljeđi i manje sladak nego onaj iz prodavnice. Stavljamo oko 30 grama šećera na porciju manje nego što smo na početku, i nikom nije falilo. Koristimo pasterizirana jaja, pogotovo ljeti.',
        'Za rođendane ga pravimo u velikoj posudi za osam do deset osoba. Naručuje se dva dana unaprijed, 38 KM, a posudu vratite kad stignete.'),
      quotes('Slatki komentari', [['Azra M.', 'Nije preslatko i ne leži teško. Pojela sam svoj i pola od sestre.', 'februar 2026.'], ['Hamza R.', 'Veliku posudu smo uzeli za mamin rođendan, ostala samo dva komada.', 'juni 2026.'], ['Tea V.', 'Kafa se osjeti, baš kako volim.', 'decembar 2025.']]),
      faq('O desertu', [['Može li bez kafe za djecu?', 'Možemo složiti s kakaom u mlijeku, ali to tražite dan ranije.'], ['Mogu li ga nositi?', 'Da, u plastičnoj posudi. Ljeti ga pojedite u roku od sata.']]),
    ],
  },
  {
    slug: 'pannacotta', img: 'pizza-pannacotta', name: 'Panna cotta', cat: 'Deserti', price: 4.5, desc: 'Kuhano vrhnje s vanilijom i sezonskim voćem.',
    intro: 'Najkraći recept u našoj kuhinji i najlakše ga je pokvariti. Vrhnje, mlijeko, šećer, vanilija i tačno odmjerena želatina. Gram više i dobiješ gumu.',
    facts: [['Alergeni', 'mlijeko'], ['Porcija', '130 g'], ['Gluten', 'ne sadrži brašno'], ['Želatina', 'goveđa, halal']],
    sections: [{ title: 'Sastav', items: ['slatko vrhnje', 'mlijeko', 'šećer', 'mahuna vanilije', 'goveđa želatina', 'voćni preljev'] }],
    blocks: [
      text('Mjera',
        'Na litar tečnosti, pola vrhnja i pola mlijeka, idu četiri i po lista želatine, odnosno oko devet grama. Listove potopimo u hladnu vodu pet minuta, a vrhnje zagrijemo do tačke prije ključanja. Vanilija se prerezanom mahunom kuha zajedno sa šećerom i ostavi petnaest minuta poklopljena.',
        'Kalupe punimo dok je smjesa mlaka. Ako se sipa vruća, na vrhu se uhvati kora, a vanilija potone na dno. Noć u hladnjaku i ujutro se okreće na tanjirić. Da lakše izađe, kalup na pet sekundi umočimo u vruću vodu.'),
      table('Preljevi kroz godinu', ['Mjeseci', 'Preljev'], [['decembar–februar', 'karamela ili pečene jabuke'], ['mart–maj', 'jagode, čim krenu domaće'], ['juni–august', 'maline i kupine'], ['septembar–novembar', 'šljive kuhane s cimetom']]),
      faq('Često pitaju', [['Šta znači ime?', 'Kuhano vrhnje, na italijanskom. Obično se vezuje za Pijemont, na sjeveru Italije.'], ['Je li bez glutena?', 'U receptu nema brašna, ali se sprema u istoj kuhinji gdje se radi s brašnom, pa za celijakiju ne garantujemo.'], ['Koliko traje?', 'Dva dana u hladnjaku, poklopljena.']]),
      quotes('Utisci', [['Lana Ć.', 'Sa šljivama u oktobru, nešto najbolje za pet maraka u gradu.', 'oktobar 2026.'], ['Irfan K.', 'Drhti kako treba kad kucneš tanjir.', 'april 2026.'], ['Dalila N.', 'Lagan kraj poslije porodične pizze.', 'august 2026.']]),
      text('Zašto je na meniju',
        'Uveli smo je zbog gostiju koji ne piju kafu, a htjeli su nešto slatko što nije tiramisu. Danas se prodaje skoro jednako. Malinu za ljetni preljev uzimamo od porodice s Majevice, svakog jula po dvadeset kilograma, i pola odmah zamrznemo za zimske rođendane. Ako ste alergični na voće, poslužit ćemo je bez preljeva, samo s listom mente iz sanduka uz zid.'),
    ],
  },
]


// Iz svijeta: sixteen well-known dishes from around the world, cooked in the same kitchen. Prices in KM, as in town.
const world = (slug: string, name: string, price: number, from: string, desc: string, intro: string, allergens: string, sastav: string[], extra: Partial<Item> = {}): Item => ({
  slug, img: 'svijet-' + slug, name, cat: 'Iz svijeta', price, desc, intro,
  facts: [['Porijeklo', from], ['Alergeni', allergens], ['Priprema', extra.meta ?? '15–20 min']],
  sections: [{ title: 'Sastav', items: sastav }], ...extra,
})
const worldItems: Item[] = [
  world('burger', 'Ćošak burger', 12, 'SAD', 'Junetina 180 g, cheddar, karamelizirani luk, domaća lepinja.', 'Meso meljemo sami svako jutro, od plećke i malo rebara. Lepinju pečemo u istoj peći kao pizzu, pa ima dima na rubu.', 'gluten, mlijeko, jaja, senf', ['180 g junetine, mljevene ujutro', 'cheddar', 'karamelizirani luk', 'kiseli krastavci', 'domaća lepinja', 'pomfrit uz burger'], { badge: 'Novo', options: { label: 'Porcija', values: [{ name: 'Jednostruki' }, { name: 'Dupli, 2 × 180 g', add: 5 }] } }),
  world('sushi', 'Sushi set', 18, 'Japan', '12 komada: nigiri s lososom, maki s krastavcem i avokadom.', 'Petkom i subotom, dok traje riba. Rižu kuhamo s rižinim octom i hladimo lepezom, kako se uči.', 'riba, soja, susam', ['4 nigiri s lososom', '4 maki s krastavcem', '4 maki s avokadom', 'soja sos, wasabi, đumbir'], { meta: '20 min' }),
  world('tacos', 'Tacos al pastor', 11, 'Meksiko', 'Tri kukuruzne tortilje, mariniran juneći vrat, ananas, korijander.', 'Meso mariniramo u čiliju i ananasu cijelu noć, a tortilje grijemo na suhoj ploči tek kad stigne narudžba.', 'može sadržavati gluten', ['3 kukuruzne tortilje', 'mariniran juneći vrat', 'pečeni ananas', 'crveni luk i korijander', 'limeta'], {}),
  world('pad-thai', 'Pad thai', 14, 'Tajland', 'Rižini rezanci, škampi, jaje, kikiriki, limeta.', 'Wok na najjačoj vatri, dvije minute i gotovo. Ljutinu dodajemo po želji, sa strane.', 'rakovi, jaja, kikiriki, soja', ['rižini rezanci', 'škampi', 'jaje', 'klice soje', 'tamarind sos', 'kikiriki i limeta'], {}),
  world('ramen', 'Ramen', 15, 'Japan', 'Pileća supa kuhana 8 sati, rezanci, jaje, mladi luk.', 'Supa se kuha od jutra. Kad nestane, nestane, pa ramen ima samo navečer od 17 sati.', 'gluten, jaja, soja, susam', ['pileća supa, 8 sati', 'pšenični rezanci', 'mekano kuhano jaje', 'piletina sa žara', 'mladi luk i nori'], { meta: '15 min' }),
  world('paella', 'Paella', 22, 'Španija', 'Riža sa šafranom, piletina, škampi i boranija, za dvoje.', 'Pravimo je u plitkoj tavi za dvije osobe. Dno treba malo zagorjeti, Španci tome kažu socarrat.', 'rakovi, mekušci', ['riža bomba', 'šafran', 'piletina', 'škampi i dagnje', 'boranija i paprika'], { meta: '35 min', options: { label: 'Porcija', values: [{ name: 'Za dvoje' }, { name: 'Za četvero', add: 18 }] } }),
  world('pho', 'Pho bo', 13, 'Vijetnam', 'Goveđa supa s cimetom i anisom, rižini rezanci, svježe bilje.', 'Tanko narezana govedina kuha se u vrućoj supi tek u zdjeli, pred vama.', 'soja, riba', ['goveđa supa s cimetom i zvjezdastim anisom', 'rižini rezanci', 'tanka govedina', 'klice, bosiljak, limeta'], {}),
  world('fish-chips', 'Fish & chips', 15, 'Engleska', 'Oslić u pivskom tijestu, debeli pomfrit, tartar sos.', 'Tijesto miješamo s hladnim pivom da bude hrskavo, a pomfrit pržimo dvaput.', 'riba, gluten, jaja', ['oslić u pivskom tijestu', 'debeli pomfrit', 'tartar sos', 'grašak s mentom', 'limun'], {}),
  world('butter-chicken', 'Butter chicken', 16, 'Indija', 'Piletina u kremastom sosu od paradajza, uz rižu i naan.', 'Piletinu mariniramo u jogurtu i začinima i pečemo u peći, pa tek onda ide u sos.', 'mlijeko, gluten', ['piletina u jogurtu i garam masali', 'sos od paradajza, putera i vrhnja', 'basmati riža', 'naan iz peći'], { badge: 'Ljuto po želji' }),
  world('gyros', 'Gyros', 9, 'Grčka', 'Svinjetina ili piletina, tzatziki, paradajz, luk, pomfrit u piti.', 'Pitu grijemo u peći. Na zahtjev pravimo i s piletinom.', 'gluten, mlijeko', ['meso s ražnja', 'tzatziki', 'paradajz i luk', 'malo pomfrita', 'pita'], { options: { label: 'Meso', values: [{ name: 'Piletina' }, { name: 'Svinjetina' }] } }),
  world('falafel', 'Falafel', 8, 'Bliski istok', 'Pet loptica od leblebija, humus, salata, pita.', 'Leblebije namačemo noć prije i ne kuhamo ih, zato su falafeli zeleni iznutra.', 'gluten, susam', ['falafel od leblebija i peršuna', 'humus', 'tahini', 'salata od paradajza i krastavca', 'pita'], { badge: 'Vegansko' }),
  world('doner', 'Döner kebab', 7, 'Turska', 'Junetina s ražnja, salata, jogurt sos, u lepinji.', 'Ražanj slažemo sami, od juneće plećke. Jedan od najbržih obroka na meniju.', 'gluten, mlijeko', ['junetina s ražnja', 'kupus, paradajz, luk', 'jogurt sos s bijelim lukom', 'lepinja'], { meta: '5–10 min' }),
  world('snicla', 'Bečka šnicla', 17, 'Austrija', 'Teleća šnicla u mrvicama, krompir salata, brusnice.', 'Šniclu tučemo tanko i pržimo na maslacu, pa pohovanje „napuhne” i odvoji se od mesa.', 'gluten, jaja, mlijeko', ['teleća šnicla', 'krušne mrvice', 'krompir salata', 'brusnice i limun'], {}),
  world('burrito', 'Burrito', 12, 'Meksiko', 'Piletina, riža, grah, kukuruz, salsa, sve u tortilji.', 'Velik i zasitan. Može i bez mesa, s pečenim povrćem.', 'gluten, mlijeko', ['pšenična tortilja', 'piletina na žaru', 'riža i crni grah', 'kukuruz', 'salsa i kiselo vrhnje'], { options: { label: 'Punjenje', values: [{ name: 'Piletina' }, { name: 'Povrće' }] } }),
  world('poke', 'Poke bowl', 16, 'Havaji', 'Losos ili tuna, riža, avokado, edamame, susam.', 'Ribu režemo na kocke tek pri narudžbi. Lagano, a zasitno.', 'riba, soja, susam', ['riža za sushi', 'losos ili tuna', 'avokado', 'edamame', 'krastavac, susam, soja sos'], {}),
  world('churros', 'Churros', 6, 'Španija', 'Prženo tijesto s cimetom i toplom čokoladom za umakanje.', 'Prže se po narudžbi, pa ih jedite dok su topli.', 'gluten, mlijeko', ['tijesto prženo na ulju', 'šećer s cimetom', 'topla čokolada'], { meta: '10 min' }),
]

// More of the menu: pasta, sweet pancakes from America and the German-speaking lands, and cakes. Short on purpose:
// a dish shows what is in it, and the rest waits behind "Više o jelu".
type Tail<T extends unknown[]> = T extends [unknown, ...infer R] ? R : never
const dish = (cat: string, slug: string, img: string, name: string, price: number, desc: string, intro: string, allergens: string, sastav: string[], extra: Partial<Item> = {}): Item => ({
  slug, img: img || undefined, icon: cat === 'Deserti' ? 'stack' : 'pasta', name, cat, price, desc, intro,
  facts: [['Alergeni', allergens], ['Priprema', extra.meta ?? '15–20 min']],
  sections: [{ title: 'Sastav', items: sastav }], ...extra,
})
const pasta = (...a: Tail<Parameters<typeof dish>>) => dish('Tjestenina', ...a)
const pan = (...a: Tail<Parameters<typeof dish>>) => dish('Palačinke', ...a)
const sweet = (...a: Tail<Parameters<typeof dish>>) => dish('Deserti', ...a)
const menuItems: Item[] = [
  pasta('carbonara', 'tj-carbonara', 'Spaghetti carbonara', 13, 'Jaja, pecorino, guanciale, crni biber. Bez vrhnja.', 'Rimski način: krema od žumanaca i sira, umiješana van vatre da se jaja ne zgrušaju.', 'gluten, jaja, mlijeko', ['spaghetti', 'žumanca', 'pecorino romano', 'guanciale (svinjski obraz) ili goveđa pršuta', 'crni biber'], { badge: 'Klasik', options: { label: 'Meso', values: [{ name: 'Guanciale' }, { name: 'Goveđa pršuta' }] } }),
  pasta('aglio-olio', 'tj-aglio', 'Aglio, olio e peperoncino', 10, 'Bijeli luk, maslinovo ulje, čili, peršun.', 'Najjednostavnija tjestenina u Italiji, jede se iza ponoći. Kod nas uz dodatak škampa za 5 KM.', 'gluten', ['spaghetti', 'ekstra djevičansko maslinovo ulje', 'bijeli luk', 'ljuta papričica', 'peršun'], { options: { label: 'Dodatak', values: [{ name: 'Bez dodatka' }, { name: 'Sa škampima', add: 5 }] } }),
  pasta('pesto', 'tj-pesto', 'Trofie al pesto', 13, 'Domaći pesto od bosiljka, pinjoli, parmezan.', 'Pesto tučemo u avanu ujutro, od bosiljka iz naših sanduka.', 'gluten, mlijeko, orašasti plodovi', ['trofie', 'bosiljak', 'pinjoli', 'parmezan i pecorino', 'maslinovo ulje', 'bijeli luk']),
  pasta('frutti-di-mare', 'tj-mare', 'Spaghetti frutti di mare', 19, 'Škampi, dagnje, lignje, cherry paradajz, bijelo vino.', 'Morski plodovi stižu utorkom i petkom. Kuhamo ih u tavi zajedno s tjesteninom, da upije ukus.', 'gluten, rakovi, mekušci', ['spaghetti', 'škampi', 'dagnje', 'lignje', 'cherry paradajz', 'bijelo vino, bijeli luk, peršun'], { badge: 'Preporuka', meta: '20 min' }),
  pasta('arrabbiata', 'tj-arrabbiata', 'Penne all\'arrabbiata', 10, 'Ljuti sos od pelata, bijelog luka i čilija.', 'Ime znači „ljutita”. Ljutinu možete tražiti blažu.', 'gluten', ['penne rigate', 'San Marzano pelat', 'bijeli luk', 'ljuta papričica', 'peršun'], { badge: 'Ljuto' }),
  pasta('penne-vodka', 'tj-vodka', 'Penne alla vodka', 14, 'Kremasti ružičasti sos od paradajza, vrhnja i kapi votke.', 'Hit iz Njujorka osamdesetih. Votka ishlapi, a ostane puniji ukus paradajza.', 'gluten, mlijeko', ['penne', 'pelat', 'slatko vrhnje', 'votka (ishlapi)', 'parmezan', 'ljuta papričica po želji']),
  pasta('mac-cheese', 'tj-mac', 'Mac & cheese', 12, 'SAD: makaroni zapečeni u tri sira, hrskave mrvice odozgo.', 'Američka klasika iz peći. Uz nju ide i hrskava slanina za 3 KM.', 'gluten, mlijeko', ['makaroni', 'cheddar', 'gauda', 'parmezan', 'bešamel', 'krušne mrvice'], { meta: '20 min', options: { label: 'Dodatak', values: [{ name: 'Bez dodatka' }, { name: 'Sa slaninom', add: 3 }] } }),
  pasta('kasespaetzle', 'tj-spaetzle', 'Käsespätzle', 13, 'Njemačka i Austrija: domaći špeclji, ementaler, prženi luk.', 'Špeclje pravimo sami, provučene kroz rende pravo u vodu. Sir se topi u slojevima.', 'gluten, jaja, mlijeko', ['domaći špeclji', 'ementaler i bergkäse', 'prženi luk', 'vlasac']),
  pasta('ravioli', 'tj-ravioli', 'Ravioli sa špinatom i rikotom', 14, 'Ručno punjeni, u maslacu sa žalfijom.', 'Punimo ih ujutro, dvadeset komada po porciji.', 'gluten, jaja, mlijeko', ['domaće tijesto s jajima', 'rikota', 'špinat', 'maslac i žalfija', 'parmezan']),
  pasta('tagliatelle-tartufo', 'tj-tartufo', 'Tagliatelle s tartufima', 22, 'Domaće trake, kremasti sos od crnog tartufa, parmezan.', 'Za posebne prilike. Tartuf se rende za stolom.', 'gluten, jaja, mlijeko', ['domaće tagliatelle', 'crni tartuf', 'maslac', 'parmezan'], { badge: 'Premium' }),

  pan('pancakes', 'pal-usa', 'American pancakes', 8, 'SAD: tri debele palačinke, maslac i javorov sirup.', 'Prave se s mlaćenicom, pa narastu i ostanu mekane. Uz slaninu za 3 KM.', 'gluten, jaja, mlijeko', ['3 palačinke s mlaćenicom', 'maslac', 'javorov sirup'], { badge: 'USA', options: { label: 'Dodatak', values: [{ name: 'Klasične' }, { name: 'Sa slaninom', add: 3 }] } }),
  pan('blueberry-pancakes', 'pal-blueberry', 'Blueberry pancakes', 9, 'SAD: palačinke s borovnicama, šlag i sirup.', 'Borovnice idu u tijesto dok se peče, pa ostanu cijele.', 'gluten, jaja, mlijeko', ['3 palačinke s borovnicama', 'šlag', 'javorov sirup'], { badge: 'USA' }),
  pan('kaiserschmarrn', 'pal-kaiserschmarrn', 'Kaiserschmarrn', 9, 'Austrija: carska iscjepkana palačinka, šećer u prahu, kompot od šljiva.', 'Bečki klasik: debela palačinka s grožđicama, iscjepkana u tavi i karamelizirana.', 'gluten, jaja, mlijeko', ['tijesto s jajima', 'grožđice', 'maslac', 'šećer u prahu', 'kompot od šljiva'], { badge: 'DACH', meta: '20 min' }),
  pan('palatschinken', 'pal-palatschinken', 'Palatschinken s marelicom', 6, 'Austrija: tanke palačinke s džemom od marelice.', 'Dvije tanke, kao kod bake u Beču. Džem od marelice iz Wachaua.', 'gluten, jaja, mlijeko', ['2 tanke palačinke', 'džem od marelice', 'šećer u prahu'], { badge: 'DACH' }),
  pan('apfelpfannkuchen', 'pal-apfel', 'Apfelpfannkuchen', 8, 'Njemačka: palačinka s pečenim jabukama i cimetom.', 'Kriške jabuke peku se zajedno s tijestom, pa se karameliziraju.', 'gluten, jaja, mlijeko', ['palačinka', 'jabuke', 'cimet i šećer', 'vanilija sos'], { badge: 'DACH' }),
  pan('nutella-banana', 'pal-nutella', 'Palačinke Nutella i banana', 6, 'Domaći klasik: dvije palačinke, Nutella, banana, lješnik.', 'Najčešće naručivane kod djece, i kod tate.', 'gluten, jaja, mlijeko, orašasti plodovi', ['2 palačinke', 'Nutella', 'banana', 'mljeveni lješnik']),

  sweet('hurmasice', 'hurmasice', 'Hurmašice', 4, 'Četiri komada, natopljene agdom, s orahom.', 'Pečemo ih po bakinom receptu, s pravim maslacem. Agda je hladna, kolači topli, pa upiju taman koliko treba.', 'gluten, jaja, mlijeko, orašasti plodovi', ['tijesto s maslacem', 'orasi', 'agda od šećera i limuna'], { badge: 'Domaće' }),
  sweet('jabukovaca', 'desert-jabukovaca', 'Jabukovača', 4, 'Tanke jufke, rendane jabuke, cimet, šećer u prahu.', 'Jufke razvlačimo sami. Jabuke rendamo krupno da ostanu sočne.', 'gluten', ['domaće jufke', 'jabuke', 'cimet', 'šećer u prahu']),
  sweet('tufahija', 'tufahije', 'Tufahija', 5, 'Jabuka kuhana u šećernoj vodi, punjena orasima, sa šlagom.', 'Stari bosanski desert. Jabuka mora ostati cijela, a mekana do sredine.', 'mlijeko, orašasti plodovi', ['jabuka', 'orasi', 'šećerni sirup', 'šlag']),
  sweet('baklava', 'baklava', 'Baklava', 5, 'Tri komada: jufke, orasi, agda.', 'Pečemo je petkom, u velikoj tepsiji. Za praznike je naručite dva dana ranije.', 'gluten, mlijeko, orašasti plodovi', ['jufke', 'orasi', 'maslac', 'agda']),
  sweet('san-sebastian', 'desert-san-sebastian', 'San Sebastian cheesecake', 7, 'Baskijski: zagorena kora, kremasta sredina.', 'Peče se na jakoj vatri, pa vrh pocrni, a sredina ostane kao krema. Nema podloge od keksa.', 'jaja, mlijeko', ['krem sir', 'jaja', 'slatko vrhnje', 'šećer', 'malo brašna'], { badge: 'Novo' }),
  sweet('cheesecake', 'desert-cheesecake', 'New York cheesecake', 7, 'Podloga od keksa, krem sir, preljev od jagoda.', 'Gust i bogat, kako ga prave u Njujorku. Preljev mijenjamo po sezoni.', 'gluten, jaja, mlijeko', ['podloga od keksa i maslaca', 'krem sir', 'jaja', 'preljev od jagoda']),
]

const home: Block[] = [
  steps('Od brašna do tanjira', [
    ['Ponedjeljak ujutro', 'Mijesimo tijesto za srijedu: brašno tip 00, hladna voda, so i mrvica kvasca. Na kilogram brašna ide 650 ml vode, 28 g soli i manje od jednog grama svježeg kvasca.'],
    ['Prvi odmor', 'Dva sata na sobnoj temperaturi u velikoj posudi, pokriveno vlažnom krpom.'],
    ['Hladnjak', 'Loptice od 180, 250 i 450 g slažemo u plastične sanduke i držimo na četiri stepena oko 48 sati. Tu tijesto dobije okus.'],
    ['Buđenje', 'Tri sata prije pečenja sanduci izlaze vani. Hladna loptica se vraća kad je razvlačiš i kida se.'],
    ['Razvlačenje', 'Samo rukama, od sredine prema rubu, da zrak ostane u rubu. Oklagiju nemamo.'],
    ['Peć', 'Pod peći drži oko 430 °C. Pizza stoji devedesetak sekundi, a pizzaiolo je dva puta okrene.'],
  ]),
  { type: 'cards', title: 'Ko je za peći i u kuhinji', intro: 'Nas je sedmero, plus dvojica na dostavi. Ovo su oni koje ćete najčešće vidjeti.', items: [
    { title: 'Emir', meta: 'vlasnik, od 2011.', img: 'pizza-brasno', text: 'Ujutro mijesi tijesto i ne da nikome da to radi umjesto njega, osim kad je na godišnjem, pa zove svaka dva sata da pita kakvo je.' },
    { title: 'Dino', meta: 'za peći devet godina', img: 'pizza-drva', text: 'Loži vatru od osam ujutro. Po boji kupole zna kad je peć spremna i termometar gleda samo da nas zadovolji.' },
    { title: 'Teta Sena', meta: 'tjestenina i sosovi', img: 'pizza-tagliatelle', text: 'Njen bolonjez krčka tri sata. Ako pitate za recept, dobit ćete ga, ali bez jedne sitnice.' },
  ] },
  gallery('Iz naše kuhinje', [
    ['pizza-mozzarella', 'Fior di latte stiže utorkom i petkom, cijedimo ga preko noći.'],
    ['pizza-vegetariana', 'Vegetariana netom izašla iz peći.'],
    ['pizza-gnocchi', 'Njoki od pečenog krompira, utorkom, četvrtkom i subotom.'],
    ['pizza-pannacotta', 'Panna cotta s malinama.'],
    ['pizza-kafa', 'Kafa poslije ručka, u džezvi s rahatlokumom ili kockama šećera.'],
    ['pizza-rukola', 'Bašta, naša kućna pizza s rukolom.'],
  ]),
  table('Dostava po naseljima', ['Naselje', 'Vrijeme', 'Minimum'], [
    ['Centar i Trg slobode', '25–30 min', '10 KM'], ['Stupine', '30 min', '12 KM'], ['Sjenjak', '30–35 min', '12 KM'], ['Slatina', '30–35 min', '12 KM'],
    ['Brčanska Malta', '35 min', '15 KM'], ['Batva i Solina', '35–40 min', '15 KM'], ['Irac i Miladije', '40 min', '18 KM'], ['Pecara i Mosnik', '40–45 min', '20 KM'],
  ], 'Dostava je 2 KM, a iznad 30 KM je besplatna. Petkom i subotom od 19 do 21 h računajte na desetak minuta više. Utorkom i četvrtkom uz dvije porodične treća je gratis.'),
  text('Peć na bukova drva',
    'Peć smo zidali u proljeće 2011. godine. Kupola je od šamotne opeke, pod od ploča debelih šest centimetara, a izolacije ima toliko da je ujutro, dvanaest sati nakon gašenja, još topla kad staviš ruku. Od hladne peći do radne temperature treba joj skoro tri sata, pa Dino dolazi prvi.',
    'Ložimo samo bukvu koja se sušila najmanje godinu i po. Mokro drvo dimi, a dim ostaje na pizzi kao gorčina. U jesen nam stigne dvanaestak metara drva i slažemo ih iza lokala, što je svake godine posao za cijeli vikend i jednu veliku porodičnu za sve koji dođu nositi.',
    'Vatra gori sa strane, ne u sredini. Plamen se penje uz kupolu i peče gornju stranu dok pod peče donju. Zato se pizza okreće: strana prema vatri bi za dvadeset sekundi bila crna. Crne tačkice na rubu nisu greška. Ako je cijeli rub taman, recite nam, jer to jeste.'),
  { type: 'cards', title: 'Navratite', intro: 'Pizzeria je u Tuzli, na pet minuta hoda od Trga slobode. Ljeti radi i terasa s četrnaest stolova.', items: [
    { title: 'Poslije šetnje po trgu', img: 'pizza-trg', text: 'Od fontane do nas ne treba ni jedna cijela pjesma u slušalicama. Vikendom sjednite prije sedam ako hoćete sto bez čekanja.', meta: 'centar grada' },
    { title: 'Ljeti poslije jezera', img: 'pizza-jezero', text: 'Kupači s Panonskih jezera dolaze gladni i mokre kose. Za njih uvijek imamo hladan sok od bazge.', meta: 'juni–septembar' },
    { title: 'Zimi uz peć', img: 'pizza-zima', text: 'Kad padne snijeg, najbolji su stolovi do peći. Ima ih samo tri i ne rezervišemo ih.', meta: 'decembar–februar' },
  ] },
  quotes('Šta su nam napisali', [
    ['Mahir J.', 'Dolazim od prvog mjeseca rada. Porasle su cijene, kao i svugdje, ali tijesto je isto.', 'decembar 2026.'],
    ['Amila S.', 'Dostava na Slatinu za pola sata, pizza topla, rub hrskav.', 'novembar 2026.'],
    ['Petar L.', 'Bio sam u prolazu iz Zagreba, sad svraćam svaki put.', 'august 2026.'],
    ['Zerina H.', 'Ljubazni su i kad dođeš sa dvoje male djece koja ispuštaju viljuške.', 'septembar 2026.'],
    ['Kemal D.', 'Jednom je pizza kasnila sat, javili su unaprijed i sljedeću nisu naplatili.', 'februar 2026.'],
    ['Nina R.', 'Jedino mjesto gdje sin pojede i rub.', 'juni 2026.'],
  ]),
  faq('Prije nego što naručite', [
    ['Radite li praznicima?', 'Radimo svaki dan od 10 do 23 h, osim prvog dana oba Bajrama, kad otvaramo u 15 h. Prvog januara ne otvaramo prije podneva.'],
    ['Može li pizza napola?', 'Porodična može biti napola, a naplaćuje se skuplja polovina. Srednju i malu ne dijelimo.'],
    ['Ima li tijesto bez glutena?', 'Nemamo. U maloj kuhinji brašno leti posvuda i ne bismo mogli pošteno reći da je nešto bez glutena.'],
    ['Primate li kartice?', 'U lokalu da. Na dostavi samo gotovinu, pa javite ako vam treba kusur na veću novčanicu.'],
    ['Može li rođendan?', 'Do dvadeset osoba, ponedjeljkom do četvrtka. Dogovorite se s Emirom u lokalu.'],
  ]),
  text('Sitne napomene sezone',
    'Od decembra do februara na tabli kraj ulaza stoji i domaća juha od paradajza s krutonima od našeg tijesta, 4 KM. Njoke pravimo tri puta sedmično, vrganje stavljamo samo kad ih imamo, a sok od bazge traje dok ne potroši ono što smo ukuhali u maju, obično do februara. Kad nešto nestane, ne mijenjamo ga kupovnim.'),
]

const pages: NonNullable<Cover['pages']> = [
  { slug: 'dostava', title: 'Dostava i preuzimanje', blocks: [
    text('Kako dostavljamo',
      'Imamo dvojicu dostavljača na skuterima, a petkom i subotom i trećeg, s autom. Pizza ide iz peći pravo u kutiju, kutija u termo torbu, i torba na skuter. Ne čekamo da se skupi pet narudžbi za isti kraj. Najviše nosimo dvije adrese odjednom, i to samo ako su jedna drugoj usput.',
      'Narudžbe za dostavu primamo do 22.30. Poslije toga peć još radi za goste u lokalu, ali dostavljači idu kući. Online narudžbe preko stranice trenutno su isključene zbog nadogradnje sistema. Meni i cijene ovdje su aktuelni, pa odaberite kod kuće i navratite po pizzu.'),
    table('Zone i uslovi', ['Zona', 'Naselja', 'Cijena dostave'], [['A', 'Centar, Stupine, Sjenjak', '2 KM, besplatno od 25 KM'], ['B', 'Slatina, Brčanska Malta, Batva, Solina', '2 KM, besplatno od 30 KM'], ['C', 'Irac, Miladije, Pecara, Mosnik', '3 KM, besplatno od 40 KM'], ['D', 'Kula, Tušanj i dalje po dogovoru', '4 KM']], 'Vremena po naseljima su na početnoj stranici. Računaju se od potvrde narudžbe.'),
    steps('Put jedne narudžbe', [['Potvrda', 'Pročitamo vam narudžbu i kažemo vrijeme. Ako je gužva, kažemo pravo vrijeme, ne ono koje želite čuti.'], ['Priprema', 'Tijesto razvlačimo tek kad je dostavljač tu ili na povratku.'], ['Pakovanje', 'Rukola, parmezan u listićima i ulje s feferonima idu odvojeno.'], ['Predaja', 'Dostavljač čeka na ulazu zgrade. Plaćanje gotovinom.']]),
    text('Ako nešto ne valja',
      'Pogrešna pizza, hladna pizza ili ona koja se u torbi presavila: javite isti dan i pošaljemo novu ili vratimo novac. Sliku nije potrebno slati, vjerujemo. Ako ste dobili tačno ono što ste naručili, ali vam se ne sviđa, svejedno nam recite, to nam je korisnije od ocjene na internetu.',
      'Kašnjenje veće od dvadeset minuta preko obećanog vremena znači da je dostava na naš račun.'),
    text('Preuzimanje u lokalu', 'Narudžbu možete i sami preuzeti, tada ne plaćate dostavu i dobijate domaći hljeb iz peći uz porodičnu pizzu. Spremna je za dvadesetak minuta. Ispred lokala ima mjesta za kratko zaustavljanje, ali petkom navečer računajte na krug oko bloka. Kutije su od nereciklirane sirovine samo iznutra, obloga je papirna, pa cijelu kutiju bez ostataka hrane možete u papir.'),
  ] },
  { slug: 'tijesto-i-pec', title: 'Tijesto i peć', blocks: [
    text('Zašto 48 sati',
      'Kad smo otvarali, tijesto smo mijesili ujutro za isto veče, s punom kockom kvasca. Raslo je brzo, mirisalo na pekaru i ležalo u stomaku do ponoći. Jedne sedmice smo pogriješili količine i dio tijesta ostao u hladnjaku dva dana. Ispekli smo ga da ga ne bacimo i tu je stara metoda završila.',
      'Na hladnom kvasac radi sporo, a enzimi iz brašna za to vrijeme razlažu dio skroba i proteina. Tijesto postane rastegljivije, rub se napuše, pokora dobije boju i bez dodanog šećera ili ulja. Poslije sedamdeset i dva sata počne kiseliti i kidati se, pa smo stali na dva dana.'),
    table('Naš omjer za deset kilograma brašna', ['Sastojak', 'Količina', 'Napomena'], [['Brašno tip 00', '10 kg', 'jačina za dugu fermentaciju'], ['Voda', '6,5 l', 'ljeti ledena, zimi oko 15 °C'], ['So', '280 g', 'morska, sitna'], ['Svježi kvasac', '8 g', 'ljeti i manje'], ['Ulje', '0', 'ne ide u tijesto']], 'Iz ovoga izađe šezdesetak loptica za srednju pizzu.'),
    text('Brašno tip 00',
      'Oznaka 00 u Italiji govori koliko je brašno fino mljeveno i koliko ima mineralnih ostataka, to jest koliko je bijelo. Ne govori sama po sebi koliko je jako. Za dugo odmaranje treba brašno s dovoljno proteina, pa na vreći gledamo i taj broj, oko trinaest grama na sto.',
      'Udruženje prave napuljske pizze propisuje peć na drva zagrijanu do 485 °C i pečenje od 60 do 90 sekundi. Mi nismo članovi i ne tvrdimo da smo napuljska pizzeria. Naša pizza je nešto hrskavija, jer gosti u Tuzli ne vole da im parče visi.'),
    gallery('Oko peći', [['pizza-drva', 'Bukva, sušena najmanje godinu i po.'], ['pizza-brasno', 'Loptice tijesta odmaraju u kutiji, kao prve godine.'], ['margherita', 'Ispit svake ture: Margherita.']]),
    faq('Pitaju nas', [['Mogu li kupiti lopticu tijesta?', 'Možete, 2 KM komad, ako naručite do podne.'], ['Kako ga ispeći u kućnoj pećnici?', 'Na najjačoj temperaturi, na vrelom kamenu ili okrenutom plehu, gornji grijač uključen. Oko sedam minuta.'], ['Koristite li gluten ili poboljšivače?', 'Ne dodajemo ništa osim onoga u tabeli.'], ['Šta radite s viškom?', 'Pretvorimo ga u hljepčiće za supu i osoblje.']]),
  ] },
  { slug: 'alergeni', title: 'Alergeni i sastojci', blocks: [
    text('Pročitajte ovo ako imate alergiju',
      'Kuhinja nam je mala, četrnaest kvadrata s peći u uglu. Brašno je u zraku, isti sto se koristi za sve pizze, a lopata ide pod svaku. Zato tragove glutena, mlijeka i jaja može imati bilo koje jelo. Ako imate tešku alergiju ili celijakiju, iskreno vam preporučujemo da kod nas ne jedete, ma koliko nam žao bilo.',
      'Za blaže intolerancije rado prilagodimo jelo. Recite to naglas, i konobaru i u napomeni, ne podrazumijevajte.'),
    table('Alergeni po jelima', ['Jelo', 'Gluten', 'Mlijeko', 'Jaja', 'Ostalo'], [['Margherita', 'da', 'da', 'ne', '–'], ['Pizza Mama', 'da', 'da', 'da', '–'], ['Capricciosa', 'da', 'da', 'ne', '–'], ['Quattro formaggi', 'da', 'da', 'ne', 'orasi na upit'], ['Diavola', 'da', 'da', 'ne', '–'], ['Funghi', 'da', 'da', 'ne', '–'], ['Calzone', 'da', 'da', 'ne', '–'], ['Vegetariana', 'da', 'da', 'ne', 'pesto: orašasti'], ['Bašta', 'da', 'da', 'ne', '–'], ['Lazanje', 'da', 'da', 'da', 'celer'], ['Tagliatelle', 'da', 'da', 'da', 'celer'], ['Njoki', 'da', 'da', 'da', '–'], ['Tiramisu', 'da', 'da', 'da', 'kofein'], ['Panna cotta', 'ne', 'da', 'ne', 'želatina']]),
    text('Porijeklo mesa i želatine',
      'U našoj kuhinji postoji samo juneće i pileće meso, od dobavljača s halal certifikatom. Želatina u panna cotti je goveđa, s istom potvrdom. Kobasicu za Diavolu pravi naš mesar, a šunka je pileća, s najmanje osamdeset posto mesa. Certifikate čuvamo u lokalu i možete ih vidjeti.'),
    faq('Posebni zahtjevi', [['Vegetarijansko?', 'Margherita, Funghi, Vegetariana, Quattro formaggi, njoki i oba deserta. Parmezan se tradicionalno pravi sa životinjskim sirilom, pa strogi vegetarijanci neka traže bez njega.'], ['Posno?', 'Funghi ili Vegetariana bez sira, na maslinovom ulju.'], ['Bez laktoze?', 'Nemamo sir bez laktoze. Parmezan je ima vrlo malo, ali za mozzarellu to ne važi.'], ['Za djecu?', 'Pola porcije tjestenine i mala pizza bez ljutog.']]),
  ] },
  { slug: 'kontakt', title: 'Kako do nas', blocks: [
    text('Poruke idu preko stranice',
      'Ne držimo poseban telefon za upite, jer ga za pećima niko ne bi stigao podići. Poruke i narudžbe primamo preko ove stranice. Obrazac je trenutno isključen dok nadograđujemo sistem, pa za rezervacije, rođendane i pohvale najbrže prolazi da navratite i pitate za Emira, koji je tu svaki dan osim nedjelje popodne.',
      'Na poruke odgovaramo između 10 i 12 sati, prije nego što krene ručak. Ako pišete o narudžbi od sinoć, navedite naselje i šta ste naručili, da je lakše nađemo u bilježnici.'),
    facts('Radno vrijeme', [['Ponedjeljak–četvrtak', '10–23 h'], ['Petak i subota', '10–23 h'], ['Nedjelja', '10–23 h'], ['Posljednja dostava', '22.30 h'], ['Prvi dan Bajrama', 'od 15 h'], ['1. januar', 'od 12 h']]),
    text('Gdje smo i kako doći',
      'U Tuzli smo, pet minuta pješke od Trga slobode, u prizemlju s drvenim sandučićima začina uz zid. Prepoznat ćete nas po mirisu bukve. Gradskim autobusom siđite na stajalištu u centru i krenite prema trgu. Autom je najlakše parkirati na javnom parkingu i prošetati, jer ispred lokala ima mjesta samo za kratko preuzimanje.',
      'Ulaz je u ravni s trotoarom, pa se s dječijim kolicima ulazi bez dizanja. Toalet je u prizemlju. Imamo dvije stolice za bebe, a treću smo obećali nabaviti još ljetos i eto, nismo.'),
    faq('Rezervacije i grupe', [['Rezervišete li stolove?', 'Za šest i više osoba, do petka za vikend.'], ['Može li pas na terasu?', 'Može, na uzici. Unutra ne.'], ['Primate li studentske kartice?', 'Ponedjeljkom i srijedom od 12 do 16 h studenti imaju 10 posto popusta na pizze.']]),
    gallery('Da nas lakše nađete', [['pizza-trg', 'Trg slobode, odakle se najčešće kreće prema nama.'], ['pizza-jezero', 'Tuzlanska brda iznad Panonskih jezera, ljetna ruta naših gostiju.']]),
  ] },
  { slug: 'pitanja', title: 'Česta pitanja', blocks: [
    faq('Narudžbe i plaćanje', [
      ['Zašto ne mogu naručiti preko stranice?', 'Sistem za online narudžbe je u nadogradnji. Kad proradi, pisat će na vrhu stranice.'],
      ['Koliko unaprijed mogu naručiti?', 'Do dva dana, s tačnim vremenom preuzimanja. Za više od deset pizza javite dan ranije.'],
      ['Imate li popust za veće narudžbe?', 'Od deset porodičnih jedanaesta je na račun kuće.'],
      ['Vrijedi li akcija utorka i četvrtka za dostavu?', 'Vrijedi, ali samo uz dvije porodične. Treća je ona jeftinija.'],
      ['Mogu li platiti dijelom karticom, dijelom gotovinom?', 'U lokalu možete.'],
    ]),
    faq('Jela', [
      ['Koja je pizza najbolja za prvi put?', 'Margherita. Ako vam se svidi ona, svidjet će vam se i ostale.'],
      ['Mogu li zamijeniti sastojak?', 'Jedan sastojak mijenjamo bez doplate, ako je sličnoj cijeni.'],
      ['Imate li supe i salate?', 'Zelenu i miješanu salatu cijelu godinu, a supu od paradajza zimi.'],
      ['Koliko je ljuta Diavola?', 'Srednje. Može blaže i jače.'],
      ['Može li manja porcija lazanja?', 'Ne, pečemo ih u posudama jedne veličine.'],
    ]),
    faq('Lokal', [
      ['Imate li Wi-Fi?', 'Imamo, lozinka je ispisana na dnu menija.'],
      ['Je li dozvoljeno pušenje?', 'Unutra ne. Na terasi da, ali ne za stolovima do ulaza.'],
      ['Smije li se donijeti vlastita torta?', 'Smije za rođendane, uz dogovor. Tanjire i viljuškice damo mi.'],
      ['Tražite li radnike?', 'Kad tražimo, stoji ceduljica na vratima. Početnike za peć učimo tri mjeseca.'],
    ]),
    text('Niste našli odgovor', 'Napišite nam preko stranice ili pitajte u lokalu. Pitanja koja se ponove tri puta dopisujemo ovdje, pa se ovaj spisak mijenja nekoliko puta godišnje. Posljednji put dopunjen u novembru 2026. Ako ste naišli na cijenu ili radno vrijeme koje se ne slaže s onim u lokalu, važi ono u lokalu, a nama javite da ispravimo.'),
  ] },
  { slug: 'privatnost', title: 'Privatnost i kolačići', blocks: [
    text('Ukratko', 'Pizzeria smo, a ne firma koja trguje podacima. Skupljamo što je potrebno da vam donesemo hranu i ništa preko toga. Ne šaljemo reklamne poruke, ne pravimo profile gostiju i nikome ne prodajemo spiskove. Ovaj tekst je napisan običnim jezikom, da ga neko i pročita.'),
    table('Šta, zašto i koliko dugo', ['Podatak', 'Zašto', 'Koliko dugo'], [['ime ili nadimak', 'da znamo koga zovemo na ulazu', 'do isporuke'], ['naselje i ulaz', 'dostava', 'do 30 dana, zbog reklamacija'], ['sadržaj narudžbe', 'priprema i knjigovodstvo', 'koliko zakon traži za račune'], ['poruke sa stranice', 'da odgovorimo', 'najviše šest mjeseci']]),
    text('Kolačići i preglednik',
      'Stranica ne koristi kolačiće za oglašavanje ni za praćenje po internetu. Nema ugrađenih dugmadi društvenih mreža koje bi javljale drugima da ste bili ovdje. Vaš preglednik sam čuva slike i druge dijelove stranice da se sljedeći put brže otvori, što možete obrisati u njegovim postavkama.',
      'Sadržaj korpe postoji samo dok je stranica otvorena. Kad je osvježite ili zatvorite, korpa je prazna i mi o njoj ništa ne znamo.'),
    text('Vaša prava', 'Možete tražiti da vidite šta o vama imamo zapisano, da to ispravimo ili obrišemo. Zahtjev pošaljite preko stranice ili ga recite u lokalu, a odgovor dobijate u roku od trideset dana, obično za dva. Račune koje zakon nalaže čuvati ne možemo obrisati prije roka. Za djecu mlađu od šesnaest godina narudžbu treba da potvrdi odrasla osoba.'),
    faq('Dodatno', [['Snima li lokal kamerom?', 'Jedna kamera gleda kasu. Snimak se briše nakon sedam dana.'], ['Ko vidi moje podatke?', 'Emir, osoba na kasi i dostavljač, i to samo ono što mu treba za tu vožnju.'], ['Šta ako se ovaj tekst promijeni?', 'Datum promjene upišemo na dno. Trenutna verzija je od 1. septembra 2026.']]),
  ] },
  { slug: 'uslovi', title: 'Uslovi korištenja', blocks: [
    text('O stranici', 'Ova stranica predstavlja Pizzeriju Ćošak: meni, cijene, radno vrijeme i način dostave. Tekstove i fotografije lokala ne prenosite kao svoje. Fotografije s Wikimedia Commons imaju vlastite licence, navedene na stranici Fotografije. Fotografije jela su ilustracije i pizza na vašem stolu neće biti identična, jer je svaku razvukao čovjek.'),
    text('Cijene i ponude',
      'Cijene su u konvertibilnim markama s uračunatim PDV-om. Važi cijena koja je bila istaknuta u trenutku narudžbe. Ponude i popusti se ne sabiraju: ako je utorak i vi ste student, biramo za vas povoljniju varijantu. Pića u dostavi naplaćujemo po istim cijenama kao u lokalu.',
      'Zadržavamo pravo da jelo privremeno skinemo s menija kad nemamo sastojak. Umjesto njega nećemo bez pitanja poslati nešto drugo.'),
    steps('Narudžba i otkaz', [['Sklapanje', 'Narudžba važi kad je potvrdimo.'], ['Otkaz', 'Besplatan dok tijesto nije razvučeno, obično prvih pet minuta.'], ['Nepreuzeto', 'Ako dvaput ne preuzmete naručeno, sljedeći put tražimo uplatu unaprijed.'], ['Prigovor', 'Isti dan. Odgovaramo u roku od osam dana, kako zakon nalaže.']]),
    faq('Sitna slova, krupno', [['Koji zakon važi?', 'Zakoni Bosne i Hercegovine i Federacije BiH, uključujući zaštitu potrošača.'], ['Šta ako stranica ne radi?', 'Ne odgovaramo za prekide interneta. Lokal radi i kad stranica ne radi.'], ['Smijem li ostaviti komentar?', 'Smijete. Brišemo uvrede, reklame i tuđe lične podatke, a kritike ostavljamo.'], ['Vrijede li poklon bonovi?', 'Trenutno ih ne izdajemo.']]),
    text('Za kraj', 'Ako se ne slažemo oko nečega, prvo sjednite s nama uz kafu. Za trinaest i po godina rada do suda nije došlo nijednom, a većina nesporazuma riješila se novom pizzom. Uslovi važe od 1. septembra 2026.'),
  ] },
]

// Longer notes added under each dish and page, kept apart so the menu above stays readable.
const moreItems: Record<string, Block[]> = {
  margherita: [
    text('Kako je jesti i s čim',
      'Ne režemo je na sitno. Šest parčadi za srednju i gotovo. Kad stigne na sto, sačekaj pola minute da se sir umiri, pa uzmi parče, presavij ga po dužini i jedi rukom. Tako u Napulju kažu a libretto, kao knjižicu. Viljuška i nož su na stolu za one koji hoće, niko vas neće gledati ispod oka.',
      'Uz nju ide kisela voda ili domaći sok od bazge. Kola je preslatka za pelat koji nije kuhan, ali to je moje mišljenje, a gost plaća i gost bira. Djeci od nje obično pravimo malu s isječenim parčadima unaprijed, samo recite koliko im je godina.',
      'Ako ostane, što se rijetko desi, umotaj parčad u papir, ne u foliju. Folija ih ispoti i ujutro imaš gumu. Najbolje se vraća u vrelu tavu, bez ulja, dok dno ne zapucketa.'),
    faq('Kratka pitanja o Margheriti', [['Mogu li dobiti više sira?', 'Dupla mozzarella je 2,50 KM na srednjoj. Iskreno, ne preporučujemo, sredina bude mokra.'], ['Imate li bivolju mozzarellu?', 'Samo kad nam je donesu, najčešće u maju. Doplata 3 KM.'], ['Zašto su na rubu crne tačke?', 'To su mjehurići tijesta koji su dotakli plamen. Gorke su samo ako ih je previše.']]),
  ],
  'pizza-mama': [
    text('Zašto jaje ne ide u peć',
      'Ljudi nas pitaju zašto jaje nije razbijeno preko pizze, kao u nekim drugim mjestima. Probali smo. Na 430 stepeni bjelance se za minut i po ne stigne stegnuti do kraja, a kad pizzu ostavimo duže, rub izgori. Kuhano jaje nema tih nevolja i svaki put je isto.',
      'Jaja uzimamo od porodice iz okoline koja nam ih donosi ponedjeljkom i petkom, po šezdeset komada. Kuhamo ih ujutro i držimo u hladnjaku, nikad od jučer. Kolutove slažemo tako da svako parče dobije barem jedan, i Dino to broji ozbiljnije nego što biste očekivali.'),
    steps('Ako je praviš kod kuće', [['Tijesto', 'Kupi lopticu kod nas ili zamijesi dan ranije s vrlo malo kvasca.'], ['Pećnica', 'Zagrij pleh na najjačoj temperaturi najmanje pola sata.'], ['Nadjev', 'Manje je bolje. Šunka i gljive u jednom sloju, bez gomilanja.'], ['Jaje', 'Kuhano, narezano i dodano po vađenju, pa prstohvat origana.']]),
    text('Malo istorije lokala na jednom tanjiru', 'Kad nam je lokal imao pet godina, htjeli smo je preimenovati u nešto učenije. Emirova mama je rekla da onda neće dolaziti subotom. Ime je ostalo, a ona i danas sjedi za stolom do prozora i kaže kad je šunka narezana predebelo.'),
  ],
  capricciosa: [
    text('Kako izgleda dobra Capricciosa',
      'Svako parče treba imati barem jednu maslinu ili komad artičoke. Ako vam stigne pizza s pola gdje je sve na hrpi, a pola prazno, to je naša greška i javite. Pravilo u kuhinji je da se sastojci slažu kao kazaljke na satu, redom, pa ostaci u sredinu.',
      'Po težini je ovo jedna od bogatijih pizza, srednja ima blizu šest stotina grama kad izađe iz peći. Dvoje umjereno gladnih s jednom salatom bit će zadovoljno, a petnaestogodišnjak poslije treninga pojest će je sam i pitati ima li još.',
      'Za one koji ne vole kiselo, masline možemo zamijeniti kukuruzom ili još jednom šakom gljiva. Šunku ne preporučujemo izostaviti, jer onda ostanu dvije kisele stvari bez protuteže.'),
    table('Zamjene bez doplate', ['Umjesto', 'Možete dobiti'], [['maslina', 'kukuruz ili gljive'], ['artičoka', 'pečenu papriku'], ['šunke', 'kuhano jaje'], ['gljiva', 'svježi paradajz']]),
    text('Kada je najviše naručuju', 'Nedjeljom popodne, porodice. Vjerovatno zato što u njoj svako nađe nešto svoje, pa nema svađe oko izbora. U decembru, kad se firme počnu javljati za zajedničke ručkove, pravimo ih i po petnaest odjednom, i tada tražimo da se najavite dan ranije, jer artičoke otvaramo po potrebi i ne držimo veliku zalihu.'),
  ],
  'quattro-formaggi': [
    text('Sir po sir, iz iskustva',
      'Parmezan uzimamo u komadima od kilogram i rendamo sami. Gotovo rendani iz kesice nema miris i često u sebi ima nešto što sprečava da se zalijepi. Parmigiano Reggiano mora odležati najmanje dvanaest mjeseci, a naš je obično od dvadeset i četiri, pa ima one male kristale koji krckaju.',
      'Mozzarella na bijeloj pizzi nosi više posla nego na crvenoj, jer nema pelata da drži vlagu. Zato je stavljamo tanje, a tijesto malo duže stoji u peći, na dijelu dalje od plamena. Gornja površina treba dobiti smeđe mrlje, ne smeđu koru.',
      'Travnički sir ima svoje ćudi: ljeti je slaniji, zimi mekši. Kad stigne nova kanta, prvo je probamo na hljebu, pa po tome odmjerimo koliko ide na pizzu. To nije nauka, to je jezik.'),
    faq('Za one koji se dvoume', [['Je li preteška za večeru?', 'Jeste obilna. Poslije devet bih uzeo malu.'], ['Može li s pelatom?', 'Može, onda je to druga pizza, ali niko se neće buniti.'], ['Ima li buđi?', 'Gorgonzola ima plemenitu plavu plijesan. Ako je ne volite, umjesto nje stavimo još travničkog.']]),
  ],
  diavola: [
    text('Ljutina i ljudi',
      'Imamo gosta koji dolazi četvrtkom i nosi svoju teglu feferona jer su mu naši slabi. Imamo i gošću kojoj je i jedan previše, pa joj stavimo pola. Oboje su dobrodošli. Ljutina je jedina stvar na meniju koju stvarno prilagođavamo čovjeku, jer se ne vidi spolja koliko ko podnosi.',
      'Ako pretjerate, voda ne gasi ništa, ona samo razvuče ljutinu po ustima. Uzmite zalogaj ruba bez nadjeva ili čašu mlijeka, koju vam donesemo bez naplate i bez komentara. Djeci Diavolu ne preporučujemo ni blagu, jer se feferoni iz tegle ne znaju koliki su dok ne zagrizeš.',
      'Kad kobasica poskupi, a to se desilo dva puta ove godine, radije dignemo cijenu pizze za marku nego da uzimamo jeftiniju. Probali smo jednu takvu i na pizzi je pustila narandžastu mast po svemu.'),
    gallery('Od čega je', [['pizza-drva', 'Ista vatra koja peče pizzu dimi i mesarevu pušnicu, samo u drugom selu.'], ['pizza-mozzarella', 'Mozzarella ublažava ljutinu, zato je ne štedimo.']]),
  ],
  funghi: [
    text('O vrganjima i beračima',
      'Gljive s planine uzimamo samo od jednog berača, čovjeka koji bere trideset godina i koji vrati pola korpe ako u neki komad sumnja. Od nepoznatih ljudi ne kupujemo ništa, ma koliko lijepo izgledalo. Vrganje čistimo nožem i četkicom, narežemo i odmah stavljamo na pizzu, bez sušenja i bez zamrzavanja.',
      'Šampinjone kupujemo u sanducima od tri kilograma, bijele, zatvorenih klobuka. Kad se klobuk otvori i listići posmeđe, imaju jači okus, ali na pizzi izgledaju tužno, pa njih trošimo u sosu za tjesteninu.'),
    steps('Zašto ih ne dinstamo', [['Sirovi', 'U peći ispare dio vode i zadrže zalogaj.'], ['Prethodno prženi', 'Skupe se na pola i postanu masni.'], ['Debljina', 'Tri milimetra: tanji izgore, deblji ostanu gnjecavi.'], ['Raspored', 'Jedan sloj, bez preklapanja, da para ima kuda.']]),
    text('Kad je skinemo s menija', 'Dva-tri puta godišnje dobavljač javi da gljiva nema ili da su loše. Tada Funghi ne postoji toga dana, i to piše na tabli. Ljuti se poneki gost, razumijemo ga, ali pizza od gljiva iz konzerve nije ono što smo mu obećali kad je sjeo.'),
  ],
  calzone: [
    text('Kako ga jesti, da se ne opečeš',
      'Zasijeci ga po sredini nožem i otvori na dvije polovine. Para izađe, sir se malo stisne i za dvije minute je taman. Ko zagrize odmah s kraja, sutra neće osjećati nepce. Upozoravamo svakog, a svaki drugi ne sluša.',
      'Rikota je ovdje razlog zašto je nadjev kremast, a ne gumen. Ocijedimo je preko noći u gazi, kao i mozzarellu. Jednom smo je stavili direktno iz kutije i calzone je na tanjiru ispustio pola šolje vode, na bijeli stolnjak, pred mladim parom. Od tada se cijedi.',
      'Za veliku glad ide uz njega mala zelena salata s limunom. Ako ste dvoje, uzmite jedan calzone i jednu malu Margheritu, pa podijelite oboje.'),
    faq('O calzoneu', [['Koliko dugo ostane topao u dostavi?', 'Duže od otvorene pizze, petnaest do dvadeset minuta.'], ['Može li bez šunke?', 'Može, sa šampinjonima ili špinatom kad ga imamo.'], ['Zašto pelat stoji odozgo?', 'Unutra bi razvodnio nadjev, a ovako svako umače koliko hoće.']]),
  ],
  vegetariana: [
    text('Jedno ljeto s tikvicama',
      'Prve godine smo tikvice stavljali sirove i debelo. Gosti su ih skidali i slagali na rub tanjira. Teta Sena je onda uzela posao u svoje ruke: rendala ih, pa rezala, pa solila, dok nismo došli do ploški tankih kao list papira koje se ocijede prije peći. Od tada ih niko ne skida.',
      'Domaći paradajz za ovu pizzu uzimamo tek kad zamiriše na pijaci, obično sredinom jula. Do tada ide cherry iz uvoza, koji bar ima slatkoću. Sjemenke vadimo, jer iz njih curi voda koja se na pizzi skupi u lokvice.',
      'Kad neko traži vegansku verziju, iskreno kažemo da sir ne možemo zamijeniti ničim dobrim, pa je pravimo bez njega, s više povrća i maslinovim uljem. Tijesto je samo brašno, voda, so i kvasac.'),
    faq('O povrću', [['Odakle je paprika?', 'S pijace, od istog prodavca četiri ljeta, crvena i mesnata.'], ['Stavljate li luk?', 'Crveni luk na upit, tanko narezan.'], ['Ima li patlidžana?', 'U augustu i septembru, ako ga dobijemo, umjesto tikvica.']]),
  ],
  basta: [
    text('Bašta iza lokala',
      'Danas u sanducima rastu bosiljak, peršun, žalfija i dvije vrste rukole. Zalijevamo ih uveče, kad se zatvori terasa. Jedne godine je grad pobio sve za dvadeset minuta i do jula smo kupovali, pa je sljedeće proljeće nad sanducima razapeta mreža koja i danas stoji malo nakrivo.',
      'Gosti ponekad ubiru list usput. Ne ljutimo se, ali molimo da ne čupaju cijeli struk. Djeci rado dopustimo da uberu bosiljak za svoju pizzu, Dino ga onda stavi naočigled, i to dijete više ne pita za kečap.',
      'Rukola je gorka i ne vole je svi. Ako je ne volite, ne uzimajte ovu pizzu, uzmite Vegetarianu. Nema smisla naručiti kućnu pa skidati s nje ono po čemu je kućna.'),
  ],
  lazanje: [
    text('Teta Sena o lazanjama',
      '„Lazanje ne trpe žurbu”, kaže Sena i tu rasprava završava. Došla je kod nas poslije dvadeset godina u fabričkoj menzi, gdje je, kako kaže, kuhala za petsto ljudi i niko joj nije rekao hvala. Ovdje joj kažu svaki dan, pa se pravi da ne čuje.',
      'Sos se ne soli dok ne prođu dva sata, jer se ukuhavanjem okus skuplja. Muškatni oraščić rendamo u bešamel direktno, pola oraha na dvije litre mlijeka. Ko to ne voli, nema pomaka, posude se pune odjednom.',
      'Lazanje možete naručiti i u velikom plehu za kućnu slavu ili okupljanje: osam porcija, 75 KM, dva dana unaprijed. Pleh dobijete nepečen ili pečen, kako vam odgovara, s ceduljom koliko i na čemu da ga ostavite u pećnici.'),
  ],
  tagliatelle: [
    steps('U tavi, zadnje dvije minute', [['Sos prvo', 'Kutlača sosa u vruću tavu, da se probudi.'], ['Trake', 'Iz lonca pravo u tavu, s malo vode od kuhanja.'], ['Zamah', 'Protresemo nekoliko puta dok se sos ne uhvati.'], ['Tanjir', 'Gnijezdo u sredinu, ostatak sosa preko, parmezan posebno.']]),
    text('Zašto ne špagete', 'Glatka i okrugla tjestenina pusti mesni sos da klizne na dno. Široka traka s hrapavom površinom drži ga na sebi. U Bologni će vam isto reći, i tamo ćete špagete bolonjeze teško naći na jelovniku kuće koja drži do sebe. Gostima koji ih traže to objasnimo jednom i ne vraćamo se na temu. Ako baš insistirate na nečemu drugom, imamo njoke, koji sos drže u brazdama od viljuške.'),
  ],
  gnocchi: [
    text('Sitnica koja mijenja sve',
      'Brašno dodajemo u tri navrata i stajemo čim se tijesto prestane lijepiti za sto. Svaka kašika više, a njoki su tvrđi. Probni komad bacimo u vodu prije nego što isječemo cijelu turu: ako se raspadne, treba još brašna, ako je gumen, zakasnili smo.',
      'Na viljušku se povlače jednim potezom palca. Brazde nisu ukras, one drže sos. Kad Sena dobije novog učenika, on prvi mjesec samo povlači njoke preko viljuške, njih nekoliko hiljada, dok pokret ne postane jednak.',
      'Jedu se odmah. Njoki koji stoje u sosu pola sata popiju ga i nabubre, pa ih ne preporučujemo za dostavu na drugi kraj grada. Do Sjenjaka i Stupina stignu u redu.'),
    faq('O njocima', [['Imaju li jaja?', 'Imaju, žumanca. Verziju bez jaja ne pravimo.'], ['Ima li dječija porcija?', 'Ima, pola za 5 KM.'], ['Prodajete li ih sirove?', 'Utorkom do podne, 8 KM za pola kilograma. Kuhajte ih isti dan.']]),
  ],
  tiramisu: [
    text('Mjere za jednu posudu',
      'Za veliku posudu ide kilogram mascarponea, osam jaja, dvjesta grama šećera i četrdesetak piškota. To piše na papiru zalijepljenom iznutra na vratima hladnjaka, požutjelom, rukom Emirove sestre, koja je recept donijela iz Trsta i nikad ga nije htjela mijenjati.',
      'Kafu kuhamo na istom aparatu kao i za goste, a ne od instant praha. Razlika se osjeti tek na trećoj kašičici, ali se osjeti. Kakao je nezaslađeni, i nema ga štedjeti: prosijemo ga kroz sitnu cjediljku s visine od pedeset centimetara, da padne ravnomjerno.',
      'Trudnicama i maloj djeci, ako brinu zbog jaja, iako su pasterizirana, predlažemo panna cottu. Bolje da biraju bez dvoumljenja.'),
    table('Narudžba za kuću', ['Veličina', 'Porcija', 'Cijena'], [['čašica', '1', '5,00 KM'], ['srednja posuda', '4–5', '20,00 KM'], ['velika posuda', '8–10', '38,00 KM']], 'Posude naručite dva dana unaprijed, preuzimaju se od 12 h.'),
  ],
  pannacotta: [
    steps('Okretanje na tanjir', [['Rub', 'Tankim nožem jednom obiđemo ivicu kalupa.'], ['Topla voda', 'Pet sekundi, ne više, da se omekša samo vanjski sloj.'], ['Okret', 'Tanjir gore, pa zajedno naglavačke i jedan kratak trzaj.'], ['Preljev', 'Preko i oko, tek pred služenje.']]),
    text('Kad ne uspije', 'Bude i to. Ako se u kalupu vide dva sloja, mlijeko i vrhnje su se razdvojili jer je smjesa bila prevruća. Takvu ne služimo, pojedemo je sami poslije smjene i niko se nije žalio. Ako drhti previše i razlije se po tanjiru, želatine je bilo premalo, obično zato što je neko listove cijedio prejako i dio ostavio na ruci. Zato ih danas važemo suhe, a ne brojimo. Gostima koji žele da ga ponesu pakujemo je u kalupu, s preljevom posebno, pa je okrenu kod kuće.'),
  ],
}
const morePages: Record<string, Block[]> = {
  dostava: [
    text('Vrijeme kad je gužva', 'Petak i subota od sedam do devet navečer su najteži. Tada u peć ide pizza svakih pola minute, a dostavljači se vraćaju samo po torbe. Ako znate da vam gosti dolaze u osam, naručite do šest i zatražite isporuku u tačno vrijeme. Bolje držimo obećan sat nego obećano „odmah”.', 'Zimi, kad na Irac i Miladije put zaledi, skuter ostaje u dvorištu i vozimo autom, što traje duže. Kad je snijeg visok, znamo zatvoriti zonu C i D na to veče i javiti vam odmah pri narudžbi, da ne čekate uzalud.'),
    faq('O dostavi', [['Dostavljate li u firme?', 'Da, i na portirnicu. Račun dajemo na licu mjesta.'], ['Mogu li dati napojnicu?', 'Možete, sva ide dostavljaču.'], ['Šta ako nema struje za zvono?', 'Dostavljač čeka pet minuta i pokušava ponovo. Napišite sprat i ulaz.'], ['Donosite li pribor?', 'Na zahtjev, papirne tanjire i salvete bez naplate.']]),
  ],
  'tijesto-i-pec': [
    text('Loženje, sat po sat', 'U osam ide prva vatra, od sitnih cjepanica, u sredini peći. Do devet se dodaju veće, a kupola iz crne od čađi postaje svijetla, što znači da je čađ izgorjela. Oko deset i po žar se gurne na lijevu stranu, pod se očisti vlažnom metlom i peć je spremna. Tokom dana dodajemo jednu cjepanicu otprilike svakih petnaest minuta.', 'Pepeo vadimo ujutro, hladan, i dio odnese komšija koji ga sipa u vrt. Dimnjak čistimo dva puta godišnje. Od 2011. dva puta smo mijenjali ploče na podu, jer se na mjestu gdje najčešće spuštamo pizzu istroše i postanu neravne.'),
    steps('Kako prepoznati dobro tijesto', [['Na dodir', 'Mekano, elastično, ne lijepi se za prste brašnom posute ruke.'], ['Na oko', 'Sitni mjehuri ispod površine.'], ['Na miris', 'Blago kiselkast, nikad oštar.'], ['Pri razvlačenju', 'Pušta se bez otpora i ne vraća se.']]),
  ],
  alergeni: [
    text('Kako radimo da bismo smanjili miješanje', 'Kutija s gorgonzolom ima svoju kašiku, orasi stoje u zatvorenoj tegli na zasebnoj polici, a pesto se pravi u ponedjeljak ujutro, kad je kuhinja čista. To smanjuje mogućnost, ne uklanja je. Konobari imaju na kasi isti spisak koji vidite ovdje i dopunjavaju ga istog dana kad se recept promijeni.', 'Posljednja veća promjena bila je u oktobru 2026, kad smo u pesto umjesto indijskih oraščića stavili bademe. Ko ima alergiju samo na jednu vrstu, neka to zna.'),
    faq('Još o sastojcima', [['Ima li u tijestu mlijeka ili jaja?', 'Nema. Samo brašno, voda, so i kvasac.'], ['Koje ulje koristite?', 'Maslinovo na pizzi i u sosu, suncokretovo za prženje krutona.'], ['Ima li pojačivača okusa?', 'U onome što sami pravimo nema. Za šunku gledamo deklaraciju i biramo bez njih.'], ['Ima li soje?', 'U našim receptima nema, ali proizvođač šunke radi i sa sojom.']]),
    table('Sosovi i dodaci', ['Dodatak', 'Sadrži'], [['ulje s feferonima', 'bijeli luk'], ['pesto', 'bademe i parmezan'], ['krutoni', 'gluten'], ['kakao posip', 'može sadržati tragove mlijeka']]),
  ],
  kontakt: [
    text('Za firme i škole', 'Za zajedničke ručkove pripremamo ponudu dan ranije: koliko ljudi, do kada, i ima li neko alergiju. Školama koje dolaze na kraju polugodišta radimo male pizze po 5 KM, uz sok, od ponedjeljka do četvrtka prije podne, kad je lokal prazan. Dvaput smo primili i razred da vidi peć. Djeca su pitala može li se u nju ući. Ne može.'),
    text('Kad nas nije lako naći', 'Tokom dana kad se u centru nešto organizuje i ulice zatvore, dostava kasni, a do lokala se dolazi pješke. Ljeti smo ponekad puni do ulice, pa goste uputimo na klupe uz zid, s čašom soka dok čekaju. Krajem augusta zatvaramo sedmicu dana zbog godišnjeg, tačne datume okačimo na vrata i na vrh ove stranice dvije sedmice ranije.'),
    faq('Saradnja i poruke', [['Kupujete li od malih proizvođača?', 'Da. Donesite uzorak i cijenu, ujutro do 11.'], ['Sponzorišete li klubove?', 'Ponekad pizzama, novcem rijetko.'], ['Koliko brzo odgovarate?', 'U roku od dva radna dana.']]),
  ],
  pitanja: [
    faq('Djeca i porodice', [['Imate li dječiji meni?', 'Nemamo poseban, ali male porcije i male pizze po nižoj cijeni rado složimo.'], ['Ima li kutak za igru?', 'Nema prostora. Imamo bojice i papirne podmetače za crtanje.'], ['Može li se podgrijati hrana za bebu?', 'Naravno, dajte konobaru teglicu.']]),
    faq('Kuhinja', [['Smijemo li gledati kako pečete?', 'Peć je vidljiva iz sale, stol broj tri ima najbolji pogled.'], ['Zašto nemate kečap na stolu?', 'Imamo ga iza pulta. Pitajte i dobit ćete, ali se Dino na to ne osmjehuje.'], ['Šta se desi s neprodatom hranom?', 'Dio podijelimo osoblju, a tijesto od viška pretvorimo u hljepčiće.']]),
  ],
  privatnost: [
    text('Kako čuvamo ono što zapišemo', 'Narudžbe se upisuju u bilježnicu kod kase i u računovodstveni program. Bilježnica na kraju mjeseca ide u ladicu koja se zaključava, a poslije tri mjeseca se uništi. Računar na kasi otključava se lozinkom koju imaju dvije osobe. Dostavljač dobija papirić s naseljem i ulazom i baca ga kad preda pizzu.', 'Ako bi se desilo da neko neovlašten dođe do podataka, obavijestili bismo pogođene goste i nadležnu agenciju za zaštitu ličnih podataka. To se do sada nije desilo.'),
    text('Fotografije gostiju', 'Ponekad na zidu lokala stoje fotografije s rođendana. Stavljamo ih samo ako je neko sam pitao, a skidamo ih čim kaže. Na ovoj stranici nema fotografija gostiju ni osoblja u licu. Ako vas je neko slikao u lokalu i objavio, to nismo mi i obratite se toj osobi, a mi ćemo je rado zamoliti da sliku ukloni ako je poznajemo.'),
  ],
  uslovi: [
    text('Reklamacije i povrat novca', 'Novac vraćamo istog dana u gotovini ili, za plaćanje karticom, preko banke, što traje nekoliko dana. Ne vraćamo novac za jelo koje je pojedeno do kraja pa tek onda ocijenjeno kao loše, ali ćemo saslušati i sljedeći put počastiti desertom. Za kašnjenje izazvano vremenom, nestankom struje ili zatvorenim putem obavijestit ćemo vas i ponuditi otkaz bez troška.'),
    text('Ponašanje u lokalu', 'Lokal je porodični. Molimo da se ne galami do granice kad susjedni sto ne čuje sam sebe, i da se ljudi iz osoblja ne vrijeđaju. Gosta koji to čini zamolit ćemo da plati ono što je naručio i ode. To se u trinaest i po godina desilo tri puta. Kućni ljubimci ostaju na terasi. Vlastita hrana i piće ne unose se, osim torte za rođendan i hrane za bebe.'),
  ],
}
for (const i of items) i.blocks = [...(i.blocks ?? []), ...(moreItems[i.slug] ?? [])]
for (const p of pages) p.blocks.push(...(morePages[p.slug] ?? []))

// What guests asked and wrote under single dishes over the years.
const notes: Record<string, Block[]> = {
  capricciosa: [text('Jedna sitnica za kraj', 'Ako je naručujete za dostavu, zamolite da masline stave na jednu stranu kad neko u kući ne jede. Lakše je to uraditi kod nas nego ih kasnije brati prstima po vrelom siru.')],
  'quattro-formaggi': [text('Šta ostane za sutra', 'Hladno parče četiri sira mnogima je bolje od toplog, i mi smo među njima. Ako ga ipak grijete, neka bude u pećnici na 200 stepeni, pet minuta, na rešetki. Na tanjiru u mikrovalnoj sirevi se odvoje, a ulje ostane na dnu. Ne stavljajte ga u hladnjak bez poklopca, jer gorgonzola sve okolo namiriše.')],
  diavola: [
    quotes('Još s ljutog stola', [['Ahmed B.', 'Jedem je uz čašu ajrana od kuće, ne ljute se.', 'juli 2026.'], ['Sabina O.', 'Za mog muža duplo, za mene pola. Napravili su na jednoj porodičnoj.', 'januar 2026.']]),
    faq('Prije nego što zagrizete', [['Je li kobasica sušena ili svježa?', 'Sušena i dimljena, sedam dana.'], ['Može li umjesto kobasice pileća šunka?', 'Može, ali onda su to samo feferoni na šunki.'], ['Idu li feferoni prije peći?', 'Da, da puste miris u sir.'], ['Ima li bijelog luka?', 'U kobasici ima. U sosu samo na upit.']]),
  ],
  funghi: [text('Jedno mišljenje iz kuhinje', 'Teta Sena tvrdi da je Funghi pizza po kojoj se vidi je li peć dobro naložena. Ako je peć slaba, gljive se kuhaju umjesto da se peku i sve pliva. Ako je prejaka, rub pocrni dok sredina još nije gotova. Kad je taman, listići se na ivicama malo uvrnu i dobiju boju lješnika. Dino to zove njenim testom i pravi se da ga ne zanima rezultat.')],
  calzone: [
    text('Za kućnu pećnicu', 'Ko hoće da ga pravi kod kuće, neka uzme manju lopticu, oko 200 grama, i peče na vrelom plehu dvanaestak minuta na najjačem. Nadjev mora biti suh: sir ocijeđen, šunka bez vode, gljive prethodno ostavljene na papiru. Rub pritisnite viljuškom i vrh premažite s malo ulja da porumeni.'),
    quotes('O preklopljenoj', [['Admir T.', 'Jednom sam mislio da ću i drugi. Nisam.', 'mart 2026.'], ['Vesna Đ.', 'Podijelimo ga muž i ja uz salatu, taman za večeru.', 'septembar 2026.'], ['Harun M.', 'Unutra bude vruće kao u peći, pazite s djecom.', 'februar 2026.']]),
  ],
  vegetariana: [
    steps('Jutro s povrćem', [['Sedam sati', 'Paprike u peć dok se grije.'], ['Osam', 'Guljenje i soljenje.'], ['Devet', 'Tikvice na ploške i u cjedilo.'], ['Pola deset', 'Gljive i paradajz, pa sve u hladnjak u odvojenim posudama.']]),
    text('Šta sa viškom', 'Povrće koje do kraja dana ne ode na pizzu ne čuva se za sutra, osim pečene paprike u ulju. Zato ga u danima kad je kiša i gostiju malo pripremimo upola manje, pa predveče znamo ostati bez tikvica. Recite nam ako vam je baš stalo, narežemo novu turu, traje deset minuta.'),
    quotes('Još utisaka', [['Jelena M.', 'Dobro posoljena i nije masna.', 'juni 2026.'], ['Senad K.', 'Kćerka ne jede meso, ovdje ima izbor bez objašnjavanja.', 'novembar 2026.']]),
  ],
  basta: [
    text('Cijena i gramaža', 'Gostima koji pitaju zašto je dvije marke skuplja od Capricciose kažemo ovako: na porodičnu ide šezdesetak grama parmezana u listićima, a parmezan je najskuplja stvar u našem hladnjaku. Uz to rukola se baca ako uvene, pa dio računa plaća i ono što nismo potrošili. Kad je imamo iz svojih sanduka, popust ne dajemo, ali damo koji list više.'),
    table('Uz kućnu pizzu gosti uzimaju', ['Piće ili desert', 'Koliko često'], [['limunada s mentom', 'ljeti skoro uvijek'], ['kisela voda', 'cijelu godinu'], ['panna cotta', 'kad su bez djece'], ['turska kafa', 'nedjeljom']]),
    quotes('Još s terase', [['Mersiha A.', 'Parmezan u listićima, a ne rendani prah. Cijenim.', 'august 2026.'], ['Davor P.', 'Naručio sam zbog imena, ostao zbog paradajza.', 'april 2026.'], ['Fatima E.', 'Limun preko i gotovo.', 'juli 2026.']]),
  ],
  lazanje: [
    faq('O porciji i pakovanju', [['Kako ih nosite u dostavi?', 'U aluminijskoj posudi s poklopcem, prebacene iz zemljane. Stignu vruće do Slatine.'], ['Mogu li se zamrznuti?', 'Kuhane porcije mogu, do mjesec dana. Podgrijavajte poklopljene, na 160 stepeni.'], ['Jesu li ljute?', 'Ne, ni trunke.'], ['Ima li verzija bez mesa?', 'Petkom ponekad sa špinatom i rikotom, piše na tabli.']]),
  ],
  tagliatelle: [
    text('Uz trake', 'Mnogi uz njih naruče hljeb iz peći da pokupe sos s dna tanjira, i to je najveća pohvala koju kuhinja može dobiti. Sena kaže da je tanjir vraćen čist vredniji od ocjene na internetu. Hljeb je 1,50 KM i ispeče se dok čekate trake, od istog tijesta kao pizza, pa ima one mjehure po rubu. Ako dolazite zimi, ispred toga stane i mala juha od paradajza. Ljeti umjesto nje predlažemo salatu s limunom.'),
    quotes('Za stolom', [['Mujo F.', 'Umakao sam hljeb i ne stidim se.', 'januar 2026.'], ['Lidija Š.', 'Lakše od lazanja, a isti sos.', 'maj 2026.']]),
  ],
  gnocchi: [
    text('Kako ih grijati kod kuće', 'Ako ste ih ponijeli i nisu pojedeni odmah, ubacite ih u tavu s dvije kašike vode i poklopite na slaboj vatri. Ne miješajte kašikom nego protresite tavu, jer se meki njoki lako raspadnu. Parmezan dodajte tek na tanjiru, da se ne zalijepi za dno. Sirove, one koje kupite utorkom, kuhajte iz hladnjaka direktno u kipuću vodu, po dvadesetak komada odjednom, da voda ne prestane ključati. Kad isplivaju, pređite ih na minut kroz sos u tavi i tek onda na sto.'),
    quotes('Od gostiju', [['Alma R.', 'Kupila sirove, kod kuće ispali isti.', 'april 2026.'], ['Zlatan B.', 'Utorak je moj dan zbog njih.', 'septembar 2026.']]),
  ],
  tiramisu: [
    text('Kad ga najviše ima', 'Petkom i subotom složimo po tridesetak čašica, ostalim danima petnaest. Zadnja tura nestane obično oko devet navečer, pa ko dolazi kasnije neka ga odmah na ulazu zamoli da mu ostavimo jednu. Ljeti ide u hladne keramičke posudice koje čuvamo u zamrzivaču, pa na terasi izdrži dvadesetak minuta bez da klone. Zimi, pred praznike, narudžbi za velike posude bude toliko da hladnjak u kuhinji ne stigne sve primiti i tada posudimo mjesto u komšijskoj poslastičarni.'),
  ],
  pannacotta: [
    faq('Kod kuće i na putu', [['Mogu li dobiti recept?', 'Mjere su gore u tekstu. Jedino vaniliju nemojte mijenjati aromom iz bočice.'], ['Zašto goveđa želatina?', 'Zato što kuhamo samo s halal sastojcima.'], ['Može li agar?', 'Probali smo, struktura bude lomljiva. Ne pravimo je s agarom.']]),
    quotes('Poslije ručka', [['Elvira J.', 'Jedina slatka stvar koju moj otac pojede.', 'mart 2026.'], ['Tarik H.', 'Karamela zimi je pun pogodak.', 'januar 2026.']]),
  ],
}
for (const i of items) i.blocks = [...(i.blocks ?? []), ...(notes[i.slug] ?? [])]

const pageNotes: Record<string, Block[]> = {
  dostava: [text('Koliko smo stvarno brzi', 'Vrijeme dostave mjerimo i zapisujemo. U novembru 2026. prosjek je bio trideset i tri minute, a najduža vožnja sat i pet, petkom, po pljusku, na Mosnik. Nismo ponosni na nju.')],
  'tijesto-i-pec': [text('Šta ne radimo', 'Ne stavljamo šećer da tijesto brže porumeni, ne podmazujemo pleh, jer pleha nema, i ne pečemo unaprijed podloge koje bi se poslije samo dogrijavale. Kad u devet navečer ponestane loptica, kažemo gostima da je kraj. Desi se to nekoliko puta godišnje, obično poslije utakmice ili na prvi topli dan u aprilu, kad cijeli grad izađe vani i svi ogladne u isto vrijeme.')],
  alergeni: [text('Ako se reakcija ipak desi', 'Recite odmah bilo kome od osoblja. Imamo spisak sastojaka za svaku turu iz tog dana i možemo ljekaru reći šta je bilo u jelu. Ne nagađamo i ne tvrdimo napamet da nešto nije moglo biti u njemu. Nakon takvog slučaja pregledamo gdje je došlo do miješanja i po potrebi mijenjamo raspored posuda.')],
  kontakt: [text('Kad odgovor kasni', 'Decembar i juni su nam najgušći mjeseci i poruke tada čekaju i po četiri dana. Ako je nešto hitno, na primjer narudžba za sutra, nemojte čekati nego navratite. Na anonimne pritužbe bez datuma teško možemo nešto uraditi, pa napišite barem dan i šta ste jeli. Pohvale čitamo naglas u kuhinji, a primjedbe prvo Emir sam, pa tek onda s onim koga se tiču.')],
  pitanja: [faq('Praznici i posebne prilike', [['Radite li ramazanske večere?', 'U ramazanu otvaramo u 12 h za ponijeti, a sala prima goste od iftara. Stolove za iftar rezervišemo dan ranije.'], ['Pravite li ponudu za iftar?', 'Supa, salata, pizza ili tjestenina po izboru i desert, po osobi.'], ['Radite li za doček nove godine?', 'Trideset i prvog zatvaramo u 20 h.'], ['Može li se peć iznajmiti?', 'Ne. Dino bi dao otkaz.']]), text('Ideje koje smo odbili', 'Gosti nas znaju pitati za pizzu s ananasom, za sendviče i za pohovane stvari. Ananas smo jedno ljeto imali na tabli i prodali dvanaest komada. Sendviče ne radimo jer bi tražili drugo tijesto, a friteze nemamo i nećemo je kupovati. Ako imate bolju ideju, rado je čujemo.')],
  privatnost: [text('Linkovi prema vani', 'Na stranici Fotografije stoje linkovi prema Wikimedia Commons. Kad ih otvorite, prelazite na tuđu stranicu s vlastitim pravilima, na koja ne utičemo. Drugih vanjskih sadržaja, reklama ni alata za mjerenje posjeta ovdje nema, pa ni ne znamo koliko ljudi čita meni. Po pitanjima gostiju zaključujemo da ga bar neko čita.')],
  uslovi: [text('Autorska prava i tekstovi', 'Tekstove smo pisali sami, uz mnogo prepravki. Ako vam zatreba recept ili opis za školski rad ili blog, slobodno uzmite pasus i navedite da je iz Pizzerije Ćošak. Cijele stranice, meni i cijene nemojte prenositi na druge sajtove za naručivanje bez dogovora, jer se tamo brzo zastare pa gosti dolaze s pogrešnom cijenom i ljute se na nas. Dvaput smo to već rješavali.')],
}
for (const p of pages) p.blocks.push(...(pageNotes[p.slug] ?? []))

const last: Record<string, Block[]> = {
  lazanje: [quotes('Sa stola broj pet', [['Husein L.', 'Dolazim sam srijedom, uzmem lazanje i novine. Sena mi stavi sa strane onu sa zapečenim ćoškom.', 'novembar 2026.'], ['Mirela K.', 'Djeca su pojela jednu napola i posvađala se oko korice. Drugi put naručujemo dvije.', 'august 2026.']]), text('Hljeb uz njih', 'Uz porciju ne ide ništa samo od sebe, ali gotovo svaki drugi gost zatraži komad hljeba iz peći za dno posude. Recite to kad naručujete, da stigne toplo.')],
  tiramisu: [quotes('Od stalnih', [['Nermina Č.', 'Uzmem dva za ponijeti i kažem da je drugi za muža.', 'maj 2026.'], ['Anel S.', 'Jedini koji moja mama priznaje, a sama ga pravi trideset godina.', 'juli 2026.']]), text('Ako ga nosite kući', 'Čašica izdrži put od dvadesetak minuta. Po ljetnoj vrućini tražite da uz nju stavimo vrećicu leda, i ne ostavljajte je u autu dok obavljate još nešto po gradu.')],
  pannacotta: [text('Šljive u loncu', 'Za jesenji preljev šljivu požegaču prepolovimo, izvadimo koštice i kuhamo s malo šećera i štapićem cimeta dok se ne opusti, ali ne dok se ne raspadne. Ohlađenu je sipamo tek na tanjiru, sa sokom. Od deset kilograma dobijemo preljev za skoro cijeli oktobar.')],
  vegetariana: [text('Pred kraj ljeta', 'Zadnja sedmica augusta je najbolja za ovu pizzu: paradajz, paprika i tikvica su tada svi domaći i svi na vrhuncu. Ako ste je dotad preskakali, to je trenutak.')],
}
for (const i of items) i.blocks = [...(i.blocks ?? []), ...(last[i.slug] ?? [])]
pages.find((p) => p.slug === 'uslovi')!.blocks.push(text('Izmjene uslova', 'Kad nešto promijenimo, stari tekst sačuvamo i na zahtjev ga pokažemo. Za narudžbu važi ono što je pisalo onog dana kad ste je dali.'))
pages.find((p) => p.slug === 'privatnost')!.blocks.push(text('Telefonski imenik koji nemamo', 'Ne sastavljamo spisak gostiju za čestitke, nagradne igre ili popuste. Stalne goste poznajemo po licu i po tome što sjednu na isto mjesto.'))
pages.find((p) => p.slug === 'pitanja')!.blocks.push(text('Još jedno koje čujemo svake sedmice', 'Koliko pizza treba za deset ljudi? Četiri do pet porodičnih ako je to cijeli obrok, tri ako ima još salata i kolača. Uzmite jednu Margheritu više nego što mislite, uvijek prva nestane.'))
pages.find((p) => p.slug === 'kontakt')!.blocks.push(text('Zaboravljene stvari', 'Kišobrane, kape i jednu dječiju cipelu čuvamo iza pulta mjesec dana. Poslije toga ih damo dalje.'))

export const cosak: Cover = {
  id: 'cosak', path: 'meni', title: 'Pizzeria Ćošak – pizza iz krušne peći', icon: '🍕', brand: 'Pizzeria Ćošak', tagline: 'Pizza i jela iz svijeta',
  strip: 'Utorkom i četvrtkom: dvije velike pizze, treća gratis',
  cats: ['Pizze', 'Iz svijeta', 'Tjestenina', 'Palačinke', 'Deserti'], unit: ['jelo', 'jela', 'jela'],
  kicker: 'Ponuda dana', hero: 'Dvije pizze, treća gratis', heroSlug: 'margherita', cta: 'Pogledaj ponudu',
  heroText: 'Svaki utorak i četvrtak. Tijesto odmara 48 sati, a peć gori na bukovim drvima.',
  section: 'Meni', search: 'Traži jelo…', items: [...items, ...worldItems, ...menuItems], home, pages,
  catText: {
    Pizze: 'Sve pizze, osim calzona, pravimo u tri veličine: 26, 32 i 42 cm. Tijesto je isto za sve i odmaralo je dva dana, a peče se oko minut i po na bukovoj vatri. Cijena na kartici je za malu. Srednja je 4 KM više, porodična 9 KM. Ako se dvoumite, za dvoje uzmite porodičnu napola.',
    'Iz svijeta': 'Šesnaest poznatih jela iz svijeta, od burgera do ramena, iz iste kuhinje i po istim pravilima: sve se pravi tog dana, ništa nije zamrznuto. Ramen i sushi imaju svoje dane i sate, a ljutinu svugdje dodajemo samo na zahtjev.',
    Tjestenina: 'Tri jela od tijesta koje nije pizza, i sva tri pravimo sami. Listove za lazanje i trake razvlačimo ujutro, njoke utorkom, četvrtkom i subotom. Porcije su pošteno velike i kuhaju se po narudžbi, pa računajte na deset do dvadeset minuta. Parmezan donosimo posebno.',
    'Palačinke': 'Slatke palačinke iz Amerike i iz Njemačke i Austrije, i domaći klasik s Nutellom. Peku se po narudžbi.',
    Deserti: 'Domaći i svjetski kolači, nijedan kupljen gotov. Tiramisu se slaže dan ranije, panna cotta također, pa kad nestanu do večeri, novih nema do sutra. Voće na panna cotti ide po sezoni. Za rođendane pravimo tiramisu u velikoj posudi, uz narudžbu dva dana unaprijed.',
  },
  perks: ['Dostava po gradu 30–45 min', 'Krušna peć na bukova drva', 'Otvoreno svaki dan 10–23 h'],
  list: { title: 'Pića', rows: [
    ['Coca-Cola 0,33 l', '3,00 KM'], ['Coca-Cola Zero 0,33 l', '3,00 KM'], ['Coca-Cola Light 0,33 l', '3,00 KM'], ['Spezi (kola i narandža) 0,4 l', '3,50 KM'],
    ['Fanta 0,33 l', '3,00 KM'], ['Sprite 0,33 l', '3,00 KM'], ['Ledeni čaj breskva 0,33 l', '3,00 KM'],
    ['Domaći sok od bazge 0,3 l', '3,50 KM'], ['Limunada s mentom 0,4 l', '4,00 KM'], ['Cijeđena narandža 0,25 l', '4,50 KM'],
    ['Kisela voda 0,25 l', '2,50 KM'], ['Voda 0,75 l', '3,00 KM'],
    ['Milkshake vanilija 0,4 l', '5,50 KM'], ['Milkshake čokolada 0,4 l', '5,50 KM'], ['Milkshake jagoda 0,4 l', '5,50 KM'], ['Milkshake banana 0,4 l', '5,50 KM'], ['Milkshake Oreo 0,4 l', '6,50 KM'],
    ['Espresso', '2,00 KM'], ['Dupli espresso', '3,00 KM'], ['Kafa s mlijekom (macchiato)', '2,50 KM'], ['Cappuccino', '3,00 KM'], ['Latte macchiato', '3,50 KM'], ['Ledena kafa sa šlagom', '4,50 KM'], ['Turska kafa', '2,00 KM'],
  ] },
  about: { title: 'O nama', text: [
    'Pizzeria Ćošak radi od 2011. godine. Tijesto pravimo svaki dan od italijanskog brašna tip 00 i ostavljamo ga da odmara 48 sati. Sir je s lokalnih farmi, a pelat stiže iz Italije. Peć je na bukova drva, pa svaka pizza ima malo dima i hrskave rubove.',
    'Počeli smo s pet stolova, jednim pizzaiolom i Emirom koji je sve ostalo radio sam. Novac za peć posudila mu je sestra, a majstor koji ju je zidao rekao je da će pući prve zime. Nije pukla. Prvih pola godine bilo je večeri s tri gosta i večeri kad smo ostali bez tijesta u devet sati, i nikad nismo znali koja će biti koja.',
    'Danas nas je devet. Ujutro se mijesi i loži, od deset primamo goste, od jedanaest kreću dostave. Nema centralne kuhinje ni zamrznutih polupripremljenih stvari. Meni je kratak namjerno: svako jelo na njemu neko od nas pojede barem jednom sedmično, pa znamo kad nešto ne valja.',
    'Kupujemo od istih ljudi godinama. Mesar, porodica koja donosi maline, čovjek za bukvu. Kad poskupi, kažemo to otvoreno i promijenimo cijenu dvaput godišnje, u januaru i julu, a ne svaki mjesec po malo.',
    'Ako vam nešto nije bilo dobro, recite nam odmah, dok jelo još možemo zamijeniti. Ako je bilo dobro, povedite nekoga.',
  ] },
  shop: { add: 'Dodaj u korpu', added: 'Dodano u korpu', closed: 'Online narudžbe su privremeno isključene zbog nadogradnje sistema. Hvala na strpljenju.', done: 'Narudžba je primljena. Dostava za 30-45 min.' },
  footer: '© 2026 Pizzeria Ćošak. Cijene su u KM, s PDV-om.',
}
