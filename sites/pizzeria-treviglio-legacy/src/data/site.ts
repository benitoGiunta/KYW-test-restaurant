import carte from './carte.json';

export const site = {
  nom: 'Pizzeria Treviglio',
  devise: 'Pizza vera, sapore d’Italia !',
  adresse: { rue: 'Rue Georges Emmanuel 3', ville: '5020 Flawinne (Namur)' },
  telFixe: { affiche: '081 57 07 90', href: 'tel:+3281570790' },
  telMobile: { affiche: '0493 76 29 27', href: 'tel:+32493762927' },
  email: 'info@pizzeriatreviglio.be',
  tva: 'TVA BE 0781.581.854',
  societe: 'TREVIGLIO SRL',
  itineraire: 'https://www.google.com/maps/search/?api=1&query=Pizzeria+Treviglio%2C+Rue+Georges+Emmanuel+3%2C+5020+Flawinne',
  facebook: 'https://www.facebook.com/profile.php?id=100088617854588',
  instagram: 'https://www.instagram.com/trevigliopizzeria/',
  vitrine: 'https://pizzeriatreviglio.be',
  confidentialite: 'https://pizzeriatreviglio.be/privacy-policy',
  mentions: 'https://pizzeriatreviglio.be/legal-notice',
};

// Horaires du site actuel (dossier.md). Créneaux en « 12:00 à 15:00 ».
const midi = '12:00 à 15:00';
export const horaires: { jour: string; creneaux: string[] | null }[] = [
  { jour: 'Lundi', creneaux: null },
  { jour: 'Mardi', creneaux: [midi, '17:30 à 22:00'] },
  { jour: 'Mercredi', creneaux: [midi, '17:30 à 22:00'] },
  { jour: 'Jeudi', creneaux: [midi, '17:30 à 22:00'] },
  { jour: 'Vendredi', creneaux: [midi, '17:30 à 23:00'] },
  { jour: 'Samedi', creneaux: [midi, '17:30 à 23:00'] },
  { jour: 'Dimanche', creneaux: [midi, '17:30 à 22:00'] },
];

export const nav = [
  { href: '', label: 'Accueil' },
  { href: 'menu/', label: 'Notre carte' },
  { href: 'about/', label: 'À propos' },
  { href: 'contact/', label: 'Contact' },
];

export type Plat = { nom: string; description: string; prix: string; placeholder: boolean };
export type Categorie = { categorie: string; plats: Plat[] };
const slug = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const categories = (carte as Categorie[]).map((c) => {
  const [fr, it] = c.categorie.split(' - ');
  const prix = c.plats.map((p) => parseFloat(p.prix.replace(',', '.')));
  const min = Math.min(...prix), max = Math.max(...prix);
  const fmt = (n: number) => `${String(n).replace('.', ',')} €`;
  return { id: slug(fr), fr, it: it ?? null, plats: c.plats, n: c.plats.length, min: fmt(min), max: fmt(max), fixe: min === max };
});
export const totalPlats = categories.reduce((a, c) => a + c.n, 0);
export const plat = (nom: string) => categories.flatMap((c) => c.plats).find((p) => p.nom === nom)!;

export const avis = [
  'Pizza très bonne, osso bucco incroyable, les calamars frits une tuerie. Le personnel super aimable, venez sans hésiter c’est une valeur sûre !',
  'Très bon accueil. Le patron met les clients à l’aise. Plats copieux, produits de qualité. Pizza savoureuse. Avons passé un agréable moment.',
  'Super restaurant à l’ambiance familiale. Service aux petits oignons. Plats authentiques et parfaitement exécutés ! On recommande :)',
];
export const sourceAvis = 'Avis tiré du site actuel du restaurant';

// JSON-LD Restaurant (F1-1) : pas de note, aucune donnée inventée.
const hr = (days: string[], closes: string) => [
  { '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens: '12:00', closes: '15:00' },
  { '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens: '17:30', closes },
];
export const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: site.nom,
  servesCuisine: ['Italienne', 'Pizza'],
  telephone: ['+3281570790', '+32493762927'],
  email: site.email,
  address: { '@type': 'PostalAddress', streetAddress: 'Rue Georges Emmanuel 3', postalCode: '5020', addressLocality: 'Flawinne (Namur)', addressCountry: 'BE' },
  openingHoursSpecification: [
    ...hr(['Tuesday', 'Wednesday', 'Thursday', 'Sunday'], '22:00'),
    ...hr(['Friday', 'Saturday'], '23:00'),
  ],
  sameAs: [site.facebook, site.instagram],
};
