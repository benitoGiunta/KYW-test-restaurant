// Toutes les données factuelles viennent de data/restaurants/brasserie-edgard/donnees.json (lu au build).
// Rien n'est inventé : un champ null ne rend rien. Normalisation fr-BE des prix et des heures.
import d from '../../../data/restaurants/brasserie-edgard/donnees.json';

export const nom = d.nom; // « Brasserie Edgard »
export const surnom = 'Mr Edgard'; // nom de l'enseigne et du logo (photos/00-logo.svg, 01-facade.jpg)
export const adresse = d.adresse;
export const geo = d.geo;
export const telAffiche = d.telephone.replace('+32 ', '0'); // 081 46 08 00
export const telInter = d.telephone; // +32 81 46 08 00
export const telHref = 'tel:' + d.telephone.replace(/\s/g, '');
export const email = d.email.split(' ')[0];
export const reservation = d.reservation.url;
export const facebook = d.reseaux.facebook;
export const plan = `https://www.google.com/maps/search/?api=1&query=${d.geo.lat},${d.geo.lon}`;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;

// Prix : « 19.10 » → « 19,10 € » ; « 10.90 (1 pce) / 16.10 (2 pces) » → « 10,90 € (1 pce) · 16,10 € (2 pces) ».
export function prix(p: string | null | undefined): string | null {
  if (!p) return null;
  if (!/\d/.test(p)) return p; // « Prix du jour »
  return p
    .split(' / ')
    .map((s) => s.replace(/(\d+)\.(\d{2})/, (_, a, b) => (b === '00' ? `${a} €` : `${a},${b} €`)))
    .join(' · ');
}

const typo = (s: string | null) => (s ? s.replace(/\s*…$/, ' et plus encore').replace(/«[ \u00a0]/g, '«\u00a0').replace(/[ \u00a0]»/g, '\u00a0»') : s);

export type Plat = { nom: string; description: string | null; prix: string | null };
export const carte = d.carte.map((r: any) => ({
  categorie: r.categorie as string,
  id: r.categorie.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]+/g, '-').replace(/^-|-$/g, ''),
  plats: r.plats.map((p: any) => ({ nom: typo(p.nom), description: typo(p.description), prix: prix(p.prix) })) as Plat[],
}));
export const nbPlats = carte.reduce((t, r) => t + r.plats.length, 0);
export const trouve = (motif: RegExp): Plat => {
  for (const r of carte) for (const p of r.plats) if (motif.test(p.nom)) return p;
  throw new Error('Plat introuvable : ' + motif);
};

// Formules : lunch (semaine, midi) et menus de groupe.
export const menus = d.menus.map((m: any) => ({ nom: m.nom as string, prix: prix(m.prix) }));
export const lunch = menus.filter((m) => /midi/.test(m.nom)).map((m) => ({ ...m, nom: m.nom.replace(/\s*\(lundi au vendredi, midi\)/, '').replace('Lunch : ', '') }));
export const groupes = menus.filter((m) => /groupe/.test(m.nom)).map((m) => ({ ...m, nom: m.nom.replace(/^Menu groupe : /, '').replace(/\s*\(.*\)/, '') }));
export const groupesCondition = 'Pour les tables de plus de 10 convives, jusqu’à 16.';

// Suggestions relevées en saison : présentées sans date (donnees.json, manques).
export const suggestions = d.suggestions.map((s: any) => ({ nom: s.nom.replace(/\s*\(dessert\)/, '') as string, prix: prix(s.prix) }));

export const specialites = d.specialites as string[];

// Horaires : identiques tous les jours (donnees.json) → une phrase, pas de tableau (R15).
const jours = Object.values(d.horaires) as string[];
export const horairesIdentiques = jours.every((j) => j === jours[0]);
export const horairesPhrase = 'Tous les jours de 10 h à 22 h 30';
export const cuisinePhrase = 'Cuisine fermée de 15 h à 18 h en semaine, ouverte en continu le week-end et les jours fériés';
if (!horairesIdentiques || !/^10:00-22:30/.test(jours[0])) throw new Error('Horaires changés dans donnees.json : revoir horairesPhrase');
export const horairesSchema = { opens: '10:00', closes: '22:30' };
