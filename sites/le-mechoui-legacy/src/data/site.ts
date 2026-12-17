// Tout le contenu du site vit ici. Source : data/restaurants/le-mechoui/donnees.json et dossier.md (17/12/2026).
// Ce qui n'est pas prouvé par le dossier n'est pas affiché ou porte `placeholder: true`.
import carteJson from './carte.json';

export interface Plat { nom: string; description: string; prix: string | null; placeholder: boolean }
export interface Categorie { categorie: string; plats: Plat[]; note?: string }
export interface Avis { texte: string; auteur: string; date: string; source: string }

const ordre = ['Couscous', 'Tajines', 'Grillades', 'Entrées', 'Desserts', 'Suppléments', 'Boissons'];
export const carte: Categorie[] = (carteJson as Categorie[])
  .slice()
  .sort((a, b) => ordre.indexOf(a.categorie) - ordre.indexOf(b.categorie));

export const site = {
  nom: 'Le Méchoui',
  slogan: 'Couscous, tajines et grillades à Namur.',
  phrase: 'Cuisine marocaine, 100 % halal, avenue des Combattants.',
  description:
    'Le Méchoui à Namur : cuisine marocaine 100 % halal, couscous, tajines et grillades, avenue des Combattants. Commande en ligne.',
  url: 'https://www.le-mechoui.be', // site d'origine : la commande en ligne passe par Takeaway.com
  commander: 'https://www.le-mechoui.be',
  avisSource: 'https://www.le-mechoui.be/review',
  adresse: { rue: 'Avenue des Combattants', numero: '17-18', cp: '5000', commune: 'Namur' },
  geo: { lat: 50.4684191, lon: 4.8557664 },
  telephone: { affiche: '+32 494 48 83 89', href: 'tel:+32494488389' },
  // Horaires et e-mail : inconnus au dossier, jamais inventés (slot « à confirmer »).
  horaires: null as null | string,
  denomination: 'RESTORIENT',
  bce: '0437515431',
};

export const adresseLigne = `${site.adresse.rue} ${site.adresse.numero}, ${site.adresse.cp} ${site.adresse.commune}`;
export const itineraire = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(adresseLigne)}`;

const NB = '\u00a0';
/** « 10,50 € » : insécable avant l'euro. */
export const eur = (p: string | null) => (p ? p.replace(/\s*€/, `${NB}€`) : '');
const num = (p: string | null) => (p ? parseFloat(p.replace(/[^\d,]/g, '').replace(',', '.')) : NaN);
/** Prix le plus bas d'une catégorie, tel qu'écrit dans la carte. */
export const depuis = (cat: string) => {
  const c = carte.find((k) => k.categorie === cat);
  if (!c) return '';
  const m = c.plats.filter((p) => p.prix).sort((a, b) => num(a.prix) - num(b.prix))[0];
  return m ? eur(m.prix) : '';
};
export const slugCat = (c: string) => c.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

// Avis du site d'origine (Takeaway.com via le-mechoui.be/review), repris mot pour mot, à faire valider par le client.
export const notes = { note: '5/5', nombre: 752, source: 'Takeaway.com, avis de clients ayant commandé' };
export const avis: Avis[] = [
  { texte: 'Très bon et généreusement servi. Viande d’agneau délicieuse, cuisson parfaite, belle portion. Idem pour les légumes. Je recommande vivement !', auteur: 'ROUYR', date: '16 janvier 2026', source: 'Takeaway.com' },
  { texte: 'Un délice très bonne brochettes et merci pour l’entrecôte , bravo chef . Je recommande ce restaurant que des très bonne choses', auteur: 'Vanmarsenille', date: '23 mars 2026', source: 'Takeaway.com' },
  { texte: 'Livraison respectée, livreur respectueux, et la nourriture délicieuse Merci.', auteur: 'NEISEN', date: '7 février 2026', source: 'Takeaway.com' },
  { texte: 'Excellent comme d’habitude', auteur: 'Geneviève', date: '14 février 2026', source: 'Takeaway.com' },
  { texte: 'Bon comme toujours', auteur: 'Vanmarsenille', date: '15 décembre 2025', source: 'Takeaway.com' },
];

export const photos = {
  tajines: {
    src: 'photos/tajines.webp', largeur: 1920, hauteur: 1209,
    alt: 'Tajines en céramique peinte, empilés sur un étal',
    voulu: 'Photo du restaurant : un tajine ou un plateau de couscous servi',
    credit: '<a href="https://commons.wikimedia.org/wiki/File:Pottery_wares_at_Sidi_Bousaid_3.jpg">Emna Mizouni</a> (CC BY-SA 4.0, Wikimedia Commons)',
    placeholder: true,
  },
};
