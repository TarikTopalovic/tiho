import type { Cover } from '.'
import type { Block } from './types'

type Item = Cover['items'][number]
const text = (title: string, ...p: string[]): Block => ({ type: 'text', title, text: p })
const faq = (title: string, items: [string, string][]): Block => ({ type: 'faq', title, items })
const table = (title: string, head: string[], rows: string[][], note?: string): Block => ({ type: 'table', title, head, rows, note })
const facts = (title: string, rows: [string, string][]): Block => ({ type: 'facts', title, rows })

const care = 'Povrat u roku od 14 dana uz račun, ako je igračka neotvorena. Poklon pakovanje je besplatno.'
const item = (i: Item): Item => ({ ...i, sections: [...(i.sections ?? []), { title: 'Povrat i pakovanje', items: [care] }] })

const items: Item[] = [
  item({ slug: 'plisani-medo', img: 'toys-medo', name: 'Plišani medo', cat: 'Za bebe', price: 29, desc: 'Od 6 mjeseci. Mekan, perivi na 30 °C.',
    options: { label: 'Veličina', values: [{ name: '30 cm' }, { name: '45 cm', add: 16 }] },
    intro: 'Krem medo s mekanim šapama i vezenim očima, bez plastičnih dugmadi koja se mogu odvojiti. Dovoljno je lagan da ga beba nosi, a dovoljno velik da ga zagrli. Vuna je sintetička, ispuna šuplje vlakno, pa se može prati u mašini.',
    facts: [['Uzrast', 'od 6 mjeseci'], ['Visina', '30 ili 45 cm'], ['Materijal', 'poliester, ispuna šuplje vlakno'], ['Oči i nos', 'vezeni'], ['Pranje', '30 °C, bez centrifuge']],
    sections: [{ title: 'Pranje', ordered: true, items: ['Stavite medu u vrećicu za veš.', 'Perite na 30 °C, bez omekšivača.', 'Sušite ga na zraku, povremeno ga protresite da se vlakna ne slijepe.', 'Počešljajte ga mekanom četkom kad se osuši.'] }],
    blocks: [
      table('Dvije veličine', ['Veličina', 'Težina', 'Za koga', 'Cijena'], [['30 cm', 'oko 150 g', 'beba, kolica, krevetić', '29 KM'], ['45 cm', 'oko 350 g', 'starije dijete, za spavanje', '45 KM']]),
      text('Ko ga najčešće nosi kući', 'Mnogi roditelji kupuju prvog medu prije nego se beba rodi. Drugi ga uzimaju za prvi rođendan. Vezene oči imaju svrhu: plastične se s vremenom mogu popustiti i pasti, a vezene ostaju. Ako ga dijete odmah zavoli, preporučujemo da kupite i drugog istog, kako biste ih mijenjali kad se jedan opere.'),
      faq('Pitanja s kase', [['Može li u kolica?', 'Može, lagan je i ne smeta pri vožnji.'], ['Šuška li?', 'Ne, mekan je i bez zvuka.'], ['Ima li druge boje?', 'Imamo smeđeg i bijelog, ali ne uvijek u obje veličine.']]),
    ] }),
  item({ slug: 'zvecka-prsten', img: 'toys-zvecka', name: 'Zvečka u obliku prstena', cat: 'Za bebe', price: 9, desc: 'Od 3 mjeseca. Prozirna, s tri kuglice unutra.',
    intro: 'Providni prsten od mekane plastike s kuglicama koje zveče kad se pokrene. Beba ga lako hvata jer nema oštrih ivica. Može se prati toplom vodom i sapunom.',
    facts: [['Uzrast', 'od 3 mjeseca'], ['Prečnik', '9 cm'], ['Materijal', 'plastika bez BPA'], ['Kuglice', '3, zatvorene'], ['Pranje', 'toplom vodom']],
    sections: [{ title: 'Čemu služi', items: ['Uči bebu da prati zvuk glavom.', 'Prsten je tako širok da ga hvata cijelom šakom.', 'Kad beba kreće da puzi, kotrlja ga ispred sebe.'] }],
    blocks: [
      text('Šta je unutra', 'Kuglice su zatvorene u prstenu i ne mogu ispasti. Svaki komad ispitamo prije prodaje: protresemo ga, probamo ga povući i pogledamo šav. Ako se šav na nekom otvori, vratimo cijelu seriju dobavljaču.'),
      table('Mjere', ['Dio', 'Mjera'], [['prečnik', '9 cm'], ['debljina', '1,5 cm'], ['težina', 'oko 35 g']]),
      faq('Pitanja', [['Da li zvecka glasno?', 'Blago, kao pijesak u čaši.'], ['Može li u usta?', 'Može, ali ne zamjenjuje grickalicu.']]),
    ] }),
  item({ slug: 'grickalica-zvecka', img: 'toys-grickalica', name: 'Grickalica i zvečka', cat: 'Za bebe', price: 12, desc: 'Od 3 mjeseca. Šarena osmica od mekane gume.',
    intro: 'Osmica od tri boje gume s rebrastim dijelovima za desni. Beba je hvata objema rukama, a kad ostane bez zubića, grize je uz zadovoljstvo. Može se držati u frižideru, pa je hladna kad zubi bole.',
    facts: [['Uzrast', 'od 3 mjeseca'], ['Dužina', '14 cm'], ['Materijal', 'guma, bez BPA'], ['Boje', 'plava, ljubičasta, narandžasta, bijela'], ['Pranje', 'toplom vodom']],
    sections: [{ title: 'Kad rastu zubi', items: ['Ohladite je u frižideru pola sata, ne u zamrzivaču.', 'Operite je prije svake upotrebe.', 'Ako se na gumi pojave pukotine, bacite je.'] }],
    blocks: [
      text('Tri površine', 'Svaka zakrivljena strana ima drugačiju površinu: glatku, rebrastu, tačkastu. Beba prelazi jezikom po njima i uči razliku. Roditelji često kažu da je jedna strana omiljena, i obično je ona s tačkicama.'),
      table('Poređenje s prstenom', ['Osobina', 'Grickalica', 'Zvečka-prsten'], [['grize se', 'da', 'ne baš'], ['zveči', 'slabo', 'da'], ['cijena', '12 KM', '9 KM']]),
      faq('Pitanja', [['Može li u mašinu za suđe?', 'Ne, vrelina je izobliči.'], ['Zašto se lijepi na dodir?', 'Prvih dana guma može biti ljepljiva. Operite je i prođe.']]),
    ] }),
  item({ slug: 'drveni-vlak', img: 'toys-voz', name: 'Drveni vlak sa šinama', cat: 'Drvene igračke', price: 39, old: 45, badge: '−13%', desc: 'Od 3 godine. Lokomotiva, dva vagona i šine.',
    options: { label: 'Set', values: [{ name: '20 dijelova' }, { name: '32 dijela', add: 18 }] },
    intro: 'Vlak od bukovog drveta s magnetima među vagonima, pa se spaja sam. Šine su od iste vrste drveta i pasuju uz većinu drvenih setova na tržištu. U manjem setu je krug, u većem krug s mostom.',
    facts: [['Uzrast', 'od 3 godine'], ['Materijal', 'bukovo drvo'], ['Boje', 'na vodenoj bazi'], ['Dužina vlaka', '28 cm'], ['Dijelova', '20 ili 32']],
    sections: [{ title: 'Šta je u kutiji', items: ['Lokomotiva i dva vagona s magnetima.', 'Osam krivih i šest ravnih šina.', 'Tunel i raskrsnica u većem setu.', 'Uputstvo sa tri rasporeda šina.'] }],
    blocks: [
      table('Dva seta', ['Set', 'Dijelova', 'Veličina kruga', 'Cijena'], [['Manji', '20', '60 × 45 cm', '39 KM'], ['Veći', '32', '90 × 60 cm', '57 KM']], 'Manji set staje na stolu, za veći treba pod.'),
      text('Zašto drvo', 'Drveni vlak je teži i bolje stoji na šinama nego plastični. Ne pravi buku kad se vozi i ne lomi se kad padne. Dijete ga može dobiti od starijeg brata i dati mlađem. Boje su na vodenoj bazi i ne ljušte se, osim ako vlak ostavite na kiši.'),
      faq('Pitanja', [['Pašu li uz šine drugih proizvođača?', 'Uz većinu drvenih, jer je razmak isti. Dobro je da probate u radnji s onima koje već imate.'], ['Imaju li baterije?', 'Ne, vlak gura dijete.']]),
    ],
    tip: 'Prvi dan složite šine zajedno s djetetom. Poslije toga ih često samo mijenja.' }),
  item({ slug: 'drvene-kocke', img: 'toys-kocke', name: 'Drvene kocke u pastelnim bojama', cat: 'Drvene igračke', price: 24, desc: 'Od 2 godine. 24 komada u više oblika.',
    options: { label: 'Set', values: [{ name: '24 komada' }, { name: '48 komada', add: 20 }] },
    intro: 'Kocke, grede i stubovi u blago obojenom drvetu. Boje su pastelne i ne bacaju u oči. Ima dovoljno komada za kulu od šezdeset centimetara ako je dijete strpljivo.',
    facts: [['Uzrast', 'od 2 godine'], ['Materijal', 'lipovo drvo'], ['Komada', '24 ili 48'], ['Najveći komad', '8 × 4 × 2 cm'], ['Pakovanje', 'platnena vreća']],
    sections: [{ title: 'Šta se s njima radi', items: ['Kule, mostovi i ograde.', 'Sortiranje po oblicima i bojama.', 'Brojanje i poređenje visina.', 'Za veće: tvrđave, kuće i putevi po podu.'] }],
    blocks: [
      table('Šta je u setu od 24 komada', ['Oblik', 'Broj'], [['kocka 4 cm', '8'], ['greda 8 cm', '6'], ['stub', '4'], ['trougao', '4'], ['luk', '2']]),
      text('Kad se kule ruše', 'Prvih tjedana dijete će graditi kule i rušiti ih jer to je najbolji dio igre. Kasnije počne slagati simetrično, pa pravi ogradu i kuću. Do pete godine mnogi prelaze na komplikovane konstrukcije, i tada im treba set od 48 komada.'),
      faq('Pitanja', [['Čime su bojene?', 'Bojama na vodenoj bazi koje su namijenjene za igračke. Uz kutiju ide potvrda dobavljača.'], ['Mogu li se prati?', 'Brišu se vlažnom krpom, ne potapaju se.']]),
    ] }),
  item({ slug: 'drveni-dvorac', img: 'toys-dvorac', name: 'Drveni dvorac za slaganje', cat: 'Drvene igračke', price: 65, desc: 'Od 4 godine. Kule, most i dvorište od bukve.',
    intro: 'Dvorac s četiri kule, ulaznim mostom koji se spušta na kanapu i unutrašnjim dvorištem. Napravio ga je stolar iz Čapljine po uzoru na stari njemački model. Dijelovi su glatko brušeni i pasuju bez ljepila.',
    facts: [['Uzrast', 'od 4 godine'], ['Materijal', 'bukovo drvo, lakirano'], ['Dimenzije', '48 × 36 × 30 cm'], ['Dijelova', '34'], ['Težina', 'oko 2,5 kg']],
    sections: [{ title: 'Slaganje', ordered: true, items: ['Položite osnovu s dvorištem.', 'Postavite zidove i četiri kule.', 'Spojite most na kanap.', 'Okačite zastavice na vrh kula.'] }],
    blocks: [
      text('Od koga ga kupujemo', 'Stolar iz Čapljine pravi dvorce u serijama od deset, i mi ih uzimamo kad dođe red na nas. Svaki ima malo drugačiji ton drveta, jer ga ne bojimo nego samo lakiramo prozirnim lakom. Ako vam treba za poklon, javite nam se nekoliko dana ranije da ne ostanemo bez zaliha.'),
      table('Mjere', ['Dio', 'Mjera'], [['širina', '48 cm'], ['dubina', '36 cm'], ['visina kula', '30 cm'], ['most', '14 cm'], ['dijelova', '34']]),
      faq('Pitanja', [['Dolaze li figurice?', 'Ne, ali se dobro slaže s drvenim vitezovima koje imamo odvojeno.'], ['Može li se rastaviti?', 'Može, i vraća se u kutiju.']]),
    ],
    tip: 'Kutija se dobro slaže na policu, pa dvorac ne treba stalno razvaljivati.' }),
  item({ slug: 'drveni-ksilofon', img: 'toys-ksilofon', name: 'Drveni ksilofon', cat: 'Drvene igračke', price: 28, desc: 'Od 3 godine. Osam tonova u bojama, dva štapića.',
    intro: 'Osam obojenih drvenih letvica na drvenom okviru, od kojih svaka daje drugi ton, s dva štapića s drvenim kuglicama. Ton je čist i ne izobliči se kad dijete lupa jače. Uz kutiju ide papir s tri jednostavne pjesmice.',
    facts: [['Uzrast', 'od 3 godine'], ['Tonova', '8, od C do C'], ['Dužina', '30 cm'], ['Materijal', 'drvo, boje na vodenoj bazi'], ['Štapići', '2, u kompletu']],
    sections: [{ title: 'Prve pjesmice', items: ['Jedna nota, uvijek ista, da dijete osjeti ritam.', 'Silazne note od najviše do najniže.', 'Poznata dječja pjesmica, samo s tri note.'] }],
    blocks: [
      table('Tonovi i boje', ['Boja', 'Ton'], [['crvena', 'C'], ['narandžasta', 'D'], ['žuta', 'E'], ['zelena', 'F'], ['svijetloplava', 'G'], ['plava', 'A'], ['ljubičasta', 'H'], ['crvena (viša)', 'C']]),
      text('Za buku u kući', 'Ksilofon nije najtiši instrument. Prvih dana će se čuti u susjednom stanu. Ako vam smeta, stavite ispod komad filca ili ručnik, pa će zvuk biti mekši. Većina djece za mjesec dana pređe s lupanja na pjevanje.'),
      faq('Pitanja', [['Je li naštiman?', 'Je, ali drvo se s godinama malo pomakne, a to dijete ne čuje.'], ['Mogu li se štapići izgubiti?', 'Mogu, pa imamo rezervne za 3 KM.']]),
    ] }),
  item({ slug: 'slagalica-60', img: 'toys-slagalica', name: 'Slagalica 60 dijelova', cat: 'Slagalice i igre', price: 12, desc: 'Od 4 godine. Debeli kartonski dijelovi.',
    intro: 'Slagalica s krupnim dijelovima koje dijete hvata cijelom šakom. Slika je jednostavna, s jasnim bojama, a svaki dio ima oblik koji se ne miješa s drugim. Kutija je od jakog kartona i dobro se drži na polici.',
    facts: [['Uzrast', 'od 4 godine'], ['Dijelova', '60'], ['Dimenzije slike', '40 × 28 cm'], ['Materijal', 'karton 2 mm'], ['Pakovanje', 'kutija s poklopcem']],
    sections: [{ title: 'Kako početi', ordered: true, items: ['Okrenite sve dijelove licem prema gore.', 'Prvo nađite ivice, one imaju ravnu stranu.', 'Složite okvir pa popunite sredinu po bojama.', 'Pogledajte sliku na kutiji kad zapne.'] }],
    blocks: [
      table('Koliko dijelova za koji uzrast', ['Dijelova', 'Uzrast', 'Vrijeme slaganja'], [['24', 'od 3 godine', '10 min'], ['60', 'od 4 godine', '20–30 min'], ['100', 'od 6 godina', '40 min'], ['500', 'od 9 godina', 'nekoliko večeri']]),
      text('Prvi korak ka većim', 'Slagalicu od šezdeset dijelova većina djece složi sama već poslije drugog puta. To je dobro vrijeme da pređu na stotinu. Kad vidite da im postaje dosadno, ne forsirajte, nego donesite novu.'),
      faq('Pitanja', [['Šta ako se izgubi dio?', 'Pošaljite nam fotografiju kutije i pokušat ćemo nabaviti novi dio.'], ['Može li se zalijepiti?', 'Može, lijepi se posebnim lijepilom za slagalice.']]),
    ] }),
  item({ slug: 'slagalica-1000', img: 'toys-slagalica2', name: 'Slagalica 1000 dijelova', cat: 'Slagalice i igre', price: 24, desc: 'Od 12 godina. Sitna slika grada u bojama.',
    intro: 'Slagalica za odrasle i starije, za zimske večeri. Slika je puna sitnih detalja pa se dio po dio prepoznaje. Dimenzije su 68 × 48 cm, što je dovoljno da zauzme stol za sedmicu dana.',
    facts: [['Uzrast', 'od 12 godina'], ['Dijelova', '1000'], ['Dimenzije slike', '68 × 48 cm'], ['Materijal', 'karton 1,5 mm'], ['Pakovanje', 'kutija i uputa']],
    sections: [{ title: 'Šta vam treba', items: ['Veliki stol ili ploča 70 × 50 cm.', 'Dobro svjetlo, po mogućnosti dnevno.', 'Nekoliko tanjira ili posuda za sortiranje.', 'Strpljenje i malo vremena svake večeri.'] }],
    blocks: [
      table('Šta očekivati', ['Iskustvo', 'Vrijeme'], [['početnik', '15–20 sati'], ['iskusan', '8–12 sati'], ['bez ivice', 'duže']], 'Vrijeme zavisi i od broja ljudi koji slažu.'),
      text('Ivice prvo', 'Svi koji slažu veće slagalice počinju s ivicom. Ravne dijelove odvojite od ostalih i složite okvir. Poslije toga sortirajte po bojama u posude. Zadnji sat je uvijek najteži, jer ostanu dijelovi bez očitog mjesta, a baš oni najviše vole da se sakriju.'),
      faq('Pitanja', [['Može li se ostaviti na stolu?', 'Može, samo prekrijte krpom, da ne padne prašina ni dlaka.'], ['Gdje se čuva gotova?', 'Zalijepi se i uokviri, ili razmontira i vrati u kutiju.']]),
    ] }),
  item({ slug: 'covjece-ne-ljuti-se', img: 'toys-ludo', name: 'Čovječe, ne ljuti se', cat: 'Slagalice i igre', price: 14, desc: 'Od 5 godina. Ploča, 16 figura, 2 kocke.',
    intro: 'Igra koju znaju svi, od djedova do unuka. Ploča je sklopiva, od tvrdog kartona, a figure su plastične s različitim bojama. Pravila su na poleđini kutije i stanu na jednu stranu.',
    facts: [['Uzrast', 'od 5 godina'], ['Igrača', '2–4'], ['Trajanje', '30–45 min'], ['Sadržaj', 'ploča, 16 figura, 2 kocke'], ['Ploča', '32 × 32 cm']],
    sections: [{ title: 'Pravila ukratko', ordered: true, items: ['Svako ima četiri figure u svojoj kućici.', 'Šestica izvodi figuru na start.', 'Ko stane na tuđu figuru, vraća je u kućicu.', 'Pobjeđuje onaj ko prvi dovede sve četiri figure u cilj.'] }],
    blocks: [
      table('Broj igrača', ['Igrača', 'Trajanje', 'Napomena'], [['2', 'oko 20 min', 'brže, ali manje zabavno'], ['3', 'oko 30 min', 'dobra mjera'], ['4', 'oko 45 min', 'puno ljutnje']]),
      text('Kućna pravila', 'Svaka porodica ima svoja pravila, i na tome počiva igra. Neki dopuštaju bacanje kocke tri puta prije šestice, drugi ne. Dogovorite se prije prve partije, jer inače ćete se posvađati. Ako postoji najstariji igrač, nek on sudi.'),
      faq('Pitanja', [['Imate li veću ploču?', 'Ne, ova je jedina koju naručujemo.'], ['Može li se igrati sa starijim?', 'Može, igra se u svim generacijama.']]),
    ] }),
  item({ slug: 'domine', img: 'toys-domine', name: 'Domine, 28 pločica', cat: 'Slagalice i igre', price: 11, desc: 'Od 6 godina. Bijele pločice, crne tačke.',
    intro: 'Klasične domine od plastike, u limenoj kutiji. Tačke su utisnute i obojene, pa se ne brišu. Može se igrati kao pravila ili slagati u dugačke lance koji se onda ruše.',
    facts: [['Uzrast', 'od 6 godina'], ['Pločica', '28'], ['Veličina pločice', '4,5 × 2,2 cm'], ['Materijal', 'plastika'], ['Kutija', 'limena']],
    sections: [{ title: 'Dvije igre', items: ['Pravila: spajate pločice po istom broju tačaka.', 'Lanac: slažete uspravno u nizu i rušite jednim guranjem.'] }],
    blocks: [
      table('Šta je u kutiji', ['Pločica', 'Broj'], [['dvostruka (6-6, 5-5...)', '7'], ['ostale', '21'], ['ukupno', '28']]),
      text('Kako se igra', 'Svaki igrač uzima sedam pločica. Prvi stavlja najveći dvostruki, a ostali prilažu pločice po redu. Ko nema odgovarajuću, uzima iz hrpe. Prvi koji ostane bez pločica pobjeđuje.'),
      faq('Pitanja', [['Mogu li se pločice izgubiti?', 'Kutija je dovoljno čvrsta, ali pločice se vole zatrpati ispod kauča.'], ['Imaju li veći set?', 'Imamo i od 55 komada, ali samo ponekad.']]),
    ] }),
  item({ slug: 'fudbalska-lopta', img: 'toys-lopta', name: 'Fudbalska lopta', cat: 'Slagalice i igre', price: 19, desc: 'Od 6 godina. Crno-bijela, šivena, za travu i beton.',
    options: { label: 'Veličina', values: [{ name: 'Veličina 3' }, { name: 'Veličina 4' }, { name: 'Veličina 5', add: 4 }] },
    intro: 'Obična fudbalska lopta, šivena od umjetne kože, za dvorište, školsko igralište i plažu. Nije za utakmice, ali izdrži jedan fudbalski ljetni dan, a ne pukne na prvom betonskom kutu. Dolazi ispuhana, a pumpu možete kupiti kod nas za 6 KM.',
    facts: [['Uzrast', 'od 6 godina'], ['Veličine', '3, 4 ili 5'], ['Materijal', 'umjetna koža, šivena'], ['Težina', '350–420 g'], ['Pritisak', '0,6–0,8 bara']],
    sections: [{ title: 'Koja veličina', items: ['Veličina 3: za djecu od 6 do 8 godina.', 'Veličina 4: od 8 do 12 godina.', 'Veličina 5: od 12 godina i odrasli.'] }],
    blocks: [
      table('Veličine lopte', ['Veličina', 'Obim', 'Težina', 'Uzrast'], [['3', '58–60 cm', '350 g', '6–8'], ['4', '63–66 cm', '380 g', '8–12'], ['5', '68–70 cm', '420 g', 'od 12']], 'Uzrast je preporuka, a ne pravilo.'),
      text('Prije prve igre', 'Loptu napumpajte do pola, pa dopumpajte do kraja da se ne napreže šav. Na betonu se brže troši, pa za asfalt držite jeftinu, a za travu bolju. Poslije kiše je obrišite i ostavite da se osuši u hladu.'),
      faq('Pitanja', [['Dolazi li s pumpom?', 'Ne, pumpa se kupuje odvojeno.'], ['Gubi li zrak?', 'Malo, pa je nakon dvije sedmice treba dopumpati.']]),
    ] }),
  item({ slug: 'vostane-bojice', img: 'toys-bojice', name: 'Voštane bojice, 24 boje', cat: 'Crtanje i pisanje', price: 8, old: 10, badge: '−20%', desc: 'Od 3 godine. Debele bojice koje se ne lome.',
    intro: 'Debele voštane bojice za male ruke, koje ostavljaju jak trag i ne zahtijevaju pritisak. Papir koji se njima boji ne mora biti poseban, a boje se mogu miješati preko jedne druge. Kutija ima kartonski poklopac i staje u školsku torbu.',
    facts: [['Uzrast', 'od 3 godine'], ['Broj boja', '24'], ['Debljina', '11 mm'], ['Materijal', 'vosak'], ['Pakovanje', 'kartonska kutija']],
    sections: [{ title: 'Šta se s njima radi', items: ['Crtanje po papiru i kartonu.', 'Miješanje dvije boje: žuta preko plave daje zelenu.', 'Grebanje po tamnoj boji iglom, da proviri svjetlija.'] }],
    blocks: [
      table('Poređenje s drugim bojicama', ['Osobina', 'Voštane', 'Drvene'], [['debljina', '11 mm', '7 mm'], ['uzrast', 'od 3 godine', 'od 5 godina'], ['lome se', 'rijetko', 'kad se jako pritisne'], ['brišu se', 'ne', 'gumicom']]),
      text('Za prve crteže', 'Djeca od tri godine ne drže olovku kao odrasli, nego u šaci. Debela bojica im odgovara jer joj ne treba prst, nego cijela ruka. Trag je jak, pa i najmanji pokret ostavi znak, što ih ohrabruje da nastave.'),
      faq('Pitanja', [['Peru li se s odjeće?', 'S većine tkanina da, uz toplu vodu i malo sapuna.'], ['Zašto su jeftinije?', 'Počinje škola, pa smo spustili cijenu bojicama i kredama.']]),
    ] }),
  item({ slug: 'skolske-bojice', img: 'toys-skolske', name: 'Bojice u kutiji, 12 boja', cat: 'Crtanje i pisanje', price: 6, desc: 'Od 3 godine. Kutija s 12 bojica za školu.',
    intro: 'Obične bojice u bijeloj kutiji, onakve kakve se nose u školu u prvom razredu. Boje su žive, a vosak mekan. U kutiji su dvije žute, jer se najčešće troše.',
    facts: [['Uzrast', 'od 3 godine'], ['Broj boja', '12'], ['Dužina', '9 cm'], ['Materijal', 'vosak'], ['Kutija', 'karton, bijela']],
    sections: [{ title: 'Za školu', items: ['Stavite ime na svaku bojicu, ili bar na kutiju.', 'Za prvi razred kupite dvije kutije, jedna uvijek nestane.', 'Kutiju stavite u torbu uspravno, da se bojice ne lome.'] }],
    blocks: [
      table('Za koji razred', ['Razred', 'Šta treba'], [['predškolsko', '12 voštanih bojica'], ['1. razred', '12 voštanih i 12 drvenih'], ['2. do 4.', '24 drvene i flomasteri']]),
      text('Gubitak bojica', 'Bojice nestaju. Nađete ih u džepu, u krevetu, u kolima. Zato nije greška kupiti rezervnu kutiju čim počne škola. Kad vam djeca porastu, ostanu vam bojice za neku drugu generaciju.'),
      faq('Pitanja', [['Mogu li se naoštriti?', 'Ne, one su voštane i ne zahtijevaju oštrenje.'], ['Kakva je kutija?', 'Bijela, s izrezom za bojice, a poklopac se zatvara pritiskom.']]),
    ] }),
  item({ slug: 'krede-za-asfalt', img: 'toys-krede', name: 'Krede za asfalt, 12 komada', cat: 'Crtanje i pisanje', price: 7, desc: 'Od 3 godine. Debele krede u pastelnim bojama.',
    intro: 'Debele krede u šest boja koje se peru s kišom. Dobre za školice, ulicu i dvorište. Debljina je 2,5 cm, pa daju širok i jak trag.',
    facts: [['Uzrast', 'od 3 godine'], ['Komada', '12'], ['Debljina', '2,5 cm'], ['Boje', '6, po dvije svake'], ['Pere se', 'kišom i vodom']],
    sections: [{ title: 'Igre kredom', items: ['Školice: deset polja numerisanih od jedan do deset.', 'Staza za romobil i bicikl.', 'Crtanje vlastite sjene.', 'Hodanje po liniji bez posrtanja.'] }],
    blocks: [
      table('Igra školice', ['Korak', 'Šta se radi'], [['1', 'Nacrtajte deset polja u dva reda'], ['2', 'Bacite kamenčić u polje jedan'], ['3', 'Skačite na jednoj nozi preko drugih']]),
      text('Gdje ih koristiti', 'Krede ostavljaju trag na asfaltu, betonu i pločicama, ne na travi i ne na tepihu. Operu se vodom, ali na grubom betonu mogu ostati blijedi tragovi i do sedmice. Ne crtajte po tuđim zidovima i fasadama bez pitanja.'),
      faq('Pitanja', [['Peru li se s ruku?', 'Peru, sapunom.'], ['Mogu li se lomiti?', 'Lome se, ali i dva komada crtaju kao cijela.']]),
    ] }),
  item({ slug: 'biljeznica-kvadratici', img: 'toys-blok', name: 'Bilježnica A5 s kvadratićima', cat: 'Crtanje i pisanje', price: 3, desc: 'Od 6 godina. Spirala, 60 listova.',
    intro: 'Bilježnica sa spiralom, 60 listova, papir 80 g. Kvadratići su 5 mm, pa dobro služi za matematiku, crtanje i bilješke. Spirala je metalna i savija se do kraja, pa se list može okrenuti na poleđinu.',
    facts: [['Uzrast', 'od 6 godina'], ['Format', 'A5'], ['Listova', '60'], ['Papir', '80 g/m²'], ['Kvadratići', '5 mm']],
    sections: [{ title: 'Čemu služi', items: ['Matematika i geometrija.', 'Crtanje po mreži, po mjeri.', 'Bilješke, spisak za kupovinu.'] }],
    blocks: [
      table('Formati koje imamo', ['Format', 'Listova', 'Cijena'], [['A5 kvadratići', '60', '3 KM'], ['A5 linije', '60', '3 KM'], ['A4 kvadratići', '80', '5 KM']]),
      text('Za školu', 'Većina prvaka počinje s linijama, a kvadratići dolaze u trećem razredu. Mlađa djeca u njoj rado crtaju, jer im mreža pomaže da povuku ravnu liniju.'),
      faq('Pitanja', [['Probija li tinta?', 'Ne, 80 g papir izdrži hemijsku olovku.'], ['Ima li korice?', 'Plastične, savitljive.']]),
    ] }),
]

