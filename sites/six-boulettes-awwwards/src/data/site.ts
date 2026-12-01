// Contenu de 6Boulettes. Sources : data/restaurants/six-boulettes/{donnees.json,dossier.md}.
// Hypothèses : (1) aucun avis, note ni distinction affichés ; (2) les photos du site actuel (rendu lisse, probablement
// retouché ou généré, à confirmer) servent de matière visuelle, créditées « photos : 6Boulettes » ; (3) la page
// /histoire/ ne dit que ce que le site client dit (pas de date d'ouverture) ; (4) aucun lien Uber Eats / TakeAway connu :
// les plateformes sont citées sans lien ; (5) prix « suggestion » du marcassin et du Grand Veneur gardés avec la mention.
// `placeholder: true` : fictif ; il n'y en a aucun dans cette phase.
const NB = ' ';
export const fmt = (n: number) => n.toFixed(2).replace('.', ',') + NB + '€';
export const hh = (t: string) => t.replace(':', NB + 'h' + NB);

export const restaurant = {
  name: '6Boulettes',
  nameSpaced: '6 Boulettes',
  baseline: 'Mini-boulettes artisanales à emporter',
  cuisine: 'Fast-food artisanal',
  streetAddress: 'Avenue Albert 1er 71',
  postalCode: '5000',
  city: 'Namur',
  phone: '+32 496 49 07 89',
  phoneHref: '+32496490789',
  email: 'info@6boulettes.be',
  facebook: 'https://www.facebook.com/6boulettesNamur',
  siteActuel: 'https://6boulettes.be',
  reservationUrl: null as string | null,
  mapUrl: 'https://www.openstreetmap.org/search?query=Avenue%20Albert%201er%2071%2C%205000%20Namur',
  services: [
    { open: '11:45', close: '14:00' },
    { open: '17:45', close: '20:00' },
  ],
  openDays: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'],
  closedDays: ['Samedi', 'Dimanche', 'Jours fériés'],
  payments: ['Espèces', 'Visa', 'Mastercard', 'Bancontact', 'Payconiq', 'Chèques-repas'],
};

export const description =
  '6Boulettes, comptoir à emporter à Namur : une boulette maison, un légume, un féculent, une sauce. Plat complet de plus de 600 g dès 12,60 €.';

export type Plat = { nom: string; prix?: number; note?: string; veggie?: boolean; placeholder?: boolean };

// Étape 1 : la boulette (prix du plat complet)
export const boulettes: Plat[] = [
  { nom: 'Bœuf, veau, porc', prix: 12.6, note: 'B.V.P.' },
  { nom: 'Poulet', prix: 12.6 },
  { nom: 'Végétarienne', prix: 13.6, note: 'V.G.', veggie: true },
  { nom: 'Agneau', prix: 15.6 },
  { nom: 'Poisson', prix: 16.6 },
  { nom: 'Scampis', prix: 16.6 },
  { nom: 'Marcassin', prix: 16.6, note: 'suggestion, nouveauté' },
];
// Étape 2 : le légume, 3 : le féculent, 4 : la sauce (inclus dans le prix)
export const legumes: Plat[] = [{ nom: 'Courgettes' }, { nom: 'Carottes jaunes' }, { nom: 'Haricots fins' }, { nom: 'Champignons blonds' }];
export const feculents: Plat[] = [{ nom: 'Dés de pommes de terre' }, { nom: 'Riz' }, { nom: 'Pâtes' }, { nom: 'Semoule' }];
export const sauces: Plat[] = [
  { nom: 'Duo de tomates fraîches et séchées', veggie: true },
  { nom: 'Liégeoise' },
  { nom: 'Vin blanc et crustacés' },
  { nom: 'AEKI, soja et crème', veggie: true },
  { nom: 'Grand Veneur', note: 'suggestion, nouveauté' },
];
export const supplement = { nom: 'La Ciboulette', prix: 3.2 };

