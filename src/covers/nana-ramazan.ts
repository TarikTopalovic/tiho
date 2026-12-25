import type { Item } from '.'
import type { Block } from './types'

// Ramazan on the home-cooking site: iftar menus made from the recipes already here, a sehur page, and a month's plan.
// The start of the month depends on the new moon, so dates are given as expected, with the Rijaset's calendar as the word.
const menu = (slug: string, img: string, name: string, desc: string, intro: string, serves: string, time: string, courses: [string, string][], tips: string[], blocks: Block[] = []): Item => ({
  slug, img, name, cat: 'Ramazan', desc, intro, meta: `${time} · ${serves} osoba`,
  facts: [['Za koliko osoba', serves], ['Priprema', time], ['Prilika', 'iftar']],
  sections: [{ title: 'Jelovnik', ordered: true, items: courses.map(([a, b]) => `${a}: ${b}`) }, { title: 'Nanini savjeti', items: tips }],
  blocks,
})

const plan: Block = {
  type: 'table', title: 'Jelovnik za prvih sedam iftara', head: ['Dan', 'Čorba', 'Glavno', 'Slatko'], rows: [
    ['1.', 'begova čorba', 'sogan dolma i somun', 'tufahije'],
    ['2.', 'čorba od povrća', 'zeljanica i kiselo mlijeko', 'hošaf'],
    ['3.', 'begova čorba', 'sarma', 'hurmašice'],
    ['4.', 'teleća čorba', 'krompiruša', 'voćna salata'],
    ['5.', 'čorba od povrća', 'bosanski lonac', 'baklava'],
    ['6.', 'begova čorba', 'posna sarma i salata', 'tufahije'],
    ['7.', 'pileća čorba', 'burek i jogurt', 'hurmašice'],
  ], note: 'Čorba se kuha za dva dana, a slatko se pravi jedan dan ranije. Tako u kuhinji stojite manje od sat prije akšama.',
}

export const ramazanItems: Item[] = [
  menu('iftar-porodicni', 'recipe-lepinja', 'Porodični iftar', 'Hurme, begova čorba, sogan dolma, ramazanski somun i tufahije.',
    'Iftar kakav pamtimo iz djetinjstva. Sve se može pripremiti od podne, a pred akšam samo zagrijati čorbu i ispeći somun.', '4–6', '2 h',
    [['Za otvaranje posta', 'hurme i čaša vode'], ['Čorba', 'begova čorba s bamijom'], ['Glavno', 'sogan dolma'], ['Uz to', 'ramazanski somun s čurekotom'], ['Slatko', 'tufahije sa šlagom']],
    ['Hurme stavite na sto prve, uz vodu, i tek onda iznesite čorbu.', 'Somun pecite zadnji, desetak minuta prije akšama, da bude topao.', 'Tufahije su najbolje ako odstoje noć u hladnjaku.'], [plan]),
  menu('iftar-pite', 'burek', 'Iftar s pitama', 'Čorba, burek i zeljanica, kiselo mlijeko, hošaf i baklava.',
    'Za dane kad dolaze komšije i rodbina. Dvije pite iz jedne tepsije jufki, jedna s mesom i jedna sa zeljem.', '6–8', '2 h 30 min',
    [['Za otvaranje posta', 'hurme i voda'], ['Čorba', 'čorba od povrća'], ['Glavno', 'burek i zeljanica'], ['Uz pite', 'kiselo mlijeko'], ['Piće', 'hošaf od suhog voća'], ['Slatko', 'baklava']],
    ['Jufke razvucite ujutro i pokrijte krpom.', 'Pite pecite jednu za drugom na istoj temperaturi, 220 °C.', 'Hošaf skuhajte dan ranije, mora biti hladan.']),
  menu('iftar-lagani', 'recipe-hurme', 'Lagani iftar', 'Hurme, čorba od povrća, posna sarma, salata i kompot.',
    'Kad je dan bio dug, a stomak ne voli teško. Bez mesa i bez prženja, a opet zasitno.', '2–4', '1 h 30 min',
    [['Za otvaranje posta', 'hurme, voda'], ['Čorba', 'čorba od povrća'], ['Glavno', 'posna sarma u listu loze'], ['Uz to', 'sezonska salata s limunom'], ['Slatko', 'kompot od jabuka']],
    ['Posnu sarmu napravite dan ranije, bolja je sutradan.', 'Jedite polako: prvo hurme i voda, pa kratka pauza, pa čorba.']),
  menu('iftar-gosti', 'sarma', 'Iftar za goste', 'Sve što ide na veliku sofru, za osam osoba, s redoslijedom pripreme.',
    'Kad zovete na iftar, bitno je da sve stigne na sto u isto vrijeme. Ovdje je plan od jutra do akšama.', '8', '4 h',
    [['Za otvaranje posta', 'hurme, voda, sok od zove'], ['Čorba', 'begova čorba'], ['Predjelo', 'sir, kajmak, masline, pršuta'], ['Glavno', 'sarma i sogan dolma'], ['Uz to', 'somun i salata'], ['Slatko', 'baklava i tufahije'], ['Poslije', 'bosanska kahva']],
    ['Ujutro: baklava i tufahije. Do podne: sarma i dolma u rerni na laganoj vatri.', 'Sat prije akšama: čorba, salata, postavljanje sofre.', 'Kahvu kuhajte poslije teravije ili kad gosti zatraže.']),
  menu('sehur', 'recipe-sehur', 'Sehur: šta jesti prije zore', 'Jaja, sir, zob, voće i puno vode, da se lakše izdrži dan.',
    'Sehur je obrok prije zore. Najbolje je jesti ono što se sporo vari i ne izaziva žeđ: jaja, sir, zob, hljeb od cijelog zrna i voće.', '1', '15 min',
    [['Tečnost', 'dvije do tri čaše vode'], ['Glavno', 'kajgana ili kuhana jaja'], ['Uz to', 'sir, krastavac, paradajz'], ['Za energiju', 'zobena kaša s bananom ili hurmama'], ['Piće', 'čaj od kamilice']],
    ['Izbjegavajte jako slano i ljuto, jer tokom dana izaziva žeđ.', 'Kahvu pijte na iftaru, a ne na sehuru.', 'Zob namočite navečer, ujutro je samo zagrijte.']),
]

/** For the front page: the month at a glance. */
export const ramazanNote = 'Ramazan 1448. po hidžri očekuje se oko 8. februara 2027, a Ramazanski bajram oko 10. marta. Tačne datume i vaktiju objavljuje Rijaset Islamske zajednice.'
