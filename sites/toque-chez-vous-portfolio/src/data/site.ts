// Tout le contenu du site vit ici. Source : data/restaurants/toque-chez-vous/donnees.json, dossier.md et photos/index.json.
// Aucune donnée inventée : ce qui manque (horaires, prix des formules, avis, GPS) est absent ou annoncé « sur devis ».
// Un champ non prouvé porterait `placeholder: true` ; cette version n'en a besoin que pour l'adresse (voir `adresse`).
import carteJson from './carte.json';

export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }
export type CouleurActivite = 'vert' | 'rose' | 'bleu';
/** Une activité du lieu. Les noms de couleur sont ceux du moteur ; leurs valeurs sont dans tokens.css
 *  (vert = fuchsia du liseré de la veste, rose = rose pâle, bleu = lilas). */
export interface Activite { id: string; nom: string; motItalique: string; couleur: CouleurActivite; accroche: string; reelle: boolean }
export interface Evenement { titre: string; quand: string; heure?: string; activite: string; photo: string; detail: string; lieu: string }
export interface Sticker { texte: string; placeholder: boolean }
export interface PlatMenu { nom: string; lignes: string[]; note: string; prix?: string[] }
export interface CategorieMenu { id: string; titre: string; intro: string; plats: PlatMenu[] }
export interface Etape { titre: string; texte: string }
export interface Prestation { id: string; titre: string; texte: string; photo: string }

