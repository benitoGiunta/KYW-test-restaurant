// Faits tirés de data/restaurants/grains-de-folie/donnees.json uniquement.
// Hypothèse : coordonnées de contact = celles que le traiteur affiche sur son site (adresse_site, telephone_site).
export const nom = 'Grains de Folie';
export const baseline = 'Créateur d’émotions culinaires';
export const tel = '+32 490 11 25 52';
export const telHref = 'tel:+32490112552';
export const email = 'info@grains-de-folie.be';
export const adresse = { rue: 'Rue de la Croix Limont', numero: '11', cp: '5590', commune: 'Ciney' };
export const devisUrl = 'https://www.grains-de-folie.be/devis/';
export const reseaux = [
  { nom: 'Instagram', url: 'https://www.instagram.com/grains_de_folie_traiteur/', poignee: 'grains_de_folie_traiteur' },
  { nom: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61552292204403', poignee: 'Grains de Folie' },
  { nom: 'LinkedIn', url: 'https://www.linkedin.com/company/grains-de-folie-traiteur/', poignee: 'grains-de-folie-traiteur' },
];
export const zone = ['Belgique', 'France', 'Luxembourg'];
export const formules = [
  { id: 'buffet', nom: 'Buffet chaud et froid', texte: 'Buffets chauds ou froids thématiques, street food, buffet personnalisé.' },
  { id: 'diner', nom: 'Dîner assis', texte: 'Menu sur mesure en plusieurs services, servi à table.' },
  { id: 'walking', nom: 'Walking dinner', texte: 'Cocktail dînatoire : buffets et bouchées servies.' },
  { id: 'garden', nom: 'Garden party', texte: 'La réception se tient dehors, tables dressées au jardin.' },
  { id: 'truck', nom: 'Food truck', texte: 'La cuisine se sert au comptoir du camion.' },
];
export const valeurs = [
  { titre: 'Des produits locaux de qualité', texte: 'Le choix des produits commence près de chez nous.' },
  { titre: 'Sur mesure', texte: 'Chaque formule se compose pour votre événement.' },
  { titre: 'Selon votre budget', texte: 'La proposition s’ajuste à l’enveloppe prévue.' },
];
export const salles = [
  ['Domaine de Béronsart', 'Gesves'], ['Château Lavaux Sainte-Anne', 'Rochefort'], ['La Bourse de Bruxelles', ''],
  ['Château de Beez', ''], ['Château de Vivier l’Agneau', 'Courrière'], ['Brasserie de Bertinchamps', 'Gembloux'],
  ['Château de Bioul', ''], ['Château de Bossière', 'Mettet'], ['Château de Mirwart', ''],
  ['Château-fort de Feluy', ''], ['Les Serres d’Antiémont', 'Marche-en-Famenne'],
];
export const equipe = [
  { nom: 'Frédérique Knapen', role: 'Event manager, commerciale entreprises' },
  { nom: 'Pierre-Emmanuel Coppens', role: 'Responsable opérationnel, commercial particuliers' },
];
export const pages = [
  { href: '', label: 'Accueil' }, { href: 'formules/', label: 'Formules' }, { href: 'maison/', label: 'La maison' },
  { href: 'lieux/', label: 'Lieux' }, { href: 'contact/', label: 'Contact' },
];
