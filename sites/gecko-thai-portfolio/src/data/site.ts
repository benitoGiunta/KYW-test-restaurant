// Tout le contenu du site Gecko Thai Kitchen vit ici. Sources : data/restaurants/gecko-thai/ (donnees.json, dossier.md,
// site-actuel/ pour les descriptions des plats principaux, photos/index.json). Aucune donnée inventée : ce qui manque
// (avis, réseaux, photos de salle) n'est pas affiché. Hypothèse : Namur est l'établissement principal du site (en-tête,
// pied de page, schema.org) ; Grez-Doiceau (siège BCE) a les mêmes droits sur chaque page.
import type { CartePlat } from './types';
export type { Tarif, CartePlat, Categorie } from './types';
export { carteCategories, boissons } from './carte';
import { carteCategories } from './carte';

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';
export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Couche { numero: string; nom: string; detail: string }
export interface Etape { titre: string; texte: string }
export interface Etablissement {
  id: 'namur' | 'grez-doiceau';
  nom: string; // « Namur »
  adresse: { rue: string; numero: string; cp: string; commune: string; repere: string };
  geo: { lat: number; lon: number };
  telephone: string; // format international
  horaires: Horaire[];
  horairesResume: string;
  commande: { texte: string; url: string | null };
  etapes: Etape[];
  equipe: string[]; // prénoms cités par le site officiel (accueil)
  equipePhoto: string;
}

const photo = (src: string, alt: string, largeur: number, hauteur: number): Photo => ({ src, alt, largeur, hauteur, placeholder: false });
const h = (jour: Jour, ...c: [string, string][]): Horaire => ({ jour, creneaux: c.map(([ouverture, fermeture]) => ({ ouverture, fermeture })) });
const ferme = (jour: Jour, note = 'fermé'): Horaire => ({ jour, creneaux: [], note });

const namur: Etablissement = {
  id: 'namur',
  nom: 'Namur',
  adresse: { rue: 'Rue de la Halle', numero: '1', cp: '5000', commune: 'Namur', repere: 'au cœur de la vieille ville, rue piétonne' },
  geo: { lat: 50.4629531, lon: 4.8655261 },
  telephone: '+32 81 41 48 88',
  horaires: [
    ferme('lundi'),
    h('mardi', ['11:30', '14:30'], ['17:30', '21:30']),
    h('mercredi', ['11:30', '14:30'], ['17:30', '21:30']),
    h('jeudi', ['11:30', '14:30'], ['17:30', '21:30']),
    h('vendredi', ['11:30', '14:30'], ['17:30', '21:30']),
    h('samedi', ['11:30', '14:30'], ['17:30', '21:30']),
    ferme('dimanche'),
  ],
  horairesResume: 'Mardi au samedi, midi et soir',
  commande: { texte: 'Par téléphone ou sur place.', url: null },
  etapes: [
    { titre: 'Choisissez', texte: 'Cornet, boîte ou assiette sur place : le prix suit le format et l’accompagnement.' },
    { titre: 'Commandez', texte: 'Par téléphone ou directement au comptoir, rue de la Halle.' },
    { titre: 'Mangez ou emportez', texte: 'Quelques tables dans la rue piétonne, en terrasse en été, ou le tout dans votre sac.' },
  ],
  equipe: ['Noï', 'Sirikate', 'Yunaing'],
  equipePhoto: '/photos/equipe-namur.webp',
};

const grez: Etablissement = {
  id: 'grez-doiceau',
  nom: 'Grez-Doiceau',
  adresse: { rue: 'Chaussée de Wavre', numero: '331', cp: '1390', commune: 'Grez-Doiceau', repere: 'le long de la chaussée de Wavre, en face du Colruyt' },
  geo: { lat: 50.7370936, lon: 4.6586679 },
  telephone: '+32 10 68 07 02',
  horaires: [
    ferme('lundi'),
    h('mardi', ['17:00', '21:30']),
    h('mercredi', ['11:00', '14:00'], ['17:00', '21:30']),
    h('jeudi', ['11:00', '14:00'], ['17:00', '21:30']),
    h('vendredi', ['11:00', '14:00'], ['17:00', '21:30']),
    h('samedi', ['11:00', '14:00'], ['17:00', '21:30']),
    h('dimanche', ['11:00', '14:00'], ['17:00', '21:30']),
  ],
  horairesResume: 'Mardi soir, puis midi et soir du mercredi au dimanche',
  commande: { texte: 'Par téléphone ou en ligne, avec la date et l’heure de collecte au choix.', url: 'https://order.geckothai.be/gecko-thai-kitchen-grez-doiceau/fr/menu' },
  etapes: [
    { titre: 'Choisissez', texte: 'Toute la carte, en boîte avec riz et accompagnement au choix.' },
    { titre: 'Commandez', texte: 'En ligne, en choisissant la date et l’heure de collecte, ou par téléphone.' },
    { titre: 'Retirez', texte: 'Chaussée de Wavre, en face du Colruyt. La commande est normalement prête dans la demi-heure.' },
  ],
  equipe: ['Hall', 'Nadee'],
  equipePhoto: '/photos/equipe-grez.webp',
};

