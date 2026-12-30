// Toutes les données viennent de data/restaurants/loco-lunch/donnees.json (aucun fait ajouté ici).
import R from '../../../data/restaurants/loco-lunch/donnees.json';
export { R };
export const nom = R.nom;
export const adresse = `${R.adresse.rue} ${R.adresse.numero}`;
export const commune = `${R.adresse.cp} ${R.adresse.commune}`;
export const telAffiche = R.telephone.replace(/[/.]/g, ' ').replace(/\s+/g, ' ').trim(); // 081 24 10 21
export const telLien = 'tel:+32' + R.telephone.replace(/\D/g, '').replace(/^0/, '');
export const email = R.email;
export const instagram = R.reseaux.instagram;
export const facebook = R.reseaux.facebook;
export const osm = `https://www.openstreetmap.org/?mlat=${R.geo.lat}&mlon=${R.geo.lon}#map=18/${R.geo.lat}/${R.geo.lon}`;
// Horaires : lundi à vendredi identiques (11:00-14:00), samedi et dimanche fermés → une phrase (R15).
const h = R.horaires as Record<string, string>;
const fr = (s: string) => s.replace(/^0?(\d+):00$/, '$1 h').replace(/^0?(\d+):(\d\d)$/, '$1 h $2');
const [ouv, ferm] = h.lundi.split('-');
export const heureOuverture = fr(ouv);
export const heureFermeture = fr(ferm);
export const semaineIdentique = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'].every((j) => h[j] === h.lundi);
export const horairesPhrase = `Du lundi au vendredi, de ${heureOuverture} à ${heureFermeture}. Fermé le samedi et le dimanche.`;
export const horairesLigne = `Lun. au ven., de ${heureOuverture} à ${heureFermeture}`;
// Carte : trois formules, prix normalisés fr-BE (wrap, sandwich, salade).
export const formats = ['Wrap', 'Sandwich', 'Salade'];
const prixDe = (cat: string) => (cat.match(/\d+(?:,\d+)?\s?€/g) || []).map((p) => p.replace(/\s?€/, '\u00a0€'));
const carreaux = ['vert', 'fleur', 'brique'] as const;
export const formules = R.carte.map((c, i) => ({
  id: `formule-${i + 1}`,
  prix: prixDe(c.categorie),
  carreau: carreaux[i % 3],
  plats: c.plats.map((p) => ({ nom: p.nom.replace(/'/g, '’'), description: p.description.replace(/'/g, '’') })),
}));
export const nbRecettes = formules.reduce((s, f) => s + f.plats.length, 0);
export const avecPainDeViande = formules.flatMap((f) => f.plats).filter((p) => /pain de viande/i.test(p.description)).map((p) => p.nom);
// Ardoise : contenu d'exemple (photo 12), sans prix.
export const ardoise = [
  'Pulled pork, coleslaw, sauce cheddar, iceberg',
  'Boudin blanc, poires caramélisées, sauce moutarde, cerfeuil',
  'Céleri rémoulade, gorgonzola, noix, pommes, cerfeuil',
];
export const plateaux = R.menus[0];
export const valeurs = R.valeurs;
