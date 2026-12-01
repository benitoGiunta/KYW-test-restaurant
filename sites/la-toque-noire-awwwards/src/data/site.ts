// Données de La Toque Noire Ristorante (data/restaurants/la-toque-noire/donnees.json + dossier.md).
// Hypothèses (aucune question posée) :
// - Aucune photo du restaurant n'est récupérable : le site est composé en typographie et en dessin (toque en SVG), sans photo.
// - Horaires du midi lun-ven : issus des agrégateurs ; le site de commande indique 18 h 30 à 22 h lun-sam (écart noté dans RAPPORT.md).
// - Pas d'e-mail (celui d'eatbu appartient à un tiers) : réservation par téléphone, commande en ligne par lien externe.
// - Histoire : une seule phrase du client est connue ; le texte reste court et ne prête aucun fait inventé.
// - Aucune note ni nombre d'avis affichés : seuls deux extraits sourcés (Takeaway.com).
import carteBrute from './carte.json';

export const restaurant = {
  name: 'La Toque Noire',
  nomComplet: 'La Toque Noire Ristorante',
  url: 'https://kyw-test-restaurant.vercel.app/la-toque-noire/awwwards/',
  cuisine: 'Cuisine italienne',
  adresse: { rue: 'Chaussée de Nivelles', numero: '338', cp: '5020', commune: 'Namur', quartier: 'Temploux' },
  telephone: '+32 81 30 87 05',
  telephoneHref: '+3281308705',
  facebook: 'https://www.facebook.com/latoquenoireristorante/',
  reservationUrl: 'https://latoquenoire.eatbu.com/?lang=fr',
  plan: 'https://www.openstreetmap.org/search?query=Chauss%C3%A9e%20de%20Nivelles%20338%2C%205020%20Namur',
  titulaire: 'Vincenzo Calcagno',
  description: 'La Toque Noire Ristorante, table italienne à Namur (Temploux) : pâtes fraîches, tagliata, truffe, gambas et vins d’Italie, plats créés à la minute.',
};

const NBSP = ' ';
export const jours = [
  { jour: 'Lundi', midi: `12${NBSP}h à 14${NBSP}h${NBSP}30`, soir: `18${NBSP}h${NBSP}30 à 22${NBSP}h`, ld: 'Monday' },
  { jour: 'Mardi', midi: `12${NBSP}h à 14${NBSP}h${NBSP}30`, soir: `18${NBSP}h${NBSP}30 à 22${NBSP}h`, ld: 'Tuesday' },
  { jour: 'Mercredi', midi: `12${NBSP}h à 14${NBSP}h${NBSP}30`, soir: `18${NBSP}h${NBSP}30 à 22${NBSP}h`, ld: 'Wednesday' },
  { jour: 'Jeudi', midi: `12${NBSP}h à 14${NBSP}h${NBSP}30`, soir: `18${NBSP}h${NBSP}30 à 22${NBSP}h`, ld: 'Thursday' },
  { jour: 'Vendredi', midi: `12${NBSP}h à 14${NBSP}h${NBSP}30`, soir: `18${NBSP}h${NBSP}30 à 22${NBSP}h`, ld: 'Friday' },
  { jour: 'Samedi', midi: null, soir: `18${NBSP}h${NBSP}30 à 22${NBSP}h`, ld: 'Saturday' },
  { jour: 'Dimanche', midi: null, soir: null, ld: 'Sunday' },
] as const;

// Carte : prix réels du dossier, regroupés en trois temps (table, cave, fin de repas).
const ids = ['entrees', 'pates', 'viandes', 'mer', 'blancs', 'rouges', 'pichets', 'desserts', 'cafes', 'digestifs'];
const noms = ['Entrées', 'Pâtes', 'Viandes', 'Côté mer', 'Vins blancs italiens', 'Vins rouges italiens', 'Vins au verre et en pichet', 'Desserts', 'Cafés et thés', 'Digestifs'];
const temps = ['Table', 'Table', 'Table', 'Table', 'Cave', 'Cave', 'Cave', 'Fin de repas', 'Fin de repas', 'Fin de repas'];
export type Plat = { nom: string; desc: string; prix: number; placeholder?: boolean };
export type Rubrique = { id: string; nom: string; temps: string; plats: Plat[]; min: number; max: number };
export const rubriques: Rubrique[] = carteBrute.map((r, i) => {
  const prix = r.plats.map((p) => p.prix);
  return { id: ids[i], nom: noms[i], temps: temps[i], plats: r.plats, min: Math.min(...prix), max: Math.max(...prix) };
});
export const tempsCarte = ['Table', 'Cave', 'Fin de repas'].map((t) => ({ nom: t, rubriques: rubriques.filter((r) => r.temps === t) }));
export const tousLesPlats = rubriques.flatMap((r) => r.plats.map((p) => ({ ...p, rubrique: r.id })));
export const truffe = tousLesPlats.filter((p) => /truffe/i.test(p.nom + ' ' + p.desc));
export const crusco = tousLesPlats.filter((p) => /crusco/i.test(p.nom + ' ' + p.desc));
export const nbTable = rubriques.filter((r) => r.temps === 'Table').reduce((n, r) => n + r.plats.length, 0);

export const prix = (n: number) => n.toLocaleString('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/ /g, NBSP) + NBSP + '€';
export const tel = (t = restaurant.telephone) => t.replace(/ /g, NBSP);

export const histoire = {
  propos: 'La Toque Noire Ristorante dit être née de l’amour de la cuisine italienne traditionnelle et du respect des produits.',
  minute: 'Les plats y sont créés à la minute : la carte tient donc sur des gestes simples, des pâtes fraîches, une tagliata, des gambas à la plancha.',
  crusco: `Le crusco IGP, poivron séché de Basilicate, croquant sous la dent, revient sur ${crusco.length} lignes de la carte, comme la truffe sur ${truffe.length}.`,
  equipe: [{ nom: 'Vincenzo Calcagno', role: 'Titulaire de l’établissement (Banque-Carrefour des Entreprises)', placeholder: false }],
  extraits: [
    { texte: 'Un vrai restaurant sur Takeaway. Loin des fastfoods, une bonne cuisine italienne bien préparée.', source: 'Benoît, Takeaway.com, novembre 2025' },
    { texte: 'Tagliata di manzo parmesan délicieux.', source: 'Angélique, Takeaway.com, décembre 2025' },
  ],
};
