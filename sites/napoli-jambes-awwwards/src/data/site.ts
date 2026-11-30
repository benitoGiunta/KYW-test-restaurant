// Pizzeria Napoli Jambes, variante awwwards « Le carton ». Sources : data/restaurants/napoli-jambes/ (donnees.json, dossier.md).
// HYPOTHESES (listées dans RAPPORT.md) :
// - Téléphone : 081 30 45 51 (landline le plus cohérent des annuaires ; le site client n'en affiche aucun) : à confirmer.
// - Horaires : ceux de la page /contact du site client ; un annuaire donne d'autres horaires (contradictoire).
// - Aucune histoire, équipe, réseau social ni e-mail connus : rien d'inventé, la page /a-propos/ s'en tient aux faits.
// - Photo d'accueil : image générique de la plateforme Takeaway.com (placeholder: true), jamais présentée comme celle du client.
import carte from './carte.json';

export const site = {
  nom: 'Pizzeria Napoli Jambes',
  nomCourt: 'Napoli',
  denominationBce: 'LE NAPOLI',
  numeroBce: '0627844772',
  description:
    'Pizzeria italienne à Jambes, Namur : pizzas en 30 et 50 cm, pâtes, salades et desserts maison, à emporter ou livrés. Commande en ligne.',
  typeCuisine: ['Pizzeria', 'Cuisine italienne'],
  adresse: { rue: 'Avenue du Bourgmestre Jean Materne', numero: '55', cp: '5100', commune: 'Jambes', pays: 'BE' },
  geo: { lat: 50.4577516, lon: 4.8676053 },
  telephone: '+3281304551',
  telephoneLisible: '081 30 45 51',
  telephoneHref: 'tel:+3281304551',
  commandeUrl: 'https://www.pizzeria-napoli-jambes.be',
  planUrl: 'https://www.openstreetmap.org/?mlat=50.4577516&mlon=4.8676053#map=18/50.4577516/4.8676053',
  reseaux: [] as { nom: string; url: string }[],
  avis: { note: '4,5', nombre: 952, source: 'Takeaway.com, clients ayant commandé' },
};

export const adresseLigne = `${site.adresse.rue} ${site.adresse.numero}, ${site.adresse.cp} ${site.adresse.commune}`;

/** Horaires : deux services par jour (midi, soir), lundi à dimanche. `midi` vide = pas de service du midi. */
export const horaires = [
  { jour: 'Lundi', en: 'Monday', midi: ['11:30', '13:45'], soir: ['17:45', '21:45'] },
  { jour: 'Mardi', en: 'Tuesday', midi: ['11:00', '13:45'], soir: ['17:45', '21:45'] },
  { jour: 'Mercredi', en: 'Wednesday', midi: ['11:00', '13:45'], soir: ['17:45', '21:45'] },
  { jour: 'Jeudi', en: 'Thursday', midi: ['11:00', '13:45'], soir: ['17:45', '21:45'] },
  { jour: 'Vendredi', en: 'Friday', midi: ['11:00', '13:45'], soir: ['17:45', '23:30'] },
  { jour: 'Samedi', en: 'Saturday', midi: null, soir: ['17:45', '23:30'] },
  { jour: 'Dimanche', en: 'Sunday', midi: null, soir: ['17:45', '21:45'] },
] as { jour: string; en: string; midi: string[] | null; soir: string[] }[];

export const heure = (h: string) => h.replace(':', '\u00a0h\u00a0');
export const plage = (p: string[] | null) => (p ? `${heure(p[0])} à ${heure(p[1])}` : null);

/** Prix : « 11,00 € » avec espace insécable. */
export const euro = (n: number | null | undefined) =>
  n == null ? '' : `${n.toFixed(2).replace('.', ',')} €`;

const net = (s: string | null) => (s ?? '').replace(/\s+,/g, ',').replace(/\s+/g, ' ').trim();

export type Pizza = { nom: string; desc: string; p30: number | null; p50: number | null; famille: string };
export type Ligne = { nom: string; desc: string; prix: number };

export const pizzas: Pizza[] = (carte.pizzas as Pizza[]).map((p) => ({ ...p, desc: net(p.desc) }));
const lignes = (k: 'pates' | 'pains' | 'salades' | 'desserts' | 'boissons'): Ligne[] =>
  (carte[k] as Ligne[]).map((l) => ({ ...l, desc: net(l.desc) }));
export const pates = lignes('pates');
export const pains = lignes('pains');
export const salades = lignes('salades');
export const desserts = lignes('desserts');
export const boissons = lignes('boissons');

export const nbReferences =
  carte.pizzas.reduce((n: number, p: any) => n + (p.p30 != null ? 1 : 0) + (p.p50 != null ? 1 : 0), 0) +
  pates.length + pains.length + salades.length + desserts.length + boissons.length;

/** Signatures citées par la carte du client (dossier.md). */
export const signatures = ['Pizza tartiflette', 'Pizza parma', 'Pizza carpaccio', 'Pizza hamburger cheese', 'Pizza frutti di mare', 'Pizza mascarpone']
  .map((n) => pizzas.find((p) => p.nom === n)!)
  .filter(Boolean);

export const margherita = pizzas.find((p) => p.nom === 'Pizza margherita')!;

/** Avis : extraits publics de la page /review du site client (Takeaway.com), cités tels quels. */
export const extraitsAvis = [
  { texte: 'Toujour aussi bon jamais déçu', date: '26/11/2026' },
  { texte: 'Livraison au top et toujours chaud!!', date: '16/11/2026' },
  { texte: 'livré très vite', date: '21/11/2026' },
  { texte: 'Livreur attentionné, pâtes très bonne', date: '14/11/2026' },
];

export const photosCredit = 'Image générique de la plateforme Takeaway.com, illustrative : ce n’est pas une photo du restaurant.';
