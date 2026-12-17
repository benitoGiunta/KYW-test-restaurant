// Contenu de Sushi World Namur (variante awwwards). Source : data/restaurants/sushi-world-namur/ (donnees.json, dossier.md).
// HYPOTHESES (aucune question posée) :
// - Horaires : lundi au samedi 11 h 30 à 21 h 30, dimanche fermé « à confirmer » (affiché tel quel).
// - Carte : carte commune de l'enseigne (286 articles), prix « à confirmer pour Namur » : extrait de 62 lignes réelles, rien d'inventé.
// - Pas d'équipe, d'avis, de presse ni d'histoire locale dans le dossier : aucune section fictive. Aucun `placeholder: true` nécessaire.
// - E-mail : adresse générale de l'enseigne (info@sushiworld.be), pas propre à Namur.
// - Zenchef rid=379530 : associé à Namur, à confirmer.
import carte from './carte.json';

export const site = {
  nom: 'Sushi World',
  lieu: 'Namur',
  baseline: 'La folie des sushis',
  accroche: 'Croquez la vie à plein sushi\u00a0!',
  description: 'Sushi World à Namur, rue de la Monnaie : rolls, poké, burgers de sushi et yakitori, du lundi au samedi de 11\u00a0h\u00a030 à 21\u00a0h\u00a030. Sur place, à emporter ou livré.',
  typeCuisine: 'Sushis, rolls, poké, burgers de sushi, yakitori',
  adresse: { rue: 'Rue de la Monnaie', numero: '12', cp: '5000', commune: 'Namur', pays: 'BE' },
  telephone: '+3281614132',
  telephoneLisible: '081/61 41 32',
  telephoneHref: 'tel:+3281614132',
  email: 'info@sushiworld.be',
  reservationUrl: 'https://bookings.zenchef.com/results?rid=379530&pid=1001',
  commandeUrl: 'https://www.sushiworld.be',
  carteUrl: 'https://www.google.com/maps/search/?api=1&query=Sushi+World+Rue+de+la+Monnaie+12+5000+Namur',
  siteChaine: 'https://www.sushiworld.be',
  reseaux: [{ nom: 'Instagram', url: 'https://www.instagram.com/sushiworldbe/' }],
  fonde: 2007,
  rayonLivraisonKm: 15,
  articles: 286,
  bce: '1008852260',
} as const;

export const horaires = [
  { jour: 'Lundi', en: 'Monday', plage: '11\u00a0h\u00a030 à 21\u00a0h\u00a030', ouvert: true },
  { jour: 'Mardi', en: 'Tuesday', plage: '11\u00a0h\u00a030 à 21\u00a0h\u00a030', ouvert: true },
  { jour: 'Mercredi', en: 'Wednesday', plage: '11\u00a0h\u00a030 à 21\u00a0h\u00a030', ouvert: true },
  { jour: 'Jeudi', en: 'Thursday', plage: '11\u00a0h\u00a030 à 21\u00a0h\u00a030', ouvert: true },
  { jour: 'Vendredi', en: 'Friday', plage: '11\u00a0h\u00a030 à 21\u00a0h\u00a030', ouvert: true },
  { jour: 'Samedi', en: 'Saturday', plage: '11\u00a0h\u00a030 à 21\u00a0h\u00a030', ouvert: true },
  { jour: 'Dimanche', en: 'Sunday', plage: 'fermé (à confirmer)', ouvert: false },
] as const;
export const ouverture = { ouvre: '11:30', ferme: '21:30' };

export type Plat = { nom: string; pieces: number | null; prix: number; saison?: boolean };
export type Categorie = { categorie: string; total: number; des: number; plats: Plat[] };
export const categories = carte as Categorie[];
export const categorieSlug = (c: string) => c.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');

export const eur = (n: number) => `${n.toFixed(2).replace('.', ',')}\u00a0€`;

export const menus = [
  { nom: 'Menu Love', pieces: 26, prix: 38.9 },
  { nom: 'Menu 3 Party', pieces: 44, prix: 59.9 },
  { nom: 'Menu 4 Party', pieces: 80, prix: 99.9 },
  { nom: 'Menu 5 Party', pieces: 96, prix: 124.9 },
] as const;

export const credits = {
  photos: 'Sushi World (sushiworld.be)',
  polices: 'Clash Display et Satoshi (Fontshare)',
  outils: 'Astro, GSAP et Lenis',
};

export const histoire = [
  'Sushi World est une enseigne belge de sushis créatifs fondée en 2007. Son site annonce huit restaurants, dont celui de Namur, rue de la Monnaie.',
  'La maison part du sushi classique et le pousse vers la fantaisie : rolls frits ou nappés de sauce, bao, burgers de riz, poké, yakitori, gyozas, mochis. La carte compte 286 articles, avec ingrédients et allergènes indiqués pour chacun.',
  'Elle se mange sur place, à emporter ou livrée dans un rayon de 15\u00a0km autour du restaurant.',
];
