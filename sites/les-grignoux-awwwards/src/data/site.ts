// Contenu de la Brasserie Sauvenière (Les Grignoux), Liège. Source : data/restaurants/les-grignoux/ (donnees.json, dossier.md).
// HYPOTHÈSES (décidées sans question) :
//  1. L'entité « Les Grignoux » est une ASBL de cinémas ; le site maquette porte sa brasserie la plus complète, la Brasserie Sauvenière (Liège).
//  2. Pas de réservation en ligne ni par outil : le site client n'en propose pas (dossier). La page /reservation/ dit donc « venir », avec tel: et mailto:.
//  3. Horaires : annoncés « du 1er avril au 31 décembre » par le site client ; on ne montre rien hors de cette période.
//  4. Aucune histoire, aucune équipe, aucun chef, aucune année : ne sont pas inventés. La page /a-propos/ ne s'appuie que sur le dossier.
//  5. Aucune photo de plat : la carte se compose en typographie. Photos du client : salle de la Brasserie (01) et Caféo, Namur (02, légendé comme tel).
//  6. Aucun avis ni note affichés (le site client n'en affiche pas ; notes de tiers non reprises).
export const site = {
  nom: 'Brasserie Sauvenière',
  marque: 'Les Grignoux',
  nomCourt: 'Sauvenière',
  description: 'Brasserie du cinéma Sauvenière à Liège : plats faits maison, produits bio ou régionaux, boulets à la liégeoise et La Grignoux dorée. Service au comptoir.',
  typeCuisine: 'Brasserie belge, plats faits maison, bio et régionaux, suggestions végétariennes',
  adresse: { rue: 'Place Xavier Neujean', numero: '12', cp: '4000', commune: 'Liège', pays: 'BE' },
  telephone: '+32 4 222 27 78',
  telephoneHref: 'tel:+3242222778',
  telephoneLisible: '+32\u00a04\u00a0222\u00a027\u00a078',
  email: 'contact@grignoux.be',
  emailHref: 'mailto:contact@grignoux.be',
  siteClient: 'https://www.grignoux.be/fr/brasserie-sauveniere',
  facebook: 'https://www.facebook.com/Grignoux/',
  planUrl: 'https://www.openstreetmap.org/search?query=Place%20Xavier%20Neujean%2012%2C%204000%20Li%C3%A8ge',
  credit: 'Photos : Les Grignoux',
} as const;

export const reseaux = [{ nom: 'Facebook', url: site.facebook }] as const;

// Horaires du site client : bar et restauration (cuisine) par jour.
export const jours = [
  { jour: 'Lundi', bar: '11\u00a0h à 23\u00a0h', cuisine: '12\u00a0h à 21\u00a0h', schema: 'Monday', debut: '11:00', fin: '23:00' },
  { jour: 'Mardi', bar: '11\u00a0h à 23\u00a0h', cuisine: '12\u00a0h à 21\u00a0h', schema: 'Tuesday', debut: '11:00', fin: '23:00' },
  { jour: 'Mercredi', bar: '11\u00a0h à 23\u00a0h', cuisine: '12\u00a0h à 21\u00a0h', schema: 'Wednesday', debut: '11:00', fin: '23:00' },
  { jour: 'Jeudi', bar: '11\u00a0h à minuit', cuisine: '12\u00a0h à 21\u00a0h', schema: 'Thursday', debut: '11:00', fin: '23:59' },
  { jour: 'Vendredi', bar: '11\u00a0h à minuit', cuisine: '12\u00a0h à 22\u00a0h', schema: 'Friday', debut: '11:00', fin: '23:59' },
  { jour: 'Samedi', bar: '12\u00a0h à minuit', cuisine: '12\u00a0h à 22\u00a0h', schema: 'Saturday', debut: '12:00', fin: '23:59' },
  { jour: 'Dimanche', bar: '12\u00a0h à 23\u00a0h', cuisine: '12\u00a0h à 21\u00a0h', schema: 'Sunday', debut: '12:00', fin: '23:00' },
] as const;
export const horairesNoteCourte = 'Horaires annoncés du 1er avril au 31 décembre.';
export const horairesNote = 'Horaires annoncés du 1er avril au 31 décembre. Dernier verre une demi-heure avant la fermeture. Jours fériés : bar de 12\u00a0h à 23\u00a0h, cuisine de 12\u00a0h à 21\u00a0h.';

// Formules réelles (donnees.json > menus).
export const formules = [
  { id: 'suggestion', nom: 'La suggestion du chef', detail: 'Plat du jour, plat végétarien ou soupe du jour, avec un soft ou un café.', quand: 'Du lundi au vendredi, de 12\u00a0h à 14\u00a0h', prix: 15 },
  { id: 'cinemiam', nom: 'CinéMiam', detail: 'Un repas à la Brasserie, un café offert et un film au Sauvenière. Film au choix le jour même, selon les places.', quand: 'Repas, café, film', prix: 30 },
] as const;

// Plats mis en avant à l'accueil (tous présents dans carte.ts, prix recopiés par nom à l'affichage).
export const extrait = ['1 boulet à la liégeoise', '1 boulet végétarien', 'Crostinis de chèvre chaud', 'Quiche du jour', 'La Grignoux dorée 5,2\u00a0% (25\u00a0cl)', 'Portion de gâteau + café'] as const;

export const valeurs = [
  { titre: 'Faits maison', texte: 'Tous les plats de la carte sont faits maison.' },
  { titre: 'Bio ou régional', texte: 'La carte fait la part belle aux produits bio ou régionaux.' },
  { titre: 'Végétarien', texte: 'Des suggestions végétariennes tous les jours, dont un boulet végétarien.' },
  { titre: 'La Grignoux dorée', texte: 'Une bière bio et locale à 5,2\u00a0%, brassée pour Les Grignoux, tirée au fût.' },
] as const;

export const groupe = [
  { nom: 'Café Le Parc', lieu: 'Rue Paul-Joseph Carpay 39, 4020 Liège (Droixhe)' },
  { nom: 'Caféo', lieu: 'Rue des Carmes 49, 5000 Namur' },
  { nom: 'Ciné P’tit Dej', lieu: 'Petit-déjeuner buffet à 9\u00a0h puis séance à 11\u00a0h, le dimanche, à Liège et à Namur' },
] as const;