const home: Block[] = [
  text('Kako birati igračku', 'Na svakoj kutiji piše za koji uzrast je igračka, ali to je samo preporuka. Pitajte nas koliko dijete ima godina i šta voli, pa ćemo reći šta ima smisla. Ako dijete voli graditi, kocke i dvorac; ako voli crtati, bojice i krede. Za sasvim male biramo stvari koje se mogu oprati i staviti u usta.'),
  facts('Uzrast na jednom mjestu', [['Od 3 mjeseca', 'zvečke i grickalice'], ['Od 2 godine', 'drvene kocke'], ['Od 3 godine', 'bojice, krede, vlak, ksilofon'], ['Od 5 godina', 'društvene igre'], ['Od 12 godina', 'veće slagalice']]),
]

const pages: NonNullable<Cover['pages']> = [
  { slug: 'dostava', title: 'Dostava', blocks: [
    text('Kako šaljemo', 'Šaljemo paketima po cijeloj Bosni i Hercegovini. Za Mostar dostavljamo vlastitim vozilom u roku od jednog radnog dana. Pošiljke za druge gradove idu brzom poštom i stižu za dva do tri dana. Igračke pakujemo u kartonske kutije s papirom, da se ne oštete.'),
    table('Cijene dostave', ['Odredište', 'Cijena', 'Rok'], [['Mostar', '4 KM', '1 radni dan'], ['Sarajevo, Čapljina, Stolac', '7 KM', '2 radna dana'], ['Ostali gradovi', '9 KM', '2–3 radna dana']], 'Dostava je besplatna za narudžbe iznad 80 KM.'),
    faq('Pitanja', [['Mogu li preuzeti u radnji?', 'Možete, u istom danu ako je na stanju.'], ['Šta ako stigne oštećeno?', 'Javite nam isti dan i pošaljite fotografiju.']]),
  ] },
  { slug: 'povrat-i-zamjena', title: 'Povrat i zamjena', blocks: [
    text('Povrat', 'Neotvorenu igračku možete vratiti u roku od 14 dana uz račun. Novac vraćamo istim putem kojim ste platili. Otvorene igračke ne primamo nazad, osim ako su neispravne, i to ćemo zamijeniti bez pitanja.'),
    text('Neispravna igračka', 'Ako igračka ne radi kako treba ili ima oštećenje, donesite je u radnju ili pošaljite fotografiju. Zamijenit ćemo je novom ili vratiti novac, kako vi želite. Kod nekih proizvoda, kao što su slagalice, možemo nabaviti samo izgubljeni dio.'),
    faq('Sitnice', [['Treba li kutija?', 'Poželjno, ali nije uslov.'], ['Mogu li zamijeniti za drugu veličinu?', 'Da, uz razliku u cijeni ako postoji.']]),
  ] },
  { slug: 'privatnost', title: 'Privatnost i kolačići', blocks: [
    text('Šta znamo o vama', 'Zapisujemo samo ime i adresu za slanje paketa i fiskalni račun. Podatke ne prodajemo i ne dijelimo, osim s kurirom. Račune čuvamo koliko zakon traži.'),
    text('Kolačići', 'Stranica ne koristi kolačiće za oglase i ne prati posjetioce. Korpa postoji samo dok je stranica otvorena.'),
    faq('Pitanja', [['Mogu li tražiti brisanje?', 'Možete, dođite u radnju ili nam pišite. Brišemo sve što zakon ne nalaže da čuvamo.'], ['Šaljete li reklame?', 'Ne.']]),
  ] },
]

