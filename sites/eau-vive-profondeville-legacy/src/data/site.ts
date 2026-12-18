// Données : data/restaurants/eau-vive-profondeville/ (dossier.md, donnees.json, site-actuel/). Rien d'inventé ;
// `placeholder: true` marque ce qui est illustratif ou à établir.
const nb = '\u00a0';
export const resto = {
  nom: 'L’Eau Vive',
  tel: '+32 81 41 11 51',
  telHref: 'tel:+3281411151',
  email: 'resto@eau-vive.be',
  adresse: { rue: 'Route de Floreffe 37', ville: '5170 Profondeville', precision: 'Arbre, sur la commune de Profondeville' },
  geo: { lat: 50.3635246, lon: 4.8466839 },
  maps: 'https://www.google.com/maps?q=50.3635246,4.8466839',
  facebook: 'https://www.facebook.com/eau.vive.arbre/',
  instagram: 'https://www.instagram.com/restaurantleauvive/',
  bons: 'https://eau-vive.bonkdo.com',
  siteOrigine: 'https://www.eau-vive.be',
  fermeture: 'Fermeture annuelle de fin août à début septembre.',
  acces: 'Gares de Lustin, Namur et Dinant ; aéroports de Charleroi et Bruxelles-Sud.',
};
const midiSoir = `12 h 00 à 14 h 00${nb}; 19 h 00 à 21 h 00`;
export const horaires: { jour: string; ouvert: boolean; heures: string; idx: number }[] = [
  { jour: 'Lundi', ouvert: true, heures: midiSoir, idx: 1 },
  { jour: 'Mardi', ouvert: false, heures: 'Fermé', idx: 2 },
  { jour: 'Mercredi', ouvert: false, heures: 'Fermé', idx: 3 },
  { jour: 'Jeudi', ouvert: true, heures: midiSoir, idx: 4 },
  { jour: 'Vendredi', ouvert: true, heures: midiSoir, idx: 5 },
  { jour: 'Samedi', ouvert: true, heures: `19 h 00 à 21 h 00${nb}; fermé le midi`, idx: 6 },
  { jour: 'Dimanche', ouvert: true, heures: midiSoir, idx: 0 },
];
export const menus = [
  { nom: 'Lunch', prix: `100${nb}€`, note: '3 services, le midi en semaine', vins: null as string | null },
  { nom: 'Quatre services', prix: `150${nb}€`, note: 'Le menu évolue selon le chef.', vins: `Sélection de vins${nb}: 65${nb}€` },
  { nom: 'Six services', prix: `200${nb}€`, note: 'Le menu évolue selon le chef.', vins: `Sélection de vins${nb}: 85${nb}€ ; Prestige${nb}: 120${nb}€` },
];
const e = (n: string, d: string | null, p: string, verifier = false) => ({ nom: n, desc: d, prix: `${p}${nb}€`, verifier });
export const carte = [
  { cat: 'Entrées', plats: [
    e('Saint-Jacques poêlée', 'Cèpes du pays, jus de bœuf, écume de vin jaune, truffe blanche', '90'),
    e('Rouget de roche', 'Caponata, anchois, basilic et olives', '85'),
    e('Foie gras poêlé', 'Figue au vieux vinaigre, pain d’épices, citron', '75'),
    e('Homard breton', 'Chou-fleur, sauce corail, poivre timut', '90') ] },
  { cat: 'Plats', plats: [
    e('Filet de turbot', 'Ceviche de coquillages, yuzu, sarrasin soufflé', '85'),
    e('Langoustine grillée au feu de bois', 'Gingembre, citron, pignons de pin', '85'),
    e('Filet pur Black Angus', 'Tartare, pomme soufflée, caviar Osciètre impérial ; grillé, frites, béarnaise ; la joue confite', '90', true),
    e('Filet de lièvre', 'Céleris, coing, lièvre à la royale', '90'),
    e('Selle de chevreuil', 'Potimarron grillé, sauce poivrade, sparassis, airelles', '90') ] },
  { cat: 'Fromages', plats: [ e('Chariot de fromages', 'Choix de fromages de nos artisans et producteurs', '30') ] },
  { cat: 'Desserts', plats: [
    e('Soufflé noisettes', 'Glace praliné, insert chocolat lacté', '30'),
    e('Chocolat automnal', 'Glace chocolat, gelée de citron, biscuit cèpes', '30'),
    e('Pomme Golden', 'Praliné, crumble pistaches, glace vanille Bourbon', '30'),
    e('La crêpe normande', null, '30'),
    e('La véritable dame blanche', null, '30') ] },
];
export const comptoir = {
  adresse: 'Place des Jardins de Baseille, Erpent',
  horaires: [ { quand: 'Mardi au samedi, midi', h: '12 h 00 à 15 h 00' }, { quand: 'Jeudi au samedi, soir', h: '19 h 00 à 22 h 00' } ],
  gerante: 'Anouck',
};
const P = (nom: string, alt: string, w: number, h: number) => ({ nom, alt, w, h });
export const photos = {
  aerienne: P('aerienne-terrasse', 'Vue aérienne de la bâtisse, de la terrasse sous voile et de la rivière', 1620, 1080),
  facade: P('facade-moulin', 'Façade de la maison de l’Eau Vive, bâtisse blanche en pierre au bord de la route', 1920, 1080),
  batisse: P('batisse-riviere', 'Bâtisse en pierre au bord de la rivière avec terrasse en bois', 1620, 1080),
  cascade: P('cascade', 'Petite chute d’eau de la rivière dans le jardin', 1620, 1080),
  terrasse: P('terrasse-voile', 'Terrasse dallée sous voile tendue, tables dressées, verdure', 1620, 1080),
  veranda: P('salle-veranda-2', 'Salle sous véranda, plafond sombre et suspensions lumineuses', 1620, 1080),
  banquette: P('salle-banquette', 'Salle avec banquette arrondie et grandes photographies murales', 1620, 1080),
  cavevitree: P('salle-cave-vitree', 'Salle avec cave à vin vitrée et comptoir', 1620, 1080),
  cavemurale: P('salle-cave-murale', 'Salle sombre avec mur de bouteilles et tables longues', 1620, 1080),
  salon: P('salon-verre', 'Salon avec carafes en verre et tables dressées', 1620, 1080),
  table: P('table-dressee', 'Table dressée avec lampe cuivrée, verres et couverts, lumière rose', 1620, 1080),
  soir: P('banquette-soir', 'Salle en soirée, banquette et tables nappées, suspensions', 1620, 1080),
  lampe: P('table-lampe', 'Table dressée avec lampe et couverts', 720, 1080),
  hotes: P('table-hotes', 'Table près de la cuisine, l’équipe en arrière-plan', 720, 1080),
  cuisinier: P('cuisinier-dressage', 'Cuisinier dressant une assiette au passe', 1620, 1080),
  equipeNB: P('equipe-noir-blanc', 'Équipe en salle, portrait de groupe noir et blanc', 1620, 1080),
  equipe: P('equipe-jardin', 'Équipe au complet dans le jardin, bras levés', 1920, 1073),
  jacques: P('saint-jacques', 'Noix de Saint-Jacques, tuile dentelle et copeaux de truffe', 1620, 1080),
  dressage: P('dressage-main', 'Dressage d’une assiette, vue du dessus, sur fond noir', 931, 1080),
  plat: P('plat-vue-dessus', 'Plat de cinq pièces aux herbes, vue du dessus sur fond sombre', 931, 1080),
  fleurs: P('dessert-fleurs', 'Dessert aux pétales de fleurs, crème versée', 1291, 1080),
  chocolat: P('dessert-chocolat', 'Dessert chocolat et fruits rouges sur assiette blanche', 720, 1080),
  viande: P('viande-fond-blanc', 'Pièce de viande en assiette sur fond blanc, vue du dessus', 810, 1080),
  bar: P('bar-bouteilles', 'Bar et étagères de bouteilles, lumière chaude', 1620, 1080),
  comptoir: P('comptoir-tabourets', 'Long comptoir noir avec tabourets rouges et cuisine ouverte', 1620, 1080),
  convives: P('comptoir-convives', 'Convives au comptoir, bouteilles en arrière-plan', 1620, 1080),
  burger: P('comptoir-burger', 'Burgers et frites au passe', 1620, 1080),
};
export const credit = 'Photographies : site eau-vive.be (client). Crédit des photographes de plats à confirmer.';
export const nav = [
  { href: 'la-carte/', label: 'La carte' },
  { href: 'le-comptoir/', label: 'Le Comptoir' },
  { href: 'galerie/', label: 'Galerie' },
  { href: 'contact/', label: 'Contact' },
];