export const etablissements: Etablissement[] = [namur, grez];

export const site = {
  slug: 'gecko-thai',
  nom: 'Gecko Thai Kitchen',
  nomLignes: ['Gecko', 'Thai Kitchen'] as [string, string],
  baseline: 'Cuisine thaïlandaise à emporter, pas de précuit, pas de réchauffé. À Namur et à Grez-Doiceau.',
  description: 'Gecko Thai Kitchen & Take Away : cuisine thaïlandaise fraîche à emporter, à Namur (depuis 2013) et à Grez-Doiceau. Carte, horaires, commande.',
  url: 'http://www.geckothai.be',
  typeCuisine: 'Cuisine thaïlandaise, plats à emporter',
  // Établissement principal (en-tête, pied de page, schema.org) : Namur.
  adresse: { ...namur.adresse, pays: 'BE' },
  geo: namur.geo,
  telephone: namur.telephone,
  horaires: namur.horaires,
  email: 'info@geckothai.be',
  etablissements,
  signature: {
    nom: 'Pad Thai',
    couches: [
      { numero: '01', nom: 'La boîte', detail: 'à emporter, avec le riz' },
      { numero: '02', nom: 'Les nouilles de riz', detail: 'sautées à la minute' },
      { numero: '03', nom: 'La garniture', detail: 'végétarien, poulet, boeuf, canard, scampis ou calamar' },
      { numero: '04', nom: 'Soja et cacahuètes', detail: 'les pousses, les cacahuètes' },
      { numero: '05', nom: 'Le piment', detail: 'plus ou moins, sur demande' },
    ] as Couche[],
    prix: 'dès 8,50 €',
    prixLabel: 'le Pad Thai végétarien en cornet à Namur ; 14,50 € en boîte, à Namur comme à Grez-Doiceau',
  },
  definition: {
    mot: 'Home made by Geckos',
    nature: 'depuis 2013 à Namur',
    sens: [
      'Une cuisine thaïlandaise rapide, saine et authentique, ou en version fusion, préparée avec des ingrédients frais et de qualité.',
      'Pas de précuit, pas de réchauffé : chaque plat est cuisiné pour votre commande, plus ou moins épicé sur demande.',
    ],
  },
  formats: [
    { nom: 'Le cornet', texte: 'Un plat à la main, à Namur uniquement.', prix: 'dès 8,50 €', lieu: 'Namur' },
    { nom: 'La boîte', texte: 'Le plat choisi avec son accompagnement et du riz, à emporter.', prix: 'dès 14,50 €', lieu: 'Namur et Grez-Doiceau' },
    { nom: 'L’assiette', texte: 'La même chose, servie sur place à Namur, à l’une des quelques tables ou en terrasse en été.', prix: 'dès 14,50 €', lieu: 'Namur' },
  ],
  traiteur: 'Des repas festifs sur mesure, à Namur et dans le Brabant wallon. Pour en parler, appelez l’un des deux Gecko ou écrivez-nous.',
  histoire: [
    'Gecko Namur existe depuis 2013, dans la rue de la Halle, au cœur de la vieille ville. Grez-Doiceau en est le « frère cadet », chaussée de Wavre, en face du Colruyt.',
    'La promesse est la même aux deux adresses : de la cuisine thaïlandaise rapide, saine et authentique, ou en version fusion, avec des ingrédients frais et de qualité, sans précuit ni réchauffé.',
    'Les plats sont cuisinés à la commande et peuvent être préparés plus (ou moins) épicés sur demande. Les pictogrammes de la carte signalent les plats piquants ; pour les allergènes, demandez sur place.',
  ],
  valeurs: ['Pas de précuit, pas de réchauffé', 'Ingrédients frais et de qualité', 'Plus ou moins épicé sur demande', 'Fait maison'],
  adieu: 'Bon appétit !',
  colophon: 'Caractère Archivo (Google Fonts, licence OFL). Photos : Gecko Thai Kitchen (shooting d’août 2021, site officiel). Couches de la boîte dessinées par KYW.',
  photos: [
    photo('/photos/entree-rouleaux.webp', 'Rouleaux de printemps frits sur une assiette noire, sauce pimentée, table en bois', 800, 640),
    photo('/photos/entree-samosas.webp', 'Samosas et sauce douce-pimentée, garniture de carotte sculptée', 800, 640),
    photo('/photos/entree-brochettes.webp', 'Brochettes de poulet sauce cacahuète, carotte sculptée', 800, 640),
    photo('/photos/soupe-bol-noir.webp', 'Soupe thaïe épicée dans un bol noir, piment et coriandre', 800, 533),
    photo('/photos/plat-scampis-sauce.webp', 'Scampis et légumes en sauce dans un bol carré blanc', 800, 640),
    photo('/photos/soupe-lait-coco.webp', 'Soupe au lait de coco dans un bol bleu et blanc', 800, 640),
    photo('/photos/plat-saute-scampis.webp', 'Sauté de scampis et légumes, carotte sculptée', 800, 640),
    photo('/photos/plat-curry-basilic.webp', 'Curry au lait de coco, basilic thaï et piments rouges', 800, 640),
    photo('/photos/plat-saute-oeuf.webp', 'Sauté haché au piment avec un œuf sur le plat', 640, 800),
    photo('/photos/soupe-raviolis.webp', 'Raviolis dans un bouillon, bol en métal', 800, 533),
    photo('/photos/equipe-namur.webp', 'Trois femmes souriantes, l’équipe de Namur selon le site officiel (teinte sépia)', 869, 533),
    photo('/photos/equipe-grez.webp', 'Deux portraits en cuisine, en tenue Gecko, l’équipe de Grez-Doiceau selon le site officiel (teinte sépia)', 917, 614),
    photo('/photos/logo-namur.webp', 'Logo Gecko Thai Kitchen & Take Away, version Namur', 500, 500),
    photo('/photos/logo-grez.webp', 'Logo Gecko Thai Kitchen & Take Away, version Grez-Doiceau', 494, 494),
  ],
  galerie: [
    '/photos/plat-curry-basilic.webp', '/photos/entree-rouleaux.webp', '/photos/soupe-bol-noir.webp', '/photos/entree-brochettes.webp',
    '/photos/plat-saute-scampis.webp', '/photos/soupe-lait-coco.webp', '/photos/entree-samosas.webp', '/photos/soupe-raviolis.webp',
  ],
};

