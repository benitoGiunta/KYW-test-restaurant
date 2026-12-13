// Données réelles : data/restaurants/bos-taurus/donnees.json, dossier.md, site-actuel/carte-1.txt et carte-2.txt.
// Rien d'inventé : l'histoire, le chef, les avis et la date des prix sont inconnus et ne sont donc pas rendus.
export const resto = {
  nom: 'Bos Taurus',
  baseline: 'La viande dans sa plus noble expression',
  type: 'Restaurant belge',
  rue: 'Rue du Lombard 50',
  ville: '5000 Namur',
  tel: '081 23 13 15',
  telHref: 'tel:+3281231315',
  email: 'bostaurus.namur@gmail.com',
  reserver: 'https://bookings.zenchef.com/gtc?rid=376775&host=www.bostaurus.be',
  itineraire: 'https://www.google.com/maps/dir/?api=1&destination=Bos+Taurus+Rue+du+Lombard++50++5000+Namur+be',
  facebook: 'https://www.facebook.com/profile.php?id=100028941476662',
  instagram: 'https://www.instagram.com/bostaurusnamur/',
  bons: 'https://www.bostaurus.be/bons-d-achats/',
  mentions: 'https://www.bostaurus.be/mentions-legales/',
  accessibilite: 'https://www.bostaurus.be/accessibilite/',
  geo: { lat: 50.465602, lon: 4.87172 },
  paiements: 'Carte bancaire, sans contact, Bancontact, espèces',
};

// Mardi à samedi 18:00-22:00, lundi et dimanche fermé (donnees.json). `jour` = Date.getDay().
export const horaires = [
  { jour: 1, nom: 'Lundi', ouvert: false },
  { jour: 2, nom: 'Mardi', ouvert: true },
  { jour: 3, nom: 'Mercredi', ouvert: true },
  { jour: 4, nom: 'Jeudi', ouvert: true },
  { jour: 5, nom: 'Vendredi', ouvert: true },
  { jour: 6, nom: 'Samedi', ouvert: true },
  { jour: 0, nom: 'Dimanche', ouvert: false },
].map((h) => ({ ...h, de: '18:00', a: '22:00', deTexte: '18 h 00', aTexte: '22 h 00' }));

export type Ligne = { nom: string; second?: string; detail?: string; prix: number; unite?: string };

export const carte: { titre: string; note?: string; lignes: Ligne[] }[] = [
  { titre: 'À partager ou pas', lignes: [
    { nom: 'Petites croquettes de bœuf', detail: 'Bœuf effiloché 12 h, anguille fumée, chutney de pommes', prix: 28 },
    { nom: 'Scampis en panure japonaise Panko', detail: 'Panure ultra-croustillante, salade japonaise sauce tartare maison', prix: 26 },
  ] },
  { titre: 'Plats', note: 'Toutes les viandes sont accompagnées de crudités et de frites.', lignes: [
    { nom: 'Burger de Wagyu A5', detail: 'Pain brioché, cheddar affiné, Cecina de Wagyu et sauce Bos Taurus', prix: 50 },
    { nom: 'Le duo de solettes meunière', detail: 'Frites maison et salade croquante', prix: 35 },
    { nom: 'Lard braisé, cuisson basse température 24 heures', detail: 'Tomates, câpres, purée au beurre de ferme, béarnaise', prix: 30 },
    { nom: 'Tagliata de bœuf Black Angus, 300 g', second: 'Nouvelle-Zélande', detail: 'Mi-cuit, mi-cru, roquette, tomates semi-séchées, balsamique de Modène IGP, Belper Knolle', prix: 41 },
    { nom: 'Filet pur de Salers, 250 g', second: 'Auvergne, France', detail: 'Tendreté absolue', prix: 42 },
  ] },
  { titre: 'Suppléments et sauces', lignes: [
    { nom: 'Sauce au choix', detail: 'Poivre concassé, béarnaise, roquefort ou archiduc', prix: 4 },
    { nom: 'Supplément croquettes', prix: 4 },
    { nom: 'Supplément frites', prix: 2.5 },
    { nom: 'Supplément mayonnaise maison', prix: 1 },
  ] },
];

export const suggestions: { titre: string; lignes: Ligne[] }[] = [
  { titre: 'À partager… ou pas', lignes: [
    { nom: 'Cecina de Wagyu', prix: 49 },
    { nom: 'Crémeux de bœuf', prix: 32 },
    { nom: 'Coppa de mon ami Denis', prix: 24 },
    { nom: 'Carpaccio Holstein maturé', prix: 30 },
    { nom: 'Os à moelle rôti au four', prix: 22 },
    { nom: 'Foie gras maison', detail: 'Échalotes confites au saké', prix: 28 },
    { nom: 'Pâté croûte maison', detail: 'Porc, canard, foie gras', prix: 28 },
  ] },
  { titre: 'Viandes d’exception', lignes: [
    { nom: 'Ribeye Aberdeen', second: 'Australie', prix: 55 },
    { nom: 'Ribeye Clandestino', second: 'Pologne', prix: 52 },
    { nom: 'Ribeye Himmerland', second: 'Danemark', detail: 'maturé 4 à 6 semaines', prix: 53 },
  ] },
  { titre: 'Sélection du chef', lignes: [
    { nom: 'Filet pur de Wagyu', second: 'Japon, Kagoshima', detail: '200 g', prix: 90 },
    { nom: 'Côte à l’os Himmerland', second: 'Danemark', detail: 'Maturée 4 à 6 semaines', prix: 150, unite: 'le kilo' },
    { nom: 'Côte à l’os Rubia Gallega', second: 'Espagne', prix: 130, unite: 'le kilo' },
  ] },
];

export const regles = [
  'Nos viandes sont cuites bleues ou saignantes.',
  'Un plat principal par personne au minimum.',
  'Un seul paiement par table.',
  'Les additions sont déposées à table pour 23 h 30 au plus tard.',
  'En cas d’allergènes, merci de nous le faire savoir.',
];

export const photos = {
  hero: { src: 'pieces-boeuf', alt: 'Trois pièces de bœuf crues sur une planche ronde', w: 1400, h: 840 },
  carte: { src: 'croquettes', alt: 'Croquettes de bœuf dans une assiette bleutée, tomates et pignons', w: 1400, h: 840 },
  salle: { src: 'salle-cave', alt: 'Salle vue en perspective avec cave à vin et mur de mosaïque', w: 1400, h: 840 },
  salle2: { src: 'salle-tableau', alt: 'Salle avec affiche d’une vache highland, arche et bar', w: 1400, h: 840 },
  cote: { src: 'cote-frites', alt: 'Côte à l’os tranchée sur un plat, frites maison', w: 1400, h: 840 },
};
