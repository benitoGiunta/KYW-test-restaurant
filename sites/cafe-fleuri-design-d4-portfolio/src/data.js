// Faits repris de data/restaurants/cafe-fleuri/donnees.json uniquement (mentions de méthode retirées).
export const resto = {
  nom: 'Café Fleuri',
  type: 'café, brunch, pâtisserie maison',
  rue: 'Rue des Fossés Fleuris', numero: '38', cp: '5000', commune: 'Namur',
  telAffiche: '+32 81 65 89 15', telLien: 'tel:+3281658915',
  itineraire: 'https://www.google.com/maps/dir/?api=1&destination=50.46254,4.86458',
  google: { note: '4,2', nombre: 223 },
};
export const formules = [
  { nom: 'Brunch', prix: '21,95' },
  { nom: 'Petit-déjeuner', prix: '11,95' },
];
export const brunchs = [
  { nom: 'Brunch salé', desc: 'Avocado toast, œufs Benedict sur épinards avec gravlax de saumon maison ou bacon grillé, salade.' },
  { nom: 'Brunch sucré', desc: 'Deux pancakes au sirop d’érable, une tranche de pain perdu, granola maison.' },
  { nom: 'Brunch mixte', desc: 'Le mélange du salé et du sucré.' },
];
export const aLaCarte = [
  { nom: 'Pancakes au saumon gravlax', desc: 'Mascarpone, aneth et citron.' },
  { nom: 'Plateau apéritif', desc: 'Charcuterie et fromage.' },
];
export const boissons = [
  { nom: 'Limonades maison', desc: 'Dont la limonade à la framboise.' },
  { nom: 'Thé glacé maison', desc: 'Préparé sur place.' },
];
export const jours = ['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'];
export const presse = [
  { media: 'Le Vif Weekend', titre: 'Le resto de la semaine : Café Fleuri, une étape namuroise incontournable pour son brunch quotidien', url: 'https://weekend.levif.be/lifestyle/culinaire/restaurants/le-resto-de-la-semaine-cafe-fleuri-une-etape-namuroise-incontournable-pour-son-brunch-quotidien/article-normal-1467659.html' },
  { media: 'info-lux', titre: 'Namur > Brunch > Café Fleuri', url: 'https://www.info-lux.com/namur-brunch-cafe-fleuri/pays/belgique/wallonie/province-de-namur/namur/' },
];
