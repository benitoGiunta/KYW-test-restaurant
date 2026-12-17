// Données réelles : data/restaurants/zorba-jambes/ (donnees.json, dossier.md, site-actuel/). Rien d'inventé.
export const resto = {
  nom: 'Le Zorba',
  enseigne: 'Le Zorba Jambes',
  baseline: 'Depuis 1972',
  cuisine: 'grec',
  adresse: { rue: 'Avenue du Bourgmestre Jean Materne 179', cp: '5100', commune: 'Jambes (Namur)' },
  geo: { lat: 50.45555, lon: 4.87495 },
  tel: '081 30 31 98',
  telHref: 'tel:+3281303198',
  email: 'info@zorbajambes.be',
  facebook: 'https://www.facebook.com/LeZorbaJambes/',
  carteMaps: 'https://www.google.com/maps?q=50.45555,4.87495',
  paiements: ['Visa', 'Mastercard', 'Bancontact', 'Maestro', 'Sodexo'],
};
const midi = '11 h 30 à 14 h 00';
const soir = '18 h 00 à 22 h 00';
// Horaires du site officiel (le flyer 2023 annonce 11 h 30 à 15 h 00 et 18 h 00 à 23 h 00 : à confirmer, voir ETAT.md).
export const horaires: { jour: string; court: string; ouvert: boolean; midi?: string; soir?: string }[] = [
  { jour: 'Lundi', court: 'lun', ouvert: true, midi, soir },
  { jour: 'Mardi', court: 'mar', ouvert: false },
  { jour: 'Mercredi', court: 'mer', ouvert: true, midi, soir },
  { jour: 'Jeudi', court: 'jeu', ouvert: true, midi, soir },
  { jour: 'Vendredi', court: 'ven', ouvert: true, midi, soir },
  { jour: 'Samedi', court: 'sam', ouvert: true, midi, soir },
  { jour: 'Dimanche', court: 'dim', ouvert: true, midi, soir },
];
export const nav = [
  { href: '', label: 'Accueil' },
  { href: 'carte', label: 'Notre carte' },
  { href: 'contact', label: 'Contact' },
];
export const carteLiens = [
  { href: 'entrees', label: 'Entrées' },
  { href: 'plats', label: 'Plats' },
  { href: 'grillades', label: 'Les grillades' },
  { href: 'desserts', label: 'Les desserts' },
];
export const photos = {
  facade: { src: 'photos/facade', w: 1600, h: 1460, alt: 'Façade du restaurant le soir, enseigne néon Le Zorba et terrasse avec parasols', credit: 'zorbajambes.be' },
  salle: { src: 'photos/salle', w: 1600, h: 961, alt: 'La salle, tables dressées avec nappes rouges et le bar en fond', credit: 'zorbajambes.be' },
  grillades: { src: 'photos/grillades', w: 1600, h: 1069, alt: 'Assiette de grillades, côtelettes et brochette, avec salade, feta et pâtes grecques', credit: 'zorbajambes.be' },
  scampis: { src: 'photos/scampis', w: 1600, h: 1069, alt: 'Scampis grillés sur une assiette, avec salade et sauce', credit: 'zorbajambes.be' },
  poisson: { src: 'photos/poisson', w: 1600, h: 1069, alt: 'Filets de poisson poêlés avec salade, feta et pâtes grecques', credit: 'zorbajambes.be' },
  detail: { src: 'photos/grillade-detail', w: 1600, h: 1069, alt: 'Gros plan de viande grillée avec chou rouge et carottes râpées', credit: 'zorbajambes.be' },
  salade: { src: 'photos/salade-grecque', w: 1600, h: 1069, alt: 'Salade grecque dans un bol, tomate, olives, feta, piments et oignon, avec du pain', credit: 'zorbajambes.be' },
};
