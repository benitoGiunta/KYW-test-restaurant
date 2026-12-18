// Contenu de L'Eau Vive (variante awwwards). Source : data/restaurants/eau-vive-profondeville/ (donnees.json, dossier.md, photos/index.json).
// Hypothèses (aussi dans RAPPORT.md) :
//  - la carte est celle du PDF du site client (nom daté 12/11/26) : indicative, saison automne-hiver ;
//  - réservation : le client propose téléphone, e-mail et un bouton sur eau-vive.be ; l'outil exact est inconnu, aucun formulaire ici ;
//  - aucun avis, aucune note, aucun chiffre d'audience : rien n'est repris de Tripadvisor ni de Restaurant Guru ;
//  - parking : inconnu, non mentionné ; année de reprise : sources contradictoires (1992 / 1994), non mentionnée ;
//  - aucun contenu fictif : tout est tiré du dossier (champ `placeholder` absent partout).
const NB = '\u00a0';
export const eur = (n: number) => `${n}${NB}€`;

export const site = {
  nom: 'L’Eau Vive',
  baseline: 'Restaurant deux étoiles Michelin, dans un ancien moulin au bord de la rivière',
  description: 'L’Eau Vive, restaurant deux étoiles Michelin dans un ancien moulin du XVIIe siècle à Arbre (Profondeville) : cuisine française moderne, terrasse au bord de l’eau, menus et réservation.',
  typeCuisine: 'Française moderne, gastronomique',
  telephone: '+32 81 41 11 51',
  telephoneLisible: '081 41 11 51',
  telephoneHref: 'tel:+3281411151',
  email: 'resto@eau-vive.be',
  emailHref: 'mailto:resto@eau-vive.be',
  siteClient: 'https://www.eau-vive.be',
  reservationUrl: 'https://www.eau-vive.be',
  bonsCadeauxUrl: 'https://eau-vive.bonkdo.com',
  planUrl: 'https://www.google.com/maps/search/?api=1&query=50.3635246,4.8466839',
  adresse: { rue: 'Route de Floreffe', numero: '37', cp: '5170', commune: 'Profondeville', hameau: 'Arbre', pays: 'BE' },
  geo: { lat: 50.3635246, lon: 4.8466839 },
  reseaux: [
    { nom: 'Facebook', url: 'https://www.facebook.com/eau.vive.arbre/' },
    { nom: 'Instagram', url: 'https://www.instagram.com/restaurantleauvive/' },
  ],
  fermetureAnnuelle: 'Fermeture annuelle de la fin août au début septembre.',
};

export const services = {
  midi: { ouverture: '12:00', fermeture: '14:00', lisible: `12${NB}h à 14${NB}h` },
  soir: { ouverture: '19:00', fermeture: '21:00', lisible: `19${NB}h à 21${NB}h` },
};

// Du lundi au dimanche. `en` = nom schema.org.
export const horaires = [
  { jour: 'Lundi', en: 'Monday', midi: true, soir: true },
  { jour: 'Mardi', en: 'Tuesday', midi: false, soir: false },
  { jour: 'Mercredi', en: 'Wednesday', midi: false, soir: false },
  { jour: 'Jeudi', en: 'Thursday', midi: true, soir: true },
  { jour: 'Vendredi', en: 'Friday', midi: true, soir: true },
  { jour: 'Samedi', en: 'Saturday', midi: false, soir: true },
  { jour: 'Dimanche', en: 'Sunday', midi: true, soir: true },
];

export type Menu = { nom: string; prix: number; detail: string; vins?: string; placeholder?: boolean };
export const menus: Menu[] = [
  { nom: 'Lunch', prix: 100, detail: 'Trois services, le midi en semaine.' },
  { nom: 'Quatre services', prix: 150, detail: 'Accord de vins : 65 €.' },
  { nom: 'Six services', prix: 200, detail: 'Accord de vins : 85 €, ou sélection Prestige : 120 €.' },
];