export const toys: Cover = {
  id: 'toys', path: 'igracka', title: 'Vrtuljak – igračke, slagalice i bojice u Mostaru', brand: 'Vrtuljak', tagline: 'Igračke · Slagalice · Bojice',
  strip: 'Početak školske godine: bojice, krede i bilježnice po sniženim cijenama',
  shell: 'shop', mark: ['V', '#d9622b', '#fff'],
  cats: ['Za bebe', 'Drvene igračke', 'Slagalice i igre', 'Crtanje i pisanje'], unit: ['proizvod', 'proizvoda', 'proizvoda'],
  hero: { slug: 'drveni-vlak', title: 'Igračke za sve uzraste u Mostaru', text: 'Drvene igračke, slagalice i bojice u centru Mostara, uz preporučeni uzrast na svakoj.', cta: 'Pogledaj igračke' },
  section: 'Iz radnje', search: 'Traži igračku…', items, home, pages,
  catText: {
    'Za bebe': 'Za najmlađe držimo samo ono što se može staviti u usta, oprati i ne razbiti: plišani medo, zvečka i grickalica. Sve je za uzrast od tri mjeseca naviše, a na svakoj kutiji piše od kada. Ako birate prvi poklon za novorođenče, pitajte nas.',
    'Drvene igračke': 'Drvo držimo zato što dugo traje i nema baterija. Vlak sa šinama, kocke, dvorac od bukve i ksilofon uglavnom dolaze od stolara i malih proizvođača iz regije. Cijena je veća od plastike, ali igračka ostaje mlađem bratu i sestri.',
    'Slagalice i igre': 'Slagalice od šezdeset do hiljadu dijelova, Čovječe ne ljuti se, domine i lopta. Sve generičko, bez likova iz crtanih filmova i bez licenci. Igre su za dvoje i više, a slagalice za jednog ili cijelu porodicu.',
    'Crtanje i pisanje': 'Bojice, krede i bilježnice za školu i za dvorište. Bojanke držimo u maloj količini i uzimamo ih kad ih ima, pa pitajte na kasi. Početkom školske godine dio ovoga ide na sniženje.',
  },
  info: { address: 'Kralja Tomislava 18, Mostar', hours: [['Ponedjeljak–petak', '9–19 h'], ['Subota', '9–15 h'], ['Nedjelja', 'zatvoreno']], lines: ['Slanje paketa po cijeloj BiH', 'Dostava za Mostar 4 KM, besplatno iznad 80 KM', 'Plaćanje gotovinom ili karticom u radnji', 'Poklon pakovanje besplatno'] },
  about: { title: 'O nama', text: [
    'Vrtuljak je mala radnja igračaka u Mostaru. Prodajemo drvene igračke, slagalice, društvene igre i pribor za crtanje, a na svakoj stvari piše za koji uzrast je.',
    'Otvorili smo je 2014. godine, Mirela i Davor, nakon što nismo mogli naći drvenu igračku za kćerku u cijelom gradu. Prva polica bila je u iznajmljenoj prostoriji pored fotografa, s dvije vrste kocki i jednim vlakom, koji je Davor sam sastavio iz dijelova.',
    'Većinu igračaka biramo mi, i prije prodaje ih isprobamo s djecom iz porodice. Ono što se slomi za sedmicu ne uzimamo drugi put. Imali smo set kocki koji je izgledao sjajno, a boja se skidala s prvim pranjem, pa smo ga vratili cijelu seriju.',
    'Ne prodajemo igračke s likovima iz crtanih filmova i ne primamo licence. Tako je jeftinije, a djeca ne primijete razliku. Na policama su samo obične stvari: drvo, karton, vosak, guma.',
    'Griješimo kod uzrasta. Slagalica koju smo označili za pet godina pokazala se pretežom za šestogodišnjake, pa smo je ispravili na osam. Ako vidite takvu grešku, recite nam.',
  ] },
  shop: { add: 'Dodaj u korpu', added: 'Dodano u korpu', closed: 'Naručivanje preko stranice je trenutno pauzirano. Svratite u radnju i izaberite igračku uživo.', done: 'Narudžba je primljena.' },
  footer: '© 2026 Vrtuljak. Cijene su u KM, s PDV-om.',
}
