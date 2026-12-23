// Faits du restaurant : tout vient de data/restaurants/lunch-garden/ (donnees.json, dossier.md, site-actuel/). Rien d'inventé.
// Hypothèse de recherche : la maquette porte sur le restaurant de Jambes (Namur), seul établissement namurois de la chaîne.
export const NB = ' ';
export const t = (s: string) => s.replace(/'/g, '’').replace(/ ([€:;!?»])/g, `${NB}$1`).replace(/« /g, `«${NB}`).replace(/\.\.\./g, '…');

export const resto = {
  nom: 'Lunch Garden',
  lieu: 'Jambes',
  baseline: 'Daar vinden we elkaar.',
  rue: 'Avenue Prince de Liège 57',
  cp: '5100',
  ville: 'Jambes (Namur)',
  tel: '0490/47.59.25',
  telHref: 'tel:+32490475925',
  email: 'info@lunchgarden.be',
  telSiege: '02 700 07 00',
  facebook: 'https://www.facebook.com/lunchgarden.be',
  instagram: 'https://www.instagram.com/lunch.garden/',
  linkedin: 'https://www.linkedin.com/company/lunch-garden',
  youtube: 'https://www.youtube.com/channel/UC4-leXEj86BzNwqRv0gkiNA',
  jobs: 'https://jobs.lunchgarden.be',
  siteOrigine: 'https://www.lunchgarden.be/nl',
  geo: { lat: 50.4633, lon: 4.88917 },
  itineraire: 'https://www.openstreetmap.org/?mlat=50.4633&mlon=4.88917#map=18/50.4633/4.88917',
};

export const jours = [
  { n: 1, nom: 'Lundi' }, { n: 2, nom: 'Mardi' }, { n: 3, nom: 'Mercredi' }, { n: 4, nom: 'Jeudi' },
  { n: 5, nom: 'Vendredi' }, { n: 6, nom: 'Samedi' }, { n: 0, nom: 'Dimanche' },
].map((j) => ({ ...j, heures: '8 h 30 à 21 h 30', ouvre: '08:30', ferme: '21:30' }));

export const feries = [
  { md: '12-24', date: '24 décembre', heures: '8 h 30 à 15 h 30', ferme: false },
  { md: '12-25', date: '25 décembre', heures: 'fermé', ferme: true },
  { md: '12-31', date: '31 décembre', heures: '8 h 30 à 15 h 30', ferme: false },
  { md: '01-01', date: '1er janvier', heures: '11 h 00 à 20 h 00', ferme: false },
];

export const equipements = ['Parking gratuit', 'Accès PMR', 'Wifi', 'Aire de jeux', 'Vente à emporter', 'Enfants bienvenus'];

// Carte : noms de plats d'origine (néerlandais conservé), descriptions traduites des données ; prix seulement quand le site en donne.
export const moments = [
  { id: 'petit-dejeuner', titre: 'Petit-déjeuner', intro: 'Un « Goedemorgen » pour commencer, à emporter ou à table.', plats: [
    { nom: 'Express Deal', d: 'Ontbijtkoek (pain d’épices belge) et boisson chaude.' },
    { nom: 'Breakfast Deal', d: 'Ontbijtkoek (pain d’épices belge), boisson chaude, petit pain, beurre et une garniture au choix.' },
    { nom: 'Breakfast Combo', d: 'Ontbijtkoek (pain d’épices belge), boisson chaude, petit pain, beurre, deux garnitures, jus de fruit et yaourt.' },
    { nom: 'Verwenontbijt avec bulles', fr: 'Petit-déjeuner gourmand, avec bulles', d: 'Buffet à volonté le dimanche : viennoiseries, pains, crêpes, œufs, lard, salades, yaourt, café, jus et bulles.', prix: '18,99 €', note: 'enfants jusqu’à 12 ans 6,99 €' },
  ] },
  { id: 'tea-time', titre: 'Tea time', intro: 'Pancakes frais, desserts et pâtisserie, avec un café pour un petit prix.', plats: [
    { nom: 'Pannenkoeken', fr: 'Crêpes épaisses (pancakes)', d: 'Pancake maison, garniture au choix : sucre, miel, chocolat, confiture, pâte de spéculoos, chantilly, ou fraises belges en saison.' },
    { nom: 'Dessert', d: 'Mousses, pâtisseries et fruits au buffet, toute la journée.' },
  ] },
  { id: 'midi-soir', titre: 'Midi et soir', intro: 'Plats du jour, grillades, salades, pâtes et wok.', plats: [
    { nom: 'Suggesties', fr: 'Suggestions du moment', d: 'Rumsteak blanc-bleu belge, hamrolletjes met witloof, orloffgebraad au Maredsous, pâtes à la truffe (végétarien) ; et en saison saumon de Norvège, stoverij de cerf ou vol-au-vent de gibier.' },
    { nom: 'Grill', d: 'Rumsteak ou tussenrib blanc-bleu belge, filet de poulet, steak haché, burger au Maredsous, avec la sauce de votre choix.' },
    { nom: 'Salades', d: 'Salad bar, pêches au thon, saumon fumé, salade de chèvre et pommes (végétarien).' },
    { nom: 'Pasta et wok', d: 'Spaghetti bolognaise, wok aux scampis ou au tofu (végétarien), selon l’offre locale.' },
  ] },
  { id: 'classiques', titre: 'Classiques belges', intro: 'Les plats que l’on connaît de la côte aux Ardennes.', plats: [
    { nom: 'Hamrolletjes met witloof', d: 'Rouleaux de jambon aux chicons.' },
    { nom: 'Vol-au-vent', d: 'Le vol-au-vent, le vrai.' },
    { nom: 'Balletjes in tomatensaus', d: 'Boulettes sauce tomate.' },
    { nom: 'Zeesteak met tartaarsaus', d: 'Poisson pané, sauce tartare.' },
  ] },
];

export const deals = [
  { nom: 'Dinsdag Deal', fr: 'Offre du mardi', prix: '9,99 €', d: 'Scampi diabolique, chaque mardi après 17 h.' },
  { nom: 'Student Deal', prix: '9,99 €', d: 'Un plat et une boisson pour les moins de 28 ans, sur présentation de la carte d’étudiant. Plats : boulettes, vol-au-vent, spaghetti, zeesteak ou filet de poisson croustillant, ou suggestion végétarienne. Boissons : soft de la fontaine, verre de vin, Jupiler pression, Jupiler 0.0 ou eau. Non cumulable.' },
  { nom: 'Kids Avonden', fr: 'Soirées enfants', prix: '3,50 €', d: 'Le Kids Menu à 3,50 € au lieu de 6,99 €, chaque mercredi et dimanche dès 17 h, par tranche d’achat de 15 € hors Kids Menu.' },
  { nom: 'Voordeelmenu', fr: 'Menu avantage', prix: '+3 €', d: 'Transformez tout plat principal en menu : petit salad bar ou dessert pour 3 € de plus, les deux pour 6 € de plus.' },
  { nom: 'XXL', prix: '+3 €', d: 'Une portion extra-large, pour 3 € de plus.' },
  { nom: 'Carrefour du dimanche', prix: '10 %', d: 'Vos courses du dimanche chez Carrefour donnent 10 % de remise chez Lunch Garden, sur présentation du ticket du jour. Non cumulable.' },
];

export const photos: Record<string, { w: number; h: number; ws: number[] }> = {
  salle: { w: 1280, h: 853, ws: [640, 1280] }, famille: { w: 1280, h: 853, ws: [640, 1280] }, groupe: { w: 1280, h: 853, ws: [640, 1280] },
  equipe: { w: 1280, h: 853, ws: [640, 1280] }, cuisine: { w: 1280, h: 853, ws: [640, 1280] }, boulettes: { w: 1280, h: 853, ws: [640, 1280] },
  volauvent: { w: 1280, h: 1049, ws: [640, 1280] }, moules: { w: 1280, h: 1919, ws: [640, 1280] }, steak: { w: 1280, h: 1049, ws: [640, 1280] },
  scampi: { w: 1280, h: 1049, ws: [640, 1280] }, kids: { w: 1280, h: 853, ws: [640, 1280] }, duplo: { w: 1280, h: 853, ws: [640, 1280] },
  lunchie: { w: 1280, h: 1247, ws: [640, 1280] }, cafe: { w: 1280, h: 853, ws: [640, 1280] }, buffet: { w: 1280, h: 853, ws: [640, 1280] },
  mascottes: { w: 1280, h: 973, ws: [640, 1280] }, pannenkoek: { w: 1280, h: 1920, ws: [640, 1280] }, salade: { w: 1280, h: 1049, ws: [640, 1280] },
};
// alt = le sujet de photos/index.json, jamais un nom de plat sans preuve.
export const sujets: Record<string, string> = {
  salle: 'Ambiance en salle, clients attablés', famille: 'Famille à table près de la fenêtre', groupe: 'Table de groupe vue du dessus, moules et salades',
  equipe: 'Membres de l’équipe à une table', cuisine: 'Équipe à la cuisine ouverte, au comptoir chaud', boulettes: 'Plat de boulettes sauce tomate et frites',
  volauvent: 'Plat de vol-au-vent', moules: 'Plat de moules frites', steak: 'Plat de steak frites', scampi: 'Plat de scampis',
  kids: 'Enfants avec un menu kids', duplo: 'Enfants qui jouent à table', lunchie: 'Enfant avec un jouet Lunchie', cafe: 'Café et pâtisserie',
  buffet: 'Membre de l’équipe au buffet de desserts', mascottes: 'Mascottes Lunchies sur fond noir', pannenkoek: 'Enfant avec un pancake', salade: 'Plat de salade',
};

export const pages = [
  { id: 'carte', href: 'la-carte/', label: 'La carte' },
  { id: 'deals', href: 'deals/', label: 'Deals' },
  { id: 'kids', href: 'kids/', label: 'Kids' },
  { id: 'carte-client', href: 'carte-client/', label: 'Carte client' },
  { id: 'groupes', href: 'groupes/', label: 'Groupes' },
  { id: 'jambes', href: 'jambes/', label: 'Jambes' },
  { id: 'a-propos', href: 'a-propos/', label: 'À propos' },
  { id: 'contact', href: 'contact/', label: 'Contact' },
];
