// Toutes les données viennent de data/restaurants/royal-snail/donnees.json (aucun fait ajouté ici).
import d from '../../../data/restaurants/royal-snail/donnees.json';

export const nom = 'La Table du Royal Snail';
export const hotel = 'The Royal Snail';
export const chef = d.equipe[0].nom; // Carl Gillain
export const tel = d.telephone; // +32 81 57 00 23
export const telHref = 'tel:' + d.telephone.replace(/\s/g, '');
export const email = d.email;
export const adresse = { rue: d.adresse.rue, numero: '23', cp: d.adresse.cp, commune: d.adresse.commune };
export const adresseLigne = `${adresse.rue} ${adresse.numero}, ${adresse.cp} ${adresse.commune}`;
export const geo = d.geo;
export const reservationUrl = d.reservation.url;
export const reseaux = { instagram: d.reseaux.instagram, facebook: d.reseaux.facebook };
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${geo.lat},${geo.lon}`;

const fmtPrix = (p: string) => p.replace(/\s*€.*/, '').trim();
export type Plat = { nom: string; description: string | null; prix: string; signature: boolean };
export const signatures = d.specialites; // 5 plats
export const carte = d.carte.map((r) => ({
  categorie: r.categorie,
  plats: r.plats.map((p) => ({ nom: p.nom, description: p.description, prix: fmtPrix(p.prix), signature: d.specialites.includes(p.nom) })),
}));
export const prixDe = (n: string) => carte.flatMap((r) => r.plats).find((p) => p.nom === n)?.prix;

// Menus : textes repris de donnees.json, découpés pour l'affichage.
export const menus = [
  { nom: 'Menu 4 services', prix: '62', unite: 'par personne',
    services: ['Carpaccio de Saint-Jacques', 'Dos de saumon fondant', 'Filet de biche rôti', "L'Orange & le Safran"],
    conditions: ['Servi par table entière.', 'Fromages Kaas en supplément ou à la place du dessert : + 7,50 €.'] },
  { nom: 'Menu lunch', prix: '30', unite: 'par personne',
    services: ['Entrée + plat', 'ou plat + dessert'],
    conditions: ['Mercredi, jeudi et vendredi midi.', 'Service possible en une heure.', 'Fromages Kaas à la place du dessert : + 7,50 €.'] },
];

// Horaires (donnees.json) : déjeuner mer.–ven., dîner lun.–sam., dimanche fermé.
export const jours = [
  { jour: 'Lundi', midi: null, soir: '19 h – 21 h' },
  { jour: 'Mardi', midi: null, soir: '19 h – 21 h' },
  { jour: 'Mercredi', midi: '12 h – 14 h', soir: '19 h – 21 h' },
  { jour: 'Jeudi', midi: '12 h – 14 h', soir: '19 h – 21 h' },
  { jour: 'Vendredi', midi: '12 h – 14 h', soir: '19 h – 21 h' },
  { jour: 'Samedi', midi: null, soir: '19 h – 21 h' },
  { jour: 'Dimanche', midi: null, soir: null },
];
export const horairesLigne = 'Midi du mercredi au vendredi, 12 h – 14 h · soir du lundi au samedi, 19 h – 21 h · fermé le dimanche';
export const michelin = { texte: 'Ce restaurant décontracté […] idéal pour découvrir la vision bistronomique de Carl Gillain.', media: 'Guide Michelin', url: d.presse[0].url };
