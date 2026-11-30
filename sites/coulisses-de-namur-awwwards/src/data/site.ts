// Contenu des Coulisses. Source : data/restaurants/coulisses-de-namur/{donnees.json,dossier.md}.
// Hypothèses (aucune question posée) :
// - Le restaurant est à Floreffe (BCE, site actuel) alors que le slug dit Namur : on affiche Floreffe, « Namur » seulement comme ancien lieu.
// - Les photos viennent probablement de l'ancien local de Namur : alt neutres, pas de légende de lieu.
// - Aucune équipe, aucun chef, aucun avis cité, aucune récompense : rien n'est inventé. Pas de plat fictif (`placeholder: false` partout).
// - L'e-mail vient de restaurants.json (non affiché sur le site actuel) : à confirmer.
// - Menu de Noël : dates et année incertaines, non affichées ; Lunch et Menu des Artistes : détail sur Facebook, sans prix.

export const site = {
  nom: 'Les Coulisses',
  baseline: 'Cuisine française de saison à Floreffe',
  description: 'Les Coulisses, restaurant depuis 2010 : cuisine française de saison à Floreffe, ris de veau, tartare au couteau, gambas rôties. Ouvert du mardi au samedi, midi et soir.',
  typeCuisine: ['Cuisine française', 'Belgo-française de saison'],
  depuis: 2010,
  adresse: { rue: 'Rue Emile Lessire', numero: '1', cp: '5150', commune: 'Floreffe', pays: 'BE' },
  geo: { lat: 50.4272098, lon: 4.7562715 },
  telephone: '+3281834383',
  telephoneAffiche: '081 83 43 83',
  email: 'lescoulissesdenamur@gmail.com',
  reservationUrl: 'https://www.resto.be/restaurant/namur/5000-namur/45521-les-coulisses/',
  facebook: 'https://www.facebook.com/LesCoulissesNamur/',
  plan: 'https://www.openstreetmap.org/?mlat=50.4272098&mlon=4.7562715#map=17/50.4272098/4.7562715',
  paiements: ['espèces', 'Mastercard', 'Visa', 'Maestro'],
  facilites: ['Parking', 'Terrasse', 'Wifi'],
} as const;

export const services = {
  midi: { label: 'Midi', ouverture: '12:00', fermeture: '13:30', affiche: '12 h 00 à 13 h 30' },
  soir: { label: 'Soir', ouverture: '18:30', fermeture: '21:30', affiche: '18 h 30 à 21 h 30' },
} as const;
export const joursOuverts = ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const horairesListe = [
  { jour: 'Mardi', ouvert: true }, { jour: 'Mercredi', ouvert: true }, { jour: 'Jeudi', ouvert: true },
  { jour: 'Vendredi', ouvert: true }, { jour: 'Samedi', ouvert: true },
  { jour: 'Dimanche', ouvert: false }, { jour: 'Lundi', ouvert: false },
];

export interface Plat { nom: string; description?: string; prix: number; placeholder?: boolean }
export interface Categorie { id: string; titre: string; note?: string; plats: Plat[] }
export const carte: Categorie[] = [
  { id: 'entrees', titre: 'Les entrées', plats: [
    { nom: 'Cœur de ris de veau, poire, champignons, noisettes', prix: 25.9 },
    { nom: 'Croquettes de crevettes grises, bisque', prix: 22 },
    { nom: 'Croquettes au fromage « Comté mi-vieux » affiné Maison Saint-Aubain', prix: 18 },
    { nom: 'Gambas rôties, risotto aux champignons, bisque', prix: 17.5 },
    { nom: 'Os à moelle rôti, chapelure aux herbes, salade de roquette et toast', description: 'Cuisson longue', prix: 17 },
    { nom: 'Saint-Marcellin rôti, chicon, lardons, sésame', prix: 17 },
  ] },
  { id: 'pieces', titre: 'La pièce', plats: [
    { nom: 'Cœur de ris de veau, champignons, crème infusée au lard fumé', prix: 39.9 },
    { nom: 'Magret de canard rôti, pomme et vinaigre de cidre', prix: 33 },
    { nom: 'Rognons de veau, sauce moutarde à l’ancienne', prix: 28 },
    { nom: 'Tartare de bœuf « au couteau », magret fumé, pignons, pickles', prix: 28 },
    { nom: 'Tartare de thon rouge, avocat, edamame, wakamé', prix: 28 },
    { nom: 'Pièce de bœuf irlandais grillée, salade', prix: 27.5 },
    { nom: 'Saumon rôti, crème aux herbes, purée au beurre', prix: 26.9 },
    { nom: 'Gambas rôties, risotto aux champignons des bois, bisque', prix: 26.9 },
    { nom: 'Sauce au choix : béarnaise, poivre vert ou Roquefort', prix: 3 },
  ] },
  { id: 'vegetal', titre: 'Salades, végétarien et végan', plats: [
    { nom: 'Salade de chèvre', description: 'Salade, crottins, lard fumé, miel et noix', prix: 24 },
    { nom: 'Salade végétarienne', description: 'Roquette au balsamique et pesto, légumes du jour grillés', prix: 19.5 },
    { nom: 'Curry jaune de légumes, lait de coco, pommes natures', prix: 19.5 },
  ] },
];
export const prix = (n: number) => `${n.toLocaleString('fr-BE', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2 })} €`;

/** Les plats mis en avant à l'accueil (tous réels, extraits de la carte). */
export const affiches = [
  { nom: 'Cœur de ris de veau', detail: 'poire, champignons, noisettes', prix: 25.9, categorie: 'Entrée' },
  { nom: 'Tartare de bœuf « au couteau »', detail: 'magret fumé, pignons, pickles', prix: 28, categorie: 'La pièce' },
  { nom: 'Gambas rôties', detail: 'risotto aux champignons, bisque', prix: 17.5, categorie: 'Entrée' },
  { nom: 'Croquettes au Comté', detail: 'affiné Maison Saint-Aubain', prix: 18, categorie: 'Entrée' },
  { nom: 'Curry jaune de légumes', detail: 'lait de coco, pommes natures', prix: 19.5, categorie: 'Végétarien' },
];

export const menusAnnexes = [
  { nom: 'Formule Lunch', detail: 'Deux ou trois services ou plat du jour, uniquement le midi. Détail sur la page Facebook du restaurant.' },
  { nom: 'Menu des Artistes', detail: 'Trois services, suggestions de saison. Détail sur la page Facebook du restaurant.' },
];

export const histoire = [
  'Les Coulisses ouvrent en 2010. Le nom dit déjà le lieu : ici, on regarde le service depuis l’envers du décor, là où la salle se prépare avant que le rideau se lève.',
  'Le restaurant a quitté Namur pour la Rue Emile Lessire, à Floreffe, où il sert aujourd’hui une cuisine française de saison : ris de veau, tartare coupé au couteau, gambas rôties, un curry de légumes pour les tables végétariennes.',
  'La maison travaille du mardi au samedi, au déjeuner comme au dîner. Le Comté des croquettes est affiné par la Maison Saint-Aubain.',
];
export const pratique = [
  { titre: 'Venir', texte: 'Rue Emile Lessire 1, 5150 Floreffe. Un parking est à disposition des clients.' },
  { titre: 'S’asseoir', texte: 'Une salle et une terrasse. Le wifi est disponible sur place.' },
  { titre: 'Régler', texte: 'Espèces, Mastercard, Visa ou Maestro.' },
  { titre: 'Les jours fériés', texte: 'Le restaurant ouvre le soir seulement.' },
];
