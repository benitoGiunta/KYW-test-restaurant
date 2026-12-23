// Tout le contenu du site vit ici. Source : data/restaurants/kolanta/ (donnees.json, dossier.md, photos/index.json,
// carte-src/*.jpeg). La carte est transcrite dans carte.json (56 plats numérotés, piments lus sur le dépliant).
// Les trous des données réelles (e-mail, GPS, avis, équipe, boissons, desserts) ne sont pas inventés : champ `null`
// ou section retirée. Seul `placeholder: true` marque une donnée illustrative affichée.
import carteJson from './carte.json';

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { numero: string; nom: string; description: string; prix: string | null; piments: number }
export interface Categorie { categorie: string; plats: Plat[] }
export interface Menu { nom: string; prix: string; lignes: string[][]; placeholder: boolean } // une ligne = un service, chaque entrée = un choix
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }
/** Plat du rouleau : nom, trois mots, prix ; `photo` optionnelle (photo réelle, légende honnête). */
export interface PlatRouleau { numero: string; nom: string; mots: string; prix: string; photo?: string; placeholder: boolean }
export interface Repere { nom: string; placeholder: boolean }
export interface Acces { reperes: Repere[]; parking: { texte: string; placeholder: boolean } | null }

export interface Restaurant {
  slug: string;
  nom: string;
  baseline: string;
  description: string; // meta description par défaut (50 à 160 caractères)
  url: string; // site actuel du client
  typeCuisine: string; // schema.org servesCuisine
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string };
  geo: { lat: number; lon: number } | null; // inconnu au dossier
  telephone: string; // format international
  email: { valeur: string; placeholder: boolean } | null; // inconnu au dossier
  reservation: { outil: string; url: string | null };
  horaires: Horaire[];
  reseaux: Reseau[];
  carte: Categorie[];
  menus: Menu[];
  histoire: string[]; // un paragraphe par entrée
  photos: Photo[];
  valeurs: string[];
  rouleau: { titre: string; note: string; plats: PlatRouleau[] };
  acces: Acces;
  sceau: { initiales: string; placeholder: boolean };
  emporter: { titre: string; texte: string };
  phraseHero: string;
  manifeste: { titre: string; texte: string };
  noteRiz: string;
}

