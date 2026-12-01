// Tout le contenu du site « Pizzeria Napoli Jambes » vit ici. Source : data/restaurants/napoli-jambes/ (donnees.json,
// dossier.md, photos/index.json). La carte complète (144 articles) est dans carte.json, produite depuis donnees.json.
//
// Hypothèses (marquées placeholder) : photos (aucune photo propre au dossier : image générique Takeaway recadrée) ;
// e-mail inconnu (null, rien n'est rendu) ; histoire, fondateurs, année : inconnus (page « La maison » sans récit inventé) ;
// zone et frais de livraison inconnus (non affichés). Horaires : ceux du site client (/contact), les annuaires divergent.

import carteJson from './carte.json';

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { nom: string; description: string; prix: string | null; placeholder: boolean; badges?: ('végé' | 'épicé' | 'signature')[] }
export interface Categorie { categorie: string; plats: Plat[] }
export interface Taille { nom: string; diametre: string; depuis: string; texte: string }
export interface Avis { texte: string; auteur: string; source: string; date: string; note?: number; placeholder: boolean }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }
export interface Couche { numero: string; nom: string; detail: string }
export interface Etape { titre: string; texte: string }

export interface Restaurant {
  slug: string;
  nom: string;
  nomPublic: string;
  nomLignes: [string, string];
  baseline: string;
  description: string;
  url: string;
  typeCuisine: string;
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string; repere: string };
  geo: { lat: number; lon: number };
  telephone: string;
  email: { valeur: string; placeholder: boolean } | null;
  commande: { outil: string; url: string };
  horaires: Horaire[];
  horairesResume: string;
  reseaux: Reseau[];
  note: { valeur: string; nombre: number; source: string };
  tailles: Taille[];
  signature: { nom: string; couches: Couche[]; prix: string; prixLabel: string; placeholder: boolean };
  carte: Categorie[];
  etapes: Etape[];
  maison: string[];
  avis: Avis[];
  photos: Photo[];
  galerie: string[];
  valeurs: string[];
  adieu: string;
  colophon: string;
}

const photo = (src: string, alt: string, largeur: number, hauteur: number): Photo => ({ src, alt, largeur, hauteur, placeholder: true });
const carte = carteJson as Categorie[];
const prixMin = (nom: string) => carte.find((c) => c.categorie === nom)!.plats.map((p) => parseFloat(p.prix!.replace(',', '.'))).reduce((a, b) => Math.min(a, b));
const euros = (n: number) => `${n.toFixed(2).replace('.', ',')} €`;
const total = carte.reduce((n, c) => n + c.plats.length, 0);

const h = (jour: Jour, ...c: [string, string][]): Horaire => ({ jour, creneaux: c.map(([ouverture, fermeture]) => ({ ouverture, fermeture })) });

