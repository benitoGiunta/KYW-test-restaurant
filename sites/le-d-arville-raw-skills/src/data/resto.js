// Faits tirés de data/restaurants/le-d-arville/donnees.json, normalisés au format fr-BE.
// Aucun fait ajouté. Les états temporels dépendent de la date de build (R14).

export const BUILD = new Date();

export const resto = {
  nom: "Le D'Arville",
  rue: "Rue d'Arville 94",
  cp: '5100',
  commune: 'Wierde (Namur)',
  adresseLigne: "Rue d'Arville 94, 5100 Wierde (Namur)",
  telAffiche: '081 46 23 65',
  telIntl: '+32 81 46 23 65',
  telHref: 'tel:+3281462365',
  email: 'info@ledarville.be',
  reservation: 'https://www.ledarville.be/reservation/',
  facebook: 'https://www.facebook.com/ledarville/',
  facebookBarabas: 'https://www.facebook.com/LaSuiteDuDArville/',
  chequeCadeau: 'https://www.ledarville.be/cheque-cadeau/',
  chambres: 'https://www.ledarville.be/chambres-barabas/',
  seminaires: 'https://www.ledarville.be/seminaires/',
  traiteur: 'https://www.ledarville.be/traiteur-noel/',
  siteActuel: 'https://www.ledarville.be',
  geo: { lat: 50.41238, lon: 4.95854 },
  itineraire: 'https://www.google.com/maps/dir/?api=1&destination=50.41238,4.95854',
  chef: 'Olivier Bourguignon',
  tripadvisor: { note: '4,5', nombre: 545 },
};

// Jours de service (heures exactes inconnues : jamais affichées).
export const semaine = [
  { jour: 'Lundi', midi: false, soir: false },
  { jour: 'Mardi', midi: false, soir: false },
  { jour: 'Mercredi', midi: false, soir: false },
  { jour: 'Jeudi', midi: false, soir: true },
  { jour: 'Vendredi', midi: true, soir: true },
  { jour: 'Samedi', midi: true, soir: true },
  { jour: 'Dimanche', midi: true, soir: false },
];
export const horairesLigne = 'Du jeudi soir au dimanche midi · fermé lundi, mardi et mercredi';

// Congés 2027 (donnees.json, horaires_note).
const conges = [
  { du: '2027-01-01', au: '2027-01-06', texte: 'du 1er au 6 janvier 2027' },
  { du: '2027-04-26', au: '2027-05-05', texte: 'du 26 avril au 5 mai 2027' },
  { du: '2027-08-16', au: '2027-09-01', texte: 'du 16 août au 1er septembre 2027' },
  { du: '2027-12-20', au: '2027-12-31', texte: 'du 20 au 31 décembre 2027, avec le service traiteur des fêtes' },
];
const jourISO = BUILD.toISOString().slice(0, 10);
export const congesAVenir = conges.filter((c) => c.au >= jourISO);
export const congeEnCours = conges.find((c) => c.du <= jourISO && c.au >= jourISO) || null;

// Menu « Tendance de saison » : affiché comme menu du moment jusqu'au 20/12/2026, ensuite comme menu de saison qui évolue.
const tendanceActive = jourISO <= '2026-12-20';
export const tendanceNote = tendanceActive
  ? "Proposé jusqu'au 20 décembre 2026."
  : 'Sa composition suit la saison : demandez celle du moment en réservant.';

export const menus = [
  {
    id: 'tendance',
    nom: 'Tendance de saison',
    prix: '73 €',
    accord: '40 €',
    note: tendanceNote,
    services: {
      bouche: 'Quatre mises en bouche',
      entrees: 'Noix de Saint-Jacques ou carpaccio de biche, puis quenelles de brochet ou ris de veau',
      plat: 'Maigre cuit sur la peau ou lièvre en deux préparations',
      dessert: 'Un dessert de la carte',
    },
  },
  {
    id: 'balade',
    nom: 'Balade',
    prix: '90 €',
    accord: '50 €',
    note: 'Le parcours complet de la carte.',
    services: {
      bouche: 'Quatre mises en bouche',
      entrees: 'Noix de Saint-Jacques, carpaccio de biche, ris de veau',
      plat: 'Lièvre en deux préparations',
      dessert: 'Un dessert de la carte',
    },
  },
];

export const menuEnfant = {
  nom: 'Menu enfant',
  prix: '28 €',
  texte: 'Fondu au parmesan ou scampis à la crème · filet de volaille ou cabillaud · salade de fruits ou dame blanche',
};
export const bonPlan = {
  nom: 'Menu Bon Plan',
  texte: 'Le jeudi soir, le vendredi midi et le samedi midi. Le détail vous est présenté à table.',
};

export const carte = [
  {
    id: 'entrees',
    titre: 'Entrées',
    phrase: 'Cinq entrées, toutes au même prix.',
    plats: [
      { nom: 'Noix de Saint-Jacques rôties', desc: 'Feuilleté, duxelles de champignons, émulsion de cèpes', prix: '30 €' },
      { nom: 'Quenelles de brochet', desc: 'Crabe royal, sauce Nantua', prix: '30 €' },
      { nom: 'Carpaccio de biche', desc: 'Texture de foie gras de canard, vinaigrette au jus de plume', prix: '30 €' },
      { nom: 'Noix de ris de veau croustillantes', desc: 'Wok de légumes, jus corsé au saté de Chine', prix: '30 €' },
      { nom: 'Escalope de foie gras de canard rôtie', desc: "Cerise Amarena, pain d'épices, jus corsé", prix: '30 €' },
    ],
  },
  {
    id: 'plats',
    titre: 'Plats',
    phrase: 'Le poisson, la chasse et le bœuf au poivre.',
    plats: [
      { nom: 'Maigre cuit sur la peau', desc: 'Blanc de poireau, sauce crème à la truffe, mousseline de pommes de terre au mascarpone', prix: '40 €' },
      { nom: 'Sole meunière', desc: 'Servie en filets, pommes de terre tournées, beurre citron et herbes fraîches', prix: '55 €' },
      { nom: 'Filet de bœuf au poivre concassé', desc: "Crème à l'armagnac, frites, salade gourmande", prix: '40 €' },
      { nom: 'Le lièvre en deux préparations', desc: 'Filet, purée de marrons, airelles, gratin de céleri-rave ; cuisses à la royale, sauce arlequin', prix: '40 €' },
    ],
  },
  {
    id: 'fromages',
    titre: 'Fromages',
    phrase: 'Le chariot passe entre les tables.',
    plats: [
      { nom: 'Chariot de fromages affinés', desc: "Fromages de nos régions, de France et d'ailleurs, accord mets-vin, salade et petit pain. 17 € en remplacement du dessert.", prix: '22 €' },
    ],
  },
  {
    id: 'desserts',
    titre: 'Desserts',
    phrase: 'Prix des desserts affichés sur place.',
    plats: [
      { nom: 'Moelleux au chocolat des Caraïbes', desc: "Autour de l'ananas et du fruit de la passion", prix: null },
      { nom: 'La dame blanche tournée à la minute', desc: 'Chocolat croquant', prix: null },
      { nom: "Trompe-l'œil « By Noa »", desc: 'Le citron, glace au chocolat blanc Yvoir', prix: null },
      { nom: 'Notre île flottante', desc: "Glace au lait d'amande", prix: null },
    ],
  },
];

export const vedette = { nom: 'Le homard en direct de notre vivier', desc: 'Servi en deux assiettes', prix: '70 €' };