export type Plat = { nom: string; description?: string; prix: number; placeholder?: boolean; photo?: string };
export type Categorie = { id: string; titre: string; plats: Plat[] };
export const carte: Categorie[] = [
  { id: 'entrees', titre: 'Entrées', plats: [
    { nom: 'Saint-Jacques poêlée', description: 'Cèpes du pays, jus de bœuf, écume de vin jaune, truffe blanche', prix: 90, photo: 'saintJacques' },
    { nom: 'Rouget de roche', description: 'Caponata, anchois, basilic et olives', prix: 85 },
    { nom: 'Foie gras poêlé', description: 'Figue au vieux vinaigre, pain d’épices, citron', prix: 75 },
    { nom: 'Homard breton', description: 'Chou-fleur, sauce corail, poivre timut', prix: 90 },
  ] },
  { id: 'plats', titre: 'Plats', plats: [
    { nom: 'Filet de turbot', description: 'Ceviche de coquillages, yuzu, sarrasin soufflé', prix: 85 },
    { nom: 'Langoustine grillée au feu de bois', description: 'Gingembre, citron, pignons de pin', prix: 85 },
    // Le PDF du client mélange les colonnes pour ce bloc : lecture à confirmer (RAPPORT.md).
    { nom: 'Filet pur Black Angus', description: 'Tartare, pomme soufflée, caviar Osciètre impérial ; ou grillé, frites, béarnaise ; ou la joue confite', prix: 90 },
    { nom: 'Filet de lièvre', description: 'Céleris, coing, lièvre à la royale', prix: 90 },
    { nom: 'Selle de chevreuil', description: 'Potimarron grillé, sauce poivrade, sparassis, airelles', prix: 90 },
  ] },
  { id: 'fromages', titre: 'Fromages', plats: [
    { nom: 'Chariot de fromages', description: 'Choix de fromages de nos artisans et producteurs', prix: 30 },
  ] },
  { id: 'desserts', titre: 'Desserts', plats: [
    { nom: 'Soufflé noisettes', description: 'Glace praliné, insert chocolat lacté', prix: 30 },
    { nom: 'Chocolat automnal', description: 'Glace chocolat, gelée de citron, biscuit cèpes', prix: 30 },
    { nom: 'Pomme Golden', description: 'Praliné, crumble pistaches, glace vanille Bourbon', prix: 30 },
    { nom: 'La crêpe normande', prix: 30 },
    { nom: 'La véritable dame blanche', prix: 30 },
  ] },
];
export const carteNote = 'Carte indicative de l’automne et de l’hiver, d’après la carte publiée par la maison ; elle évolue selon l’inspiration du chef.';

export const equipe = [
  { nom: 'Pierre Résimont', role: 'Chef' },
  { nom: 'Anne Résimont', role: 'Cheffe de salle' },
];

export const histoire = {
  moulin: 'La maison occupe un ancien moulin du XVIIe siècle. La rivière passe devant la terrasse et fait, dans le jardin, une petite chute d’eau.',
  couple: 'Anne et Pierre Résimont tiennent la maison depuis plus de trente-cinq ans : lui aux fourneaux, elle en salle.',
  citation: { texte: 'Je n’ai jamais couru après les étoiles.', source: 'Pierre Résimont, L’Avenir, 22 novembre 2021' },
};

export const pratique = {
  acces: [
    'Gares : Lustin, Namur et Dinant.',
    'Aéroports : Charleroi et Bruxelles-Sud.',
  ],
  salon: 'Le salon se privatise jusqu’à douze personnes, pour un anniversaire ou une fête de famille.',
  tableHotes: 'La table d’hôtes, au cœur de la cuisine, reçoit huit convives au plus.',
  nuit: 'La maison d’hôtes Medissey et le gîte Le Cube permettent de prolonger la soirée par une nuit sur place.',
  terrasse: 'Terrasse sous voile au bord de la rivière.',
};

export const colophon = { photos: 'Photos : L’Eau Vive.' };
