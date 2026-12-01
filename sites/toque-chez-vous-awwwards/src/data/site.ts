// Hypothèses de construction (Toque & Chez Vous, 01/12/2026)
// - Toque & Chez Vous est un chef privé à domicile et traiteur, pas un restaurant : pas de salle ni d'horaires, tout se fait sur devis.
// - Adresse : celle du site client (13, Chaussée de Dinant, 5530 Spontin, La Salle sur Demande). La BCE donne Chaussée de Liège 966, 5101 Namur : à confirmer, non affichée.
// - Aucun prix pour menu assis, walking dinner et buffet (sur devis). Seuls prix affichés : ceux du site (fêtes, atelier, paniers).
// - Aucun avis, aucune note, aucune récompense : aucun fait dans le dossier. Rien de fictif dans ce fichier (aucun placeholder).
import data from './donnees.json';

export const BASE = import.meta.env.BASE_URL;

export const restaurant = {
  name: 'Toque & Chez Vous',
  baseline: 'Une expérience que l’on partage.',
  role: 'Chef privé à domicile et traiteur premium',
  description:
    'Toque & Chez Vous : Quentin Dupont, chef privé à domicile et traiteur premium en province de Namur. Dîners à domicile, entreprises, événements privés, sur devis.',
  street: '13, Chaussée de Dinant',
  postalCode: '5530',
  city: 'Spontin',
  country: 'BE',
  phone: '+32 471 79 10 14',
  phoneDisplay: '0471 79 10 14',
  email: 'toquechezvous@hotmail.com',
  reservationUrl: 'https://reservationtoquechezvous.fillout.com/t/g3BsZsBBk4us',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Chauss%C3%A9e+de+Dinant+13+5530+Spontin',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/toque.chezvous/' },
    { label: 'Facebook', href: 'https://www.facebook.com/toquechezvous/' },
  ],
  salle: { name: 'La Salle sur Demande', href: 'https://lasallesurdemande.com' },
  materiel: { name: 'Location de matériel', href: 'https://matossurdemande.be' },
  devise: 'Quand c’est beau, on y va, mais quand c’est bon, on y revient !',
};

export const nav = [
  { href: 'carte/', label: 'Menus' },
  { href: 'histoire/', label: 'Le chef' },
  { href: 'reservation/', label: 'Devis' },
];

export const prestations = [
  { nom: 'Chef à domicile', texte: 'Un dîner à votre table, avec un menu composé pour vos invités.' },
  { nom: 'Entreprises', texte: 'Repas et événements professionnels, avec le même soin du produit.' },
  { nom: 'Événements privés', texte: 'Fêtes et réceptions privées, du menu assis au buffet.' },
];

export const formules = [
  { nom: 'Menu assis', texte: 'Découverte en trois services, Fusion en trois, Prestige en quatre.', photo: '07-assiette-sauce.jpg', alt: 'Assiette bleue : concombre, carottes et purée orange, sauce versée à la main' },
  { nom: 'Walking dinner', texte: 'Des assiettes dégustées debout, une préparation après l’autre.', photo: '09-croquette-bol.jpg', alt: 'Croquette dans un bol, sauce orange, tenu à deux mains par le chef' },
  { nom: 'Buffet', texte: 'Découverte, Fusion ou BBQ : deux ou trois choix de protéine.', photo: '11-asperges.jpg', alt: 'Bol en céramique : asperges, fleurs comestibles et tuile' },
];

export const trajet = [
  { titre: 'Vous demandez un devis', texte: 'Quelques clics suffisent : date, nombre d’invités, envies.' },
  { titre: 'Le chef compose', texte: 'Un menu sur mesure et un devis détaillé.' },
  { titre: 'Il arrive avec les produits', texte: 'Le jour J, tout est apporté : vous n’avez rien à préparer.' },
  { titre: 'Il cuisine et il sert', texte: 'Sur place, dans votre cuisine, puis à table.' },
  { titre: 'Il laisse la cuisine propre', texte: 'Quand il repart, il ne reste que le souvenir du repas.' },
];

export const parcours = [
  { lieu: 'École Hôtelière Provinciale de Namur', note: 'Diplôme en 2011, prix de pâtisserie' },
  { lieu: 'L’Atelier de Bossimé' },
  { lieu: 'Le Prieuré' },
  { lieu: 'L’Écrin Vert' },
  { lieu: 'Le Cercle de Wallonie' },
  { lieu: 'Senza Nome' },
];

export const valeurs = [
  'Qualité, provenance et fraîcheur des produits',
  'Producteurs artisanaux et locaux',
  'Une place pour l’insolite et les saveurs d’ailleurs',
  'Revisiter les classiques',
];

export const salleFaits = ['Spontin', 'Jusqu’à 40 personnes', 'Écran et Wi-Fi', 'Salle modulable', 'Parking aisé'];

export const photos: Record<string, { alt: string }> = {
  '01-sauce-versee-hero.jpg': { alt: 'Une sauce versée sur une pièce de viande, assiette sombre' },
  '02-chef-fleur.jpg': { alt: 'Le chef Quentin Dupont en veste noire à liseré rose, posant une fleur comestible en extérieur' },
  '03-chef-service.jpg': { alt: 'Le chef en veste noire portant une assiette, dans une salle en briques' },
  '04-chef-dressage.jpg': { alt: 'Le chef dressant une assiette avec un long moulin en bois sur une table' },
  '05-mise-en-bouche.jpg': { alt: 'Mises en bouche dans un coffret en bois : verrine et crème brûlée, main du chef' },
  '06-rouleaux-saumon.jpg': { alt: 'Rouleaux de saumon et légumes dans un bol sombre' },
  '08-tartare-assiette.jpg': { alt: 'Tartare dressé sur une assiette blanche tenue à deux mains' },
  '10-dessert-dressage.jpg': { alt: 'Dessert en cours de dressage sur une assiette blanche' },
  '12-siphon.jpg': { alt: 'Un siphon posé sur un bol noir : mousse, tuile et fleurs' },
  '13-toque-box.jpg': { alt: 'Carte cadeau La Toque Box et ruban rose sur fond noir' },
};

export const menus = data.menus;
export const carte = data.carte;
export const credit = 'Photos : Toque & Chez Vous';

/** Découpe une description « a · b · c » en lignes. */
export const lignes = (d: string) => d.split(' · ').map((s) => s.trim()).filter(Boolean);
