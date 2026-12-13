// Tout le contenu du site vit ici. Source : data/restaurants/bos-taurus/donnees.json, dossier.md et photos/index.json
// (la carte vient de src/data/carte.json, générée depuis donnees.json). Le dossier ne documente ni baseline, ni histoire,
// ni équipe, ni avis cités, ni formules, ni desserts, ni boissons : ces rubriques sont absentes du site (null ou retirées),
// jamais inventées.
//
// Hypothèses (marquées placeholder ou « illustratif » à l'écran) : baseline et chapeau du hero (tirés du positionnement
// du dossier) ; températures et étapes de la scène « cuisson » (la photo est réelle, les degrés sont illustratifs) ;
// plan schématique ; adresse du bon cadeau (page /bons-d-achats/ du site actuel, vide à la capture).

import carteJson from './carte.json';

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { nom: string; description: string | null; prix: string | null; placeholder: boolean; photo?: string }
export interface Categorie { categorie: string; plats: Plat[]; service: 'carte' | 'suggestions'; note?: string }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean; legende?: string }
export interface Reseau { nom: string; url: string }
export interface Couche { id: string; nom: string; detail: string; temp: number; src: string; placeholder: boolean }
export interface Origine { piece: string; origine: string }

export interface Restaurant {
  slug: string;
  nom: string;
  baseline: string;
  description: string; // meta description par défaut (50 à 160 caractères)
  url: string; // site actuel du client
  typeCuisine: string; // schema.org servesCuisine
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string };
  geo: { lat: number; lon: number };
  telephone: string; // format international
  email: string;
  reservation: { outil: string; url: string };
  bonCadeau: { url: string };
  horaires: Horaire[];
  reseaux: Reseau[];
  carte: Categorie[];
  regles: string[];
  origines: Origine[];
  maison: string[]; // un paragraphe par entrée
  photos: Photo[];
  google: { note: number; nombre: number; source: string };
  manifeste: { avant: string; motCle: string; apres: string };
  cuisson: { plat: string; intro: string; couches: Couche[] };
  colophon: string[];
}

const photo = (src: string, alt: string, largeur: number, hauteur: number, legende?: string, placeholder = false): Photo => ({ src, alt, largeur, hauteur, placeholder, legende });
const P = (n: string) => `/photos/${n}.webp`;
const L = 1400, H = 840;

