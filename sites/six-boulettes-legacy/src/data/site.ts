// Données réelles : data/restaurants/six-boulettes/donnees.json, dossier.md, site-actuel/. Rien d'inventé.
export const resto = {
  nom: '6Boulettes',
  baseline: 'Mini-boulettes artisanales à emporter',
  adresse: { rue: 'Avenue Albert 1er 71', cp: '5000', commune: 'Namur' },
  tel: '+32 496 49 07 89',
  telHref: 'tel:+32496490789',
  email: 'info@6boulettes.be',
  facebook: 'https://www.facebook.com/6boulettesNamur',
  itineraire: 'https://www.google.com/maps/dir/6Boulettes%20Avenue%20Albert%201er%2071%2C%205000%2C%20Namur%2C%20BE',
  siteOrigine: 'https://6boulettes.be/fr',
};

export type Creneau = [string, string];
export const horaires: { jour: string; creneaux: Creneau[] }[] = [
  { jour: 'Lundi', creneaux: [['11:45', '14:00'], ['17:45', '20:00']] },
  { jour: 'Mardi', creneaux: [['11:45', '14:00'], ['17:45', '20:00']] },
  { jour: 'Mercredi', creneaux: [['11:45', '14:00'], ['17:45', '20:00']] },
  { jour: 'Jeudi', creneaux: [['11:45', '14:00'], ['17:45', '20:00']] },
  { jour: 'Vendredi', creneaux: [['11:45', '14:00'], ['17:45', '20:00']] },
  { jour: 'Samedi', creneaux: [] },
  { jour: 'Dimanche', creneaux: [] },
];

export type Item = { nom: string; prix?: string; note?: string; photo?: string; alt?: string };

export const etapes = [
  { n: '1', titre: 'La boulette', texte: 'Six recettes maison : bœuf-veau-porc, poulet, agneau, poisson, scampis ou végétarienne.' },
  { n: '2', titre: 'Le légume', texte: 'Courgettes, carottes jaunes, haricots fins ou champignons blonds.' },
  { n: '3', titre: 'Le féculent', texte: 'Dés de pommes de terre, riz, pâtes ou semoule.' },
  { n: '4', titre: 'La sauce', texte: 'Duo de tomates, liégeoise, vin blanc, AEKI (soja et crème).' },
];

export const boulettes: Item[] = [
  { nom: 'Boulettes B.V.P. (bœuf, veau, porc)', prix: '12,60 €' },
  { nom: 'Boulettes de poulet', prix: '12,60 €' },
  { nom: 'Boulettes V.G. (végétarien)', prix: '13,60 €' },
  { nom: 'Boulettes d’agneau', prix: '15,60 €' },
  { nom: 'Boulettes de poisson', prix: '16,60 €' },
  { nom: 'Boulettes de scampis', prix: '16,60 €' },
  { nom: 'Boulettes de marcassin', prix: '16,60 €', note: 'Suggestion, nouveauté' },
];
export const sauces: Item[] = [
  { nom: 'Duo de tomates fraîches et séchées', note: 'Végétarien' },
  { nom: 'Liégeoise' },
  { nom: 'Vin blanc (et crustacés)' },
  { nom: 'AEKI (soja et crème)', note: 'Végétarien' },
  { nom: 'Grand Veneur', note: 'Suggestion, nouveauté' },
];
export const feculents = ['Dés de pommes de terre', 'Riz', 'Pâtes', 'Semoule'];
export const legumes = ['Courgettes', 'Carottes jaunes', 'Haricots fins', 'Champignons blonds'];
export const supplement: Item = { nom: 'La Ciboulette', prix: '+ 3,20 €' };

const p = (f: string) => `photos/${f}`;
export const classiques: Item[] = [
  { nom: 'Sun Bowl', prix: '12,60 €', photo: p('10-sun-bowl.jpg'), alt: 'Sun bowl : salade colorée et boulettes claires' },
  { nom: 'Italian Bowl', prix: '12,60 €', photo: p('08-italian-bowl.jpg'), alt: 'Italian bowl : pâtes, courgettes, boulettes en sauce tomate' },
  { nom: 'Manneken Bowl', prix: '12,60 €', photo: p('04-manneken-bowl.jpg'), alt: 'Manneken bowl : pommes de terre et boulettes en sauce brune' },
  { nom: 'VG Bowl', prix: '13,60 €', photo: p('05-vg-bowl.jpg'), alt: 'VG bowl : boulettes végétariennes, haricots fins, riz' },
  { nom: 'Couscous Bowl', prix: '15,60 €', photo: p('06-couscous-bowl.jpg'), alt: 'Couscous bowl : semoule, légumes, boulettes en sauce tomate' },
  { nom: 'Fish Bowl', prix: '16,60 €', photo: p('07-fish-bowl.jpg'), alt: 'Fish bowl : riz, boulettes en sauce orangée' },
  { nom: 'Sea Bowl', prix: '16,60 €', photo: p('09-sea-bowl.jpg'), alt: 'Sea bowl : pâtes, courgettes, boulettes en sauce' },
];

export const desserts: Item[] = [
  { nom: 'Royal aux chocolats', prix: '4,50 €' },
  { nom: 'Boules de neige', prix: '3,90 €' },
  { nom: 'Truffe au chocolat noir', prix: '3,90 €' },
  { nom: 'Tiramisu au spéculoos', prix: '3,90 €' },
  { nom: 'Cheese cake à la poire', prix: '3,90 €' },
  { nom: 'Pavlova au chocolat', prix: '3,90 €' },
];
export const horsCategorie: Item[] = [
  { nom: 'Potage du moment', prix: '3,90 €' },
  { nom: 'Bon cadeau', note: 'Prix à demander au comptoir' },
];
export const boissons: Item[] = [
  { nom: 'Eau plate', prix: '1,20 €' },
  { nom: 'Jus de pomme', prix: '1,50 €' },
  { nom: 'Jus multi fruit', prix: '1,50 €' },
  { nom: 'Ice Tea pétillant', prix: '1,90 €' },
  { nom: 'Ice Tea pétillant zéro', prix: '1,90 €' },
  { nom: 'Ice Tea pêche', prix: '1,90 €' },
  { nom: 'Coca-Cola', prix: '1,90 €' },
  { nom: 'Coca-Cola zéro', prix: '1,90 €' },
  { nom: 'Fanta orange', prix: '1,90 €' },
  { nom: 'Schweppes agrumes', prix: '2,20 €' },
  { nom: 'Red Bull', prix: '2,90 €' },
  { nom: 'Jupiler', prix: '2,90 €' },
];
export const sousVideSauces: Item[] = [
  { nom: 'Sauce AEKI (soja et crème)', prix: '1,50 €' },
  { nom: 'Sauce liégeoise', prix: '1,70 €' },
  { nom: 'Sauce duo de tomates fraîches et séchées', prix: '2,10 €' },
  { nom: 'Sauce vin blanc (et crustacés)', prix: '2,50 €' },
];
export const sousVideBoulettes: Item[] = [
  { nom: 'Boulettes B.V.P.', prix: '4,50 €' },
  { nom: 'Boulettes de poulet', prix: '4,50 €' },
  { nom: 'Boulettes végétariennes', prix: '6,00 €' },
  { nom: 'Boulettes d’agneau', prix: '8,50 €' },
  { nom: 'Boulettes de poisson', prix: '9,50 €' },
  { nom: 'Boulettes de scampis', prix: '9,50 €' },
];
export const paiements = ['Espèces', 'Visa', 'Mastercard', 'Bancontact', 'Payconiq', 'Chèques-repas'];
