// Contenu du D'Arville (Wierde, Namur). Source : data/restaurants/le-darville/{donnees.json,dossier.md}, relevé du 18/12/2026.
// HYPOTHESES : heures de service inconnues (aucune heure affichée, pas d'openingHoursSpecification) ; aucun avis, aucune
// note, aucune distinction affichés (non confirmés) ; Instagram inconnu ; nom de famille d'Estelle inconnu ;
// Julien Bouillé marqué « à confirmer » (source secondaire). Rien n'est marqué `placeholder` : tout vient du dossier.
export const site = {
  nom: "Le D’Arville",
  baseline: 'Restaurant gastronomique',
  typeCuisine: 'Cuisine moderne, inventive',
  description: "Restaurant gastronomique dans une ferme en brique du 19e siècle à Wierde, près de Namur : cuisine de saison du chef Olivier Bourguignon, terrasse sur le jardin.",
  adresse: { rue: "Rue d’Arville", numero: '94', cp: '5100', commune: 'Wierde (Namur)', pays: 'BE' },
  geo: { lat: 50.4124263, lon: 4.9586829 },
  telephone: '+32 81 46 23 65',
  telephoneLisible: '081 46 23 65',
  telephoneHref: 'tel:+3281462365',
  email: 'info@ledarville.be',
  reservationUrl: 'https://www.ledarville.be/reservation/',
  siteClient: 'https://www.ledarville.be',
  planUrl: 'https://www.openstreetmap.org/?mlat=50.4124263&mlon=4.9586829#map=17/50.4124263/4.9586829',
  reseaux: [
    { nom: 'Facebook', url: 'https://www.facebook.com/ledarville/' },
    { nom: 'Facebook, la Villa Barabas', url: 'https://www.facebook.com/LaSuiteDuDArville/' },
  ],
  credit: 'Photos : Le D’Arville',
} as const;

export const jours = [
  { nom: 'Lundi', service: null },
  { nom: 'Mardi', service: null },
  { nom: 'Mercredi', service: null },
  { nom: 'Jeudi', service: 'Soir' },
  { nom: 'Vendredi', service: 'Midi et soir' },
  { nom: 'Samedi', service: 'Midi et soir' },
  { nom: 'Dimanche', service: 'Midi' },
] as const;

export const conges2027 = [
  'du 1er au 6 janvier',
  'du 26 avril au 5 mai',
  'du 16 août au 1er septembre',
  'du 20 au 31 décembre',
] as const;

export type Plat = { nom: string; description: string; prix: number | null; prixNote?: string; placeholder?: boolean };
export const carte: { titre: string; slug: string; plats: Plat[] }[] = [
  { titre: 'Les entrées', slug: 'entrees', plats: [
    { nom: 'Noix de Saint-Jacques rôties', description: 'feuilleté, duxelles de champignons, émulsion de cèpes', prix: 30 },
    { nom: 'Quenelles de brochet', description: 'crabe royal, sauce Nantua', prix: 30 },
    { nom: 'Carpaccio de biche', description: 'texture de foie gras de canard, vinaigrette au jus de plume', prix: 30 },
    { nom: 'Noix de ris de veau croustillantes', description: 'wok de légumes, jus corsé au saté de Chine', prix: 30 },
    { nom: 'Escalope de foie gras de canard rôtie', description: 'cerise Amarena, pain d’épices, jus corsé', prix: 30 },
  ] },
  { titre: 'Les plats', slug: 'plats', plats: [
    { nom: 'Le homard en direct de notre vivier', description: 'servi en deux assiettes', prix: 70 },
    { nom: 'Maigre cuit sur la peau', description: 'blanc de poireau, sauce crème à la truffe, mousseline de pommes de terre au mascarpone', prix: 40 },
    { nom: 'Sole meunière', description: 'servie en filets, pommes de terre tournées, beurre citron et herbes fraîches', prix: 55 },
    { nom: 'Filet de bœuf au poivre concassé', description: 'crème à l’armagnac, frites, salade gourmande', prix: 40 },
    { nom: 'Le lièvre en deux préparations', description: 'filet, purée de marrons, airelles, gratin de céleri rave ; cuisses à la royal, sauce arlequin', prix: 40 },
  ] },
  { titre: 'Fromages et desserts', slug: 'desserts', plats: [
    { nom: 'Le chariot de fromages affinés', description: 'fromages de nos régions, de France et d’ailleurs, accord mets-vins, salade et petit pain', prix: 22, prixNote: '17 € en remplacement du dessert' },
    { nom: 'Moelleux au chocolat des Caraïbes', description: 'autour de l’ananas et du fruit de la passion', prix: null },
    { nom: 'La dame blanche', description: 'tournée à la minute et chocolat croquant', prix: null },
    { nom: 'Trompe l’œil « By Noa »', description: 'le citron, glace au chocolat blanc Yvoir', prix: null },
    { nom: 'Notre île flottante', description: 'glace au lait d’amande', prix: null },
  ] },
];

export const menus = [
  { nom: 'Tendance de saison', prix: 73, texte: 'Mises en bouche, entrée au choix, plat au choix, dessert.', accord: 'Accord mets, vins et café : 40 € par personne.', note: 'Menu d’actualité jusqu’au 20 décembre 2026.' },
  { nom: 'Balade', prix: 90, texte: 'Mises en bouche, carpaccio de biche, Saint-Jacques, ris de veau, lièvre, dessert.', accord: 'Accord mets, vins et café : 50 € par personne.', note: null },
  { nom: 'Bon Plan', prix: 45, texte: 'Jeudi soir, vendredi midi et samedi midi. En décembre 2026 : « Le bon plan de fêtes », quatre services (mises en bouche, homard, filet pur de marcassin, Paris-Brest).', accord: null, note: 'Prix de décembre 2026.' },
  { nom: 'Menu enfant', prix: 28, texte: 'Entrée, plat et dessert.', accord: null, note: null },
] as const;

export const equipe = [
  { nom: 'Olivier Bourguignon', role: 'Chef', note: null },
  { nom: 'Estelle', role: 'Co-propriétaire, accueil', note: null },
  { nom: 'Julien Bouillé', role: 'Chef pâtissier', note: 'À confirmer, source secondaire' },
] as const;

export const histoire = [
  'Estelle et Olivier ont transformé une ferme en brique du 19e siècle en restaurant.',
  'La Villa Barabas, « la suite du D’Arville », est née plus tard, à 200 mètres : chambres, piscine, séminaires.',
  'Ils ont ensuite acquis la prairie qui sépare les deux, plus de cinq hectares, et créé le gîte équestre « les filles d’à côté ».',
] as const;

export const villa = {
  adresse: 'Rue de Barabas 81',
  petitDej: 18,
  roomService: 'jusqu’à 23 h',
  prestations: ['Suites à thèmes', 'Piscine chauffée', 'Séminaires', 'Cours de cuisine'],
} as const;

export const prix = (n: number) => `${n}\u00a0€`;
