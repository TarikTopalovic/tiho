// From a position or a written address to the police that is nearest to it. 122 reaches the police where the CALLER is, so
// the team needs the direct number of the police where the person is. src/tiho/police.json holds the numbers with the official page
// each one came from. Nobody has dialled them yet: do that before going live, and once a year.
import units from '../src/tiho/police.json'

export type Unit = { id: string; name: string; phone: string | null; kind: string; email: string | null; source: string | null; checked: string }
export const UNITS = units as Unit[]

// Town, latitude, longitude, police unit. ponytail: the nearest town decides, which can be wrong beside a border, so the
// panel always says which town it used and names the second unit when it is almost as near.
const T: [string, number, number, string][] = [
  ['Bihać', 44.817, 15.871, 'usk'], ['Cazin', 44.967, 15.943, 'usk'], ['Velika Kladuša', 45.185, 15.805, 'usk'], ['Bosanska Krupa', 44.883, 16.151, 'usk'], ['Sanski Most', 44.765, 16.666, 'usk'], ['Ključ', 44.533, 16.777, 'usk'], ['Bosanski Petrovac', 44.554, 16.369, 'usk'], ['Bužim', 45.054, 16.032, 'usk'],
  ['Orašje', 45.028, 18.693, 'pk'], ['Odžak', 45.011, 18.326, 'pk'], ['Domaljevac', 45.057, 18.568, 'pk'],
  ['Tuzla', 44.538, 18.667, 'tk'], ['Lukavac', 44.540, 18.526, 'tk'], ['Živinice', 44.449, 18.650, 'tk'], ['Gračanica', 44.703, 18.310, 'tk'], ['Gradačac', 44.879, 18.428, 'tk'], ['Srebrenik', 44.708, 18.488, 'tk'], ['Kalesija', 44.443, 18.871, 'tk'], ['Banovići', 44.408, 18.530, 'tk'], ['Kladanj', 44.226, 18.691, 'tk'], ['Čelić', 44.722, 18.818, 'tk'], ['Sapna', 44.492, 19.002, 'tk'], ['Teočak', 44.606, 18.986, 'tk'],
  ['Zenica', 44.202, 17.908, 'zdk'], ['Kakanj', 44.133, 18.119, 'zdk'], ['Visoko', 43.989, 18.178, 'zdk'], ['Breza', 44.021, 18.261, 'zdk'], ['Vareš', 44.164, 18.328, 'zdk'], ['Olovo', 44.128, 18.580, 'zdk'], ['Zavidovići', 44.445, 18.149, 'zdk'], ['Žepče', 44.427, 18.038, 'zdk'], ['Maglaj', 44.547, 18.100, 'zdk'], ['Tešanj', 44.612, 17.986, 'zdk'],
  ['Goražde', 43.668, 18.976, 'bpk'], ['Ustikolina', 43.583, 18.785, 'bpk'], ['Prača', 43.765, 18.765, 'bpk'],
  ['Travnik', 44.226, 17.666, 'sbk'], ['Novi Travnik', 44.171, 17.658, 'sbk'], ['Vitez', 44.158, 17.790, 'sbk'], ['Busovača', 44.098, 17.879, 'sbk'], ['Kiseljak', 43.943, 18.078, 'sbk'], ['Kreševo', 43.870, 18.045, 'sbk'], ['Fojnica', 43.960, 17.900, 'sbk'], ['Jajce', 44.342, 17.269, 'sbk'], ['Donji Vakuf', 44.144, 17.400, 'sbk'], ['Bugojno', 44.057, 17.451, 'sbk'], ['Gornji Vakuf', 43.938, 17.588, 'sbk'],
  ['Mostar', 43.344, 17.808, 'hnk'], ['Čapljina', 43.121, 17.684, 'hnk'], ['Čitluk', 43.229, 17.701, 'hnk'], ['Jablanica', 43.660, 17.762, 'hnk'], ['Konjic', 43.651, 17.961, 'hnk'], ['Stolac', 43.084, 17.958, 'hnk'], ['Prozor', 43.822, 17.609, 'hnk'], ['Neum', 42.923, 17.616, 'hnk'], ['Ravno', 42.888, 17.971, 'hnk'],
  ['Široki Brijeg', 43.383, 17.593, 'zhk'], ['Ljubuški', 43.197, 17.545, 'zhk'], ['Grude', 43.371, 17.414, 'zhk'], ['Posušje', 43.472, 17.330, 'zhk'],
  ['Sarajevo', 43.856, 18.413, 'ks'], ['Ilidža', 43.830, 18.310, 'ks'], ['Vogošća', 43.902, 18.343, 'ks'], ['Hadžići', 43.822, 18.207, 'ks'], ['Ilijaš', 43.951, 18.271, 'ks'], ['Trnovo', 43.666, 18.450, 'ks'],
  ['Livno', 43.827, 17.008, 'k10'], ['Tomislavgrad', 43.717, 17.225, 'k10'], ['Kupres', 43.990, 17.279, 'k10'], ['Glamoč', 44.046, 16.849, 'k10'], ['Bosansko Grahovo', 44.180, 16.364, 'k10'], ['Drvar', 44.374, 16.380, 'k10'],
  ['Banja Luka', 44.772, 17.191, 'bl'], ['Laktaši', 44.909, 17.301, 'bl'], ['Čelinac', 44.724, 17.320, 'bl'], ['Kotor Varoš', 44.620, 17.372, 'bl'], ['Prnjavor', 44.870, 17.663, 'bl'], ['Kneževo', 44.491, 17.380, 'bl'],
  ['Gradiška', 45.146, 17.254, 'gr'], ['Srbac', 45.098, 17.526, 'gr'],
  ['Prijedor', 44.980, 16.714, 'pd'], ['Kozarska Dubica', 45.177, 16.809, 'pd'], ['Novi Grad', 45.046, 16.378, 'pd'], ['Kostajnica', 45.220, 16.546, 'pd'], ['Krupa na Uni', 44.886, 16.318, 'pd'], ['Oštra Luka', 44.866, 16.700, 'pd'],
  ['Mrkonjić Grad', 44.416, 17.086, 'mg'], ['Šipovo', 44.283, 17.086, 'mg'], ['Ribnik', 44.410, 16.810, 'mg'],
  ['Doboj', 44.732, 18.087, 'do'], ['Teslić', 44.606, 17.860, 'do'], ['Derventa', 44.978, 17.909, 'do'], ['Brod', 45.138, 17.988, 'do'], ['Modriča', 44.954, 18.302, 'do'], ['Šamac', 45.060, 18.468, 'bn'], ['Pelagićevo', 44.905, 18.605, 'bn'], ['Petrovo', 44.620, 18.360, 'do'], ['Stanari', 44.750, 17.830, 'do'],
  ['Bijeljina', 44.757, 19.215, 'bn'], ['Ugljevik', 44.694, 18.996, 'bn'], ['Lopare', 44.635, 18.845, 'bn'],
  ['Zvornik', 44.385, 19.103, 'zv'], ['Milići', 44.169, 19.084, 'zv'], ['Vlasenica', 44.182, 18.941, 'zv'], ['Šekovići', 44.297, 18.856, 'zv'], ['Bratunac', 44.185, 19.333, 'zv'], ['Srebrenica', 44.104, 19.297, 'zv'],
  ['Istočno Sarajevo', 43.820, 18.370, 'is'], ['Pale', 43.817, 18.569, 'is'], ['Sokolac', 43.938, 18.801, 'is'], ['Rogatica', 43.799, 19.004, 'is'], ['Han Pijesak', 44.082, 18.951, 'is'],
  ['Foča', 43.505, 18.779, 'fo'], ['Višegrad', 43.783, 19.293, 'fo'], ['Rudo', 43.618, 19.367, 'fo'], ['Čajniče', 43.558, 19.072, 'fo'], ['Kalinovik', 43.503, 18.446, 'fo'], ['Novo Goražde', 43.690, 19.050, 'fo'],
  ['Trebinje', 42.712, 18.344, 'tb'], ['Bileća', 42.875, 18.430, 'tb'], ['Gacko', 43.167, 18.535, 'tb'], ['Nevesinje', 43.259, 18.113, 'tb'], ['Ljubinje', 42.951, 18.087, 'tb'], ['Berkovići', 43.094, 18.170, 'tb'],
  ['Brčko', 44.873, 18.811, 'bd'],
]
export const TOWNS = T.map(([name, lat, lon, unit]) => ({ name, lat, lon, unit }))

