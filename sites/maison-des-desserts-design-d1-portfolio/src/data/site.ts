// Contenu du site, tiré exclusivement de data/restaurants/maison-des-desserts/donnees.json.
// Les libellés de rubrique sont reformulés côté client (sans note de méthode) ; les prix
// incertains sont retirés et remplacés par « Prix affiché sur place ».
import d from '../../../../data/restaurants/maison-des-desserts/donnees.json';

export const nom = d.nom;
export const telephone = d.telephone; // 081 22 74 51
export const telHref = 'tel:+32' + d.telephone.replace(/\s/g, '').replace(/^0/, '');
export const email = d.email;
export const adresse = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const adresseRue = `${d.adresse.rue} ${d.adresse.numero}`;
export const adresseVille = `${d.adresse.cp} ${d.adresse.commune}`;
export const boutique = 'https://shop.lamaisondesdesserts.be';
export const facebook = d.reseaux.facebook;
export const instagram = d.reseaux.instagram;
export const itineraire = `https://www.openstreetmap.org/directions?to=${d.geo.lat}%2C${d.geo.lon}#map=18/${d.geo.lat}/${d.geo.lon}`;
export const carteOsm = `https://www.openstreetmap.org/?mlat=${d.geo.lat}&mlon=${d.geo.lon}#map=18/${d.geo.lat}/${d.geo.lon}`;

const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
const h = d.horaires as Record<string, string>;
const fmt = (s: string) =>
  s === 'fermé' ? 'Fermé' : s.split('-').map((t) => t.replace(/^0/, '').replace(':00', ' h').replace(':', ' h ')).join(' – ');
export const horaires = jours.map((j) => ({ jour: j[0].toUpperCase() + j.slice(1), heures: fmt(h[j]), ferme: h[j] === 'fermé' }));
export const horairesResume = 'Du mardi au samedi, de 8 h à 18 h';

type Plat = { nom: string; description: string | null; prix: string | null };
// Guillemets français : espaces insécables à l'intérieur.
const nb = (t: string | null) => (t ? t.replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»') : t);
const propre = (p: any): Plat => {
  let prix: string | null = p.prix ?? null;
  let description: string | null = nb(p.description ?? null);
  if (prix && /confirmer/i.test(prix)) prix = null;
  if (description && /confirmer|illisible/i.test(description)) description = null;
  return { nom: nb(p.nom)!, description, prix };
};

// Libellés client des rubriques, dans l'ordre de donnees.json.
const libelles: Record<string, { titre: string; court: string; note?: string; id: string }> = {
  'Suggestions du moment (carte d\'automne, sur ardoise)': { titre: 'Les suggestions de l\'ardoise', court: 'Ardoise', id: 'ardoise' },
  'La cuisine (servie de 12h00 à 15h00)': { titre: 'La cuisine de midi', court: 'Midi', note: 'Servie de 12 h à 15 h', id: 'midi' },
  'La cuisine (servie de 11h30 à 17h30)': { titre: 'La cuisine de la journée', court: 'Journée', note: 'Servie de 11 h 30 à 17 h 30', id: 'journee' },
  'Petit déjeuner (8h30 à 10h30) et sur le pouce': { titre: 'Petit déjeuner et sur le pouce', court: 'Petit déjeuner', note: 'Petit déjeuner de 8 h 30 à 10 h 30', id: 'petit-dejeuner' },
  'Suggestions desserts et boissons (9h à 17h30)': { titre: 'Desserts et boissons du moment', court: 'Du moment', note: 'De 9 h à 17 h 30', id: 'moment' },
  'Pâtisseries et assiettes': { titre: 'Pâtisseries et assiettes', court: 'Pâtisseries', id: 'patisseries' },
  'Crêpes': { titre: 'Crêpes', court: 'Crêpes', id: 'crepes' },
  'Glaces': { titre: 'Glaces', court: 'Glaces', id: 'glaces' },
  'Gaufres, vacherins et milk-shakes': { titre: 'Gaufres, vacherins et milk-shakes', court: 'Gaufres', id: 'gaufres' },
  'Boissons chaudes': { titre: 'Boissons chaudes', court: 'Boissons chaudes', id: 'chaud' },
  'Boissons froides, bières et vins': { titre: 'Boissons froides, bières et vins', court: 'Boissons froides', id: 'froid' },
  'Boulangerie (carte des fêtes 2026-2027)': { titre: 'La boulangerie', court: 'Boulangerie', id: 'boulangerie' },
  'Fêtes de fin d\'année 2026-2027 (commandes)': { titre: 'Les fêtes 2026-2027, sur commande', court: 'Fêtes', id: 'fetes' },
};

const rubriques = d.carte.map((c: any) => {
  const l = libelles[c.categorie];
  if (!l) throw new Error('Rubrique sans libellé : ' + c.categorie);
  return { ...l, plats: c.plats.map(propre) };
});

export const carteSalon = rubriques.filter((r) => !['boulangerie', 'fetes'].includes(r.id));
export const boulangerie = rubriques.find((r) => r.id === 'boulangerie')!;
export const fetes = rubriques.find((r) => r.id === 'fetes')!;

const trouve = (id: string, n: string) => {
  const r = rubriques.find((x) => x.id === id)!;
  const p = r.plats.find((x) => x.nom.replace(/\u00a0/g, ' ') === n);
  if (!p) throw new Error('Plat introuvable : ' + n);
  return p;
};

// Accueil : 4 plats signature seulement (règle 23).
export const signaturesSalon = [
  trouve('petit-dejeuner', 'Wake up !'),
  trouve('patisseries', 'Trilogie de gâteaux au chocolat'),
  trouve('crepes', 'Crêpes de la « Maison des Desserts »'),
  trouve('glaces', 'Dame blanche'),
];

export const buches = fetes.plats[0];
export const parfumsBuches = (buches.nom.match(/\(([^)]+)\)/)?.[1] ?? '').split(',').map((s) => s.trim());
export const pressevif = d.presse.find((p: any) => /Vif/.test(p.media))!;
export const citationEquipe = 'Toutes nos réalisations sont fabriquées par nos équipes passionnées';