export const site: Restaurant = {
  slug: 'napoli-jambes',
  nom: 'Pizzeria Napoli',
  nomPublic: 'Pizzeria Napoli Jambes',
  nomLignes: ['Pizzeria', 'Napoli'],
  baseline: `Pizzas en 30 et 50 cm, pâtes, desserts maison. Livraison et à emporter à Jambes, ${total} références à la carte.`,
  description: 'Pizzeria Napoli à Jambes (Namur) : pizzas 30 et 50 cm, pizzas spéciales, pâtes, desserts maison. Commande en ligne, livraison et à emporter.',
  url: 'https://www.pizzeria-napoli-jambes.be',
  typeCuisine: 'Pizzeria, cuisine italienne',
  adresse: { rue: 'Avenue du Bourgmestre Jean Materne', numero: '55', cp: '5100', commune: 'Jambes (Namur)', pays: 'BE', repere: 'Jambes, Namur' },
  geo: { lat: 50.4577516, lon: 4.8676053 },
  telephone: '+32 81 30 45 51',
  email: null,
  commande: { outil: 'Takeaway.com', url: 'https://www.pizzeria-napoli-jambes.be' },
  horaires: [
    h('lundi', ['11:30', '13:45'], ['17:45', '21:45']),
    h('mardi', ['11:00', '13:45'], ['17:45', '21:45']),
    h('mercredi', ['11:00', '13:45'], ['17:45', '21:45']),
    h('jeudi', ['11:00', '13:45'], ['17:45', '21:45']),
    h('vendredi', ['11:00', '13:45'], ['17:45', '23:30']),
    h('samedi', ['17:45', '23:30']),
    h('dimanche', ['17:45', '21:45']),
  ],
  horairesResume: 'Midi en semaine, soir tous les jours, jusqu’à 23 h 30 le vendredi et le samedi',
  reseaux: [],
  note: { valeur: '4,5', nombre: 952, source: 'clients Takeaway.com ayant commandé' },
  tailles: [
    { nom: 'La 30', diametre: '30 cm', depuis: euros(prixMin('Pizzas 30 cm')), texte: 'La pizza pour soi. Trente références, plus quatorze pizzas spéciales.' },
    { nom: 'La 50', diametre: '50 cm', depuis: euros(prixMin('Pizzas 50 cm')), texte: 'La pizza à partager. Vingt-neuf références, plus treize pizzas spéciales.' },
  ],
  signature: {
    nom: 'Pizza tartiflette',
    couches: [
      { numero: '01', nom: 'La pâte', detail: 'étalée en 30 cm' },
      { numero: '02', nom: 'Pommes de terre', detail: 'et crème' },
      { numero: '03', nom: 'Mozzarella', detail: 'fondue' },
      { numero: '04', nom: 'Lardons, oignons', detail: 'dorés au four' },
      { numero: '05', nom: 'Reblochon', detail: 'pour finir' },
    ],
    prix: '14,50 €',
    prixLabel: 'la tartiflette en 30 cm, 29,50 € en 50 cm',
    placeholder: false,
  },
  carte,
  etapes: [
    { titre: 'Choisissez', texte: `Pizzas, pâtes, pains, salades, desserts maison, boissons : ${total} références, prix affichés.` },
    { titre: 'Commandez', texte: 'En ligne sur le module Takeaway.com, ou par téléphone au 081 30 45 51.' },
    { titre: 'Recevez ou retirez', texte: 'Livraison ou à emporter, avenue du Bourgmestre Jean Materne 55 à Jambes.' },
  ],
  maison: [
    'Pizzeria Napoli est installée avenue du Bourgmestre Jean Materne, à Jambes. On y commande des pizzas en deux tailles, 30 cm pour soi et 50 cm à partager, des pâtes, des pains, des salades et des desserts maison.',
    'Sa carte compte plus de cent quarante références : pizzas classiques, pizzas spéciales (tartiflette, parma, carpaccio, hamburger cheese), pâtes, tiramisus en trois parfums et moelleux au chocolat.',
    'L’histoire de la maison, ses fondateurs et sa date d’ouverture ne figurent pas dans les informations disponibles : cette page sera complétée avec le restaurant.',
  ],
  avis: [
    { texte: 'Livraison au top et toujours chaud!! A recommander++++', auteur: 'Client Takeaway.com', source: 'Takeaway.com', date: '2026-11-16', placeholder: false },
    { texte: 'Merci beaucoup , ça été livré très vite ! Très gentil !', auteur: 'Client Takeaway.com', source: 'Takeaway.com', date: '2026-11-21', placeholder: false },
    { texte: 'Livreur attentionné, pâtes très bonne.', auteur: 'Client Takeaway.com', source: 'Takeaway.com', date: '2026-11-14', placeholder: false },
  ],
  photos: [
    photo('/photos/pizzas-four.webp', 'Pizzas napolitaines au four, vue du dessus (image générique, pas une photo du restaurant)', 1400, 933),
    photo('/photos/pizza-detail-1.webp', 'Détail de pizzas napolitaines vues du dessus (image générique)', 900, 900),
    photo('/photos/pizza-detail-2.webp', 'Détail de pizzas napolitaines, croûte et garnitures (image générique)', 900, 900),
    photo('/photos/pizza-detail-3.webp', 'Détail de pizzas cuites au four, vue du dessus (image générique)', 900, 900),
    photo('/photos/pizza-detail-4.webp', 'Détail de pizzas garnies prêtes à servir (image générique)', 900, 900),
  ],
  galerie: ['/photos/pizza-detail-1.webp', '/photos/pizza-detail-2.webp', '/photos/pizza-detail-3.webp', '/photos/pizza-detail-4.webp'],
  valeurs: ['Pizzas en 30 et 50 cm', 'Desserts maison', 'Livraison et à emporter', 'Commande en ligne'],
  adieu: 'Bon appétit !',
  colophon: 'Caractère Archivo (Google Fonts, licence OFL). Photos : image générique de la plateforme Takeaway.com, illustrative. Pizza dessinée par KYW.',
};

/** Photo par chemin (erreur explicite si le chemin n'existe pas : un gabarit ne doit pas pointer dans le vide). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}

/** Adresse sur une ligne. */
export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;

/** Horaires lisibles : '12:00 à 14:00, 19:00 à 21:00' ou la note. */
export const horaireTexte = (h: Horaire) =>
  h.creneaux.length ? h.creneaux.map((c) => `${c.ouverture} à ${c.fermeture}`).join(', ') : h.note || 'fermé';

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;

/** Jour abrégé en 3 lettres pour les cartes d'horaires. */
export const jourCourt = (j: Jour) => ({ lundi: 'Lun', mardi: 'Mar', mercredi: 'Mer', jeudi: 'Jeu', vendredi: 'Ven', samedi: 'Sam', dimanche: 'Dim' })[j];

/** Les plats du bento de l'accueil : les pizzas spéciales citées par la carte. */
export const bentoAccueil = (): Plat[] => site.carte.find((c) => c.categorie === 'Pizzas spéciales 30 cm')!.plats.filter((p) => p.badges?.includes('signature')).slice(0, 6);
