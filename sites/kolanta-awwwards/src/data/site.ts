// Contenu de Ko Lanta (variante awwwards). Sources : data/restaurants/kolanta/{donnees.json,dossier.md,photos/index.json}.
// HYPOTHESES (aussi dans RAPPORT.md) :
// - adresse du site (Chaussée de Dinant 717, Wépion) retenue, pas le siège BCE de restaurants.json ;
// - e-mail, GPS, équipe, chef, année d'ouverture, avis, boissons, desserts : inconnus, donc absents (aucun placeholder inventé) ;
// - rubrique « Mer, nouilles, riz et légumes » : la carte n'a pas de titre pour les plats 45 à 53a, intitulé choisi par nous ;
// - « environ trente couverts » vient de Nonoresto (non confirmé) ; marqué à confirmer partout où il paraît.
import carte from './carte.json';

export const NB = ' ';
export const site = {
  name: 'Ko Lanta',
  baseline: 'Restaurant thaïlandais · Asian fusion',
  url: 'https://kyw-test-restaurant.vercel.app/kolanta/awwwards/',
  description: 'Ko Lanta, restaurant thaïlandais Asian fusion à Wépion : curries, pad thaï et sautés au wok. Carte numérotée, ouvert tous les jours sauf le mardi. Réservation au 081 13 88 53.',
  telephone: '081 13 88 53',
  telephoneHref: '+3281138853',
  facebook: 'https://www.facebook.com/profile.php?id=61562111467408',
  instagram: 'https://www.instagram.com/restaurant.kolantanamur/',
  tiktok: 'https://www.tiktok.com/@restaurantkolanta',
  siteActuel: 'https://kolanta.be',
  adresse: { rue: 'Chaussée de Dinant', numero: '717', cp: '5100', commune: 'Wépion' },
  repere: 'derrière le centre médical, en face du club nautique, côté Meuse',
};
export const adresseLigne = `${site.adresse.rue} ${site.adresse.numero}, ${site.adresse.cp} ${site.adresse.commune}`;
export const planUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.adresse.rue} ${site.adresse.numero} ${site.adresse.cp} ${site.adresse.commune}`)}`;

export const horaires = [
  { jour: 'Lundi', creneaux: ['12 h', '14 h 30', '18 h 30', '22 h 30'], ouvert: true },
  { jour: 'Mardi', creneaux: [], ouvert: false },
  { jour: 'Mercredi', creneaux: ['12 h', '14 h 30', '18 h 30', '22 h 30'], ouvert: true },
  { jour: 'Jeudi', creneaux: ['12 h', '14 h 30', '18 h 30', '22 h 30'], ouvert: true },
  { jour: 'Vendredi', creneaux: ['12 h', '14 h 30', '18 h 30', '22 h 30'], ouvert: true },
  { jour: 'Samedi', creneaux: ['12 h', '14 h 30', '18 h 30', '22 h 30'], ouvert: true },
  { jour: 'Dimanche', creneaux: ['12 h', '14 h 30', '18 h 30', '22 h 30'], ouvert: true },
];

export type Plat = { num: string; nom: string; description: string | null; prix: number; prixParPersonne?: boolean };
export const categories: { categorie: string; plats: Plat[] }[] = carte as any;
export const prix = (n: number) => `${n.toFixed(2).replace('.', ',')}${NB}€`;
export const plat = (num: string) => categories.flatMap((c) => c.plats).find((p) => p.num === num)!;
export const nbPlats = categories.reduce((s, c) => s + c.plats.length, 0);

export const menus = [
  { nom: 'Menu A', prix: 38.9, etapes: ['Raviolis ou Tom Kha', 'Saté de poulet ou nems', 'Poulet curry jaune, bœuf citronnelle ou scampi aigre-douce', 'Dessert de la maison'] },
  { nom: 'Menu B', prix: 49.9, etapes: ['Raviolis ou Tom Yum', 'Mixte', 'Canard à l’orange, gambas à l’ail, poulet curry rouge ou bœuf noix de cajou', 'Dessert de la maison'] },
];

// Six numéros mis en avant à l'accueil : plats réels de la carte, photo seulement si le sujet de photos/index.json correspond.
export const selection = ['49', '18', '2', '44', '12', '46'];
