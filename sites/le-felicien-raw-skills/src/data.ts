// Toutes les données viennent de data/restaurants/le-felicien/donnees.json (aucun fait inventé).
import d from '../../../data/restaurants/le-felicien/donnees.json';

export const donnees = d;
export const nom = d.nom;
export const tel = d.telephone;
export const telHref = 'tel:+32' + d.telephone.replace(/\s/g, '').replace(/^0/, '');
export const email = d.email;
export const emailEvenements = d.email_evenements;
export const reservation = d.reservation.url;
export const reseaux = d.reseaux;
export const geo = d.geo;
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;

// « 3,5 € » → « 3,50 € » (format fr-BE) ; le reste est laissé tel quel.
export const prix = (p: string | null) =>
  p ? p.replace(/(\d+),(\d)(?!\d)/g, '$1,$20').replace(/\s*€/g, '\u00a0€').replace(/(\d) pièces/g, '$1\u00a0pièces').replace(/ en plat/g, '\u00a0en\u00a0plat') : '';

// « 12:00-14:00 » → « 12 h – 14 h » ; « 21:30 » → « 21 h 30 ».
export const heure = (h: string) => {
  const [hh, mm] = h.split(':');
  return `${Number(hh)}\u00a0h${mm && mm !== '00' ? '\u00a0' + mm : ''}`;
};
export const plage = (p: string) => p.split('-').map(heure).join(' – ');

export const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export const horaires = jours.map((j) => {
  const [midi, soir] = (d.horaires as Record<string, string>)[j].split(',').map((s) => s.trim());
  return { jour: j, midi: plage(midi), soir: plage(soir) };
});

export type Plat = { nom: string; description: string | null; prix: string | null };
export const carte = d.carte.map((r: { categorie: string; plats: Plat[] }) => ({
  ...r,
  id: r.categorie
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, ''),
}));
export const nbLignes = carte.reduce((n, r) => n + r.plats.length, 0);
export const trouve = (motif: string) => {
  for (const r of carte) for (const p of r.plats) if (p.nom.startsWith(motif)) return p;
  throw new Error('Plat introuvable dans donnees.json : ' + motif);
};
export const suggestions = d.menus[0];
export const lundi = d.menus[1];
export const banquets = d.menus[2];
export const equipe = d.equipe;
export const presse = d.presse;
