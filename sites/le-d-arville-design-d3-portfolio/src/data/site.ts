// Faits tirés uniquement de data/restaurants/le-d-arville/donnees.json (lecture seule).
// Les notes de méthode du fichier (sources, « à confirmer », « heures inconnues ») sont reformulées ou omises.
import d from '../../../../data/restaurants/le-d-arville/donnees.json';

export const nom = d.nom; // « Le D'Arville »
export const telephone = d.telephone; // +32 81 46 23 65
export const telLien = 'tel:' + d.telephone.replace(/\s/g, '');
export const telAffiche = '081 46 23 65';
export const email = d.email;
export const reservationUrl = d.reservation.url;
export const facebook = d.reseaux.facebook;
export const facebookBarabas = 'https://www.facebook.com/LaSuiteDuDArville/';
export const adresse = { rue: `${d.adresse.rue} ${d.adresse.numero}`, ville: `${d.adresse.cp} Wierde`, commune: 'Namur' };
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${d.geo.lat},${d.geo.lon}`;

const propre = (s: string) => s.replace(/\s*\(.*?\)\s*$/, '').trim();

export const carte = d.carte.map((c) => ({
  categorie: propre(c.categorie).replace(/^Desserts$/, 'Les desserts').replace(/^Fromages$/, 'Le fromage'),
  id: propre(c.categorie).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/^les /, '').replace(/\s+/g, '-'),
  plats: c.plats.map((p) => ({
    nom: p.nom,
    description: p.description.replace(/\s*\(17 € en remplacement du dessert\)/, ''),
    note: /17 € en remplacement du dessert/.test(p.description) ? '17 € en remplacement du dessert' : null,
    prix: p.prix ? p.prix.replace(' €', '\u202f€') : null,
  })),
}));

const menu = (n: string) => d.menus.find((m) => m.nom.includes(n))!;
export const menus = {
  tendance: { nom: 'Tendance de saison', prix: menu('Tendance').prix!.replace(' €', '\u202f€'), accord: '40\u202f€' },
  balade: { nom: 'Balade', prix: menu('Balade').prix!.replace(' €', '\u202f€'), accord: '50\u202f€' },
  enfant: { nom: 'Menu enfant', prix: menu('enfant').prix!.replace(' €', '\u202f€'), description: menu('enfant').description },
};
// Comparaison service par service (d'après les descriptions des deux menus).
export const matrice = [
  { service: 'Mises en bouche', tendance: 'Quatre mises en bouche', balade: 'Quatre mises en bouche' },
  { service: 'Entrée', tendance: 'Saint-Jacques ou carpaccio de biche', balade: 'Saint-Jacques' },
  { service: 'Deuxième entrée', tendance: 'Quenelles de brochet ou ris de veau', balade: 'Carpaccio de biche' },
  { service: 'Troisième entrée', tendance: null, balade: 'Ris de veau' },
  { service: 'Plat', tendance: 'Maigre ou lièvre', balade: 'Lièvre en deux préparations' },
  { service: 'Dessert', tendance: 'Dessert de la carte', balade: 'Dessert de la carte' },
];

export const jours = [
  { jour: 'Lundi', midi: false, soir: false },
  { jour: 'Mardi', midi: false, soir: false },
  { jour: 'Mercredi', midi: false, soir: false },
  { jour: 'Jeudi', midi: false, soir: true },
  { jour: 'Vendredi', midi: true, soir: true },
  { jour: 'Samedi', midi: true, soir: true },
  { jour: 'Dimanche', midi: true, soir: false },
];
export const joursEnClair = 'Jeudi soir, vendredi et samedi midi et soir, dimanche midi';
export const conges2027 = ['du 1er au 6 janvier', 'du 26 avril au 5 mai', 'du 16 août au 1er septembre', 'du 20 au 31 décembre (service traiteur)'];

export const specialites = [
  { nom: 'Le homard en direct du vivier', precision: 'servi en deux assiettes', prix: '70\u202f€' },
  { nom: 'Le lièvre en deux préparations', precision: 'filet, purée de marrons, airelles ; cuisses à la royale', prix: '40\u202f€' },
  { nom: 'La sole meunière', precision: 'servie en filets, beurre citron et herbes fraîches', prix: '55\u202f€' },
  { nom: 'Le chariot de fromages affinés', precision: 'de nos régions, de France et d’ailleurs', prix: '22\u202f€' },
  { nom: 'Le menu « Balade »', precision: 'quatre mises en bouche, trois entrées, le lièvre, un dessert', prix: '90\u202f€' },
];

export const distinctions = { gaultMillau: '15/20', tripadvisor: { note: '4,5/5', nombre: d.avis.tripadvisor.nombre } };
