// Tout le contenu du site vit ici. Source : data/restaurants/coulisses-de-namur/{dossier.md,donnees.json,photos/index.json}.
// Une donnée, un drapeau : `placeholder: true` ne vaut que pour le champ qu'il accompagne. Toute sous-donnée non
// prouvée par le dossier a son propre drapeau et une marque visible là où elle s'affiche (« exemple », « illustratif »).
// Équipe, avis cités, boissons, desserts, bon cadeau, privatisation : absents du dossier, donc absents du site (aucune invention).

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';
export type Service = 'midi' | 'soir';
export type Badge = 'végé' | 'maison' | 'local';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat {
  nom: string;
  description: string;
  prix: string | null; // null = prix non publié
  placeholder: boolean;
  badges?: Badge[];
  apercu?: string; // photo 4:5 dans public/photos (aucune assiette disponible : non utilisé)
}
export interface Categorie {
  categorie: string;
  service: Service | 'tous';
  exemple: boolean;
  note?: string;
  prix?: string;
  plats: Plat[];
}
export interface Menu { nom: string; prix: string | null; mention?: string; description: string; quand: string; placeholder: boolean }
export interface Note { source: string; valeur: string; nombre: string }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }
export interface Suggestion { jour: Jour; texte: string; prix: string | null; placeholder: boolean }

export interface Restaurant {
  slug: string;
  nom: string;
  nomLignes: [string, string];
  baseline: string;
  description: string;
  url: string;
  typeCuisine: string;
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string };
  acces: { texte: string; placeholder: boolean }[];
  geo: { lat: number; lon: number };
  telephone: string;
  telephoneNoel: string;
  reservation: { outil: string; url: string; note: string };
  horaires: Horaire[];
  reseaux: Reseau[];
  suggestions: Suggestion[];
  carte: Categorie[];
  menus: Menu[];
  histoire: string[];
  notes: Note[]; // synthèse de notes publiques, non vérifiée : affichée avec la marque « à confirmer »
  photos: Photo[];
  motsSalle: string[];
  valeurs: string[];
}

const photo = (src: string, alt: string, largeur: number, hauteur: number, placeholder = false): Photo => ({ src, alt, largeur, hauteur, placeholder });
const reel = (nom: string, description = '', prix: string | null = null, badges?: Badge[]): Plat => ({ nom, description, prix, placeholder: false, badges });

