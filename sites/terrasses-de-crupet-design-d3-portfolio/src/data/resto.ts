// Seule source des faits : data/restaurants/terrasses-de-crupet/donnees.json (lecture seule).
import d from '../../../../data/restaurants/terrasses-de-crupet/donnees.json';

export const resto = d;

export type Plat = { nom: string; description: string | null; prix: string };
export type Categorie = { categorie: string; plats: Plat[] };

export const carte = d.carte as Categorie[];
export const cat = (nom: string) => carte.find((c) => c.categorie === nom)!;

/** Retrouve un plat de la carte par début de nom (pour citer une spécialité avec son vrai prix). */
export const plat = (debut: string): Plat | undefined =>
  carte.flatMap((c) => c.plats).find((p) => p.nom.toLowerCase().startsWith(debut.toLowerCase()));

export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const telHref = 'tel:+32' + d.telephone.replace(/\s/g, '').replace(/^0/, '');
export const mapsHref =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(`${d.adresse.rue} ${d.adresse.numero} ${d.adresse.cp} Crupet`);

const jours = Object.entries(d.horaires) as [string, string][];
/** Les deux services, si tous les jours sont identiques (c'est le cas). */
export const tousLesJours = jours.every(([, h]) => h === jours[0][1]);
export const services = jours[0][1].split(',').map((s) => s.trim().replace('-', ' – '));
export const horaires = jours.map(([j, h]) => ({
  jour: j.charAt(0).toUpperCase() + j.slice(1),
  services: h.split(',').map((s) => s.trim().replace('-', ' – ')),
}));