const plain = (s: string) => s.toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
const km = (a: { lat: number; lon: number }, b: { lat: number; lon: number }) => {
  const r = Math.PI / 180, x = (b.lon - a.lon) * r * Math.cos(((a.lat + b.lat) / 2) * r), y = (b.lat - a.lat) * r
  return Math.hypot(x, y) * 6371
}
export type Near = { town: string; km: number | null; unit: Unit; also?: Unit }
const unit = (id: string) => UNITS.find((u) => u.id === id)!

/** The police for a report: by its position, else by a town named in the address. null: it cannot be told, or it is abroad. */
export function police(r: { lat: number | null; lon: number | null; place: string }): Near | null {
  if (r.lat !== null && r.lon !== null) {
    const at = { lat: r.lat, lon: r.lon }
    const by = TOWNS.map((t) => ({ t, d: km(at, t) })).sort((a, b) => a.d - b.d)
    if (by[0].d > 60) return null
    const other = by.find((x) => x.t.unit !== by[0].t.unit)
    return { town: by[0].t.name, km: Math.round(by[0].d), unit: unit(by[0].t.unit), also: other && other.d < by[0].d * 1.4 + 2 ? unit(other.t.unit) : undefined }
  }
  const words = ' ' + plain(r.place).replace(/[^a-z0-9]+/g, ' ') + ' '
  const hit = TOWNS.filter((t) => words.includes(' ' + plain(t.name) + ' ')).sort((a, b) => b.name.length - a.name.length)[0] // "Novi Travnik" before "Travnik"
  return hit ? { town: hit.name, km: null, unit: unit(hit.unit) } : null
}