export const site = {
  slug: 'toque-chez-vous',
  nom: 'Toque & Chez Vous',
  baseline: "Une expérience que l'on partage.",
  sousTitre: 'Chef privé à domicile · Traiteur premium',
  description:
    "Toque & Chez Vous, chef privé à domicile et traiteur premium en province de Namur : dîners à domicile, entreprises, événements privés, cuisine locale et de saison.",
  url: 'https://toquechezvous.com',
  typeCuisine: 'Cuisine locale et de saison, traiteur',
  // Adresse du site actuel (La Salle sur Demande, Spontin). La BCE indique Chaussée de Liège 966, 5101 Namur,
  // absente du site du client : à confirmer, donc non publiée. Le service se fait chez le client.
  adresse: { rue: 'Chaussée de Dinant', numero: '13', cp: '5530', commune: 'Spontin', pays: 'BE' },
  adressePlaceholder: false,
  telephone: '+32 471 79 10 14',
  email: 'toquechezvous@hotmail.com',
  devis: { outil: 'Fillout', url: 'https://reservationtoquechezvous.fillout.com/t/g3BsZsBBk4us' },
  reseaux: [
    { nom: 'Facebook', url: 'https://www.facebook.com/toquechezvous/' },
    { nom: 'Instagram', url: 'https://www.instagram.com/toque.chezvous/' },
  ] as Reseau[],
  salleSite: 'https://lasallesurdemande.com',
  materielSite: 'https://matossurdemande.be',
  devise: 'Quand c\'est beau, on y va, mais quand c\'est bon, on y revient !',
  manifeste: { avant: 'Le chef vient chez vous, cuisine devant vous, et vous restez ', italique: 'à table', apres: '.' },
  chef: {
    nom: 'Quentin Dupont',
    role: 'Chef et fondateur',
    histoire: [
      "Quentin Dupont est diplômé de l'École Hôtelière Provinciale de Namur depuis 2011, avec le prix de pâtisserie.",
      "Il est passé par L'Atelier de Bossimé, Le Prieuré, L'Écrin Vert, le Cercle de Wallonie et Senza Nome avant de cuisiner chez vous sous son propre nom.",
      "Sa cuisine tient en trois mots : qualité, provenance, fraîcheur. Il travaille avec des producteurs artisanaux et locaux, revisite les classiques et garde une place pour l'insolite et les saveurs d'ailleurs.",
      "En juillet 2025, il a ouvert La Salle sur Demande à Spontin, pour recevoir jusqu'à quarante convives quand la maison ne suffit plus.",
    ],
  },
  valeurs: ['Qualité, provenance et fraîcheur', 'Producteurs artisanaux et locaux', 'Revisiter les classiques', 'Produits locaux et de saison'],
  stickers: [
    { texte: 'Produits locaux et de saison', placeholder: false },
    { texte: 'Menu sur mesure', placeholder: false },
    { texte: 'Cuisine rendue propre', placeholder: false },
  ] as Sticker[],
  activites: [
    { id: 'domicile', nom: 'Chef à domicile', motItalique: 'chez vous', couleur: 'vert', accroche: 'Le dîner, ', reelle: true },
    { id: 'evenements', nom: 'Entreprises et événements', motItalique: 'à partager', couleur: 'rose', accroche: 'Les grandes tablées, ', reelle: true },
    { id: 'salle', nom: 'La Salle sur Demande', motItalique: 'sur demande', couleur: 'bleu', accroche: 'Une salle, ', reelle: true },
  ] as Activite[],
  prestations: [
    { id: 'domicile', titre: 'Chef à domicile', texte: "Un dîner de table d'hôtes dans votre cuisine : le chef arrive avec les produits, cuisine, sert à table et laisse la cuisine propre.", photo: '/photos/chef-service.webp' },
    { id: 'entreprises', titre: 'Entreprises', texte: 'Repas d\'équipe, réception de clients, événement professionnel : menu assis, walking dinner ou buffet.', photo: '/photos/tartare.webp' },
    { id: 'evenements', titre: 'Événements privés', texte: 'Anniversaire, mariage, fête de famille : un menu écrit pour l\'occasion, de quelques convives à la grande tablée.', photo: '/photos/dessert.webp' },
  ] as Prestation[],
  etapes: [
    { titre: 'Demande de devis', texte: 'Vous décrivez votre événement en quelques clics.' },
    { titre: 'Menu sur mesure', texte: 'Le chef propose un menu et un devis détaillé.' },
    { titre: 'Le jour J', texte: 'Il arrive avec les produits, cuisine sur place et sert à table.' },
    { titre: 'Cuisine rendue propre', texte: 'Il range avant de partir : vous ne faites que profiter.' },
  ] as Etape[],
  menus: carteJson.categories as CategorieMenu[],
  fetes: carteJson.fetes as PlatMenu,
  tarifsDevis: 'Tarif sur devis : le prix dépend du nombre de convives, du lieu et du menu.',
  toqueBox: {
    nom: 'La Toque Box',
    phrase: 'La carte cadeau qui offre un repas préparé par un chef, chez soi ou à La Salle sur Demande.',
    montant: 'Montant au choix',
    paniers: { nom: 'Paniers gourmands', prix: 'à partir de 25 €', texte: "Produits locaux sélectionnés par le chef, avec des artisans partenaires à l'honneur, pour des proches, des clients ou des équipes." },
  },
  atelier: {
    nom: 'Atelier Future Maman',
    prix: '75 € par personne, boissons comprises',
    texte: "Conférence « Bien manger enceinte » avec le Dr Julie Dauvillée, gynécologue obstétricienne, puis atelier cuisine avec le futur papa et repas en quatre services, menu adapté sans alcool.",
    prochaine: 'mardi 8 décembre à 18h, à La Salle sur Demande',
    suivante: 'fin janvier, date à annoncer',
  },
  salle: {
    nom: 'La Salle sur Demande',
    capacite: "Jusqu'à 40 personnes",
    atouts: ['Écran', 'Wi-Fi', 'Salle modulable', 'Parking aisé'],
    texte: "Ouverte en juillet 2025 à Spontin, la salle accueille vos repas, réunions et fêtes. Le chef y cuisine, à la demande, pour la tablée entière.",
  },
  evenements: [
    { titre: 'Atelier Future Maman', quand: '8 déc', heure: '18:00', activite: 'salle', photo: '/photos/mise-en-bouche.webp', detail: 'Conférence, atelier cuisine et repas en quatre services. Deuxième session fin janvier, date à annoncer.', lieu: 'La Salle sur Demande, Spontin' },
    { titre: 'After Work de Noël', quand: '7 au 17 déc', activite: 'salle', photo: '/photos/siphon.webp', detail: 'Bar et tapas à La Salle sur Demande, pendant dix jours avant Noël. Horaires sur le site de la salle.', lieu: 'La Salle sur Demande, Spontin' },
    { titre: 'Menu des fêtes', quand: '24, 25, 31 déc', activite: 'evenements', photo: '/photos/asperges.webp', detail: 'Le menu traiteur des fêtes : thon rouge, foie gras, raviole de homard, volaille farcie, bûche. À partir de 58 €.', lieu: 'Traiteur, chez vous' },
  ] as Evenement[],
  photos: [
    { src: '/photos/sauce-versee.webp', alt: 'Une sauce versée sur une pièce de viande, dans une assiette sombre', largeur: 1800, hauteur: 1201, placeholder: false },
    { src: '/photos/chef-fleur.webp', alt: 'Le chef, en veste noire à liseré rose, pose une fleur comestible en extérieur', largeur: 1112, hauteur: 1600, placeholder: false },
    { src: '/photos/chef-service.webp', alt: 'Le chef en veste noire porte une assiette dans une salle en briques', largeur: 1066, hauteur: 1600, placeholder: false },
    { src: '/photos/chef-dressage.webp', alt: 'Le chef dresse une assiette, un long moulin en bois posé sur la table', largeur: 1066, hauteur: 1600, placeholder: false },
    { src: '/photos/mise-en-bouche.webp', alt: 'Mises en bouche dans un coffret en bois : verrine et crème brûlée, la main du chef', largeur: 1066, hauteur: 1600, placeholder: false },
    { src: '/photos/rouleaux-saumon.webp', alt: 'Rouleaux de saumon et légumes dans un bol sombre', largeur: 1066, hauteur: 1600, placeholder: false },
    { src: '/photos/assiette-sauce.webp', alt: 'Assiette bleue : concombre, carottes et purée orange, sauce versée', largeur: 1066, hauteur: 1600, placeholder: false },
    { src: '/photos/tartare.webp', alt: 'Un tartare dressé sur une assiette blanche tenue à deux mains', largeur: 1600, hauteur: 1600, placeholder: false },
    { src: '/photos/croquette.webp', alt: 'Une croquette dans un bol, sauce orange, tenu à deux mains', largeur: 1066, hauteur: 1600, placeholder: false },
    { src: '/photos/dessert.webp', alt: 'Un dessert en cours de dressage sur une assiette blanche', largeur: 1066, hauteur: 1600, placeholder: false },
    { src: '/photos/asperges.webp', alt: 'Bol en céramique : asperges, fleurs comestibles et tuile', largeur: 1066, hauteur: 1600, placeholder: false },
    { src: '/photos/siphon.webp', alt: 'Mousse au siphon sur une assiette noire, fleurs comestibles', largeur: 1600, hauteur: 1600, placeholder: false },
    { src: '/photos/toque-box.webp', alt: 'Carte cadeau « Toque Box » noire avec un ruban rose', largeur: 1600, hauteur: 1066, placeholder: false },
  ] as Photo[],
};

export const activiteDe = (id: string) => {
  const a = site.activites.find((x) => x.id === id);
  if (!a) throw new Error(`Activité inconnue : ${id}`);
  return a;
};

/** Photo par chemin (erreur explicite si le chemin n'existe pas). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}

export const adresseLigne = () => `${site.adresse.rue} ${site.adresse.numero}, ${site.adresse.cp} ${site.adresse.commune}`;
export const telHref = () => `tel:${site.telephone.replace(/\s+/g, '')}`;
export const mailHref = () => `mailto:${site.email}`;
