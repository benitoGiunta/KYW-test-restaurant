// Contenu de la Brasserie François (variante awwwards « La coupe »).
// Sources : data/restaurants/brasserie-francois/{donnees.json,dossier.md}. Rien n'est inventé ci-dessous sauf mention `placeholder: true`.
// Hypothèses (voir RAPPORT.md) :
//  - l'ordre vertical Étage / Salle / Terrasse de « la coupe » est une convention de composition, pas un relevé d'altitudes ;
//  - aucune équipe, aucun fondateur, aucune année d'ouverture : inconnus, donc absents (rien n'est affiché) ;
//  - e-mail info@ : issu de restaurants.json, « à vérifier » ;
//  - aucun avis ni note affiché (non vérifiés).
const NB = ' ';

export const site = {
  nom: 'Brasserie François',
  baseline: 'L’âme et le décor d’une brasserie parisienne au centre de Namur',
  description: 'Brasserie de tradition Place Saint-Aubain à Namur : décor parisien, moules, huîtres, gibiers de saison, brunch du dimanche, salle classée à l’étage.',
  typeCuisine: 'Brasserie française et belge',
  adresse: { rue: 'Place Saint-Aubain', numero: '3', cp: '5000', commune: 'Namur', pays: 'BE' },
  telephone: '+32 81 22 11 23',
  telephoneAffiche: `+32${NB}81${NB}22${NB}11${NB}23`,
  telephoneBrunch: '+32 477 69 13 75',
  telephoneBrunchAffiche: `+32${NB}477${NB}69${NB}13${NB}75`,
  email: 'info@brasseriefrancois.be', // source restaurants.json, à vérifier
  reservationUrl: 'https://www.brasseriefrancois.be/page/reservez-en-ligne.html',
  siteActuel: 'https://www.brasseriefrancois.be',
  planUrl: 'https://www.google.com/maps/search/?api=1&query=Brasserie+Fran%C3%A7ois+Place+Saint-Aubain+3+5000+Namur',
  reseaux: [{ nom: 'Facebook', url: 'https://www.facebook.com/brasseriefrancois' }],
  credit: 'Photos : Brasserie François',
};

export type Horaire = { jour: string; en: string; ouverture: string; fermeture: string; texte: string; repas: string };
const sem = { ouverture: '10:00', fermeture: '23:00', texte: `10${NB}h à 23${NB}h`, repas: `12${NB}h à 15${NB}h, 18${NB}h à 23${NB}h` };
const fin = { ouverture: '10:00', fermeture: '23:30', texte: `10${NB}h à 23${NB}h${NB}30`, repas: `12${NB}h à 15${NB}h, 18${NB}h à 23${NB}h${NB}30` };
export const horaires: Horaire[] = [
  { jour: 'Lundi', en: 'Monday', ...sem },
  { jour: 'Mardi', en: 'Tuesday', ...sem },
  { jour: 'Mercredi', en: 'Wednesday', ...sem },
  { jour: 'Jeudi', en: 'Thursday', ...sem },
  { jour: 'Vendredi', en: 'Friday', ...fin },
  { jour: 'Samedi', en: 'Saturday', ...fin },
  { jour: 'Dimanche', en: 'Sunday', ...sem, repas: `12${NB}h à 15${NB}h, 18${NB}h à 23${NB}h ; brunch 11${NB}h à 15${NB}h de septembre à juin` },
];

/** Les trois niveaux de « la coupe » : la règle de mise en page du site. */
export const niveaux = [
  {
    cle: 'etage', nom: 'L’étage', photo: 'salle' as const, href: '/a-propos/', lien: 'Voir la salle',
    cote: `9${NB}m × 20${NB}m, plafond de 7${NB}m`,
    texte: 'Une salle classée, polychromie et peintures allégoriques du 19e siècle. Le dimanche, de 11 h à 15 h, elle reçoit le brunch pour une centaine de personnes. Elle accueille aussi réceptions et réunions.',
  },
  {
    cle: 'salle', nom: 'La salle', photo: 'table' as const, href: '/carte/', lien: 'Lire la carte',
    cote: `7${NB}jours sur${NB}7`,
    texte: 'Banquettes, boiseries, décor refaçonné d’après les grandes brasseries de Paris. Les plats de tradition sont réalisés sur place, avec des fournisseurs choisis de préférence en province de Namur.',
  },
  {
    cle: 'terrasse', nom: 'La terrasse', photo: 'terrasse' as const, href: '/reservation/', lien: 'Réserver une table',
    cote: 'trois cabanons de plage chauffés',
    texte: 'Tables en bois et parasols le long d’un mur de pierre. Trois cabanons de plage chauffés, accès pour les personnes à mobilité réduite.',
  },
];

/** Calendrier de l'année : seulement des faits du site actuel (index 0 = janvier). */
export const mois = ['jan.', 'fév.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
export const saisons = [
  { nom: 'Brunch du dimanche', detail: 'de septembre à juin', actifs: [8, 9, 10, 11, 0, 1, 2, 3, 4, 5], mois: true },
  { nom: 'Gibiers de saison', detail: 'saison automnale', actifs: [] }, // pas de mois dans le dossier : texte seul, hors graphique
  { nom: 'Choucroutes d’Alsace', detail: 'décembre et janvier', actifs: [11, 0], mois: true },
];

export const brunch = [
  { qui: 'Adulte', prix: 75, texte: `75${NB}€`, apres: `80${NB}€ dès le 1er janvier 2027` },
  { qui: 'Adolescent, 12 à 16 ans', prix: 50, texte: `50${NB}€`, apres: `55${NB}€ dès le 1er janvier 2027` },
  { qui: 'Enfant, 6 à 11 ans', prix: 25, texte: `25${NB}€`, apres: null as string | null },
];

export const pratique = [
  'Accessible aux personnes à mobilité réduite',
  'WiFi',
  'Maestro, Mastercard, Visa, Mister Cash, tickets-restaurant',
];

export const faits = {
  carte: 'Carte renouvelée tous les six mois, suggestions toutes les trois semaines.',
  fournisseurs: 'Fournisseurs choisis de préférence en province de Namur, auprès de producteurs locaux.',
  houppe: 'Bière artisanale de Namur La Houppe au fût, gins namurois.',
};
