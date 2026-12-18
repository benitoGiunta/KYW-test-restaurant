// Tout le contenu vit ici. Source : data/restaurants/grains-de-folie/ (donnees.json, dossier.md, photos/index.json, site actuel).
// Rien d'inventé : prix, horaires, avis, réseaux restent absents ; ce qui est à confirmer est marqué `aConfirmer`.
import photosJson from './photos.json';

export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Formule { id: string; nom: string; description: string; lignes: string[]; photo: string; detailAVenir: boolean }
export interface Concept { nom: string; lieu: string; description: string; photo: string }
export interface Salle { nom: string; lieu: string }

const photos = photosJson as Photo[];

export const site = {
  slug: 'grains-de-folie',
  nom: 'Grains de Folie',
  baseline: 'Créateur d’émotions culinaires',
  description:
    'Grains de Folie, traiteur événementiel à Namur : buffets, dîner assis, walking dinner, garden party et food truck, en Belgique, en France et au Luxembourg.',
  urlActuelle: 'https://www.grains-de-folie.be',
  devisActuel: 'https://www.grains-de-folie.be/devis/',
  adresse: { rue: 'Rue des Pieds d’Alouette', numero: '39', cp: '5100', commune: 'Namur' },
  adresseSite: { rue: 'Rue de la Croix Limont', numero: '11', cp: '5590', commune: 'Ciney' },
  telephone: '+32 490 11 25 52',
  telephoneAlt: '+32 497 02 13 46',
  email: 'info@grains-de-folie.be',
  zone: ['Belgique', 'France', 'Luxembourg'],
  histoire: [
    'Grains de Folie est né de la rencontre de deux acteurs de l’événementiel, Vincent et Pierre, et d’un professionnel de la restauration, Bruno.',
    'Ils se sont croisés lors du restaurant éphémère Les Serres d’Hiver, au Domaine de Béronsart. De cette saison à trois est venue l’envie de monter un traiteur qui ressemble à ce qu’ils aiment organiser : des tables généreuses, du personnel qualifié et des produits locaux de qualité.',
    'Aujourd’hui, l’équipe accompagne les entreprises et les particuliers, de l’idée du menu au choix de la salle, avec location de matériel si besoin. Chaque événement est conçu sur mesure et s’adapte au budget.',
  ],
  equipe: [
    { nom: 'Frédérique Knapen', role: 'Event manager, commerciale entreprises' },
    { nom: 'Pierre-Emmanuel Coppens', role: 'Responsable opérationnel, commercial particuliers' },
  ],
  // Particuliers : une étiquette Bevan, un fait (dossier.md « Matière à site » et site actuel).
  particularites: [
    { label: 'Produits', fait: 'Locaux, de qualité' },
    { label: 'Menu', fait: 'Sur mesure, jamais imposé' },
    { label: 'Budget', fait: 'Une flexibilité selon votre budget' },
    { label: 'Service', fait: 'Du personnel qualifié' },
    { label: 'Matériel', fait: 'Location possible' },
    { label: 'Salles', fait: 'Onze lieux partenaires, conseil au choix' },
  ],
  formules: [
    {
      id: 'buffet', nom: 'Buffet chaud et froid',
      description: 'Des buffets chauds ou froids, thématiques, que chacun vient composer à son rythme.',
      lignes: ['Buffet chaud ou froid, à thème', 'Street food', 'Buffet personnalisé'],
      photo: 'buffet-chaud-service', detailAVenir: false,
    },
    {
      id: 'diner-assis', nom: 'Dîner assis',
      description: 'Un menu sur mesure en plusieurs services, servi à table.',
      lignes: ['Menu écrit pour votre événement', 'Plusieurs services', 'Service à table par du personnel qualifié'],
      photo: 'table-verres-assiette', detailAVenir: false,
    },
    {
      id: 'walking-dinner', nom: 'Walking dinner',
      description: 'Un cocktail dînatoire : des buffets et des bouchées servies pendant que les invités circulent.',
      lignes: ['Buffets', 'Bouchées servies au plateau', 'Verrines et amuse-bouche'],
      photo: 'plateau-bouchees-cocktail', detailAVenir: false,
    },
    {
      id: 'garden-party', nom: 'Garden party',
      description: 'La formule en plein air du traiteur, pour recevoir dehors quand la saison s’y prête.',
      lignes: ['Le détail de la formule est à confirmer avec l’équipe'],
      photo: 'table-terrasse-guirlandes', detailAVenir: true,
    },
    {
      id: 'food-truck', nom: 'Food truck',
      description: 'Un food truck qui sert sur place, pour une soirée décontractée.',
      lignes: ['Service au comptoir du camion', 'Cuisine de rue'],
      photo: 'food-truck-sandwich', detailAVenir: false,
    },
  ] as Formule[],
  concepts: [
    {
      nom: 'Les Serres d’Hiver', lieu: 'Domaine de Béronsart, Gesves',
      description: 'Un restaurant éphémère d’hiver. C’est là que les fondateurs de Grains de Folie se sont rencontrés.',
      photo: 'serre-table-dressee',
    },
    {
      nom: 'Le Cocon d’Hiver', lieu: 'Ferme de Mehaignoul, Meux',
      description: 'Un second concept éphémère d’hiver, installé dans une ferme.',
      photo: 'repas-table-longue',
    },
  ] as Concept[],
  salles: [
    { nom: 'Domaine de Béronsart', lieu: 'Gesves' },
    { nom: 'Château Lavaux Sainte-Anne', lieu: 'Rochefort' },
    { nom: 'La Bourse de Bruxelles', lieu: 'Bruxelles' },
    { nom: 'Château de Beez', lieu: 'Beez' },
    { nom: 'Château de Vivier l’Agneau', lieu: 'Courrière' },
    { nom: 'Brasserie de Bertinchamps', lieu: 'Gembloux' },
    { nom: 'Château de Bioul', lieu: 'Bioul' },
    { nom: 'Château de Bossière', lieu: 'Mettet' },
    { nom: 'Château de Mirwart', lieu: 'Mirwart' },
    { nom: 'Château-fort de Feluy', lieu: 'Feluy' },
    { nom: 'Les Serres d’Antiémont', lieu: 'Marche-en-Famenne' },
  ] as Salle[],
  references: ['Steveny', 'UCM', 'ADN', 'Belfius', 'Defrancq', 'BEP', 'Delsart', 'EDF', 'Materne', 'TEC'],
};

/** Nombre de salles partenaires : constante annoncée, vérifiée contre la liste. */
export const NB_SALLES = 11;
if (site.salles.length !== NB_SALLES) throw new Error('Liste des salles incohérente avec NB_SALLES');

export const adresseLigne = `${site.adresse.rue} ${site.adresse.numero}, ${site.adresse.cp} ${site.adresse.commune}`;
export const adresseSiteLigne = `${site.adresseSite.rue} ${site.adresseSite.numero}, ${site.adresseSite.cp} ${site.adresseSite.commune}`;
export const telHref = `tel:${site.telephone.replace(/\s+/g, '')}`;
export const mailHref = `mailto:${site.email}`;

/** Photo par nom de fichier sans extension (erreur explicite si inconnue). */
export function photo(nom: string): Photo {
  const p = photos.find((x) => x.src === `/photos/${nom}.webp`);
  if (!p) throw new Error(`Photo inconnue : ${nom}`);
  return p;
}