/** Photo par chemin (erreur explicite si le chemin n'existe pas). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}

export const adresseLigne = (e: { adresse: { rue: string; numero: string; cp: string; commune: string } } = site) => `${e.adresse.rue} ${e.adresse.numero}, ${e.adresse.cp} ${e.adresse.commune}`;
export const horaireTexte = (x: Horaire) => (x.creneaux.length ? x.creneaux.map((c) => `${c.ouverture} à ${c.fermeture}`).join(', ') : x.note || 'fermé');
export const telHref = (e: { telephone: string } = site) => `tel:${e.telephone.replace(/\s+/g, '')}`;
export const telAffiche = (e: { telephone: string } = site) => e.telephone.replace('+32 ', '0').replace(/^(0\d{1,2}) /, '$1 / ');
export const jourCourt = (j: Jour) => ({ lundi: 'Lun', mardi: 'Mar', mercredi: 'Mer', jeudi: 'Jeu', vendredi: 'Ven', samedi: 'Sam', dimanche: 'Dim' })[j];

/** Les six plats du bento de l'accueil (numéros de la carte). */
export const bentoAccueil = (): CartePlat[] => {
  const tous = carteCategories.flatMap((c) => c.plats);
  return [62, 11, 52, 41, 15, 33].map((n) => tous.find((p) => p.num === n)!).filter(Boolean);
};
