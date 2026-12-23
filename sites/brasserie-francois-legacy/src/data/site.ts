/** Contenu de la Brasserie François. Source : data/restaurants/brasserie-francois (donnees.json, dossier.md, site-actuel/). */
export const site = {
  nom: 'Brasserie François',
  baseline: 'L’âme et le décor d’une brasserie parisienne au centre de Namur',
  adresse: { rue: 'Place Saint-Aubain 3', cp: '5000', commune: 'Namur' },
  tel: '+32 81 22 11 23',
  telHref: 'tel:+3281221123',
  telBrunch: '+32 477 69 13 75',
  telBrunchHref: 'tel:+32477691375',
  // À confirmer : l’adresse vient de restaurants.json, le site d’origine la masque derrière un bouton.
  email: 'info@brasseriefrancois.be',
  facebook: 'https://www.facebook.com/brasseriefrancois',
  zenchef: 'https://bookings.zenchef.com/results?rid=369303',
  hebergement: 'https://www.bnbcity.be',
  siteOrigine: 'https://www.brasseriefrancois.be',
  tva: 'BE 0472.125.922',
  maps: 'https://www.google.com/maps/search/?api=1&query=Brasserie+Fran%C3%A7ois+Place+Saint-Aubain+3+5000+Namur',
  paiements: ['Maestro', 'Mastercard', 'Visa', 'Mister Cash', 'Tickets-restaurant'],
} as const;

export const nav = [
  { href: '', label: 'Accueil' },
  { href: 'salle-de-receptions/', label: 'Salle de réceptions et réunions' },
  { href: 'la-carte/', label: 'Notre carte' },
  { href: 'brunchs/', label: 'Nos brunchs' },
  { href: 'contact/', label: 'Contactez-nous' },
] as const;

/** Jours, heures d’ouverture et plages de repas (dossier.md : horaires). */
export const horaires = [
  { jour: 'Lundi', ouvert: '10 h 00 à 23 h 00', repas: '12 h 00 à 15 h 00, 18 h 00 à 23 h 00' },
  { jour: 'Mardi', ouvert: '10 h 00 à 23 h 00', repas: '12 h 00 à 15 h 00, 18 h 00 à 23 h 00' },
  { jour: 'Mercredi', ouvert: '10 h 00 à 23 h 00', repas: '12 h 00 à 15 h 00, 18 h 00 à 23 h 00' },
  { jour: 'Jeudi', ouvert: '10 h 00 à 23 h 00', repas: '12 h 00 à 15 h 00, 18 h 00 à 23 h 00' },
  { jour: 'Vendredi', ouvert: '10 h 00 à 23 h 30', repas: '12 h 00 à 15 h 00, 18 h 00 à 23 h 30' },
  { jour: 'Samedi', ouvert: '10 h 00 à 23 h 30', repas: '12 h 00 à 15 h 00, 18 h 00 à 23 h 30' },
  { jour: 'Dimanche', ouvert: '10 h 00 à 23 h 00', repas: '12 h 00 à 15 h 00, 18 h 00 à 23 h 00. Brunch 11 h 00 à 15 h 00' },
] as const;

export const brunch = {
  jour: 'Le dimanche, de 11 h 00 à 15 h 00',
  prix: [
    { qui: 'Adulte', prix: '75 €', des2027: '80 €' },
    { qui: 'Adolescent, 12 à 16 ans', prix: '50 €', des2027: '55 €' },
    { qui: 'Enfant, 6 à 11 ans', prix: '25 €', des2027: null },
  ],
} as const;

type P = { w: number; h: number; alt: string };
/** alt : champ « sujet » de photos/index.json (jamais le nom de fichier). */
export const photos: Record<string, P> = {
  desserts: { w: 1024, h: 680, alt: 'Assiette de desserts : verrine, bille de fruits rouges, financier' },
  poisson: { w: 1024, h: 680, alt: 'Filet de poisson, tomates anciennes et mâche, vue du dessus' },
  gambas: { w: 1024, h: 680, alt: 'Gambas sur une assiette sombre, vue du dessus' },
  passe: { w: 1024, h: 680, alt: 'La passe en cuisine, un plat en feuilleté, un cuisinier à l’arrière-plan' },
  boeuf: { w: 1024, h: 680, alt: 'Pièces de bœuf crues sur une plaque' },
  moules: { w: 1024, h: 680, alt: 'Casseroles de moules, vue du dessus' },
  table: { w: 1024, h: 680, alt: 'Assiette de saumon mariné dressée sur une table de la salle, banquette, verres et poivrier' },
  dressage: { w: 1024, h: 680, alt: 'Dressage d’une assiette de saumon en cuisine, les mains du cuisinier' },
  salle: { w: 900, h: 360, alt: 'La salle de réceptions à l’étage, plafond peint et doré, chaises alignées' },
  terrasse: { w: 900, h: 360, alt: 'La terrasse, mur de pierre, tables en bois et parasols' },
  brunch: { w: 900, h: 360, alt: 'Bannière du brunch du dimanche' },
};
