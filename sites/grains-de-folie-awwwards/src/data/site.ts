// Données de Grains de Folie. Sources : data/restaurants/grains-de-folie/{donnees.json,dossier.md}.
// Hypothèses (aussi dans RAPPORT.md) :
//  - Traiteur événementiel, pas de restaurant ouvert au public : la « carte » devient les formules, sans prix (« sur devis »).
//  - Adresse = siège BCE (Namur) et téléphone de la fiche ; le site actuel affiche Ciney et +32 490 11 25 52 (contradiction non corrigée).
//  - Aucune horaire d'ouverture : sans objet. Les « moments de la soirée » sont illustratifs.
//  - Portraits : identité à confirmer (index.json), affichés sans légende nominative sur la photo.
export const restaurant = {
  nom: 'Grains de Folie',
  baseline: 'Créateur d’émotions culinaires',
  cuisine: 'Traiteur événementiel',
  description: 'Traiteur événementiel à Namur : buffets, dîner assis, walking dinner, garden party et food truck pour les entreprises et les réceptions privées.',
  telephone: '+32497021346',
  telephoneAffiche: '+32 497 02 13 46',
  email: 'info@grains-de-folie.be',
  devisUrl: 'https://www.grains-de-folie.be/devis/',
  siteActuel: 'https://www.grains-de-folie.be',
  adresse: { rue: 'Rue des Pieds d’Alouette 39', cp: '5100', commune: 'Namur' },
  zone: 'Belgique, France, Luxembourg',
  plan: 'https://www.openstreetmap.org/search?query=Rue%20des%20Pieds%20d%27Alouette%2039%2C%205100%20Namur',
  reseaux: { facebook: null as string | null, instagram: null as string | null },
} as const;

export type Formule = { id: string; nom: string; moment: string; momentLabel: string; description: string; photo: 'bouchees' | 'buffetChaud' | 'menuFleurs' | 'terrasse' | 'foodTruck'; placeholder?: boolean };
export const formules: Formule[] = [
  { id: 'garden-party', nom: 'Garden party', moment: '16:00', momentLabel: 'Fin d’après-midi', description: 'La réception à l’air libre : tables dressées dehors, boissons fraîches, service qui circule entre les invités.', photo: 'terrasse', placeholder: true },
  { id: 'walking-dinner', nom: 'Walking dinner', moment: '18:30', momentLabel: 'Cocktail dînatoire', description: 'Un cocktail dînatoire : des buffets et des bouchées servies, on mange debout et on circule.', photo: 'bouchees' },
  { id: 'dinner-assis', nom: 'Dîner assis', moment: '20:00', momentLabel: 'À table', description: 'Un menu sur mesure en plusieurs services, servi à table.', photo: 'menuFleurs' },
  { id: 'buffet', nom: 'Buffet chaud et froid', moment: '20:30', momentLabel: 'Les plats circulent', description: 'Des buffets chauds ou froids thématiques, de la street food ou un buffet personnalisé.', photo: 'buffetChaud' },
  { id: 'food-truck', nom: 'Food truck', moment: '23:00', momentLabel: 'Le dernier service', description: 'Le camion se gare près de la fête et sert à la commande, du sandwich chaud au plateau à partager.', photo: 'foodTruck', placeholder: true },
];

/** Ce qui circule dans les photos du client (sujets de photos/index.json), sans prix. */
export const circule = [
  { nom: 'Verrines', photo: 'verrines' },
  { nom: 'Bouchées froides', photo: 'plateauVerrines' },
  { nom: 'Huîtres', photo: 'huitres' },
  { nom: 'Mini-burgers', photo: 'miniBurgers' },
  { nom: 'Burgers à la plancha', photo: 'plancha' },
  { nom: 'Bols de salades', photo: 'salades' },
  { nom: 'Falafels au food truck', photo: 'foodTruck' },
  { nom: 'Fontaines aux agrumes', photo: 'fontaines' },
] as const;

export const atouts = [
  { titre: 'Sur mesure', texte: 'Le client donne le cadre, le traiteur compose la soirée : formule, rythme, nombre de services.' },
  { titre: 'Produits locaux', texte: 'Des produits locaux de qualité, annonce le site de Grains de Folie.' },
  { titre: 'Personnel qualifié', texte: 'Une équipe de service en tablier noir, du plateau de verrines au bar.' },
  { titre: 'Matériel à louer', texte: 'La location de matériel fait partie de l’offre.' },
  { titre: 'Budget souple', texte: 'Une flexibilité selon le budget, à discuter au moment du devis gratuit.' },
] as const;

export const salles = [
  'Domaine de Béronsart (Gesves)', 'Château Lavaux Sainte-Anne (Rochefort)', 'La Bourse de Bruxelles', 'Château de Beez',
  'Château de Vivier l’Agneau (Courrière)', 'Brasserie de Bertinchamps (Gembloux)', 'Château de Bioul', 'Château de Bossière (Mettet)',
  'Château de Mirwart', 'Château-fort de Feluy', 'Les Serres d’Antiémont (Marche-en-Famenne)',
];

export const clients = ['Steveny', 'UCM', 'ADN', 'Belfius', 'Defrancq', 'BEP', 'Delsart', 'EDF', 'Materne', 'TEC'];

export const histoire = [
  'Selon son site, Grains de Folie est né en 2022 de la rencontre de deux acteurs de l’événementiel, Vincent et Pierre, et d’un professionnel de la restauration, Bruno. Ils se sont croisés au restaurant éphémère Les Serres d’Hiver, au Domaine de Béronsart.',
  'De cette rencontre est resté un métier : mettre la cuisine au service d’un événement, de la réception d’entreprise à la réception privée. Le site cite aussi des concepts éphémères d’hiver : Les Serres d’Hiver à Gesves et Le Cocon d’Hiver à la ferme de Mehaignoul, à Meux.',
];

export const equipe = [
  { nom: 'Frédérique Knapen', role: 'Event manager, commerciale B2B', photo: 'portraitF', identiteConfirmee: false },
  { nom: 'Pierre-Emmanuel Coppens', role: 'Responsable opérationnel, commercial particuliers', photo: 'portraitH', identiteConfirmee: false },
] as const;
