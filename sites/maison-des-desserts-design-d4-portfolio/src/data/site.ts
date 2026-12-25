import raw from './donnees.json';

const clean = (s: string | null | undefined) =>
  (s ?? '')
    .replace(/\s*\((?:à confirmer)\)/gi, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/« /g, '«\u00a0')
    .replace(/ »/g, '\u00a0»');

export const R = {
  nom: raw.nom,
  tel: raw.telephone,
  telHref: 'tel:+3281227451',
  email: raw.email,
  rue: `${raw.adresse.rue} ${raw.adresse.numero}`,
  ville: `${raw.adresse.cp} ${raw.adresse.commune}`,
  itineraire: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${raw.adresse.rue} ${raw.adresse.numero}, ${raw.adresse.cp} ${raw.adresse.commune}`,
  )}`,
  boutique: 'https://shop.lamaisondesdesserts.be',
  facebook: raw.reseaux.facebook,
  instagram: raw.reseaux.instagram,
  presse: raw.presse,
};

export type Plat = { nom: string; desc: string; prix: string };
export type Rubrique = { id: string; titre: string; sous?: string; plats: Plat[] };

// Titres de rubrique lisibles ; la précision d'horaire vient du libellé de donnees.json.
const meta: Record<string, { id: string; titre: string; sous?: string }> = {
  'Suggestions du moment (carte d\'automne, sur ardoise)': { id: 'suggestions', titre: 'Suggestions du moment', sous: 'Carte d\'automne, à l\'ardoise' },
  'La cuisine (servie de 12h00 à 15h00)': { id: 'midi', titre: 'La cuisine de midi', sous: 'Servie de 12 h à 15 h' },
  'La cuisine (servie de 11h30 à 17h30)': { id: 'continu', titre: 'La cuisine en continu', sous: 'Servie de 11 h 30 à 17 h 30' },
  'Petit déjeuner (8h30 à 10h30) et sur le pouce': { id: 'petit-dejeuner', titre: 'Petit déjeuner et sur le pouce', sous: 'Petit déjeuner de 8 h 30 à 10 h 30' },
  'Suggestions desserts et boissons (9h à 17h30)': { id: 'desserts-du-moment', titre: 'Desserts et boissons du moment', sous: 'De 9 h à 17 h 30' },
  'Pâtisseries et assiettes': { id: 'patisseries', titre: 'Pâtisseries et assiettes' },
  'Crêpes': { id: 'crepes', titre: 'Crêpes' },
  'Glaces': { id: 'glaces', titre: 'Glaces' },
  'Gaufres, vacherins et milk-shakes': { id: 'gaufres', titre: 'Gaufres, vacherins et milk-shakes' },
  'Boissons chaudes': { id: 'chaud', titre: 'Boissons chaudes' },
  'Boissons froides, bières et vins': { id: 'froid', titre: 'Boissons froides, bières et vins' },
  'Boulangerie (carte des fêtes 2026-2027)': { id: 'boulangerie', titre: 'Boulangerie', sous: 'Carte des fêtes 2026-2027' },
  'Fêtes de fin d\'année 2026-2027 (commandes)': { id: 'fetes', titre: 'Fêtes de fin d\'année', sous: 'Sur commande, 2026-2027' },
};

export const rubriques: Rubrique[] = raw.carte.map((c: any) => {
  const m = meta[c.categorie] ?? { id: c.categorie.toLowerCase().replace(/[^a-z]+/g, '-'), titre: c.categorie };
  return {
    ...m,
    plats: c.plats.map((p: any) => {
      let desc = clean(p.description);
      if (/illisible/i.test(desc)) desc = '';
      return { nom: clean(p.nom), desc, prix: p.prix ? clean(p.prix) : 'Prix sur place' };
    }),
  };
});

export const familles = [
  { nom: 'Au déjeuner', id: 'f-sale', h: 'Le salé, du petit déjeuner à la fin d\'après-midi', ids: ['suggestions', 'midi', 'continu', 'petit-dejeuner'] },
  { nom: 'Les douceurs', id: 'f-sucre', h: 'Le sucré, de la crêpe au sucre à l\'omelette norvégienne flambée', ids: ['desserts-du-moment', 'patisseries', 'crepes', 'glaces', 'gaufres'] },
  { nom: 'À boire', id: 'f-boire', h: 'De l\'expresso à l\'Orval', ids: ['chaud', 'froid'] },
  { nom: 'À emporter', id: 'f-emporter', h: 'Pains, cougnous et bûches à emporter', ids: ['boulangerie', 'fetes'] },
];

export const find = (rid: string, nom: string): Plat => {
  const r = rubriques.find((x) => x.id === rid);
  const p = r?.plats.find((x) => x.nom.startsWith(nom));
  if (!p) throw new Error(`Plat introuvable : ${rid} / ${nom}`);
  return p;
};

// Horaires : lundi en premier ; index JS (getDay) : dimanche = 0.
export const jours = [
  { nom: 'Lundi', js: 1, h: raw.horaires.lundi },
  { nom: 'Mardi', js: 2, h: raw.horaires.mardi },
  { nom: 'Mercredi', js: 3, h: raw.horaires.mercredi },
  { nom: 'Jeudi', js: 4, h: raw.horaires.jeudi },
  { nom: 'Vendredi', js: 5, h: raw.horaires.vendredi },
  { nom: 'Samedi', js: 6, h: raw.horaires.samedi },
  { nom: 'Dimanche', js: 0, h: raw.horaires.dimanche },
].map((j) => ({
  ...j,
  ferme: /ferm/i.test(j.h),
  texte: /ferm/i.test(j.h) ? 'Fermé' : j.h.replace(/(\d\d):(\d\d)/g, (_: string, a: string, b: string) => `${+a} h${b === '00' ? '' : ' ' + b}`).replace('-', ' – '),
}));

// Services du jour (libellés de rubrique de donnees.json).
export const services = [
  { nom: 'Petit déjeuner', h: '8 h 30 – 10 h 30' },
  { nom: 'Desserts et boissons', h: '9 h – 17 h 30' },
  { nom: 'Cuisine en continu', h: '11 h 30 – 17 h 30' },
  { nom: 'Cuisine de midi', h: '12 h – 15 h' },
];
