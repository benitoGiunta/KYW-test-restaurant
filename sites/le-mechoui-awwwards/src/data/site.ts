// Contenu du site Le Méchoui (variante awwwards). Sources : data/restaurants/le-mechoui/{dossier.md,donnees.json}.
// HYPOTHÈSES (aussi dans RAPPORT.md) :
//  - Le site actuel est une page de commande Takeaway.com : « Commander » renvoie vers https://www.le-mechoui.be.
//  - Téléphone principal : +32 494 48 83 89 (restaurants.json). Ligne fixe 081 73 96 06 (resto.be, Yelp) : à confirmer.
//  - Horaires inconnus (le site affiche « Fermé » 7 j/7, Yelp : midi et soir sauf mardi) : jamais affichés comme vrais.
//  - Aucune photo du restaurant : un bandeau générique de plateforme (placeholder) et le logo.
//  - Aucun e-mail, aucun réseau social, aucune histoire, aucune équipe : rien d'inventé.
//  - Libellés de la carte nettoyés (marques en capitales, « mechoui » → « méchoui », « boeuf » → « bœuf »), prix inchangés.
import carteJson from './carte.json';

export interface Plat { nom: string; description: string | null; prix: number; categorie: string; placeholder?: boolean }
export interface Categorie { id: string; nom: string; plats: Omit<Plat, 'categorie'>[] }

export const carte = carteJson as Categorie[];
export const plats: Plat[] = carte.flatMap((c) => c.plats.map((p) => ({ ...p, categorie: c.id })));

export const restaurant = {
  nom: 'Le Méchoui',
  cuisine: 'Cuisine marocaine, 100 % halal',
  description: 'Couscous, tajines et grillades à Namur : cuisine marocaine 100 % halal, Avenue des Combattants 17-18. À emporter ou livré, commande en ligne.',
  adresse: { rue: 'Avenue des Combattants', numero: '17-18', cp: '5000', commune: 'Namur', pays: 'BE' },
  geo: { lat: 50.4684191, lon: 4.8557664 },
  tel: '+32494488389',
  telAffiche: '0494 48 83 89',
  telFixe: { href: '+3281739606', affiche: '081 73 96 06', aConfirmer: true },
  email: null as string | null,
  commanderUrl: 'https://www.le-mechoui.be',
  planUrl: 'https://www.openstreetmap.org/?mlat=50.4684191&mlon=4.8557664#map=18/50.4684191/4.8557664',
  // Horaires : inconnus. Placeholder assumé, jamais présenté comme réel.
  horaires: null as null | { jour: string; plage: string }[],
  horairesNote: 'Pour connaître les horaires, appelez le 0494 48 83 89',
  reseaux: [] as { nom: string; href: string }[],
};

export const avis = {
  takeaway: { note: 5, nombre: 752, source: 'Takeaway.com, via le-mechoui.be/review' },
  extraits: [
    { texte: 'Très bon et généreusement servi. Viande d’agneau délicieuse.', source: 'Client Takeaway.com' },
    { texte: 'Livraison respectée, livreur respectueux, et la nourriture délicieuse. Merci.', source: 'Client Takeaway.com, février 2026' },
  ],
};

export const photos = [
  { fichier: 'bandeau-grillades.jpg', alt: 'Volaille et viandes grillées posées sur une planche en bois', credit: 'photos : Le Méchoui (bandeau générique Takeaway.com, illustratif)', placeholder: true },
  { fichier: 'logo.png', alt: 'Enseigne « Restaurant Le Mechoui » en capitales espacées', credit: 'logo : Le Méchoui', placeholder: false },
];

export const prix = (n: number) => n.toFixed(2).replace('.', ',') + '\u00a0€';
export const prixCourt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2).replace('.', ',')) + '\u00a0€';
export const parCat = (id: string) => carte.find((c) => c.id === id)!;
export const fourchette = (c: Categorie) => {
  const ps = c.plats.map((p) => p.prix);
  return [Math.min(...ps), Math.max(...ps)] as const;
};
export const nav = [
  { href: 'carte/', label: 'La carte' },
  { href: 'a-propos/', label: 'À propos' },
  { href: 'reservation/', label: 'Réserver' },
];
