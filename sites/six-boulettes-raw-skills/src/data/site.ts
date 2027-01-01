// Données du site : reprises de data/restaurants/six-boulettes/donnees.json (seule source de faits).
// Ce qui y est marqué « à confirmer » (mercredi soir Uber Eats, congés, date de création, avis tiers) n'est pas repris.

export const nom = '6Boulettes';
export const baseline = 'Mini-boulettes artisanales à emporter';
export const adresse = { rue: 'Avenue Albert 1er', numero: '71', cp: '5000', commune: 'Namur' };
export const adresseLigne = `${adresse.rue} ${adresse.numero}, ${adresse.cp} ${adresse.commune}`;
export const geo = { lat: 50.4669237, lon: 4.8810442 };
export const telephone = '+32 496 49 07 89';
export const telHref = 'tel:+32496490789';
export const telLocal = '0496 49 07 89';
export const smsHref = 'sms:+32496490789';
export const whatsappHref = 'https://wa.me/32496490789';
export const email = 'info@6boulettes.be';
export const facebook = 'https://www.facebook.com/6boulettesNamur';
export const carteUrlOsm = `https://www.openstreetmap.org/?mlat=${geo.lat}&mlon=${geo.lon}#map=18/${geo.lat}/${geo.lon}`;
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${geo.lat},${geo.lon}`;

// Horaires : du lundi au vendredi, deux services ; fermé le week-end et les jours fériés.
export const jours = [
  { jour: 'Lundi', court: 'lun', midi: '11 h 45 – 14 h', soir: '17 h 45 – 20 h' },
  { jour: 'Mardi', court: 'mar', midi: '11 h 45 – 14 h', soir: '17 h 45 – 20 h' },
  { jour: 'Mercredi', court: 'mer', midi: '11 h 45 – 14 h', soir: '17 h 45 – 20 h' },
  { jour: 'Jeudi', court: 'jeu', midi: '11 h 45 – 14 h', soir: '17 h 45 – 20 h' },
  { jour: 'Vendredi', court: 'ven', midi: '11 h 45 – 14 h', soir: '17 h 45 – 20 h' },
  { jour: 'Samedi', court: 'sam', midi: null, soir: null },
  { jour: 'Dimanche', court: 'dim', midi: null, soir: null },
];
export const horairesLigne = 'Du lundi au vendredi, 11 h 45 – 14 h et 17 h 45 – 20 h';

// Le plat en 4 étapes. Prix = plat complet (plus de 600 g).
export const boulettes = [
  { nom: 'Bœuf-veau-porc (B.V.P.)', prix: '12,60 €' },
  { nom: 'Poulet', prix: '12,60 €' },
  { nom: 'Végétarienne (V.G.)', prix: '13,60 €', vg: true },
  { nom: 'Agneau', prix: '15,60 €' },
  { nom: 'Poisson', prix: '16,60 €' },
  { nom: 'Scampis', prix: '16,60 €' },
];
export const boulettesSuggestion = { nom: 'Marcassin', prix: '16,60 €', note: 'suggestion du moment' };
export const sauces = ['Duo de tomates fraîches & séchées', 'Liégeoise', 'Vin blanc (& crustacés)', 'AEKI (soja & crème)'];
export const sauceSuggestion = 'Grand Veneur';
export const feculents = ['Dés de pommes de terre', 'Riz', 'Pâtes', 'Semoule'];
export const legumes = ['Courgettes', 'Carottes jaunes', 'Haricots fins', 'Champignons blonds'];
export const supplement = { nom: 'La Ciboulette', prix: '3,20 €' };

export const bols = [
  { nom: 'Sun Bowl', prix: '12,60 €', photo: '10-sun-bowl', alt: 'Bol de salade colorée et de boulettes claires' },
  { nom: 'Italian Bowl', prix: '12,60 €', photo: '08-italian-bowl', alt: 'Bol de pâtes, courgettes et boulettes en sauce tomate' },
  { nom: 'Manneken Bowl', prix: '12,60 €', photo: '04-manneken-bowl', alt: 'Bol de pommes de terre et boulettes en sauce brune' },
  { nom: 'VG Bowl', prix: '13,60 €', photo: '05-vg-bowl', alt: 'Bol de boulettes végétariennes, haricots fins et riz', vg: true },
  { nom: 'Couscous Bowl', prix: '15,60 €', photo: '06-couscous-bowl', alt: 'Bol de semoule, légumes et boulettes en sauce tomate' },
  { nom: 'Fish Bowl', prix: '16,60 €', photo: '07-fish-bowl', alt: 'Bol de riz et boulettes en sauce orangée' },
  { nom: 'Sea Bowl', prix: '16,60 €', photo: '09-sea-bowl', alt: 'Bol de pâtes, courgettes et boulettes en sauce' },
];

export const desserts = [
  { nom: 'Royal aux chocolats', prix: '4,50 €' },
  { nom: 'Boules de neige', prix: '3,90 €', photo: '31-dessert-boules-de-neige' },
  { nom: 'Truffe au chocolat noir', prix: '3,90 €', photo: '30-dessert-truffes' },
  { nom: 'Tiramisu au spéculoos', prix: '3,90 €', photo: '32-dessert-tiramisu-speculoos' },
  { nom: 'Cheese cake à la poire', prix: '3,90 €', photo: '33-dessert-cheesecake-poire' },
  { nom: 'Pavlova au chocolat', prix: '3,90 €' },
];

export const boissons = [
  { nom: 'Ice Tea pétillant', prix: '1,90 €' },
  { nom: 'Ice Tea pétillant zéro', prix: '1,90 €' },
  { nom: 'Ice Tea pêche', prix: '1,90 €' },
  { nom: 'Schweppes agrumes', prix: '2,20 €' },
  { nom: 'Jus de pomme', prix: '1,50 €' },
  { nom: 'Jus multi fruit', prix: '1,50 €' },
  { nom: 'Eau plate', prix: '1,20 €' },
  { nom: 'Red Bull', prix: '2,90 €' },
  { nom: 'Jupiler', prix: '2,90 €' },
  { nom: 'Coca-Cola', prix: '1,90 €' },
  { nom: 'Coca-Cola zéro', prix: '1,90 €' },
  { nom: 'Fanta orange', prix: '1,90 €' },
];

export const horsCategorie = [
  { nom: 'Potage du moment', prix: '3,90 €' },
  { nom: 'Bon cadeau', prix: null },
];

// Préparations sous vide, par 200 g, sur commande avec délai.
export const maisonSauces = [
  { nom: 'Duo de tomates fraîches & séchées', prix: '2,10 €', vg: true },
  { nom: 'Liégeoise', prix: '1,70 €' },
  { nom: 'AEKI (soja & crème)', prix: '1,50 €', vg: true },
  { nom: 'Vin blanc (& crustacés)', prix: '2,50 €' },
];
export const maisonBoulettes = [
  { nom: 'B.V.P.', prix: '4,50 €' },
  { nom: 'Poulet', prix: '4,50 €' },
  { nom: 'Végétariennes', prix: '6,00 €', vg: true },
  { nom: 'Agneau', prix: '8,50 €' },
  { nom: 'Poisson', prix: '9,50 €' },
  { nom: 'Scampis', prix: '9,50 €' },
];

export const valeurs = [
  'Viandes travaillées et hachées sur place, poissons et scampis préparés sur place.',
  'Boulettes, sauces, légumes et préparations faits maison dans notre cuisine.',
  'Produits frais, cuissons à l’huile d’olive, à la poêle ou au four.',
  'Un plat réchauffable dans son contenant d’origine.',
];

export const paiements = ['Espèces', 'Bancontact', 'Visa', 'Mastercard', 'Payconiq', 'Chèques-repas'];
export const livraison = { plateformes: ['TakeAway', 'Uber Eats'], rayon: 'environ 2,5 km' };
