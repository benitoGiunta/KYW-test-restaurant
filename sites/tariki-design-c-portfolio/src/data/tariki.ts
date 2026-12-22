// Données de Tariki : lues telles quelles depuis le dossier de recherche (aucune donnée inventée).
import brut from '../../../../data/restaurants/tariki/donnees.json';

// Apostrophe typographique (’) dans tous les textes affichés ; URL et e-mails intacts.
const d: typeof brut = JSON.parse(JSON.stringify(brut), (_k, v) =>
  typeof v === 'string' && !/^(https?:|mailto:)/.test(v) && !v.includes('@') ? v.replace(/'/g, '\u2019') : v);

export const R = d;

export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const url = (p = '') => `${base}${p.replace(/^\//, '')}`;

export const tel = d.telephone; // « +32 492 92 18 39 »
export const telHref = `tel:${d.telephone.replace(/\s+/g, '')}`;
export const email = d.email;
export const reservationUrl = d.reservation.url;
export const instagram = d.reseaux.instagram;
export const adresse = `${d.adresse.rue} ${d.adresse.numero}`;
export const ville = `${d.adresse.cp} ${d.adresse.commune}`;
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${adresse}, ${ville}`)}`;

// Horaires, du lundi (1) au dimanche (0, index JS), créneaux « HH:MM-HH:MM »
const jours: [string, keyof typeof d.horaires, number][] = [
  ['Lundi', 'lundi', 1],
  ['Mardi', 'mardi', 2],
  ['Mercredi', 'mercredi', 3],
  ['Jeudi', 'jeudi', 4],
  ['Vendredi', 'vendredi', 5],
  ['Samedi', 'samedi', 6],
  ['Dimanche', 'dimanche', 0],
];
export const horaires = jours.map(([label, cle, js]) => {
  const brut = d.horaires[cle];
  const creneaux = brut === 'fermé' ? [] : brut.split(',').map((s) => s.trim().split('-'));
  return { label, js, creneaux, texte: creneaux.length ? creneaux.map(([a, b]) => `${a}–${b}`).join(' · ') : 'Fermé' };
});

export const prix = (n: number) => `${n}\u00a0€`;

export const carte = d.carte;
export const soir = d.carte.filter((c) => !c.categorie.startsWith('Midi'));
export const midi = d.carte.find((c) => c.categorie.startsWith('Midi'))!;
export const formuleMidi = d.menus.find((m) => m.nom === 'Formule midi')!;
export const debutVoyage = d.menus.find((m) => m.nom.startsWith('Le début du voyage'))!;
export const feuDeBois = d.carte.find((c) => c.categorie === 'Au feu de bois')!;
export const presse = d.presse[0];

export const slug = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const etapes = ['Syrie', 'Liban', 'Turquie', 'Grèce', 'Belgique'];
