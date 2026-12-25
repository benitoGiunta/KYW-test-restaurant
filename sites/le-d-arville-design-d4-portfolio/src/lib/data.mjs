// Toutes les données viennent de data/restaurants/le-d-arville/donnees.json (aucune saisie à la main).
import d from '../../../../data/restaurants/le-d-arville/donnees.json';

export const nom = d.nom;
export const telAffiche = '081 46 23 65';
export const telLien = 'tel:' + d.telephone.replace(/\s+/g, '');
export const email = d.email;
export const reservation = d.reservation.url;
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${d.geo.lat},${d.geo.lon}`;
export const geo = d.geo;
export const facebook = d.reseaux.facebook;
export const facebookBarabas = d.reseaux.autre.split(' ')[0];
export const tripadvisor = d.avis.tripadvisor;

const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
export const horaires = jours.map((j) => {
  const v = d.horaires[j];
  return { jour: j, court: j.slice(0, 3), midi: /midi/.test(v), soir: /soir/.test(v), ferme: /fermé/.test(v) };
});

// Fermetures annoncées (horaires_note de donnees.json).
export const fermetures = ['du 1er au 6 janvier', 'du 26 avril au 5 mai', 'du 16 août au 1er septembre', 'du 20 au 31 décembre'];

const nettoie = (c) => c.replace(/\s*\(.*\)\s*/, '');
export const carte = d.carte.map((r) => ({
  rubrique: nettoie(r.categorie),
  plats: r.plats.map((p) => ({ nom: p.nom, description: p.description, prix: p.prix ? p.prix.replace(' €', '\u00a0€') : null })),
}));
export const plat = (n) => carte.flatMap((r) => r.plats).find((p) => p.nom.startsWith(n));
export const menus = d.menus;
export const prix = (s) => (s ? s.replace(' €', '\u00a0€') : null);
