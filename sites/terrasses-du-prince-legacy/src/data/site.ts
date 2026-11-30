// Données réelles : data/restaurants/terrasses-du-prince/donnees.json et site-actuel/infos.json.
// Le siège BCE de la base est à Namur ; le restaurant exploité est à Gembloux (dossier.md).
export const resto = {
  nom: 'Les Terrasses du Prince',
  baseline: 'Plaisirs raffinés et convivialité',
  adresse: { rue: 'Avenue des Combattants 95', ville: '5030 Gembloux' },
  tel: '081 877 008',
  telHref: 'tel:+3281877008',
  email: 'resto@lesterrassesduprince.be',
  reservation: 'https://embed.tablebooker.be/01253920/fr/light',
  facebook: 'https://www.facebook.com/LesTerrassesduPrince/',
  instagram: 'https://www.instagram.com/lesterrassesduprince/',
  original: 'https://lesterrassesduprince.be',
};

// Cuisine ouverte de 12 h à 14 h 30 et de 18 h 30 à 22 h, fermé le samedi midi (site d'origine).
const midi = '12 h 00 à 14 h 30';
const soir = '18 h 30 à 22 h 00';
export const horaires = [
  { jour: 'Lundi', midi, soir },
  { jour: 'Mardi', midi, soir },
  { jour: 'Mercredi', midi, soir },
  { jour: 'Jeudi', midi, soir },
  { jour: 'Vendredi', midi, soir },
  { jour: 'Samedi', midi: null, soir },
  { jour: 'Dimanche', midi, soir },
];

export const lunch = [
  { nom: 'Plat du jour', description: 'En semaine, le midi', prix: '22 €' },
  { nom: 'Deux services', description: 'En semaine, le midi', prix: '29 €' },
  { nom: 'Trois services', description: 'En semaine, le midi', prix: '34 €' },
];

export const fetes = [
  { nom: 'Deux services, plat et dessert', prix: '37 €' },
  { nom: 'Deux services, entrée et plat', prix: '44 €' },
  { nom: 'Trois services, entrée, plat et dessert', prix: '53 €' },
  { nom: 'Trois services, deux entrées et plat', prix: '59 €' },
  { nom: 'Quatre services, deux entrées, plat et dessert', prix: '69 €' },
];
export const fetesQuatre = {
  entrees: ['Foie gras de canard au torchon', 'Ravioles de homard', 'Kadaïf au chèvre (végétarien)'],
  plats: ['Saumon laqué au miel', 'Tarte de polenta (végétarien)', 'Biche rôtie'],
  desserts: ['Entremets façon Forêt-Noire', 'Moelleux au chocolat blanc'],
};
export const zakouskis = { nom: 'Assortiment de trois zakouskis', description: 'Cromesquis de canard confit, brioche aux scampis, verrine de saumon fumé', prix: '10 € par personne' };