const photo = (src: string, alt: string, largeur: number, hauteur: number): Photo => ({ src, alt, largeur, hauteur, placeholder: false });
const midiSoir: Creneau[] = [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:30', fermeture: '22:30' }];

export const site: Restaurant = {
  slug: 'kolanta',
  nom: 'Ko Lanta',
  baseline: 'Restaurant thaïlandais, Asian fusion, à Wépion.',
  description:
    'Ko Lanta, restaurant thaïlandais Asian fusion à Wépion (Namur) : currys, pad thaï, soupes Tom Yum et Tom Kha, menus A et B, plats à emporter. Fermé le mardi.',
  url: 'https://kolanta.be',
  typeCuisine: 'Cuisine thaïlandaise, Asian fusion',
  adresse: { rue: 'Chaussée de Dinant', numero: '717', cp: '5100', commune: 'Wépion', pays: 'BE' },
  geo: null,
  telephone: '+32 81 13 88 53',
  email: null,
  reservation: { outil: 'Téléphone', url: null },
  horaires: [
    { jour: 'lundi', creneaux: midiSoir },
    { jour: 'mardi', creneaux: [], note: 'fermé' },
    { jour: 'mercredi', creneaux: midiSoir },
    { jour: 'jeudi', creneaux: midiSoir },
    { jour: 'vendredi', creneaux: midiSoir },
    { jour: 'samedi', creneaux: midiSoir },
    { jour: 'dimanche', creneaux: midiSoir },
  ],
  reseaux: [
    { nom: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61562111467408' },
    { nom: 'Instagram', url: 'https://www.instagram.com/restaurant.kolantanamur/' },
    { nom: 'TikTok', url: 'https://www.tiktok.com/@restaurantkolanta' },
  ],
  carte: carteJson as Categorie[],
  noteRiz: 'Tous nos plats sont servis avec du riz blanc.',
  menus: [
    {
      nom: 'Menu A',
      prix: '38,90 €',
      lignes: [['Raviolis', 'Tom Kha'], ['Saté poulet', 'Nems'], ['Poulet curry jaune', 'Bœuf citronnelle', 'Scampi aigre douce'], ['Dessert de la maison']],
      placeholder: false,
    },
    {
      nom: 'Menu B',
      prix: '49,90 €',
      lignes: [['Raviolis', 'Tom Yum'], ['Mixte'], ['Canard orange', 'Gambas ail', 'Poulet curry rouge', 'Bœuf noix de cajou'], ['Dessert de la maison']],
      placeholder: false,
    },
  ],
  histoire: [
    'Ko Lanta est un restaurant thaïlandais Asian fusion installé chaussée de Dinant, à Wépion. La maison accueille les familles, les amis et les occasions spéciales.',
    'Au menu, des currys massaman, rouge et vert, des sautés, des raviolis, des soupes Tom Yum et Tom Kha, un pad thaï. Chaque plat arrive avec son riz blanc, et un ou deux piments signalent les currys relevés.',
    'Le restaurant se trouve derrière le centre paramédical de Wépion, en face du club nautique, côté Meuse. La salle est contemporaine : tables en bois, fauteuils en cuir, statue thaïlandaise et grande baie vitrée sur la verdure.',
    'La carte compte cinquante-six plats numérotés, des potages aux fruits de mer, et deux menus. Le homard grillé à l’ail et à l’oignon se réserve vingt-quatre heures à l’avance, pour deux personnes au minimum.',
  ],
  photos: [
    photo('/photos/salle-statue.webp', 'Salle : tables en bois, fauteuils en cuir, statue thaïlandaise au fond', 1440, 1800),
    photo('/photos/salle-banquette.webp', 'Salle : une rangée de tables le long de la banquette', 1080, 1350),
    photo('/photos/salle-baie.webp', 'Salle avec une grande baie vitrée donnant sur la verdure', 1080, 1350),
    photo('/photos/salle-table-ronde.webp', 'Table ronde près de la baie vitrée', 1080, 1350),
    photo('/photos/facade.webp', 'Entrée en pierre, enseigne Ko Lanta au-dessus de la porte', 1000, 1333),
    photo('/photos/rue-enseignes.webp', 'Panneaux de la rue : centre paramédical de Wépion et enseigne Ko Lanta', 1000, 1333),
    photo('/photos/enseigne.webp', 'Enseigne Ko Lanta, Restaurant Thaïlandais, Asian Fusion', 1080, 1350),
    photo('/photos/plat-rouleaux.webp', 'Rouleaux croustillants sur une assiette sombre', 1000, 1333),
    photo('/photos/plat-curry-jaune.webp', 'Curry dans une assiette creuse, vu de dessus', 1000, 1333),
    photo('/photos/plat-pad-thai.webp', 'Nouilles sautées aux crevettes, herbes fraîches', 1000, 1333),
    photo('/photos/plat-riz-dessert.webp', 'Plateau avec riz et fruits taillés en fleur', 1000, 1333),
    photo('/photos/plat-scampis.webp', 'Scampis sautés aux légumes et basilic', 1000, 1333),
    photo('/photos/plat-potage.webp', 'Potage dans un bol, coriandre', 1000, 1333),
    photo('/photos/plat-saute-boeuf.webp', 'Sauté de viande et légumes, fleur comestible, thé glacé', 1440, 1800),
    photo('/photos/plat-canard-orange.webp', 'Canard aux tranches d’orange, sauce dans un petit pot', 1800, 1128),
    photo('/photos/plat-soupe-rouge.webp', 'Soupe rouge aux crevettes et citron vert, dans un bol doré', 1800, 802),
  ],
  valeurs: [
    'Cinquante-six plats numérotés et deux menus',
    'Le homard grillé, sur réservation vingt-quatre heures à l’avance',
    'Du riz blanc avec chaque plat',
    'Le piment indiqué sur la carte : un ou deux selon le curry',
    'Ouvert midi et soir, sauf le mardi',
  ],
  phraseHero: 'Cuisine thaïlandaise et Asian fusion, à Wépion, côté Meuse.',
  manifeste: {
    titre: 'Thaï, avec une touche contemporaine',
    texte:
      'Des plats préparés avec des ingrédients frais : currys massaman, rouge et vert, pad thaï, soupes Tom Yum et Tom Kha. Les chefs combinent les techniques classiques avec une touche contemporaine, et chaque plat arrive avec son riz blanc.',
  },
  rouleau: {
    titre: 'Le rouleau',
    note: 'Douze plats de la carte, du potage au homard, avec leur numéro.',
    plats: [
      { numero: '1', nom: 'Tom Yum', mots: 'citronnelle, coriandre, poulet, scampi', prix: '10,90 €', photo: '/photos/plat-soupe-rouge.webp', placeholder: false },
      { numero: '2', nom: 'Tom Kha', mots: 'crème de coco, galanga, poulet', prix: '9,90 €', placeholder: false },
      { numero: '8', nom: 'Nems', mots: 'croustillants, en entrée chaude', prix: '9,90 €', photo: '/photos/plat-rouleaux.webp', placeholder: false },
      { numero: '12', nom: 'Assortiment « Ko Lanta »', mots: 'poulet, poisson, nems, samoussa, scampis', prix: '16,90 €', placeholder: false },
      { numero: '6', nom: 'Salade mangue scampi', mots: 'fraîche, entrée froide', prix: '15,90 €', placeholder: false },
      { numero: '18', nom: 'Massaman poulet', mots: 'curry jaune, coco, bambou', prix: '18,90 €', placeholder: false },
      { numero: '26', nom: 'Kaeng Daeng bœuf', mots: 'curry rouge, basilic thaï, coco', prix: '20,90 €', placeholder: false },
      { numero: '31', nom: 'Kapaow thaï', mots: 'bœuf, basilic thaï, piments', prix: '20,90 €', placeholder: false },
      { numero: '44', nom: 'Piaw wan', mots: 'canard, orange, aigre douce', prix: '22,90 €', photo: '/photos/plat-canard-orange.webp', placeholder: false },
      { numero: '46', nom: 'Bouillabaisse thaï', mots: 'moules, scampi, Saint-Jacques, calamar', prix: '27,90 €', placeholder: false },
      { numero: '49', nom: 'Pad thaï', mots: 'nouilles, poulet, scampi, cacahuètes', prix: '19,90 €', photo: '/photos/plat-pad-thai.webp', placeholder: false },
      { numero: '48', nom: 'Homard grillé', mots: 'ail, oignon, sur réservation 24 h', prix: '30,00 €', placeholder: false },
    ],
  },
  acces: {
    reperes: [
      { nom: 'Derrière le centre paramédical de Wépion', placeholder: false },
      { nom: 'En face du club nautique, côté Meuse', placeholder: false },
    ],
    parking: null, // inconnu : un panneau de rue évoque le parking du club nautique, à confirmer
  },
  sceau: { initiales: 'KL', placeholder: false },
  emporter: {
    titre: 'À emporter',
    texte: 'Le restaurant propose un menu à emporter, à récupérer sur place. Il reprend la carte entière et les deux menus A et B.',
  },
};

/** Photo par chemin (erreur explicite si le chemin n'existe pas : un gabarit ne doit pas pointer dans le vide). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}

/** Adresse sur une ligne. */
export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;

/** Horaires lisibles : '12h00 à 14h30, 18h30 à 22h30' ou la note. */
export const horaireTexte = (h: Horaire) =>
  h.creneaux.length ? h.creneaux.map((c) => `${c.ouverture} à ${c.fermeture}`.replace(/:/g, 'h')).join(', ') : h.note || 'fermé';

/** Jours consécutifs aux mêmes horaires regroupés (« mercredi au dimanche ») : un créneau écrit une fois par groupe. */
export const horairesGroupes = (r: Restaurant = site) => {
  const g: { jours: string; texte: string }[] = [];
  let debut = '', fin = '', texte = '', n = 0;
  const pousser = () => { if (debut) g.push({ jours: n === 1 ? debut : `${debut} ${n === 2 ? 'et' : 'au'} ${fin}`, texte }); };
  for (const h of r.horaires) {
    const t = horaireTexte(h);
    if (debut && t === texte) { fin = h.jour; n++; continue; }
    pousser(); debut = fin = h.jour; texte = t; n = 1;
  }
  pousser();
  return g;
};

/** Plages d'ouverture extrêmes (pour min/max d'un champ heure), calculées depuis les créneaux. */
export const plageHoraire = (r: Restaurant = site) => {
  const c = r.horaires.flatMap((h) => h.creneaux);
  return { min: c.map((x) => x.ouverture).sort()[0], max: c.map((x) => x.fermeture).sort().at(-1) };
};

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;

/** Lien d'itinéraire : recherche par adresse (GPS inconnu). */
export const itineraire = (r: Restaurant = site) => `https://www.openstreetmap.org/search?query=${encodeURIComponent(adresseLigne(r))}`;
