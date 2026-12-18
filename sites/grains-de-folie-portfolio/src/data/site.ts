// Tout le contenu du site vit ici. Source : data/restaurants/grains-de-folie/ (donnees.json, dossier.md, photos/index.json).
// Les trous des données réelles (prix, avis, réseaux, horaires) sont nuls ou marqués `placeholder: true`.
import photosJson from './photos.json';

export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }
export type CouleurActivite = 'orange' | 'rose' | 'bleu';
/** Une « vie » du traiteur : un aplat de couleur regroupant une ou deux formules. */
export interface Activite { id: string; nom: string; motItalique: string; couleur: CouleurActivite; accroche: string; reelle: boolean }
export interface Formule { id: string; nom: string; activite: string; description: string; lignes: string[]; photo: string; prix: string | null; detailAVenir: boolean }
export interface Concept { nom: string; lieu: string; description: string; photo: string; placeholder: boolean }
export interface Salle { nom: string; lieu: string | null }
export interface Membre { nom: string; role: string; source: string }
export interface Sticker { texte: string; placeholder: boolean }

export interface Traiteur {
  slug: string;
  nom: string;
  baseline: string;
  description: string; // meta description par défaut (50 à 160 caractères)
  url: string; // site actuel du client
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string };
  adresseSite: { rue: string; numero: string; cp: string; commune: string };
  telephone: { valeur: string; placeholder: boolean };
  telephoneAlt: string; // second numéro trouvé (fiche entreprise), à confirmer
  email: { valeur: string; placeholder: boolean };
  devis: { outil: string; url: string };
  zone: string[];
  reseaux: Reseau[];
  histoire: string[];
  equipe: Membre[];
  valeurs: string[];
  photos: Photo[];
  activites: Activite[];
  formules: Formule[];
  concepts: Concept[];
  salles: Salle[];
  references: string[];
  stickers: Sticker[];
  manifeste: { avant: string; italique: string; apres: string };
}

