import type { Cover } from '.'
import { CITIES } from './forecast'

export const weather: Cover = {
  id: 'weather', path: 'grad', title: 'Vremenar – vrijeme u Bosni i Hercegovini', icon: '⛅', brand: 'Vremenar', tagline: 'Vrijeme za cijelu Bosnu i Hercegovinu',
  cats: ['Sjever', 'Centar', 'Jug'], unit: ['grad', 'grada', 'gradova'],
  kicker: 'Prognoza za sedam dana', hero: 'Vrijeme u Sarajevu', heroSlug: 'sarajevo', cta: 'Pogledaj prognozu',
  heroText: 'Temperatura, padavine i vjetar za narednih sedam dana. Prognoze se osvježavaju svaki put kad otvoriš stranicu.',
  section: 'Gradovi', search: 'Traži grad…',
  items: CITIES.map((c, city) => ({
    slug: c.slug, icon: 'partly', city, name: c.name, cat: c.region, meta: `${c.region} · ${c.alt} m n/v`,
    desc: c.note,
    intro: `Vrijeme u gradu ${c.name} za narednih sedam dana: temperatura, padavine i brzina vjetra.`,
    facts: [['Regija', c.region], ['Nadmorska visina', `${c.alt} m`]],
  })),
  perks: ['Prognoza za deset gradova', 'Sedam dana unaprijed', 'Podaci se osvježavaju sami'],
  about: { title: 'O nama', text: [
    'Vremenar je mala stranica koja pokazuje kakvo će vrijeme biti u većim gradovima Bosne i Hercegovine. Napravili smo je da se na jednom mjestu brzo vidi šta nosiš sutra.',
    'Podatke o vremenu daje servis Open-Meteo (open-meteo.com), pod licencom CC BY 4.0. Prognoze su orijentacione. Kad nema veze s internetom, stranica to kaže, ali ostaje upotrebljiva.',
  ] },
  footer: '© 2026 Vremenar. Vremenski podaci: Open-Meteo.com (CC BY 4.0).',
}