export const bols: (Plat & { photo: string })[] = [
  { nom: 'Sun Bowl', prix: 12.6, photo: '10-sun-bowl' },
  { nom: 'Italian Bowl', prix: 12.6, photo: '08-italian-bowl' },
  { nom: 'Manneken Bowl', prix: 12.6, photo: '04-manneken-bowl' },
  { nom: 'VG Bowl', prix: 13.6, veggie: true, photo: '05-vg-bowl' },
  { nom: 'Couscous Bowl', prix: 15.6, photo: '06-couscous-bowl' },
  { nom: 'Fish Bowl', prix: 16.6, photo: '07-fish-bowl' },
  { nom: 'Sea Bowl', prix: 16.6, photo: '09-sea-bowl' },
];
export const desserts: Plat[] = [
  { nom: 'Royal aux chocolats', prix: 4.5 },
  { nom: 'Boules de neige', prix: 3.9 },
  { nom: 'Truffe au chocolat noir', prix: 3.9 },
  { nom: 'Tiramisu au spéculoos', prix: 3.9 },
  { nom: 'Cheese cake à la poire', prix: 3.9 },
  { nom: 'Pavlova au chocolat', prix: 3.9 },
];
export const potage = { nom: 'Potage du moment', prix: 3.9 };
export const boissons: Plat[] = [
  { nom: 'Eau plate', prix: 1.2 }, { nom: 'Jus de pomme', prix: 1.5 }, { nom: 'Jus multi fruit', prix: 1.5 },
  { nom: 'Coca-Cola, zéro, Fanta orange', prix: 1.9 }, { nom: 'Ice Tea pétillant, zéro, pêche', prix: 1.9 },
  { nom: 'Schweppes agrumes', prix: 2.2 }, { nom: 'Red Bull', prix: 2.9 }, { nom: 'Jupiler', prix: 2.9 },
];
export const sousVide: Plat[] = [
  { nom: 'Boulettes B.V.P. ou poulet', prix: 4.5 }, { nom: 'Boulettes végétariennes', prix: 6 }, { nom: 'Boulettes d’agneau', prix: 8.5 },
  { nom: 'Boulettes de poisson ou de scampis', prix: 9.5 }, { nom: 'Sauce AEKI', prix: 1.5 }, { nom: 'Sauce liégeoise', prix: 1.7 },
  { nom: 'Sauce duo de tomates', prix: 2.1 }, { nom: 'Sauce vin blanc et crustacés', prix: 2.5 },
];

export const photos: Record<string, { alt: string }> = {
  '01-bols-vue-dessus': { alt: 'Six bols de mini-boulettes avec féculents et sauces, vus de dessus' },
  '03-freres-marteleur': { alt: 'Portrait en noir et blanc, légendé « Stéphane et Mickaël vous accueillent avec grand plaisir »' },
  '04-manneken-bowl': { alt: 'Manneken Bowl : pommes de terre et boulettes en sauce brune' },
  '05-vg-bowl': { alt: 'VG Bowl : boulettes végétariennes, haricots fins et riz' },
  '06-couscous-bowl': { alt: 'Couscous Bowl : semoule, légumes et boulettes en sauce tomate' },
  '07-fish-bowl': { alt: 'Fish Bowl : riz et boulettes en sauce orangée' },
  '08-italian-bowl': { alt: 'Italian Bowl : pâtes, courgettes et boulettes en sauce tomate' },
  '09-sea-bowl': { alt: 'Sea Bowl : pâtes, courgettes et boulettes en sauce' },
  '10-sun-bowl': { alt: 'Sun Bowl : riz, boulettes et sauce orangée' },
  '11-boulettes-citron': { alt: 'Mini-boulettes dorées avec des tranches de citron' },
  '13-boulettes-laquees': { alt: 'Mini-boulettes laquées parsemées de graines' },
  '15-boulettes-basilic': { alt: 'Mini-boulettes au basilic et au fromage râpé' },
  '17-brochette-boulettes': { alt: 'Brochette de mini-boulettes sur une planche, ciboulette' },
  '18-sauce-tomate': { alt: 'Bol de sauce tomate rouge avec une feuille de laurier' },
  '19-sauce-creme': { alt: 'Bol de sauce crémeuse claire' },
  '20-sauce-orangee': { alt: 'Bol de sauce orangée avec des crevettes' },
  '21-sauce-brune': { alt: 'Bol de sauce brune, cognac et baies rouges en décor' },
  '22-haricots-fins': { alt: 'Haricots fins dans un bol' },
  '23-courgettes': { alt: 'Courgettes rôties dans un bol' },
  '24-champignons': { alt: 'Champignons poêlés dans un bol' },
  '25-semoule': { alt: 'Semoule dans un bol' },
  '26-riz': { alt: 'Riz dans un bol' },
  '27-pates': { alt: 'Penne dans un bol' },
  '28-pommes-de-terre': { alt: 'Dés de pommes de terre dorés dans un bol' },
  '29-desserts-assortiment': { alt: 'Assortiment de desserts maison en barquettes et boules' },
  '36-potage': { alt: 'Potage en pot kraft entouré de légumes frais' },
  '38-boulettes-sous-vide': { alt: 'Boulettes conditionnées sous vide' },
  '39-retrait-comptoir': { alt: 'Retrait au comptoir : un cuisinier remet un sac à une cliente' },
};
export const credit = 'Photos : 6Boulettes';
