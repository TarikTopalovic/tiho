import type { Cover, Item } from '.'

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
]

const items: Item[] = sets.map(([cat, name, words], i) => {
  const n = sets.slice(0, i + 1).filter((s) => s[0] === cat).length
  return {
    slug: `${cat.toLowerCase().replace(/ć|č/g, 'c').replace(/š/g, 's').replace(/ž/g, 'z').replace(/ /g, '-')}-${n}`,
    icon: 'puzzle', name: `${name} ${n}`, cat, meta: `10 × 10 · ${words.length} riječi`,
    desc: `Pronađi ${words.length} riječi iz teme „${cat}”. Riječi se kriju u svih osam smjerova.`,
    intro: 'Dodirni prvo, pa zadnje slovo riječi. Pronađena riječ se precrta na popisu. Riječi idu vodoravno, okomito i dijagonalno, naprijed i nazad.',
    facts: [['Riječi', String(words.length)], ['Veličina', '10 × 10'], ['Težina', n === 1 ? 'Lako' : n === 2 ? 'Srednje' : 'Teško']],
    puzzle: { words, size: 10, seed: 1000 + i * 37 },
  }
})

export const wordsearch: Cover = {
  id: 'wordsearch', path: 'osmosmjerka', title: 'Slovolov – osmosmjerke za svaki dan', icon: '🔤', brand: 'Slovolov', tagline: 'Osmosmjerke za svaki dan',
  cats: ['Voće', 'Gradovi BiH', 'Životinje'], unit: ['osmosmjerka', 'osmosmjerke', 'osmosmjerki'],
  kicker: 'Osmosmjerka dana', hero: 'Voće: pronađi svih osam riječi', heroSlug: 'voce-1', cta: 'Igraj odmah',
  heroText: 'Jabuka, kruška, šljiva… Riječi se kriju u svim smjerovima. Za ovu osmosmjerku ti treba desetak minuta i malo strpljenja.',
  section: 'Sve osmosmjerke', search: 'Traži osmosmjerku ili temu…',
  items,
  perks: ['Bez prijave i bez reklama', 'Nove osmosmjerke svake sedmice', 'Za mobitel, tablet i računar'],
  about: { title: 'O nama', text: [
    'Slovolov je mala stranica za sve koji vole osmosmjerke. Počeli smo s olovkom i papirom, uz kafu u nedjelju ujutro, a danas ih pravimo za ekran.',
    'Svaka osmosmjerka ima jednu temu: voće, gradove naše zemlje, životinje. Riječi su obične, svakodnevne i pisane našim pismom, sa č, ć, š, ž i đ.',
  ] },
  footer: '© 2026 Slovolov. Sva prava zadržana.',
}
