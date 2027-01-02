// Toutes les données viennent de donnees.json (copie de data/restaurants/atelier-terroirs/donnees.json).
import d from './donnees.json';

export const nom = d.nom;
export const adresse = d.adresse;
export const geo = d.geo;
export const telephone = d.telephone;
export const telHref = 'tel:' + d.telephone.replace(/\s/g, '');
export const email = d.email;
export const reservationUrl = d.reservation.url;
// Carte-cadeau : lien relevé sur le site actuel (site-actuel/infos.json).
export const carteCadeauUrl = 'https://www.atelierterroirs.be/shop/carte-cadeau-23';
// Salles : page /salles-de-reunions du site actuel (capture site-actuel/pages/salles), prix HTVA.
export const salles = [
  { nom: 'Sel&Poivre', pers: '40 à 45 personnes', demi: '350\u00a0€', jour: '500\u00a0€' },
  { nom: 'Sel', pers: '20 à 25 personnes', demi: '180\u00a0€', jour: '300\u00a0€' },
  { nom: 'Poivre', pers: '20 à 25 personnes', demi: '180\u00a0€', jour: '300\u00a0€' },
];
export const reseaux = { instagram: d.reseaux.instagram, facebook: d.reseaux.facebook };
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${geo.lat},${geo.lon}`;

export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const u = (p = '') => base + p.replace(/^\//, '');

// Typographie fr-BE : espace insécable avant « € », apostrophe typographique.
export const fr = (s: string | null) => (s ?? '').replace(/'/g, '’').replace(/ €/g, '\u00a0€').replace(/ ;/g, '\u202f;');

// Date de build : les menus datés ont deux états (R14).
export const build = new Date();
const apres = (iso: string) => build.getTime() > new Date(iso + 'T23:59:59+01:00').getTime();

export type Plat = { nom: string; description: string | null; prix: string | null };
const cat = (debut: string) => d.carte.find((c) => c.categorie.startsWith(debut))!;
const plats = (debut: string): Plat[] => cat(debut).plats.map((p) => ({ nom: fr(p.nom), description: p.description && !/non lisible/.test(p.description) ? fr(p.description) : null, prix: p.prix ? fr(p.prix) : null }));

export const rubriques = [
  { id: 'suggestions', titre: 'Suggestions du moment', plats: plats('Suggestions') },
  { id: 'partager', titre: 'À partager (ou pas)', plats: plats('À partager') },
  { id: 'entrees', titre: 'Entrées', plats: plats('Entrées') },
  { id: 'plats', titre: 'Plats', plats: plats('Plats') },
  { id: 'enfants', titre: 'Plats enfants', plats: plats('Plats enfants') },
  { id: 'desserts', titre: 'Desserts', plats: plats('Desserts') },
];

// Menu de L'Atelier : 07/12 au 20/12/2026.
export const menuAtelier = {
  expire: apres('2026-12-20'),
  periode: 'du 7 au 20 décembre 2026',
  formules: plats('Menu de L'),
};
// Menu des Fêtes : hypothèse de fin au 31/12/2026 (aucune date dans donnees.json).
const fetes = d.menus.find((m) => m.nom.startsWith('Menu des Fêtes'))!;
export const menuFetes = apres('2026-12-31') ? null : { prix: fr(fetes.prix), description: fr(fetes.description) };

// Plats à emporter : semaine du 11/12/2026, comptoir de 10 h à 16 h.
const aEmporter = plats('Plats à emporter');
const nb = aEmporter.map((p) => parseFloat(p.prix!.replace(',', '.')));
const eur = (n: number) => n.toFixed(2).replace('.', ',') + '\u00a0€';
export const emporter = { plats: aEmporter, min: eur(Math.min(...nb)), max: eur(Math.max(...nb)), expire: apres('2026-12-17') };

// Spécialités nommées sur l'accueil (R13), prix repris de la carte.
const tous = d.carte.flatMap((c) => c.plats);
const prixDe = (n: string) => fr(tous.find((p) => p.nom === n)?.prix ?? null);
export const signatures = [
  { nom: 'Vitoulets de L’Atelier', detail: 'Boulettes porc et bœuf, sauce brune légèrement sucrée ou sauce Sambre & Meuse, frites maison', prix: prixDe("Vitoulets de L'Atelier") },
  { nom: 'Joue de veau à la Bertinchamps', detail: fr(tous.find((p) => p.nom.startsWith('Joue'))!.description), prix: prixDe('Joue de veau à la Bertinchamps') },
  { nom: 'Os à moelle à l’ail persillé', detail: 'Environ 15 minutes de cuisson', prix: prixDe("Os à moelle à l'ail persillé") },
  { nom: 'Notre Avisance', detail: 'Pâte feuilletée artisanale, moutarde Bister', prix: prixDe('Notre Avisance') },
];

// Horaires (O8) : midi = avant 16 h, soir = après 18 h.
const J = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
const h = (s: string) => s.replace(/:00/g, '\u00a0h').replace(/:(\d\d)/g, '\u00a0h\u00a0$1').replace('-', ' – ');
export const horaires = J.map((j) => {
  const v = (d.horaires as Record<string, string>)[j];
  if (v === 'fermé') return { jour: j, texte: 'Fermé', midi: false, soir: false, ferme: true };
  const [o, f] = v.split('-').map((x) => parseInt(x));
  return { jour: j, texte: h(v), midi: o < 16, soir: f > 18, ferme: false };
});
export const horairesLigne = 'Lun.–mer. 10\u00a0h–16\u00a0h · jeu.–ven. 10\u00a0h–23\u00a0h · sam. 18\u00a0h–23\u00a0h · dim. fermé';

export const produits = [
  { produit: 'Truite fumée du jardin d’Annevoie', plat: 'Éclair farci à la mousse de truite, pointe d’aneth', prix: prixDe("Éclair farci à la mousse de truite fumée du jardin d'Annevoie") },
  { produit: 'Petits-gris de Warnant', plat: 'Bouchées à l’ail, 6 pièces', prix: prixDe("Bouchées de petits-gris de Warnant à l'ail") },
  { produit: 'Foie gras d’Upigny', plat: 'Escalopes poêlées, chutney chaud, toasts brioche', prix: prixDe("Escalopes de foie gras poêlées d'Upigny") },
  { produit: 'Moutarde Bister', plat: 'Avisance en pâte feuilletée artisanale', prix: prixDe('Notre Avisance') },
];

export const jsonld = (site: URL) => ({
  '@context': 'https://schema.org', '@type': 'Restaurant', name: nom, url: new URL(base, site).href,
  telephone: d.telephone.replace(/\s/g, ''), email, servesCuisine: 'Cuisine de terroir belge',
  hasMenu: new URL(base + 'carte/', site).href, acceptsReservations: reservationUrl,
  address: { '@type': 'PostalAddress', streetAddress: `${adresse.rue} ${adresse.numero}`, postalCode: adresse.cp, addressLocality: adresse.commune, addressCountry: 'BE' },
  geo: { '@type': 'GeoCoordinates', latitude: geo.lat, longitude: geo.lon },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday'], opens: '10:00', closes: '16:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Thursday', 'Friday'], opens: '10:00', closes: '23:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday'], opens: '18:00', closes: '23:00' },
  ],
  sameAs: [reseaux.instagram, reseaux.facebook],
});
