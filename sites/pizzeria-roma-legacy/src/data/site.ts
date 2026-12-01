// Données réelles : data/restaurants/pizzeria-roma/donnees.json et site-actuel/ (pizzeriaroma.be). Rien d'inventé.
export const resto = {
  nom: 'Pizzeria Roma',
  baseline: 'Pizzeria dans le centre de Namur',
  rue: 'Rue Général Michel 23',
  ville: '5000 Namur',
  tel: '081 73 49 38',
  telHref: 'tel:+3281734938',
  facebook: 'https://www.facebook.com/pizzeriaromanamur',
  instagram: 'https://www.instagram.com/pizzeriaromanamur/',
  societe: 'Pizzeria Roma SRL',
  tva: 'BE-0887.203.570',
  site: 'https://www.pizzeriaroma.be',
};
const NB = ' ';
export const horaires = [
  { j: 'Lundi', n: 1, h: ['11 h 30 à 14 h 00', '18 h 00 à 22 h 00'] },
  { j: 'Mardi', n: 2, h: ['11 h 30 à 14 h 00', '18 h 00 à 22 h 00'] },
  { j: 'Mercredi', n: 3, h: ['11 h 30 à 14 h 00', '18 h 00 à 22 h 00'] },
  { j: 'Jeudi', n: 4, h: ['11 h 30 à 14 h 00', '18 h 00 à 22 h 00'] },
  { j: 'Vendredi', n: 5, h: ['11 h 30 à 14 h 00', '18 h 00 à 22 h 00'] },
  { j: 'Samedi', n: 6, h: ['18 h 00 à 22 h 00'] },
  { j: 'Dimanche', n: 0, h: [] as string[] },
];
export const livraison = {
  deux: ['Salzinnes', 'Jambes', 'Erpent', 'La Plante', 'Bouge', 'Vedrin', 'Champion', 'Beez', 'Saint-Servais', 'Belgrade', 'Flawinne', 'Boninne'],
  trois: ['Naninne', 'Dave', 'Wépion Loyers', 'Émines'],
};
export const nav = [
  { href: 'menu/', label: 'La carte', page: 'menu' },
  { href: 'pizzeria-roma/', label: 'Pizzeria Roma', page: 'histoire' },
  { href: 'sur-place/', label: 'Sur place', page: 'sur-place' },
  { href: 'livraison/', label: 'Livraison', page: 'livraison' },
  { href: 'a-emporter/', label: 'À emporter', page: 'a-emporter' },
];
export const photos = {
  pizza: { src: 'pizza-capricciosa.webp', w: 768, h: 1024, alt: 'Pizza aux champignons, jambon, anchois et olives noires sur un plan de travail en granit, le flyer de la pizzeria derrière', credit: 'Photo du client' },
  comptoir: { src: 'comptoir.webp', w: 1140, h: 642, alt: 'Pizzas garnies alignées sur le plan de travail avant cuisson', credit: 'Photo du client' },
  salle: { src: 'salle.webp', w: 866, h: 514, alt: 'Coin de salle : tables, chaises en cuir et cadres au mur', credit: 'Photo du client' },
  tagliere: { src: 'tagliere.webp', w: 1140, h: 642, alt: 'Planche en bois de charcuteries, fromage, légumes grillés et gressins', credit: 'Photo du client' },
  ravioles: { src: 'ravioles.webp', w: 1140, h: 642, alt: 'Assiette creuse de pâtes fraîches farcies, roquette, jambon cru et copeaux', credit: 'Photo du client' },
  viande: { src: 'plat-viande.webp', w: 1400, h: 789, alt: 'Plat de viande en sauce sur une assiette rectangulaire, avec des tagliatelles', credit: 'Photo du client' },
  camions: { src: 'camionnettes.webp', w: 1400, h: 467, alt: 'Trois camionnettes blanches de livraison alignées dans une rue', credit: 'Photo du client' },
  garnie: { src: 'pizza-garnie.webp', w: 640, h: 361, alt: 'Pizza garnie de jambon, champignons, artichaut, œuf et olives dans son carton', credit: 'Photo du client' },
};
