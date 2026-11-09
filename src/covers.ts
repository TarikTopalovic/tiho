// The everyday sites Tiho hides behind. A different one shows on each visit, so the page never looks like
// the same "special" site twice. Typing the secret word into any cover's search opens the help.
import credits from './credits.json'

export const SECRET = 'kamilica' // ponytail: one fixed word shared by NGOs; per-user words need a server or a stored hint

export type Item = { img: keyof typeof credits; name: string; meta: string; desc: string }
export type Cover = {
  id: string; title: string; icon: string; brand: string; tagline: string; nav: string[]
  kicker: string; hero: string; heroText: string; cta: string; section: string; search: string
  items: Item[]; footer: string; toast: string
}

export const COVERS: Cover[] = [
  {
    id: 'recipe', title: 'Domaća kuhinja – recepti', icon: '🥧', brand: 'Domaća kuhinja', tagline: 'Recepti kao kod nane',
    nav: ['Pite', 'Glavna jela', 'Kolači', 'Zimnica'],
    kicker: 'Recept sedmice', hero: 'Zeljanica kao nekad', heroText: 'Tanke jufke, svježi sir i mladi špinat. Korak po korak, s nanim trikom za hrskave rubove.', cta: 'Pogledaj recept',
    section: 'Najnoviji recepti', search: 'Traži recept ili sastojak…',
    items: [
      { img: 'zeljanica', name: 'Zeljanica', meta: '75 min · Srednje', desc: 'Pita sa špinatom i svježim sirom, savijena u puž.' },
      { img: 'burek', name: 'Burek sa mesom', meta: '90 min · Srednje', desc: 'Razvučene jufke, mljevena junetina i crveni luk.' },
      { img: 'cevapi', name: 'Domaći somun', meta: '2 h · Lako', desc: 'Mekan somun s pečenim mrežastim vrhom, kao iz ćevabdžinice.' },
      { img: 'sarma', name: 'Sarma u kiselom kupusu', meta: '3 h · Srednje', desc: 'Kiseli kupus, riža i meso, krčkano polahko u loncu.' },
      { img: 'dolma', name: 'Sogan dolma', meta: '2 h · Zahtjevno', desc: 'Punjeni luk s mesom i rižom, preliven kiselim mlijekom.' },
      { img: 'japrak', name: 'Posna sarma', meta: '80 min · Lako', desc: 'Sarmice s rižom i povrćem, bez mesa.' },
      { img: 'tufahije', name: 'Tufahije', meta: '60 min · Lako', desc: 'Kuhane jabuke punjene orasima, sa šlagom.' },
      { img: 'baklava', name: 'Baklava s orasima', meta: '2 h · Zahtjevno', desc: 'Tanke kore, orasi i agda. Za Bajram i svaki drugi dan.' },
      { img: 'hurmasice', name: 'Hurmašice', meta: '50 min · Lako', desc: 'Mekani kolači natopljeni agdom, s orahom na vrhu.' },
    ],
    footer: '© Domaća kuhinja. Recepte šalju čitaoci.', toast: 'Recept se otvara uskoro.',
  },
  {
    id: 'pizza', title: 'Pizzeria Bašta – meni', icon: '🍕', brand: 'Pizzeria Bašta', tagline: 'Pizza iz krušne peći',
    nav: ['Meni', 'Dostava', 'O nama'],
    kicker: 'Ponuda dana', hero: 'Dvije pizze, treća gratis', heroText: 'Svaki utorak i četvrtak. Tijesto odmara 48 sati, peć gori na bukovim drvima.', cta: 'Naruči',
    section: 'Meni', search: 'Traži jelo…',
    items: [
      { img: 'margherita', name: 'Margherita', meta: '9,00 KM', desc: 'Pelat, mozzarella, bosiljak.' },
      { img: 'capricciosa', name: 'Capricciosa', meta: '12,00 KM', desc: 'Šunka, gljive, artičoke, masline.' },
      { img: 'formaggi', name: 'Quattro formaggi', meta: '13,00 KM', desc: 'Mozzarella, gorgonzola, parmezan, travnički sir.' },
      { img: 'diavola', name: 'Diavola', meta: '12,00 KM', desc: 'Ljuta kobasica, feferoni, pelat.' },
      { img: 'funghi', name: 'Funghi', meta: '10,00 KM', desc: 'Šampinjoni, mozzarella, origano.' },
      { img: 'calzone', name: 'Calzone', meta: '12,00 KM', desc: 'Zatvorena pizza sa šunkom i sirom.' },
      { img: 'lasagne', name: 'Lazanje', meta: '11,00 KM', desc: 'Bolonjez, bešamel, pečeno u zemljanoj posudi.' },
      { img: 'tiramisu', name: 'Tiramisu', meta: '5,00 KM', desc: 'Mascarpone, espresso, kakao.' },
    ],
    footer: '© Pizzeria Bašta. Radimo svaki dan 10–23 h.', toast: 'Online narudžbe stižu uskoro.',
  },
  {
    id: 'boutique', title: 'Butik Lana – obuća i dodaci', icon: '👜', brand: 'LANA', tagline: 'Obuća · Torbe · Dodaci',
    nav: ['Novo', 'Obuća', 'Torbe', 'Dodaci', 'Sniženje'],
    kicker: 'Jesen / Zima', hero: 'Nova kolekcija je stigla', heroText: 'Kožne čizme, tople torbe i šalovi u bojama jeseni. Besplatna dostava iznad 100 KM.', cta: 'Pogledaj kolekciju',
    section: 'Izdvojeno', search: 'Traži proizvod…',
    items: [
      { img: 'boots', name: 'Čizme na vezanje', meta: '129,00 KM', desc: 'Crna koža, stabilna peta.' },
      { img: 'handbag', name: 'Kožna torba Smeđa', meta: '189,00 KM', desc: 'Ručni rad, prirodna koža.' },
      { img: 'coat', name: 'Kaput Prugica', meta: '249,00 KM', desc: 'Vuna, crveno-bijele pruge.' },
      { img: 'sneakers', name: 'Patike Bijele', meta: '99,00 KM', desc: 'Platno, gumeni đon.' },
      { img: 'hat', name: 'Šešir od filca', meta: '79,00 KM', desc: 'Siva vuna, tamna traka.' },
      { img: 'scarf', name: 'Svileni šal', meta: '45,00 KM', desc: 'Ručno štampan uzorak.' },
      { img: 'watch', name: 'Sat Noć', meta: '159,00 KM', desc: 'Tamnoplavi brojčanik, kožni remen.' },
      { img: 'sunglasses', name: 'Naočale Retro', meta: '59,00 KM', desc: 'Crveni okvir, UV400.' },
    ],
    footer: '© Butik Lana.', toast: 'Webshop otvaramo uskoro.',
  },
]

/** A different cover from last time. Only an index is stored, nothing that hints at Tiho. */
export function pickCover(): Cover {
  const last = Number(localStorage.getItem('kc') ?? -1)
  const i = (last + 1 + Math.floor(Math.random() * (COVERS.length - 1))) % COVERS.length
  localStorage.setItem('kc', String(i))
  return COVERS[i]
}

export { credits }
