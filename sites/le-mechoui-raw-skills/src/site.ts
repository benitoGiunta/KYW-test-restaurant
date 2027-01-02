// Toutes les données viennent de donnees.json (copie de data/restaurants/le-mechoui/donnees.json)
// et, pour le téléphone seul, de l'entrée « le-mechoui » de data/restaurants.json (donnees.json y cite trois numéros).
import d from './donnees.json';

export const nom = d.nom;
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const geo = d.geo;
export const telephone = '0494 48 83 89';
export const telHref = 'tel:+32494488389';
export const commandeUrl = d.reservation.url; // commande en ligne (Takeaway.com sous le domaine du restaurant)
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${d.geo.lat},${d.geo.lon}`;

export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const u = (p = '') => base + p.replace(/^\//, '');

// Typographie fr-BE.
const oe = (s: string) => s.replace(/\bboeuf\b/gi, (m) => (m[0] === 'B' ? 'Bœuf' : 'bœuf'));
export const fr = (s: string | null) => oe((s ?? '').replace(/'/g, '’').replace(/ ,/g, ',').replace(/\s+\./g, '.').trim());
export const prix = (n: number) => n.toLocaleString('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '\u00a0€';

// Boissons : noms de plateforme normalisés (casse, contenance en cl).
const boisson = (s: string) => {
  const m: Record<string, string> = {
    'FANTA ORANGE Lemonade SLEEKCAN 330ML': 'Fanta Orange, 33 cl',
    'FANTA LEMON Lemonade SLEEKCAN 330ML': 'Fanta Lemon, 33 cl',
    'Coca-Cola Coke Soft drink 330 ml': 'Coca-Cola, 33 cl',
    'Coca-Cola Zero Sugar Coke Soft drink 330 ml': 'Coca-Cola Zero, 33 cl',
  };
  return m[s] ?? s;
};

export type Plat = { nom: string; prix: number; pieces: string[] };
export type Rubrique = { id: string; titre: string; note: string | null; plats: Plat[] };
const slug = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]+/g, '-');
// Les plats composés (« Brochette, côte, merguez… ») deviennent des pièces enfilées sur la broche.
const pieces = (desc: string | null) =>
  desc && /,/.test(desc) && !/boisson/i.test(desc)
    ? fr(desc).replace(/\.$/, '').split(/\s*,\s*/).map((p) => p.replace(/mechoui/i, 'méchoui')).map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    : [];
export const carte: Rubrique[] = d.carte.map((c: any) => ({
  id: slug(c.categorie),
  titre: c.categorie,
  note: c.note ? fr(c.note.replace(/^Garniture:\s*/i, 'Garniture : ')) : null,
  plats: c.plats.map((p: any) => ({ nom: c.categorie === 'Boissons' ? boisson(p.nom) : fr(p.nom), prix: p.prix, pieces: pieces(p.description) })),
}));
export const nbPlats = carte.reduce((s, r) => s + r.plats.length, 0);
export const plat = (n: string) => carte.flatMap((r) => r.plats).find((p) => p.nom === n)!;

// Horaires : mêmes jours, services différents → tableau sur la page infos, une ligne dans le pied (R15).
export const jours = Object.entries(d.horaires as Record<string, string>).map(([jour, v]) => {
  const brut = v.replace(/\s*\(.*?\)\s*/g, '').trim();
  const services = brut === 'fermé' ? [] : brut.split(/\s*,\s*/).map((s) => s.replace(/(\d\d):(\d\d)-(\d\d):(\d\d)/, (_, a, b, c, e) => `${+a} h${b === '00' ? '' : ' ' + b} à ${+c} h${e === '00' ? '' : ' ' + e}`));
  return { jour: jour.charAt(0).toUpperCase() + jour.slice(1), midi: services.find((s) => /^1[01] h/.test(s)) ?? null, soir: services.find((s) => /^1[89] h/.test(s)) ?? null, ferme: services.length === 0 };
});
export const horairesLigne = 'Fermé le mardi · midi et soir les autres jours, le mercredi soir seulement · horaires indicatifs';

export const avis = {
  plateformes: [
    { nom: 'Takeaway.com', note: d.avis_autres.takeaway.note, sur: 5, nombre: d.avis_autres.takeaway.nombre },
    { nom: 'Google', note: d.avis.google.note, sur: 5, nombre: d.avis.google.nombre },
    { nom: 'Tripadvisor', note: d.avis.tripadvisor.note, sur: 5, nombre: d.avis.tripadvisor.nombre },
  ],
  extraits: d.extraits_avis.map((e: any) => ({
    texte: fr(e.texte.replace(/\s+,/g, ',').replace(/\s+\./g, '.').replace(/\bbonne brochettes\b/, 'bonnes brochettes').replace(/\btrès bonne choses\b/, 'très bonnes choses')),
    auteur: (e.source.match(/\(([^)]+)\)/)?.[1] ?? '').replace(/^([A-Z])([A-Z]+)$/, (_: string, a: string, b: string) => a + b.toLowerCase()),
    date: new Date(e.date).toLocaleDateString('fr-BE', { month: 'long', year: 'numeric' }),
  })),
};
export const note = (n: number) => n.toLocaleString('fr-BE', { minimumFractionDigits: n % 1 ? 1 : 0 });

const SEMAINE: Record<string, string> = { lundi: 'Monday', mardi: 'Tuesday', mercredi: 'Wednesday', jeudi: 'Thursday', vendredi: 'Friday', samedi: 'Saturday', dimanche: 'Sunday' };

export const jsonld = (site: URL) => ({
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: d.nom,
  url: new URL(base, site).href,
  telephone: '+32494488389',
  servesCuisine: ['Marocaine', 'Grillades', 'Halal'],
  address: { '@type': 'PostalAddress', streetAddress: `${d.adresse.rue} ${d.adresse.numero}`, postalCode: d.adresse.cp, addressLocality: d.adresse.commune, addressCountry: 'BE' },
  geo: { '@type': 'GeoCoordinates', latitude: d.geo.lat, longitude: d.geo.lon },
  hasMenu: new URL(base + 'carte/', site).href,
  openingHoursSpecification: Object.entries(d.horaires as Record<string, string>).flatMap(([jour, v]) =>
    [...v.matchAll(/(\d\d:\d\d)-(\d\d:\d\d)/g)].map(([, opens, closes]) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${SEMAINE[jour]}`,
      opens,
      closes,
      description: 'Horaires indicatifs : un appel confirme l’ouverture du jour.',
    }))),
});
