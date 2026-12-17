// Source : data/restaurants/le-myconos/donnees.json et site-actuel/ (rien d’inventé).
import carte from './carte.json';
export { carte };

export const resto = {
  nom: 'Le Myconos',
  baseline: 'Restaurant grec au cœur du vieux Namur',
  rue: '8, rue de la Halle',
  ville: '5000 Namur',
  tel: '081\u00a023\u00a019\u00a018',
  telHref: 'tel:+3281231918',
  facebook: 'https://www.facebook.com/pages/Le-Myconos/199770383385499',
  osm: 'https://www.openstreetmap.org/?mlat=50.46286&mlon=4.86538#map=19/50.46286/4.86538',
  gmaps: 'https://maps.google.com/maps?q=Restaurant+Le+Mykonos+8,+rue+de+la+Halles+5000+Namur&hl=fr&z=17',
};

const midi = '12\u00a0h\u00a000 à 14\u00a0h\u00a030';
export const horaires: { jour: string; midi?: string; soir?: string; ferme?: boolean }[] = [
  { jour: 'Lundi', midi, soir: '18\u00a0h\u00a000 à 22\u00a0h\u00a000' },
  { jour: 'Mardi', midi, soir: '18\u00a0h\u00a000 à 22\u00a0h\u00a000' },
  { jour: 'Mercredi', ferme: true },
  { jour: 'Jeudi', soir: '18\u00a0h\u00a000 à 22\u00a0h\u00a000' },
  { jour: 'Vendredi', midi, soir: '18\u00a0h\u00a000 à 22\u00a0h\u00a030' },
  { jour: 'Samedi', midi, soir: '18\u00a0h\u00a000 à 22\u00a0h\u00a030' },
  { jour: 'Dimanche', midi, soir: '18\u00a0h\u00a000 à 22\u00a0h\u00a000' },
];

export const fermeturesIso = ['2026-12-23', '2026-12-24', '2026-12-25', '2026-12-30', '2026-12-31', '2027-01-01'];
export const fermetures = 'Fermé les 23, 24 et 25 décembre, les 30 et 31 décembre et le 1er janvier 2027.';

const up = 'http://le-myconos.be/wp-content/uploads/';
export const pdfs = {
  menu40: up + '2024/07/menu40.pdf',
  menu55: up + '2024/07/menu55.pdf',
  english: up + '2024/07/MENUE-ENGLISCH2024.doc',
  entrees: up + '2026/05/ENTREES2026.pdf',
  plats: up + '2026/05/PLATS2026.pdf',
  specialites: up + '2026/05/SPECIALITES2026.pdf',
  enfants: up + '2026/05/ENFANTS2026.pdf',
  boissons: up + '2026/05/BOISSONS2026.pdf',
  vins: up + '2026/05/VINS2026.pdf',
};

export const photos = {
  facade: { f: '01-facade-terrasse.webp', w: 800, h: 533, alt: 'La façade du Myconos, enseigne en lettres grecques, et sa terrasse aux nappes bleues' },
  salle: { f: '02-salle-entree.webp', w: 1200, h: 1200, alt: 'La salle en brique, tables dressées, lumière chaude' },
  brique: { f: '03-salle-brique.webp', w: 800, h: 600, alt: 'La salle, murs de brique et tables dressées' },
  ruelle: { f: '05-terrasse-ruelle.webp', w: 800, h: 600, alt: 'La terrasse dans la ruelle piétonne, parasol et tables à nappes bleues' },
  parasol: { f: '06-terrasse-parasol.webp', w: 800, h: 600, alt: 'La terrasse piétonne, parasol et rangée de tables' },
};

export const nav = [
  { href: '', label: 'Accueil', id: 'accueil' },
  { href: 'menu/', label: 'La carte', id: 'menu' },
  { href: 'presse/', label: 'Presse', id: 'presse' },
  { href: 'les-allergenes/', label: 'Allergènes', id: 'allergenes' },
  { href: 'plan/', label: 'Plan', id: 'plan' },
];

export function plat(nom: string) {
  for (const c of carte.carte) for (const p of c.plats) if (p.nom.startsWith(nom)) return p;
  throw new Error('plat introuvable : ' + nom);
}
