import d from './donnees.json';

export const resto = d;
export const nom = d.nom;
export const telAffiche = d.telephone; // 083 655 111
export const telHref = 'tel:+3283655111';
export const email = d.email;
export const reserverUrl = d.reservation.url;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const itineraireUrl =
  'https://www.google.com/maps/dir/?api=1&destination=' +
  encodeURIComponent(`${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} Crupet, Belgique`);
export const facebook = d.reseaux.facebook;
export const instagram = d.reseaux.instagram;

// Jours dans l'ordre belge (lundi en tête). `js` = Date#getDay().
const ordre: [string, string, number][] = [
  ['lundi', 'Lundi', 1], ['mardi', 'Mardi', 2], ['mercredi', 'Mercredi', 3], ['jeudi', 'Jeudi', 4],
  ['vendredi', 'Vendredi', 5], ['samedi', 'Samedi', 6], ['dimanche', 'Dimanche', 0],
];
const fmt = (plage: string) =>
  plage.trim().replace(/(\d{2}):(\d{2})/g, (_, h, m) => `${Number(h)} h${m === '00' ? '' : m}`).replace('-', ' à ');

export const horaires = ordre.map(([cle, label, js]) => {
  const brut = (d.horaires as Record<string, string | null>)[cle];
  const plages = brut ? brut.split(',').map(fmt) : [];
  return { cle, label, js, midi: plages[0] ?? null, soir: plages[1] ?? null, ferme: plages.length === 0 };
});

export type Plat = { nom: string; description: string | null; prix: string };
export const carte = d.carte as { categorie: string; plats: Plat[] }[];
export const menus = d.menus as { nom: string; prix: string; description: string }[];

export const slug = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const trouver = (nomPlat: string): Plat => {
  for (const c of carte) for (const p of c.plats) if (p.nom === nomPlat) return p;
  throw new Error(`Plat introuvable : ${nomPlat}`);
};

export const familles = [
  { id: 'cuisine', titre: 'À table, de l’apéro au dessert', court: 'En cuisine',
    rubriques: ['À partager', 'Entrées', 'Plats', 'Enfants', 'Desserts'] },
  { id: 'bar', titre: 'Au comptoir, du spritz au Sancerre', court: 'Au bar',
    rubriques: ['Cocktails', 'Bières', 'Vins (sélection)', 'Boissons chaudes'] },
];