export const site: Traiteur = {
  slug: 'grains-de-folie',
  nom: 'Grains de Folie',
  baseline: "Créateur d'émotions culinaires",
  description:
    "Grains de Folie, traiteur événementiel à Namur : buffets, dîner assis, walking dinner, garden party et food truck, en Belgique, en France et au Luxembourg.",
  url: 'https://www.grains-de-folie.be',
  adresse: { rue: "Rue des Pieds d'Alouette", numero: '39', cp: '5100', commune: 'Namur', pays: 'BE' },
  adresseSite: { rue: 'Rue de la Croix Limont', numero: '11', cp: '5590', commune: 'Ciney' },
  telephone: { valeur: '+32 490 11 25 52', placeholder: false },
  telephoneAlt: '+32 497 02 13 46',
  email: { valeur: 'info@grains-de-folie.be', placeholder: false },
  devis: { outil: 'Formulaire de devis du site actuel', url: 'https://www.grains-de-folie.be/devis/' },
  zone: ['Belgique', 'France', 'Luxembourg'],
  reseaux: [],
  histoire: [
    "Grains de Folie est né de la rencontre de deux acteurs de l'événementiel, Vincent et Pierre, et d'un professionnel de la restauration, Bruno.",
    "Ils se sont croisés lors du restaurant éphémère Les Serres d'Hiver, au Domaine de Béronsart. De cette saison à trois est venue l'envie de monter un traiteur qui ressemble à ce qu'ils aiment organiser : des tables généreuses, du personnel qualifié et des produits locaux de qualité.",
    "Aujourd'hui, l'équipe accompagne les entreprises et les particuliers, de l'idée du menu au choix de la salle, avec location de matériel si besoin. Chaque événement est conçu sur mesure et s'adapte au budget.",
  ],
  equipe: [
    { nom: 'Frédérique Knapen', role: 'Event manager, commerciale entreprises', source: 'page contact du site actuel' },
    { nom: 'Pierre-Emmanuel Coppens', role: 'Responsable opérationnel, commercial particuliers', source: 'page contact du site actuel' },
  ],
  valeurs: ['Produits locaux de qualité', 'Du sur mesure, pas de menu imposé', 'Une flexibilité selon votre budget', 'Du personnel qualifié au service'],
  photos: photosJson as Photo[],
  manifeste: { avant: "Buffets, tablées, cocktails ou food truck : on met la même envie dans chaque événement, celle de créer des ", italique: 'émotions', apres: ' culinaires.' },
  activites: [
    { id: 'table', nom: 'À table', motItalique: 'table', couleur: 'orange', accroche: 'Buffet ou dîner assis, tout le monde à', reelle: true },
    { id: 'cocktail', nom: 'Debout', motItalique: 'verre en main', couleur: 'rose', accroche: 'Walking dinner, garden party : on circule,', reelle: true },
    { id: 'rue', nom: 'En route', motItalique: 'à vous', couleur: 'bleu', accroche: 'Food truck : la cuisine vient', reelle: true },
  ],
  formules: [
    {
      id: 'buffet', nom: 'Buffet chaud et froid', activite: 'table',
      description: 'Des buffets chauds ou froids, thématiques, que chacun vient composer à son rythme.',
      lignes: ['Buffet chaud ou froid, à thème', 'Street food', 'Buffet personnalisé'],
      photo: '/photos/buffet-chaud-service.webp', prix: null, detailAVenir: false,
    },
    {
      id: 'diner-assis', nom: 'Dîner assis', activite: 'table',
      description: 'Un menu sur mesure en plusieurs services, servi à table.',
      lignes: ['Menu écrit pour votre événement', 'Plusieurs services', 'Service à table par du personnel qualifié'],
      photo: '/photos/table-verres-assiette.webp', prix: null, detailAVenir: false,
    },
    {
      id: 'walking-dinner', nom: 'Walking dinner', activite: 'cocktail',
      description: 'Un cocktail dînatoire : des buffets et des bouchées servies pendant que les invités circulent.',
      lignes: ['Buffets', 'Bouchées servies au plateau', 'Verrines et amuse-bouche'],
      photo: '/photos/plateau-bouchees-cocktail.webp', prix: null, detailAVenir: false,
    },
    {
      id: 'garden-party', nom: 'Garden party', activite: 'cocktail',
      description: 'La formule en plein air du traiteur, pour recevoir dehors quand la saison s’y prête.',
      lignes: ['Le détail de la formule est à confirmer avec l’équipe'],
      photo: '/photos/table-terrasse-guirlandes.webp', prix: null, detailAVenir: true,
    },
    {
      id: 'food-truck', nom: 'Food truck', activite: 'rue',
      description: 'Un food truck qui sert sur place, pour une soirée décontractée.',
      lignes: ['Service au comptoir du camion', 'Cuisine de rue'],
      photo: '/photos/food-truck-sandwich.webp', prix: null, detailAVenir: false,
    },
  ],
  concepts: [
    {
      nom: "Les Serres d'Hiver", lieu: 'Domaine de Béronsart, Gesves',
      description: "Un restaurant éphémère d'hiver. C'est là que les fondateurs de Grains de Folie se sont rencontrés.",
      photo: '/photos/serre-table-dressee.webp', placeholder: false,
    },
    {
      nom: "Le Cocon d'Hiver", lieu: 'Ferme de Mehaignoul, Meux',
      description: "Un second concept éphémère d'hiver, installé dans une ferme.",
      photo: '/photos/repas-table-longue.webp', placeholder: false,
    },
  ],
  salles: [
    { nom: 'Domaine de Béronsart', lieu: 'Gesves' },
    { nom: 'Château Lavaux Sainte-Anne', lieu: 'Rochefort' },
    { nom: 'La Bourse de Bruxelles', lieu: 'Bruxelles' },
    { nom: 'Château de Beez', lieu: 'Beez' },
    { nom: "Château de Vivier l'Agneau", lieu: 'Courrière' },
    { nom: 'Brasserie de Bertinchamps', lieu: 'Gembloux' },
    { nom: 'Château de Bioul', lieu: 'Bioul' },
    { nom: 'Château de Bossière', lieu: 'Mettet' },
    { nom: 'Château de Mirwart', lieu: 'Mirwart' },
    { nom: 'Château-fort de Feluy', lieu: 'Feluy' },
    { nom: "Les Serres d'Antiémont", lieu: 'Marche-en-Famenne' },
  ],
  references: ['Steveny', 'UCM', 'ADN', 'Belfius', 'Defrancq', 'BEP', 'Delsart', 'EDF', 'Materne', 'TEC'],
  stickers: [
    { texte: 'Produits locaux', placeholder: false },
    { texte: 'Sur mesure', placeholder: false },
    { texte: 'Personnel qualifié', placeholder: false },
  ],
};

export const activiteDe = (id: string): Activite => {
  const a = site.activites.find((x) => x.id === id);
  if (!a) throw new Error(`Activité inconnue : ${id}`);
  return a;
};
export const formulesDe = (activite: string) => site.formules.filter((f) => f.activite === activite);

/** Photo par chemin (erreur explicite si le chemin n'existe pas). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}
/** Variante réduite si elle existe (le script de photos ne la crée que si la source dépasse la largeur). */
export const variante = (p: Photo, w: 640 | 960) => (p.largeur > w ? p.src.replace('.webp', `-${w}.webp`) : p.src);

export const adresseLigne = (r: Traiteur = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;
export const telHref = (r: Traiteur = site) => `tel:${r.telephone.valeur.replace(/\s+/g, '')}`;
