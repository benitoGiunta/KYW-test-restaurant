// Toutes les données factuelles viennent de donnees.json (lecture seule, jamais recopiées à la main).
import d from '../../../data/restaurants/le-lodge-wepion/donnees.json';

export const R = d;

/** Prix au format fr-BE : 10 €, 21,95 €, 3,50 €. */
export function prix(p: number | null | undefined): string {
  if (p == null) return '';
  const entier = Number.isInteger(p);
  return (entier ? String(p) : p.toFixed(2).replace('.', ',')) + '\u00a0€';
}

/** Normalise un libellé de carte : « 1 pièce 15,00 / 2 pièces 24,00 » → « 1 pièce 15 € · 2 pièces 24 € ». */
export function texte(s: string | null | undefined): string {
  if (!s) return '';
  return s
    .replace(/(\d+),00\b/g, '$1\u00a0€')
    .replace(/\s\/\s/g, ' · ')
    .replace(/\boeuf\b/g, 'œuf');
}

export const telReservation = { affiche: '0496\u00a092\u00a055\u00a013', lien: 'tel:+32496925513' };
export const reservation = d.reservation.url;
export const adresseWepion = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} Wépion`;
export const itineraireWepion = `https://www.google.com/maps/search/?api=1&query=${d.geo.lat},${d.geo.lon}`;
export const adresseErpent = 'Chaussée de Marche 496, Erpent';
export const itineraireErpent = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Wine & More, Chaussée de Marche 496, Erpent');

/**
 * État de la maison (R14) : il dépend de la date de build.
 * Avant le 15/09/2026, l'équipe était à l'Aquaplane de Profondeville ; depuis, au Wine & More à Erpent.
 */
const bascule = new Date('2026-09-15T00:00:00+02:00');
export const etat = new Date() < bascule
  ? { cle: 'aquaplane', lieu: "l'Aquaplane", commune: 'Profondeville', ligne: "L'équipe du Lodge vous reçoit à l'Aquaplane de Profondeville jusqu'au 15\u00a0septembre.", adresse: "Aquaplane, Profondeville", itineraire: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Aquaplane Profondeville'), rythme: "Jusqu'au 15\u00a0septembre 2026" }
  : { cle: 'winemore', lieu: 'Wine\u00a0&\u00a0More', commune: 'Erpent', ligne: "L'équipe du Lodge vous reçoit au Wine\u00a0&\u00a0More, à Erpent, six jours sur sept.", adresse: adresseErpent, itineraire: itineraireErpent, rythme: 'Six jours sur sept' };

/** Familles de la carte (index enrichi, O12) : regroupement des rubriques de donnees.json. */
export const familles = [
  { id: 'apero', nom: 'Pour commencer', rubriques: ['À partager', 'Les entrées'] },
  { id: 'salades', nom: 'Salades', rubriques: ['Les salades'] },
  { id: 'viandes', nom: 'Viandes et tartares', rubriques: ['Les viandes', 'Les tartares'] },
  { id: 'burgers', nom: 'Burgers', rubriques: ['Les burgers'] },
  { id: 'mer', nom: 'Poissons et pâtes', rubriques: ['Les poissons', "Les pâtes artisanales (Mil'pat)"] },
  { id: 'enfants', nom: 'Bambins et extras', rubriques: ['Pour les bambins', 'Accompagnements en supplément'] },
  { id: 'sucre', nom: 'Desserts et glaces', rubriques: ['Desserts', 'Nos glaces (Pagotini)', 'Crêpes et gaufres'] },
  { id: 'boissons', nom: 'Boissons', rubriques: [d.carte.find((c) => c.categorie.startsWith('Boissons'))!.categorie] },
];

export function rubrique(nom: string) {
  return d.carte.find((c) => c.categorie === nom)!;
}

/** Nom d'affichage d'une rubrique (sans la parenthèse descriptive des boissons). */
export function nomRubrique(c: string): string {
  if (c.startsWith('Boissons')) return 'Boissons';
  return c.replace(/\s*\(([^)]+)\)$/, ' $1');
}
