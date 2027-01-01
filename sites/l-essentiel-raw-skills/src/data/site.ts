// Données tirées de data/restaurants/l-essentiel/donnees.json (relevé du 01/01/2027), normalisées fr-BE.
export const nom = "L’Essentiel";
export const adresse = { rue: 'Rue Roger Clément', numero: '32', cp: '5020', commune: 'Temploux', region: 'Namur' };
export const adresseLigne = `${adresse.rue} 32, ${adresse.cp} Temploux (Namur)`;
export const geo = { lat: 50.4751615, lon: 4.7385286 };
export const telephone = '+32 81 56 86 16';
export const telHref = 'tel:+3281568616';
export const telLocal = '081 56 86 16';
export const email = 'info@lessentiel.be';
export const reservation = 'https://www.lessentiel.be/reservation/';
export const instagram = 'https://www.instagram.com/l.essentiel.temploux/';
export const facebook = 'https://www.facebook.com/lessentiel.temploux/';
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${geo.lat},${geo.lon}`;

export const distinctions = [
  { label: 'Guide MICHELIN', valeur: '1 étoile', detail: 'Belgique 2026' },
  { label: 'Gault&Millau', valeur: '16,5/20', detail: 'édition 2024' },
];
export const noteGoogle = '4,8/5 sur Google';

export const citations = {
  lieu: 'Une petite merveille ! Vous serez séduit par le cachet de cette ancienne tannerie du 17e siècle.',
  salle: 'À l’intérieur, le décor romantique est chaleureux et le service bien huilé.',
  chef: 'Les riches saveurs sont la signature du chef Adam. Il aime jouer sur les contrastes, sans aucune exagération.',
  table: 'Vous aurez ainsi le choix entre dix sortes de petits pains maison, un vaste choix de fromages et de belles pâtisseries fraîchement cuites pour accompagner le café.',
  source: 'Guide MICHELIN Belgique 2026',
};

// Horaires : mercredi à samedi, deux services.
export const services = { midi: ['12 h', '14 h'], soir: ['19 h', '21 h 30'] } as const;
export const heuresIso = { midi: ['12:00', '14:00'], soir: ['19:00', '21:30'] } as const;
export const semaine = [
  { jour: 'Lundi', en: 'Monday', ouvert: false },
  { jour: 'Mardi', en: 'Tuesday', ouvert: false },
  { jour: 'Mercredi', en: 'Wednesday', ouvert: true },
  { jour: 'Jeudi', en: 'Thursday', ouvert: true },
  { jour: 'Vendredi', en: 'Friday', ouvert: true },
  { jour: 'Samedi', en: 'Saturday', ouvert: true },
  { jour: 'Dimanche', en: 'Sunday', ouvert: false },
];
export const horairesLigne = 'Du mercredi au samedi, 12\u00a0h\u00a0–\u2060\u00a014\u00a0h et 19\u00a0h\u00a0–\u2060\u00a021\u00a0h\u00a030';

// Fermetures annuelles (dates incluses). La dernière n'a pas de fin connue.
const d = (s: string) => new Date(`${s}T00:00:00`);
export const fermetures: { debut: Date; fin: Date | null; note?: string }[] = [
  { debut: d('2026-12-20'), fin: d('2027-01-05'), note: 'service traiteur pour Noël' },
  { debut: d('2027-02-21'), fin: d('2027-03-10') },
  { debut: d('2027-05-02'), fin: d('2027-05-11') },
  { debut: d('2027-07-17'), fin: d('2027-08-03') },
  { debut: d('2027-09-12'), fin: d('2027-09-21') },
  { debut: d('2027-11-07'), fin: d('2027-11-11') },
  { debut: d('2027-12-19'), fin: null },
];
const fmt = new Intl.DateTimeFormat('fr-BE', { day: 'numeric', month: 'long', year: 'numeric' });
const fmtJour = new Intl.DateTimeFormat('fr-BE', { weekday: 'long', day: 'numeric', month: 'long' });
export const dateFr = (x: Date) => fmt.format(x);

// Date du jour à Temploux, quel que soit le fuseau du visiteur.
export function aujourdhui() {
  const iso = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  return d(iso);
}

// État à une date donnée (R14) : fermeture en cours ou service normal. Appelé côté client uniquement.
export function etat(maintenant = new Date()) {
  const jour = new Date(maintenant.getFullYear(), maintenant.getMonth(), maintenant.getDate());
  const enCours = fermetures.find((f) => jour >= f.debut && (f.fin === null || jour <= f.fin));
  const aVenir = fermetures.filter((f) => f.debut > jour);
  if (enCours) {
    if (!enCours.fin) return { ferme: true, phrase: `Fermeture annuelle depuis le ${dateFr(enCours.debut)}.`, reprise: null, aVenir };
    // reprise : premier jour ouvert après la fin
    const r = new Date(enCours.fin);
    do { r.setDate(r.getDate() + 1); } while (!semaine[(r.getDay() + 6) % 7].ouvert);
    return { ferme: true, phrase: `Fermeture annuelle jusqu’au ${dateFr(enCours.fin)}.`, reprise: `Réouverture le ${fmtJour.format(r)}.`, aVenir };
  }
  return { ferme: false, phrase: horairesLigne + '.', reprise: null, aVenir, jourIndex: (jour.getDay() + 6) % 7 };
}

export const menus = [
  { id: 'deux-assiettes', nom: 'Les deux assiettes', prix: '90 €', services: 'À la carte', texte: 'Une première et une deuxième assiette à choisir dans la carte.', accords: [] as string[] },
  { id: 'affaire', nom: 'Menu Affaire', prix: '50 €', services: 'Entrée, plat, dessert', texte: 'Selon l’inspiration du chef ; uniquement le midi en semaine, hors jours fériés.', accords: ['Avec les vins : 75 €'] },
  { id: 'plaisir', nom: 'Menu Plaisir', prix: '72 €', services: '4 services', texte: '', accords: ['Accord sans alcool « Aromatisée » : 30 €', 'Vins « Découverte » : 38 €', 'Vins « Français » : 48 €'] },
  { id: 'balade', nom: 'Menu Balade', prix: '90 €', services: '6 services', texte: 'Chariot des fromages affinés en remplacement du dessert : supplément 14 €.', accords: ['Accord sans alcool « Aromatisée » : 35 €', 'Vins « Découverte » : 45 €', 'Vins « Français » : 58 €'] },
];

export const carte = [
  {
    id: 'premiere-assiette', titre: 'Première assiette', photo: '12', plats: [
      { nom: 'Filets de sole, écrasée de bintje à la ciboulette, pied de porc, caviar et crème d’Isigny', prix: 'Suppl. 20 €' },
      { nom: 'Noix de Saint-Jacques rôties, chou rouge cuit et cru, boudin basque, coulis de Pink Lady au yuzu et jus de volaille', prix: null },
      { nom: 'Filet pur de veau taillé à cru, croquette d’huître aux épinards, vinaigre de cabernet, pomme, concombre, chou-rave et mayonnaise au vadouvan', prix: null },
      { nom: 'Légumes de saison tiédis, texture de butternut, paleta et jus de cuisson', prix: null },
      { nom: 'Gras de cuisse de volaille ardennaise, ris de veau, topinambour, champignon de Paris, oignon caramélisé et jus truffé', prix: null },
    ],
  },
  {
    id: 'deuxieme-assiette', titre: 'Deuxième assiette', photo: '11', plats: [
      { nom: 'Tronçon de bar snacké, encornet, lomo et salsifis, topinambour en condiment et émulsion', prix: null },
      { nom: 'Baluchon feuilleté de turbot, foie gras poêlé et chicon, cerfeuil tubéreux, velouté d’oignons caramélisés', prix: null },
      { nom: 'Homard bleu cuit dans sa carapace puis roulé au beurre, ris de veau meunière, épinard, fèves des marais et béarnaise des pinces', prix: 'Suppl. selon le cours du marché' },
      { nom: 'Gigue de chevreuil, chou pointu au lard, champignons, marron et mousseline de céleri-rave, gel de verjus et sauce Diane', prix: null },
      { nom: 'Lièvre : le filet rôti, les cuisses braisées, coing, pomme soufflée, airelles et racine de cerfeuil, duo de sauces', prix: null },
    ],
  },
  {
    id: 'fromages-dessert', titre: 'Fromages et dessert', photo: null, plats: [
      { nom: 'Découverte du chariot de fromages affinés', prix: '16 €' },
      { nom: 'Plaisir sucré', prix: '14 €' },
    ],
  },
];
export const conditions = [
  'Chaque menu est servi pour la table entière ; changement : supplément 25 €.',
  'Au-delà de six couverts, menu uniquement.',
  'Merci de signaler vos allergies à la réservation.',
];

export const chambres = {
  noms: ['Tilleul (suite, bain et douche)', 'Ardoise', 'Rouille', 'Réglisse'],
  confort: 'Lit 180 × 200, douche à l’italienne, peignoir, Wi-Fi ; terrasse privative pour Rouille et Réglisse.',
  tarifs: [
    { label: 'Chambre double (2 pers.)', prix: '120 €' },
    { label: 'Suite (2 pers.)', prix: '150 €' },
    { label: 'Petit-déjeuner', prix: '20 € par pers.' },
    { label: 'Lit supplémentaire', prix: '30 € par pers.' },
  ],
  lieu: 'Dans une ancienne maison à colombages.',
};
