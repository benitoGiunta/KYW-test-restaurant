export const resto = {
  nom: "L’Atelier Terroirs",
  adresse: { rue: 'Rue des Hayettes 3', ville: '5150 Floreffe' },
  tel: '+32 81 840 625',
  telHref: 'tel:+3281840625',
  email: 'info@atelierterroirs.be',
  facebook: 'https://www.facebook.com/profile.php?id=61586873099791',
  instagram: 'https://www.instagram.com/atelierterroirs',
  reservationEnLigne: 'https://www.atelierterroirs.be/reservation',
  fetes: 'https://fetes.atelierterroirs.be',
  carteCadeau: 'https://www.atelierterroirs.be/shop/carte-cadeau-23',
  geo: { lat: 50.4226, lon: 4.7538 },
};
export const horaires = [
  { jour: 'Lundi', h: '10 h 00 à 16 h 00', service: 'Midi' },
  { jour: 'Mardi', h: '10 h 00 à 16 h 00', service: 'Midi' },
  { jour: 'Mercredi', h: '10 h 00 à 16 h 00', service: 'Midi' },
  { jour: 'Jeudi', h: '10 h 00 à 23 h 00', service: 'Midi et soir' },
  { jour: 'Vendredi', h: '10 h 00 à 23 h 00', service: 'Midi et soir' },
  { jour: 'Samedi', h: '18 h 00 à 23 h 00', service: 'Soir' },
  { jour: 'Dimanche', h: null, service: 'Fermé' },
];
export const formule = { du: '07/12', au: '20/12/2026', deux: '24 €', trois: '29 €' };
export const salles = [
  { nom: 'Sel&Poivre', pers: '40 à 45 personnes', demi: '350 €', jour: '500 €' },
  { nom: 'Sel', pers: '20 à 25 personnes', demi: '180 €', jour: '300 €' },
  { nom: 'Poivre', pers: '20 à 25 personnes', demi: '180 €', jour: '300 €', verifier: true },
];
export const equipements = ['Télévision et câble HDMI', 'Wifi', 'Tables et chaises', 'Tableau blanc', 'Bornes de recharge', 'Repas lunch, petit déjeuner et autres extras sur demande'];
export const vignerons = [
  { nom: 'La Bastide Saint-Dominique', lieu: 'Vallée du Rhône', texte: 'Domaine familial en viticulture biologique : depuis plus de 40 ans, la famille Bonnet élabore des cuvées authentiques.' },
  { nom: 'Meyer Jean-Luc & Bruno', lieu: 'Alsace', texte: 'Un savoir-faire familial en agriculture biologique depuis plusieurs générations : vins et crémants respectueux du terroir.' },
  { nom: 'Château La Prise', lieu: 'Donnezac, Bordelais', texte: 'Domaine familial : depuis 1982, la famille Chassin élabore des vins dans le respect de la tradition, du terroir et de l’environnement.' },
  { nom: 'Domaine Passot', lieu: 'Chiroubles, Beaujolais', texte: 'Domaine familial certifié Haute Valeur Environnementale : des vins authentiques, élaborés depuis plusieurs générations.' },
];
export const photo = {
  bar: { f: '01-bar-salle', w: 1200, h: 630, alt: 'Comptoir du bar et salle, carrelage vert, tireuses et suspensions' },
  terrasse: { f: '02-terrasse', w: 1600, h: 900, alt: 'Terrasse, table dressée sous le parasol' },
  table: { f: '03-table-dressee', w: 1131, h: 1600, alt: 'Table dressée sur banquette rose, assiette et verres' },
  planche: { f: '04-planche-aperitive', w: 1086, h: 1448, alt: 'Planche en bois avec feuilletés, salade, jus d’orange et bière' },
  cocktail: { f: '05-cocktail', w: 1089, h: 1444, alt: 'Cocktail à la tranche d’orange séchée sur une table en chêne' },
  cafe: { f: '06-cafe', w: 399, h: 501, alt: 'Expresso vu du dessus sur une soucoupe blanche' },
  salleU: { f: '07-salle-reunion-u', w: 1204, h: 1600, alt: 'Salle de réunion, tables en U et écran' },
  salleTheatre: { f: '08-salle-reunion-theatre', w: 1204, h: 1600, alt: 'Salle de réunion, chaises en rangées' },
  salleGrande: { f: '09-salle-reunion-grande', w: 1205, h: 1600, alt: 'Grande salle de réunion, tables en U et chaises noires' },
  barquettes: { f: '10-plats-emporter-barquettes', w: 1200, h: 1600, alt: 'Barquettes de plats à emporter' },
  detail: { f: '11-plats-emporter-detail', w: 1200, h: 1600, alt: 'Barquette de plat à emporter avec l’étiquette de l’Atelier' },
  frigo: { f: '12-plats-emporter-frigo', w: 1200, h: 1600, alt: 'Réfrigérateur de plats à emporter et de boissons' },
  alsace: { f: '13-vin-alsace', w: 556, h: 554, alt: 'Caisse de bouteilles de riesling d’Alsace', credit: 'image du domaine, à confirmer' },
  bordeaux: { f: '14-vin-bordeaux', w: 1024, h: 680, alt: 'Bouteilles du Château La Prise et un verre', credit: 'image du domaine, à confirmer' },
  passot: { f: '15-vins-passot', w: 1358, h: 712, alt: 'Gamme de bouteilles du Domaine Passot', credit: 'image du domaine, à confirmer' },
  logo: { f: '16-logo', w: 900, h: 521, alt: 'L’Atelier Terroirs, logo avec la mascotte moulin à poivre' },
  chef: { f: '17-mascotte-chef', w: 596, h: 843, alt: '' },
  vin: { f: '18-mascotte-vin', w: 596, h: 843, alt: '' },
  cafeM: { f: '19-mascotte-cafe', w: 596, h: 843, alt: '' },
  noel: { f: '20-mascotte-noel', w: 900, h: 900, alt: '' },
};
export const nav = [
  ['La carte', 'carte'], ['Événements', 'evenements'], ['Salles', 'salles'], ['Plats à emporter', 'plats-a-emporter'], ['Vignerons', 'partenaires-vignerons'], ['Contact', 'contact'],
] as const;