export const site: Restaurant = {
  slug: 'bos-taurus',
  nom: 'Bos Taurus',
  baseline: 'Restaurant de viande de boeuf, au coeur de Namur. Des pièces maturées, une carte courte du moment.',
  description:
    'Bos Taurus, restaurant de viande de boeuf rue du Lombard à Namur : pièces maturées, Wagyu, côtes à l’os, carte courte du moment, du mardi au samedi dès 18 h.',
  url: 'https://www.bostaurus.be',
  typeCuisine: 'Restaurant belge, viandes, boeuf maturé',
  adresse: { rue: 'Rue du Lombard', numero: '50', cp: '5000', commune: 'Namur', pays: 'BE' },
  geo: { lat: 50.465602, lon: 4.87172 },
  telephone: '+32 81 23 13 15',
  email: 'bostaurus.namur@gmail.com',
  reservation: { outil: 'Zenchef', url: 'https://bookings.zenchef.com/gtc?rid=376775&host=www.bostaurus.be' },
  bonCadeau: { url: 'https://www.bostaurus.be/bons-d-achats/' },
  horaires: [
    { jour: 'lundi', creneaux: [], note: 'fermé' },
    { jour: 'mardi', creneaux: [{ ouverture: '18:00', fermeture: '22:00' }] },
    { jour: 'mercredi', creneaux: [{ ouverture: '18:00', fermeture: '22:00' }] },
    { jour: 'jeudi', creneaux: [{ ouverture: '18:00', fermeture: '22:00' }] },
    { jour: 'vendredi', creneaux: [{ ouverture: '18:00', fermeture: '22:00' }] },
    { jour: 'samedi', creneaux: [{ ouverture: '18:00', fermeture: '22:00' }] },
    { jour: 'dimanche', creneaux: [], note: 'fermé' },
  ],
  reseaux: [
    { nom: 'Instagram', url: 'https://www.instagram.com/bostaurusnamur/' },
    { nom: 'Facebook', url: 'https://www.facebook.com/profile.php?id=100028941476662' },
  ],
  // Vignettes au survol : seulement les plats dont la photo du dossier correspond sans ambiguïté (croquettes de boeuf, filet).
  carte: (carteJson as Categorie[]).map((c) => ({ ...c, plats: c.plats.map((p) => (p.nom.startsWith('Petites croquettes de boeuf') ? { ...p, photo: '/photos/05-croquettes-boeuf.webp' } : p.nom.startsWith('Filet pur de Salers') ? { ...p, photo: '/photos/27-filet-tomates.webp' } : p)) })),
  regles: [
    'Un plat principal par personne au minimum.',
    'Un seul paiement par table (carte, sans contact et Bancontact acceptés).',
    'L’addition est déposée pour 23 h 30 au plus tard.',
    'Les viandes sont cuites bleues ou saignantes.',
  ],
  origines: [
    { piece: 'Côte à l’os', origine: 'Himmerland, Danemark' },
    { piece: 'Côte à l’os', origine: 'Rubia Gallega, Espagne' },
    { piece: 'Filet pur', origine: 'Salers, Auvergne' },
    { piece: 'Filet pur de Wagyu', origine: 'Kagoshima, Japon' },
    { piece: 'Tagliata', origine: 'Black Angus, Nouvelle-Zélande' },
    { piece: 'Ribeye', origine: 'Aberdeen, Australie' },
    { piece: 'Ribeye', origine: 'Clandestino, Pologne' },
    { piece: 'Burger', origine: 'Wagyu A5' },
  ],
  maison: [
    'Bos Taurus est un restaurant de viande de boeuf, rue du Lombard, à Namur. La salle est en longueur : boiseries orange, banquettes de cuir, suspensions chaudes, et au fond une cave à vin devant un mur de mosaïque cuivrée.',
    'Au mur, un tableau de vache highland et un mur de carreaux couvert de signatures. Un taureau stylisé revient sur les tabliers et sur le beurre servi à table : la maison joue son nom jusque dans les détails.',
    'La carte tient sur une page et change « du moment ». On y trouve de petites croquettes de boeuf, un burger de Wagyu A5, une tagliata de Black Angus, le filet pur de Salers, et en suggestions des ribeyes, du Wagyu de Kagoshima et des côtes à l’os maturées, vendues au kilo.',
    'Les règles sont simples et affichées : un plat principal par personne, un seul paiement par table, l’addition déposée pour 23 h 30, des viandes cuites bleues ou saignantes.',
  ],
  photos: [
    photo(P('11-salle'), 'Salle en longueur, boiseries orange et banquette de cuir', L, H, 'La salle, en longueur'),
    photo(P('22-salle-cave'), 'La salle en perspective, cave à vin et mur de mosaïque cuivrée', L, H, 'La cave et le mur de mosaïque'),
    photo(P('14-salle-vache'), 'Salle avec une affiche de vache highland, une arche et le bar', L, H, 'La vache highland'),
    photo(P('13-salle-fenetres'), 'Salle côté rue, tables en bois et suspensions', L, H),
    photo(P('16-vache-mur-signatures'), 'Portrait peint d’une vache et mur de carreaux couvert de signatures', L, H, 'Le mur des signatures'),
    photo(P('02-cote-boeuf-crue'), 'Côte de boeuf maturée crue sur une planche en bois', L, H, 'Côte maturée, avant le feu'),
    photo(P('03-cote-presentee'), 'Côte de boeuf crue présentée sur une assiette devant un tablier Bos Taurus', L, H),
    photo(P('24-pieces-boeuf-planche'), 'Trois pièces de boeuf crues sur une planche ronde', L, H, 'Trois pièces, sur la planche'),
    photo(P('25-pieces-boeuf-planche-2'), 'Trois pièces de boeuf crues sur une planche, verre de vin rouge', L, H),
    photo(P('21-viande-gantee'), 'Une main gantée tient une tranche de viande maturée marbrée', L, H, 'La viande maturée'),
    photo(P('07-cote-tranchee-frites'), 'Côte à l’os tranchée sur un plat, frites maison', L, H, 'Côte à l’os et frites'),
    photo(P('20-cote-plat-rouge'), 'Côte tranchée sur un plat rouge, frites, salade et sauces au cuivre', L, H),
    photo(P('26-cote-plat-rouge-2'), 'Côte tranchée, frites, salade et sauces', L, H),
    photo(P('15-filet-truffe'), 'Filet de boeuf tranché, tomates, truffe versée sur un verre, frites', L, H, 'La truffe, à table'),
    photo(P('29-filet-truffe-2'), 'Service de truffe sur un filet de boeuf', L, H),
    photo(P('27-filet-tomates'), 'Filet de boeuf tranché sur des tomates confites, assiette noire', L, H, 'Le filet, tomates confites'),
    photo(P('05-croquettes-boeuf'), 'Croquettes de boeuf dans une assiette bleutée, tomates et pignons', L, H, 'Les petites croquettes de boeuf'),
    photo(P('06-croquettes-tartare'), 'Croquettes surmontées de tartare, jaune d’oeuf et fromage râpé', L, H),
    photo(P('10-carpaccio-croquettes'), 'Viande maturée en carpaccio, croquettes sur un plateau blanc, cornichons, pain', L, H, 'Carpaccio et croquettes'),
    photo(P('23-table-partage'), 'Table à partager : croquettes, carpaccio, pâté en croûte, pain', L, H, 'La table à partager'),
    photo(P('09-pate-croute'), 'Pâté en croûte, cornichons, pain, beurre Bos Taurus', L, H, 'Le pâté en croûte'),
    photo(P('01-charcuterie-boeuf'), 'Assiette de viande de boeuf séchée en tranches, beurre à l’effigie Bos Taurus', L, H, 'Boeuf séché, beurre au taureau'),
    photo(P('04-table-viandes-burger'), 'Table vue du dessus : viande, burger, frites, vin rouge', L, H),
    photo(P('12-equipe-table'), 'Quatre personnes attablées devant une côte de boeuf', L, H),
    photo(P('17-couple-salle'), 'Un homme en tenue de cuisine et une femme en veste noire dans la salle', L, H),
    photo(P('18-bouteilles-chartreuse'), 'Rangée de bouteilles de Chartreuse', L, H),
    photo(P('19-bouteilles-spiritueux'), 'Bouteilles de spiritueux rétro-éclairées', L, H, 'Le bar'),
    photo(P('28-salade'), 'Salade de crudités dans un bol blanc', L, H),
  ],
  google: { note: 4.7, nombre: 160, source: 'Rankeat, août 2025' },
  manifeste: {
    avant: 'Une salle en bois chaud, une carte courte qui change du moment, des pièces de boeuf maturées venues du Danemark, d’Espagne, d’Auvergne ou du Japon, cuites bleues ou saignantes. Ici, tout commence par',
    motCle: 'la viande.',
    apres: '',
  },
  cuisson: {
    plat: 'Filet de boeuf, tomates confites, frites',
    intro: 'Une assiette dressée en quatre couches. Les étapes et les températures sont illustratives.',
    couches: [
      { id: 'fond', nom: 'L’assiette', detail: 'Chaude, prête à recevoir', temp: 520, src: '/couches/fond.webp', placeholder: true },
      { id: 'piece', nom: 'Le filet', detail: 'Tranché, rosé à coeur', temp: 420, src: '/couches/piece.webp', placeholder: true },
      { id: 'garniture', nom: 'Les tomates confites', detail: 'Roquette, poivre concassé', temp: 300, src: '/couches/garniture.webp', placeholder: true },
      { id: 'sauce', nom: 'Les frites', detail: 'Servies à part, dans le bol de cuivre', temp: 180, src: '/couches/sauce.webp', placeholder: true },
    ],
  },
  colophon: [
    'Photos : Bos Taurus (galerie du site du restaurant), droits à confirmer avant mise en ligne.',
    'Caractères : Melodrama (Fontshare) et Literata (Google Fonts).',
  ],
};

/** Photo par chemin (erreur explicite si le chemin n'existe pas : un gabarit ne doit pas pointer dans le vide). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}

/** Adresse sur une ligne. */
export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;

/** '19:00' → '19 h', '19:30' → '19 h 30'. */
export const heure = (s: string) => s.replace(/^0/, '').replace(/:00$/, ' h').replace(':', ' h ');
/** Horaires lisibles : '12 h à 14 h, 19 h à 21 h' ou la note. */
export const horaireTexte = (h: Horaire) =>
  h.creneaux.length ? h.creneaux.map((c) => `${heure(c.ouverture)} à ${heure(c.fermeture)}`).join(', ') : h.note || 'fermé';

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;

/** Prix en « 28 € » → clé de tri inutile ici ; libellé de chapitre du thermomètre selon la température. */
export const chapitreDe = (t: number) => (t >= 400 ? 'cuisson' : t >= 200 ? 'dressage' : t >= 60 ? 'table' : 'nuit');
