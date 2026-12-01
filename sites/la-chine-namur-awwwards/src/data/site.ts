// Contenu de La Chine (data/restaurants/la-chine-namur/). Sources : donnees.json, dossier.md, carte-2026.pdf (site actuel, 01/12/2026).
// Hypothèses : (1) la réservation se fait par téléphone seulement (aucun outil en ligne) ; (2) « années 80 » et « 2000 » viennent du
// texte auto-déclaré du restaurant (à confirmer) ; (3) aucun plat n'a de description dans la carte PDF : on n'en invente pas ;
// (4) aucun avis, note, récompense ou presse n'est affiché (null dans donnees.json) ; (5) le plat porte le numéro de la carte 2026.
import carteData from './carte.json';

const nbsp = ' ';
export const site = {
  name: 'La Chine',
  enseigne: 'Restaurant La Chine',
  url: 'https://kyw-test-restaurant.vercel.app/la-chine-namur/awwwards/',
  description: 'La Chine, restaurant chinois familial à Namur, Chaussée de Louvain 165. Carte de 104 plats numérotés, canard laqué, dim sum vapeur, spécialités du Sichuan, salle, jardin ou emporter.',
  telephone: `081${nbsp}41${nbsp}47${nbsp}88`,
  telephoneHref: '+3281414788',
  email: 'info@lachinenamur.be',
  facebook: 'https://www.facebook.com/Restaurant.La.Chine.Namur/',
  adresse: { rue: 'Chaussée de Louvain', numero: '165', cp: '5000', commune: 'Namur' },
  geo: { lat: 50.474788, lon: 4.8734607 },
  plan: 'https://www.google.com/maps/search/?api=1&query=50.474788,4.8734607',
  carteUrl: '/carte-2026.pdf',
  credit: 'Photos : La Chine',
  emporter: 'Moins 10 % à emporter sur tous les plats, hors menus, sur commande par téléphone.',
};

/** Horaires du site actuel (01/12/2026). `h` : [ouverture, fermeture] du midi puis du soir. */
export const horaires: { jours: string; midi: string; soir: string; ferme?: boolean }[] = [
  { jours: 'Lundi, mardi, jeudi, dimanche', midi: `12${nbsp}h${nbsp}00 à 14${nbsp}h${nbsp}30`, soir: `18${nbsp}h${nbsp}00 à 22${nbsp}h${nbsp}30` },
  { jours: 'Vendredi, samedi', midi: `12${nbsp}h${nbsp}00 à 14${nbsp}h${nbsp}30`, soir: `18${nbsp}h${nbsp}00 à 23${nbsp}h${nbsp}30` },
  { jours: 'Mercredi', midi: 'Fermé', soir: 'sauf jour férié', ferme: true },
];

export const euro = (n: number) => `${Number.isInteger(n) ? n : n.toFixed(2).replace('.', ',')}${nbsp}€`;

export const familles = carteData.familles;
export const menus = carteData.menus;
export const nbPlats = familles.reduce((s, f) => s + f.plats.length, 0); // 104
export const plat = (n: number) => {
  for (const f of familles) { const p = f.plats.find((x) => x.n === n); if (p) return p; }
  throw new Error(`plat ${n} absent`);
};

/** Numéros mis en avant (tous réels, carte 2026). `placeholder: false` : aucune donnée fictive. */
export const maison = [
  { n: 75, note: 'Six canards laqués à la carte, celui-ci est le spécial de Pékin.', placeholder: false },
  { n: 30, note: 'La spécialité maison, en entrée.', placeholder: false },
  { n: 24, note: 'Dim sum cuits à la vapeur.', placeholder: false },
  { n: 100, note: 'Marmite du Sichuan, aux fruits de mer.', placeholder: false },
];

export const histoire = [
  'La Chine est une entreprise familiale, tenue depuis plusieurs générations par la famille Chen.',
  'D’après le restaurant, tout a commencé dans les années 80 avec La Chine Jemappes. La maison de Namur a ouvert en 2000, après le succès de la première.',
  'Aujourd’hui encore, la famille vous accueille Chaussée de Louvain, en salle, au jardin quand il fait beau, ou au comptoir pour l’emporter.',
];

export const equipe = [{ nom: 'La famille Chen', role: 'Propriétaires et accueil', placeholder: false }];