export const site: Restaurant = {
  slug: 'coulisses-de-namur',
  nom: 'Les Coulisses',
  nomLignes: ['Les', 'Coulisses'],
  baseline: 'Cuisine française de saison, à Floreffe. Midi et soir, du mardi au samedi.',
  description:
    'Les Coulisses, restaurant à Floreffe : la carte de saison, les formules du midi, les horaires et la réservation, lus en un coup d\'œil.',
  url: 'https://lescoulissesdenamur.be',
  typeCuisine: 'Cuisine française et belge de saison',
  adresse: { rue: 'Rue Emile Lessire', numero: '1', cp: '5150', commune: 'Floreffe', pays: 'BE' },
  acces: [
    { texte: 'Le restaurant a déménagé : il vous accueille Rue Emile Lessire 1, à Floreffe.', placeholder: false },
    { texte: 'Parking, terrasse et wifi sur place.', placeholder: false },
    { texte: 'Paiement par espèces, Mastercard, Visa ou Maestro.', placeholder: false },
    { texte: 'Les jours fériés, le restaurant ouvre le soir seulement.', placeholder: false },
  ],
  geo: { lat: 50.4272098, lon: 4.7562715 },
  telephone: '081/83.43.83',
  telephoneNoel: '0485/48.88.83',
  reservation: { outil: 'Resto.be', url: 'https://www.resto.be/restaurant/namur/5000-namur/45521-les-coulisses/', note: 'Réservation en ligne via Resto.be, ou par téléphone.' },
  horaires: [
    { jour: 'lundi', creneaux: [], note: 'fermé' },
    { jour: 'mardi', creneaux: [{ ouverture: '12:00', fermeture: '13:30' }, { ouverture: '18:30', fermeture: '21:30' }] },
    { jour: 'mercredi', creneaux: [{ ouverture: '12:00', fermeture: '13:30' }, { ouverture: '18:30', fermeture: '21:30' }] },
    { jour: 'jeudi', creneaux: [{ ouverture: '12:00', fermeture: '13:30' }, { ouverture: '18:30', fermeture: '21:30' }] },
    { jour: 'vendredi', creneaux: [{ ouverture: '12:00', fermeture: '13:30' }, { ouverture: '18:30', fermeture: '21:30' }] },
    { jour: 'samedi', creneaux: [{ ouverture: '12:00', fermeture: '13:30' }, { ouverture: '18:30', fermeture: '21:30' }] },
    { jour: 'dimanche', creneaux: [], note: 'fermé' },
  ],
  reseaux: [{ nom: 'Facebook', url: 'https://www.facebook.com/LesCoulissesNamur/' }],
  // Suggestions du jour : illustratives (le calendrier réel des suggestions n'est pas connu). Les plats viennent de la carte ; les jours fermés sont réels.
  suggestions: [
    { jour: 'lundi', texte: 'Fermé le lundi. Rendez-vous mardi, midi ou soir.', prix: null, placeholder: false },
    { jour: 'mardi', texte: 'Os à moelle rôti, chapelure aux herbes, salade de roquette', prix: '17 €', placeholder: true },
    { jour: 'mercredi', texte: 'Tartare de bœuf « au couteau », magret fumé, pignons, pickles', prix: '28 €', placeholder: true },
    { jour: 'jeudi', texte: 'Curry jaune de légumes, lait de coco', prix: '19,50 €', placeholder: true },
    { jour: 'vendredi', texte: 'Gambas rôties, risotto aux champignons des bois, bisque', prix: '26,90 €', placeholder: true },
    { jour: 'samedi', texte: 'Cœur de ris de veau, champignons, crème infusée au lard fumé', prix: '39,90 €', placeholder: true },
    { jour: 'dimanche', texte: 'Fermé le dimanche. On se retrouve mardi.', prix: null, placeholder: false },
  ],
  carte: [
    {
      categorie: 'Le midi',
      service: 'midi',
      exemple: false,
      note: 'Carte exclusivement le midi. Le détail de la formule et du plat du jour est publié sur la page Facebook du restaurant.',
      plats: [reel('Formule lunch, deux ou trois services'), reel('Plat du jour')],
    },
    {
      categorie: 'Les entrées',
      service: 'tous',
      exemple: false,
      plats: [
        reel('Cœur de ris de veau, poire, champignons, noisettes', '', '25,90 €'),
        reel('Croquettes au fromage « Comté mi-vieux » affiné Maison Saint-Aubain', '', '18 €'),
        reel('Os à moelle rôti, chapelure aux herbes, salade de roquette & toast', 'cuisson longue', '17 €'),
        reel('Gambas rôties, risotto aux champignons, bisque', '', '17,50 €'),
        reel('Saint-Marcellin rôti, chicon, lardons, sésame', '', '17 €'),
        reel('Croquettes de crevettes grises, bisque', '', '22 €'),
      ],
    },
    {
      categorie: 'La pièce',
      service: 'tous',
      exemple: false,
      plats: [
        reel('Saumon rôti, crème aux herbes, purée au beurre', '', '26,90 €'),
        reel('Gambas rôties, risotto aux champignons des bois, bisque', '', '26,90 €'),
        reel('Cœur de ris de veau, champignons, crème infusée au lard fumé', '', '39,90 €'),
        reel('Rognons de veau, sauce moutarde à l\'ancienne', '', '28 €'),
        reel('Tartare de bœuf « au couteau », magret fumé, pignons, pickles', '', '28 €'),
        reel('Tartare de thon rouge, avocat, edamame, wakamé', '', '28 €'),
        reel('Magret de canard rôti, pomme & vinaigre de cidre', '', '33 €'),
        reel('Pièce de bœuf irlandais grillée, salade', '', '27,50 €'),
        reel('Sauce au choix', 'béarnaise, poivre vert ou Roquefort', '3 €'),
      ],
    },
    {
      categorie: 'Salades, végétarien et végan',
      service: 'tous',
      exemple: false,
      plats: [
        reel('Salade végétarienne', 'roquette au balsamique & pesto, légumes du jour grillés', '19,50 €', ['végé']),
        reel('Curry jaune de légumes, lait de coco, pommes natures', '', '19,50 €', ['végé']),
        reel('Salade de chèvre', 'salade, crottins, lard fumé, miel & noix', '24 €'),
      ],
    },
  ],
  menus: [
    { nom: 'Formule lunch', prix: null, mention: '2 ou 3 services', quand: 'Le midi, du mardi au samedi', description: 'Carte exclusivement le midi : formule en deux ou trois services et plat du jour. Détail et prix sur la page Facebook du restaurant.', placeholder: false },
    { nom: 'Menu des Artistes', prix: null, mention: '3 services', quand: 'Suggestions de saison', description: 'Menu en trois services composé de suggestions de saison. Détail et prix sur la page Facebook du restaurant.', placeholder: false },
    { nom: 'Menu de Noël à emporter, 3 services', prix: '49 €', quand: 'Retrait le 24 décembre, commande avant le 21 (année à confirmer)', description: 'Ravioles de homard sauce Nantua et/ou foie gras de canard, pain d\'épices, chutney et/ou noix de Saint-Jacques snackées ; volaille jaune basse température, poisson du jour ou biche de nos Ardennes ; coco-mangue-passion en bûche ou moelleux au chocolat Callebaut.', placeholder: false },
    { nom: 'Menu de Noël à emporter, 4 services', prix: '64 €', quand: 'Retrait le 24 décembre, commande avant le 21 (année à confirmer)', description: 'Le menu de Noël en trois services, avec deux entrées.', placeholder: false },
    { nom: 'Menu enfant de Noël', prix: '25 €', quand: 'À emporter, mêmes dates (à confirmer)', description: 'Scampis tomate-crème ou croquette de fromage ; volaille jaune ou poisson du jour, légumes, purée ; moelleux au chocolat Callebaut.', placeholder: false },
  ],
  histoire: [
    'Ouvertes depuis 2010, Les Coulisses ont déménagé : la maison vous accueille aujourd\'hui Rue Emile Lessire 1, à Floreffe, avec sa terrasse et son parking.',
    'Sa carte suit les saisons : cœur de ris de veau, tartare de bœuf « au couteau », gambas rôties et risotto, croquettes au Comté affiné Maison Saint-Aubain. Les plats végétariens et végan, dont un curry jaune de légumes, y ont leur place.',
    'Le midi, une carte à part avec une formule lunch en deux ou trois services. Le soir, la cuisine est ouverte de 18h30 à 21h30. Le wifi est à disposition.',
  ],
  notes: [
    { source: 'Resto.be', valeur: '9,1 sur 10', nombre: '407 avis' },
    { source: 'Tablebooker', valeur: '9,2 sur 10', nombre: '162 avis' },
    { source: 'Tripadvisor', valeur: '4,3 sur 5', nombre: '123 avis' },
    { source: 'Restaurant Guru', valeur: '4,6 sur 5', nombre: '680 avis' },
  ],
  photos: [
    photo('/photos/salle-murs-rouges.webp', 'Salle aux murs rouge et blanc, cubes rouges et crème, tableaux', 400, 295),
    photo('/photos/bar-salle.webp', 'Le bar et la salle, vue large', 760, 263),
    photo('/photos/table-lampes.webp', 'Table dressée, lampes, orchidée et stores en bois', 400, 266),
    photo('/photos/coin-banquettes.webp', 'Coin de salle, tableau et banquettes', 228, 340),
    photo('/photos/table-fenetre.webp', 'Table dressée près de la fenêtre, lampes', 226, 340),
    photo('/photos/salle-ardoise.webp', 'Salle, ardoise murale et verres', 226, 340),
    photo('/photos/comptoir-tabourets.webp', 'Salle au mur mauve, comptoir et tabourets', 440, 299),
    photo('/photos/ardoise-detail.webp', 'Détail de l\'ardoise « Les Coulisses »', 400, 266),
    photo('/photos/table-chaises-rouges.webp', 'Table, chaises rouges et tableau', 280, 299),
    photo('/photos/terrasse-enseigne.webp', 'Terrasse, clients attablés sous l\'enseigne « Les Coulisses »', 240, 276),
    photo('/photos/terrasse-duvel.webp', 'Terrasse, parasols Duvel et ardoise', 400, 276),
  ],
  motsSalle: ['Salle', 'Bar', 'Terrasse'],
  valeurs: ['Cuisine de saison', 'Plats végétariens et végan', 'Parking, terrasse et wifi'],
};

