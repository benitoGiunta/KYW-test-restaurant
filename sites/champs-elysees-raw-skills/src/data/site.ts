// Toutes les données viennent de data/restaurants/champs-elysees/donnees.json (importé tel quel).
import d from '../../../../data/restaurants/champs-elysees/donnees.json';

const nbsp = '\u00a0';

/** Normalise un prix « 10,00 » ou « 1 pc 11,00 · 2 pcs 19,00 » au format fr-BE avec « € ». */
export const prix = (p: string | null | undefined): string => {
  if (!p) return '';
  if (!/\d/.test(p)) return p; // « Prix du jour »
  return p.replace(/(\d+,\d{2})/g, `$1${nbsp}€`).replace(/(\d+) (pcs?) /g, `$1${nbsp}$2${nbsp}`);
};

/** « 11:00-22:00 » → « 11 h – 22 h ». */
const heure = (h: string) => {
  const [hh, mm] = h.split(':');
  return `${Number(hh)}${nbsp}h${mm && mm !== '00' ? ' ' + mm : ''}`;
};
export const plage = (p: string) => p.split('-').map(heure).join(' – ').replace(/ /g, '\u00a0');

export const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export const horaires = jours.map((j) => ({ jour: j, plage: (d.horaires as Record<string, string | null>)[j] }));

/** Résumé en une ligne (pied) : groupe les jours consécutifs de même plage. */
export const horairesLigne = (() => {
  const groupes: { de: string; a: string; plage: string | null }[] = [];
  for (const h of horaires) {
    const g = groupes.at(-1);
    if (g && g.plage === h.plage) g.a = h.jour;
    else groupes.push({ de: h.jour, a: h.jour, plage: h.plage });
  }
  return groupes
    .map((g) => `${g.de === g.a ? g.de : `${g.de} au ${g.a}`}${nbsp}: ${g.plage ? plage(g.plage) : 'fermé'}`)
    .join(' · ')
    .replace(/^./, (c) => c.toUpperCase());
})();

export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const telephone = d.telephone;
export const telLien = `tel:+32${d.telephone.replace(/\s/g, '').replace(/^0/, '')}`;
export const email = d.email;
export const reservation = d.reservation.url;
export const facebook = d.reseaux.facebook;
export const geo = d.geo;
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${d.geo.lat},${d.geo.lon}`;

export const site = {
  nom: d.nom,
  baseline: d.baseline,
  description:
    'Brasserie conviviale avenue Albert Ier à Namur depuis 1984 : croquettes, boulettes, vol-au-vent, trappistes. Ouvert 7 jours sur 7.',
};

export type Plat = { nom: string; description: string; prix: string | null };
export type Famille = { categorie: string; id: string; plats: Plat[] };
const idDe = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const carte: Famille[] = d.carte.map((c) => ({ categorie: c.categorie, id: idDe(c.categorie), plats: c.plats }));
export const nbLignes = carte.reduce((n, c) => n + c.plats.length, 0);

const trouve = (nom: string) => {
  for (const c of carte) for (const p of c.plats) if (p.nom === nom) return p;
  throw new Error(`Plat absent de donnees.json : ${nom}`);
};
/** Plats réels nommés sur l'accueil (R13) et en vedette sur la carte. */
export const signatures = [
  'Croquette de crevettes artisanale',
  'Boulettes sauce Sambre et Meuse',
  'Vol-au-vent maison',
  'Burger des Champs',
  'Petits gris de Namur',
].map(trouve);

/** Faits chiffrés tirés de donnees.json.histoire (O4). */
export const chiffres = [
  { valeur: '1984', legende: 'ouverture, le 13 juillet' },
  { valeur: '120', legende: 'couverts, environ' },
  { valeur: '7/7', legende: 'jours d’ouverture par semaine' },
  { valeur: '9', legende: 'personnes dans l’équipe' },
];

export const presse = d.presse[0];
export const equipe = d.equipe;
