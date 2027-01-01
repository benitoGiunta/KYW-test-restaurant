// Faits tirés de data/restaurants/oh-happy-food/donnees.json (seule source). Rien d'autre n'est affirmé.
export const nom = 'Oh Happy Food';
export const tel = '+32 498 57 73 21';
export const telHref = 'tel:+32498577321';
export const email = 'gwen.evrard@gmail.com';
export const adresse = { rue: 'Chemin de la Sablonnière', numero: '8', cp: '5100', commune: 'Wépion (Namur)', ville: 'Wépion' };
export const adresseLigne = `${adresse.rue} ${adresse.numero}, ${adresse.cp} ${adresse.ville}`;
export const itineraire = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${adresse.rue} ${adresse.numero}, ${adresse.cp} Wépion, Belgique`);
export const reservation = 'https://oh-happy-food.odoo.com/contactus';
export const partenaire = { nom: 'Les Epicurieux', url: 'https://www.facebook.com/lesepicurieux.be/' };
export const gwen = { nom: 'Gwen', complet: 'Gwenaëlle Evrard', role: 'fondatrice, animatrice culinaire, traiteur' };
export const cuisine = 'Cuisine santé de saison : index glycémique bas, sans gluten, sans lactose, options végétariennes et vegan';

// Horaires : inconnus (activité sur réservation). Une phrase, jamais un tableau (R14, R15).
export const horairesPhrase = 'Sur réservation : chaque date se fixe avec Gwen.';
export const enfantsPhrase = 'Ateliers enfants extrascolaires les mardis après l\'école, avec l\'asbl Les Epicurieux.';

// Valeurs (donnees.json « valeurs »), en ingrédients de la fiche.
export const valeurs = [
  { titre: 'De saison', texte: '' },
  { titre: 'Anti-gaspillage', texte: '' },
  { titre: 'Local et raisonné', texte: 'Une production locale et raisonnée.' },
  { titre: 'Sans gluten, sans lactose de vache', texte: 'Et sans sucre raffiné, majoritairement.' },
  { titre: 'Index glycémique bas', texte: '' },
];

// Formules chiffrées (donnees.json « menus »).
export const formules = [
  {
    id: 'parent-enfant', nom: 'Atelier parent-enfant(s)', prix: '65 €', prixDetail: 'pour un parent et un enfant',
    extra: '25 € par enfant supplémentaire', texte: 'Cuisine en petit groupe, avec animation.',
    compris: ['L\'animation', 'Les ingrédients', 'Les boissons'], photo: '15',
  },
  {
    id: 'teambuilding', nom: 'Teambuilding culinaire', prix: '75 € HTVA', prixDetail: 'par personne, à partir de',
    extra: 'Dès 8 personnes', texte: 'Un atelier cuisine en équipe, sur place ou chez le client.',
    compris: ['Cuisiner en équipe', 'Sur place ou chez vous', 'Dès 8 personnes'], photo: '16',
  },
];

// Spécialités (donnees.json « specialites »), dans l'ordre de la fiche d'accueil.
export const specialites = [
  { id: 'ateliers', nom: 'Ateliers culinaires à thème', texte: 'Collations saines, zéro déchet, petit déjeuner équilibré ou menu 3 services avec vins.', photo: '02', alt: 'Fouets, verres et couverts sur une table d\'atelier' },
  { id: 'teambuilding', nom: 'Teambuilding culinaire', texte: 'Cuisiner en équipe, dès 8 personnes.', prix: 'dès 75 € HTVA par personne', photo: '14', alt: 'Salade composée sur une table dressée' },
  { id: 'enfants', nom: 'Stages et cours pour enfants', texte: 'De 6 à 12 ans, et des ateliers parent-enfant(s).', prix: '65 € le duo parent-enfant', photo: '25', alt: 'Toasts découpés en forme d\'animaux sur une assiette fleurie' },
  { id: 'traiteur', nom: 'Service traiteur', texte: 'Formules famille et lunchs d\'entreprise.', photo: '06', alt: 'Rouleaux de printemps sur une ardoise' },
  { id: 'recettes', nom: 'Partage de recettes', texte: 'Un e-book et des fiches recettes.', photo: '12', alt: 'Croissants apéritifs à côté d\'une fiche recette dessinée' },
];

export const themes = ['Collations saines', 'Zéro déchet', 'Petit déjeuner équilibré', 'Menu 3 services avec vins'];

// Plaque du goûter : étiquettes = champ « sujet » de photos/index.json.
export const plaque = [
  { photo: '13', etiquette: 'Cake pops au chocolat' },
  { photo: '28', etiquette: 'Biscuits complets en cœur' },
  { photo: '04', etiquette: 'Samoussas dorés' },
  { photo: '24', etiquette: 'Tartines en étoile, banane' },
  { photo: '05', etiquette: 'Verrines de soupe au lait de coco' },
  { photo: '11', etiquette: 'Mini-muffins aux pépites' },
];

export const pages = [
  { href: '', label: 'Accueil', id: 'accueil' },
  { href: 'ateliers/', label: 'Ateliers et tarifs', id: 'ateliers' },
  { href: 'gwen/', label: 'Gwen', id: 'gwen' },
  { href: 'infos/', label: 'Infos et réservation', id: 'infos' },
];
