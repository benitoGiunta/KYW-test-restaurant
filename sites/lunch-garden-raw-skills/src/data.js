// Faits tirés de data/restaurants/lunch-garden/donnees.json uniquement (normalisés fr-BE).
// Écarts volontaires : petit-déjeuner à volonté (non proposé à Jambes), suggestion de saumon (période passée),
// note Tripadvisor et reprise 2025 (non sûres). Voir ETAT.md.
export const nom = 'Lunch Garden';
export const baseline = 'On s’y retrouve tous';
export const adresse = { rue: 'Avenue Prince de Liège', numero: '57', cp: '5100', commune: 'Jambes' };
export const geo = { lat: 50.4633, lon: 4.88917 };
export const tel = '0490 47 59 25';
export const telHref = 'tel:+32490475925';
export const email = 'info@lunchgarden.be';
export const horairesPhrase = 'Tous les jours, de 8 h 30 à 21 h 30';
export const horairesCourt = '7 j/7, 8 h 30 – 21 h 30';
export const joursFete = [
  ['24 décembre', '8 h 30 – 15 h 30'],
  ['25 décembre', 'Fermé'],
  ['31 décembre', '8 h 30 – 15 h 30'],
  ['1er janvier', '11 h – 20 h'],
];
export const groupes = {
  url: 'https://www.lunchgarden.be/nl/groepen',
  texte: 'Sans réservation pour les familles. Les groupes à partir de 15 personnes réservent leur table par le formulaire groupes.',
};
export const itineraire = 'https://www.google.com/maps/dir/?api=1&destination=50.4633,4.88917';
export const equipements = ['Wifi', 'Adapté aux enfants', 'Accessible PMR', 'Parking gratuit', 'Vente à emporter', 'Aire de jeux'];
export const reseaux = {
  facebook: 'https://www.facebook.com/lunchgarden.be',
  instagram: 'https://www.instagram.com/lunch.garden/',
  youtube: 'https://www.youtube.com/channel/UC4-leXEj86BzNwqRv0gkiNA',
  linkedin: 'https://www.linkedin.com/company/lunch-garden',
};
export const histoire = {
  debut: 1966, nomDebut: 'Resto GB', renommage: 1993, restaurants: 'Environ 42',
};
export const valeurs = ['Respect', 'Esprit d’entreprise', 'Travail d’équipe', 'Engagement', 'Évolution', 'Qualité'];
export const devise = 'Belge, local et accessible';

// Menus et rendez-vous (seuls prix connus).
export const menus = [
  { id: 'mardi', nom: 'Mardi Choc', prix: '9,99 €', quand: 'Chaque mardi après 17 h', texte: 'Scampi diabolique.' },
  { id: 'kids', nom: 'Kids Menu', prix: '6,99 €', quand: 'Jusqu’à 12 ans', texte: 'Un plat au choix (boulettes, vol-au-vent, spaghetti, filet de poulet, hamburger, bâtonnets de poisson, nuggets), légumes, accompagnement à volonté et dessert.' },
  { id: 'kidsavonden', nom: 'Kids Avonden', prix: '3,50 €', avant: '6,99 €', quand: 'Mercredi et dimanche dès 17 h', texte: 'Le Kids Menu à 3,50 € au lieu de 6,99 €, par tranche d’achat de 15 €.' },
  { id: 'student', nom: 'Student Deal', prix: '9,99 €', quand: 'Jusqu’à 28 ans, carte étudiant', texte: 'Un plat et une boisson.' },
  { id: 'voordeel', nom: 'Voordeelmenu', prix: '+3 € / +6 €', quand: 'Sur tout plat principal', texte: 'Ajoutez le salad bar ou un dessert (+3 €), ou les deux (+6 €) : votre plat devient un menu en 2 ou 3 services.' },
];

// Carte (donnees.json > carte), rubriques dans l'ordre de la journée.
export const carte = [
  { id: 'petit-dejeuner', titre: 'Petit-déjeuner', heure: 'Dès 8 h 30', chapeau: 'Ta journée commence toujours par un « Bonjour ».', plats: [
    { nom: 'Express Deal', desc: 'Viennoiserie et boisson chaude' },
    { nom: 'Breakfast Deal', desc: 'Viennoiserie, boisson chaude, petit pain, beurre, 1 garniture au choix' },
    { nom: 'Breakfast Combo', desc: 'Viennoiserie, boisson chaude, petit pain, beurre, 2 garnitures au choix, jus de fruits, yaourt Pur Natur' },
  ] },
  { id: 'tea-time', titre: 'Tea Time', heure: '14 h 30 – 17 h', chapeau: 'Carte chaude réduite l’après-midi.', plats: [
    { nom: 'Crêpes', desc: 'Crêpe fraîche maison : sucre, miel, choco, confiture, pâte de spéculoos, chantilly ou fraises belges en saison' },
    { nom: 'Buffet de desserts', desc: 'Mousses maison, pâtisseries, tartes, douceurs fruitées, mousse au chocolat (toute la journée)' },
  ] },
  { id: 'lunch-diner', titre: 'Lunch & Dîner', heure: 'Midi et soir', chapeau: 'Servis avec légumes chauds et frites, pâtes ou purée à volonté.', plats: [
    { nom: 'Scampi diabolique', desc: 'Mardi Choc, le mardi après 17 h', prix: '9,99 €' },
    { nom: 'Rumsteak Blanc-Bleu Belge', desc: 'Sauce au choix' },
    { nom: 'Entrecôte Blanc-Bleu Belge', desc: 'Sauce au choix' },
    { nom: 'Filet de poulet', desc: 'Sauce au choix' },
    { nom: 'Steak haché', desc: 'Sauce au choix' },
    { nom: 'Burger de bœuf', desc: 'Fromage Maredsous, andalouse, coleslaw' },
    { nom: 'Rôti d’Orloff au fromage Maredsous', desc: '' },
    { nom: 'Pâtes sauce aux truffes et parmesan', desc: 'Végétarien' },
    { nom: 'Spaghetti bolognaise', desc: '' },
    { nom: 'Wok aux scampis', desc: 'Selon l’offre du restaurant' },
    { nom: 'Wok au tofu', desc: 'Végétarien, selon l’offre du restaurant' },
    { nom: 'Civet de cerf aux épices d’hiver', desc: 'Suggestion d’hiver' },
    { nom: 'Vol-au-vent de gibier', desc: 'Suggestion jusqu’au 3 janvier', fin: '2027-01-03' },
  ] },
  { id: 'salades', titre: 'Salad bar', heure: 'Toute la journée', chapeau: 'Le buffet de salades, à composer soi-même.', plats: [
    { nom: 'Salad bar', desc: '' },
    { nom: 'Pêches au thon', desc: '' },
    { nom: 'Saumon fumé', desc: '' },
    { nom: 'Salade chèvre et pommes', desc: 'Végétarien' },
  ] },
  { id: 'classiques', titre: 'Classiques belges', heure: 'Aussi à emporter', chapeau: 'Les plats de toujours, également à emporter.', plats: [
    { nom: 'Chicons au gratin', desc: '' },
    { nom: 'Le vrai vol-au-vent', desc: '' },
    { nom: 'Boulettes à la sauce tomate', desc: '' },
    { nom: 'Steak de mer sauce tartare', desc: '' },
  ] },
];
// R14 : une suggestion datée disparaît après sa date de fin (date de build).
const aujourdhui = new Date().toISOString().slice(0, 10);
for (const r of carte) r.plats = r.plats.filter((p) => !p.fin || p.fin >= aujourdhui);
