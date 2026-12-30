// Toutes les données viennent de donnees.json (copie de data/restaurants/oh-la-vache/donnees.json).
import R from './donnees.json';

export { R };
export const nom = R.nom; // « Oh la Vache ! »
export const adresse = `${R.adresse.rue} ${R.adresse.numero}`;
export const commune = `${R.adresse.cp} ${R.adresse.commune}`;
export const telAffiche = '0494 29 44 72';
export const telLien = `tel:${R.telephone.replace(/\s/g, '')}`;
export const facebook = R.reseaux.facebook;
export const instagram = R.reseaux.instagram;
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${R.geo.lat},${R.geo.lon}`;

// Typographie fr-BE : apostrophe typographique, espace insécable avant « ! ? : ; » et dans les guillemets.
export const typo = (s: string | null | undefined): string =>
  (s ?? '')
    .replace(/'/g, '’')
    .replace(/\s*([!?;:])(?=\s|$)/g, '\u202f$1')
    .replace(/«\s*/g, '«\u00a0')
    .replace(/\s*»/g, '\u00a0»')
    .replace(/\boeuf/g, 'œuf');

// Prix : « 17.90 » → « 17,90 € » ; « 25.90/pers. » → « 25,90 € / pers. » ; « 6.90 / 11.90 » → « 6,90 € / 11,90 € ».
export const prix = (p: string | null | undefined): string => {
  if (!p) return '';
  if (!/\d/.test(p)) return typo(p);
  return p
    .replace(/(\d+)\.(\d{2})/g, (_m, e, c) => `${e},${c}\u00a0€`)
    .replace(/\s*\/\s*pers\./, '\u00a0/\u00a0pers.')
    .replace(/\s+\/\s+/g, ' / ');
};
// Description : les prix glissés dedans (« Ace 3.60 », « supplément viande 10 € ») passent au format fr-BE.
export const desc = (d: string | null | undefined): string =>
  typo((d ?? '').replace(/(\d+)\.(\d{2})(?!\s*€)/g, '$1,$2\u00a0€').replace(/(\d+)\s*€/g, '$1\u00a0€'));

// Heures : « 11:00-22:30 » → « 11 h – 22 h 30 »
export const heure = (h: string) => {
  const [hh, mm] = h.split(':');
  return `${Number(hh)}\u00a0h${mm === '00' ? '' : `\u00a0${mm}`}`;
};
export const plage = (v: string) => v.split('-').map(heure).join(' – ');
export const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
const H = R.horaires as Record<string, string>;
export const horaires = jours.map((j) => ({ jour: j, valeur: H[j] ? plage(H[j]) : null }));
// Ligne courte (pied) : regroupe les jours consécutifs de même plage.
const groupes: { de: string; a: string; v: string }[] = [];
for (const j of jours) {
  const v = H[j];
  const g = groupes[groupes.length - 1];
  if (g && g.v === v) g.a = j; else groupes.push({ de: j, a: j, v });
}
const abr = (j: string) => j.slice(0, 3) + '.';
export const horairesLigne = groupes
  .filter((g) => g.v)
  .map((g) => `${g.de === g.a ? abr(g.de) : `${abr(g.de)} au ${abr(g.a)}`} ${plage(g.v)}`)
  .join(' · ');
export const groupesHoraires = groupes;

// Conditions imprimées sur la carte (images carte/, pages 2 à 8 et 12).
const PLATS = 'Accompagnés de frites et crudités, ou au choix : croquettes, purée, pâtes, riz ou pommes grenailles au four. Gratin dauphinois +4 €.';
const EN_PLAT = 'Toutes les entrées peuvent être servies en plat, avec un supplément de 4 € (frites et crudités).';
const conditions: Record<string, string> = {
  'Entrées froides': EN_PLAT,
  'Entrées chaudes': EN_PLAT,
  'Nos plats': PLATS,
  'Nos escalopes': `${PLATS} Légumes chauds +6,50 €, frites +2,90 €.`,
  'Spécialités fondues, pierrades de bœuf et raclette': 'Suppléments : fromage pour fondue ou raclette 12 € par personne, pommes grenailles au four 2,90 €, charcuterie 6 €.',
  'Glaces': 'Supplément vodka : 4,90 €.',
  'Apéritifs': 'Supplément soft 3,20 €, jus 1,60 €.',
  'Limonades et softs': 'Supplément sirop : 0,60 €.',
};
export const bonASavoir = [
  PLATS,
  'Un seul paiement par table est accepté.',
  'Un supplément de 0,90 € est demandé pour les doggy bags.',
  'Allergènes : demandez-nous tout renseignement.',
];

// Carte : regroupées en 5 familles (R11 : plus de 60 lignes).
type Plat = { nom: string; description: string | null; prix: string | null };
type Rubrique = { categorie: string; plats: Plat[] };
const carte = R.carte as Rubrique[];
const familles: { id: string; titre: string; plaque: string; rubriques: string[] }[] = [
  { id: 'grill', titre: 'Le grill et les plats à partager', plaque: 'Grill · fondues · pierrades', rubriques: ['Bœuf', 'Nos viandes', 'Spécialités fondues, pierrades de bœuf et raclette', 'Burgers'] },
  { id: 'entrees', titre: 'Pour commencer', plaque: 'Entrées', rubriques: ['Entrées froides', 'Entrées chaudes', 'Petite restauration'] },
  { id: 'cuisine', titre: 'La cuisine française et italienne', plaque: 'Cuisine française & italienne', rubriques: ['Poissons', 'Nos plats', 'Nos escalopes', 'Nos pâtes', 'Nos salades', 'Plats enfants (avec 1 boule de glace)'] },
  { id: 'douceurs', titre: 'Desserts, glaces et cafés', plaque: 'Vachement bon', rubriques: ['Nos desserts Vachement bon !', 'Glaces', 'Cafés et pousse-café'] },
  { id: 'bar', titre: 'Le bar', plaque: 'Cocktails · gin’to · bières', rubriques: ['Cocktails', "Gin'To (tous accompagnés d'un tonic sélectionné)", 'Gins et mocktails 0%', 'Apéritifs', 'Bières', 'Limonades et softs'] },
];
const titreRubrique = (c: string) =>
  typo(c.replace('Nos desserts Vachement bon !', 'Desserts').replace(/\s*\((tous accompagnés[^)]*)\)/, '').replace("Gin'To", 'Gin’to'));
const noteRubrique = (c: string) => {
  const m = c.match(/\(([^)]*)\)/);
  return m ? typo(m[1].charAt(0).toUpperCase() + m[1].slice(1)) : null;
};
const vus = new Set<string>();
export const carteFamilles = familles.map((f) => ({
  ...f,
  rubriques: f.rubriques.map((c) => {
    const r = carte.find((x) => x.categorie === c);
    if (!r) throw new Error(`Rubrique absente de donnees.json : ${c}`);
    vus.add(c);
    return { id: c.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), titre: titreRubrique(c), note: noteRubrique(c), condition: conditions[c] ?? null, plats: r.plats };
  }),
}));
const oublis = carte.filter((c) => !vus.has(c.categorie));
if (oublis.length) throw new Error(`Rubriques non classées : ${oublis.map((c) => c.categorie).join(', ')}`);
export const nbLignes = carte.reduce((s, c) => s + c.plats.length, 0);

export const trouver = (n: string): Plat => {
  for (const c of carte) for (const p of c.plats) if (p.nom === n) return p;
  throw new Error(`Plat absent de donnees.json : ${n}`);
};
export const menus = R.menus as { nom: string; prix: string; description: string }[];