/** Photo par chemin (erreur explicite si le chemin n'existe pas). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}

export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;
export const horaireTexte = (h: Horaire) => (h.creneaux.length ? h.creneaux.map((c) => `${c.ouverture} à ${c.fermeture}`).join(', ') : h.note || 'fermé');
/** Numéro belge local (081/83.43.83) -> international (+3281834383). */
export const telIntl = (t: string) => '+32' + t.replace(/[^0-9]/g, '').replace(/^0/, '');
export const telHref = (r: Restaurant = site) => `tel:${telIntl(r.telephone)}`;
export const carteDe = (service: Service) => site.carte.filter((c) => c.service === service || c.service === 'tous');
/** Créneau d'un service pour un jour : 'midi' = ouverture avant 15:00. */
export const creneauService = (h: Horaire, s: Service) => h.creneaux.find((c) => (s === 'midi' ? c.ouverture < '15:00' : c.ouverture >= '15:00')) || null;
/** Libellé statique des services (repli sans JS de la barre d'état). */
export const servicesTexte = () => {
  const midi = site.horaires.filter((h) => creneauService(h, 'midi')).map((h) => h.jour);
  const soir = site.horaires.filter((h) => creneauService(h, 'soir')).map((h) => h.jour);
  const plage = (j: string[]) => `du ${j[0]} au ${j[j.length - 1]}`;
  return plage(midi) === plage(soir) ? `Midi et soir, ${plage(soir)}` : `Le soir ${plage(soir)}, le midi ${plage(midi)}`;
};
