// Tout le contenu du site vit ici. Source : data/restaurants/<slug>/donnees.json et photos/index.json.
// Les trous des données réelles sont comblés par des données fictives marquées `placeholder: true` :
// un gabarit les affiche, la revue les signale, le client les remplace.

import carteJson from './carte.json';
export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { nom: string; description: string; prix: string | null; placeholder: boolean }
export interface Categorie { categorie: string; plats: Plat[] }
export interface Menu { nom: string; prix: string; description: string; placeholder: boolean }
export interface Membre { nom: string; role: string; photo?: string; placeholder: boolean }
export interface Avis { texte: string; auteur: string; source: string; date: string; note?: number; placeholder: boolean }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }

export interface Restaurant {
  slug: string;
  nom: string;
  baseline: string;
  description: string; // meta description par défaut (50 à 160 caractères)
  url: string; // site actuel du client
  typeCuisine: string; // schema.org servesCuisine
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string };
  geo: { lat: number; lon: number } | null;
  telephone: string; // format international
  email: { valeur: string; placeholder: boolean };
  commande: { outil: string; url: string };
  horaires: Horaire[];
  reseaux: Reseau[];
  carte: Categorie[];
  avis: Avis[];
}

const photo = (src: string, alt: string, largeur: number, hauteur: number): Photo => ({ src, alt, largeur, hauteur, placeholder: false });

export const site: Restaurant = {
  slug: 'o-poke',
  nom: "O'Poké",
  baseline: 'Poké bowls, bento et entrées japonaises à Namur, au Marché Saint-Rémy.',
  description: "O'Poké à Namur : poké bowls, bento, gyoza, takoyaki et karaage, du mercredi au dimanche, à commander en ligne.",
  url: 'https://www.o-poke.be',
  typeCuisine: 'Poké bowls, cuisine japonaise',
  adresse: { rue: 'Marché Saint-Rémy', numero: '4', cp: '5000', commune: 'Namur', pays: 'BE' },
  geo: null, // coordonnées inconnues au dossier : jamais affichées
  telephone: '+32 493 99 85 99',
  email: { valeur: '', placeholder: true }, // inconnu au dossier : jamais affiché
  commande: { outil: 'Takeaway.com', url: 'https://www.takeaway.com/be/menu/o-poke' },
  horaires: [
    { jour: 'lundi', creneaux: [] },
    { jour: 'mardi', creneaux: [] },
    ...(['mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const).map((jour) => ({
      jour,
      creneaux: [{ ouverture: '11:30', fermeture: '14:15' }, { ouverture: '17:30', fermeture: '21:15' }],
    })),
  ],
  reseaux: [], // aucun réseau trouvé au dossier
  carte: carteJson as Categorie[],
  avis: [
    { texte: 'Incroyable', auteur: 'Héloïse', source: 'Client Takeaway.com, 7 août 2026', date: '2026-08-07', placeholder: false },
  ],
};

/** Note affichée par le site actuel (o-poke.be/review), clients Takeaway.com uniquement. */
export const noteSite = { note: 5, sur: 5, nombre: 276, source: 'o-poke.be/review, clients Takeaway.com' };

/** Adresse sur une ligne. */
export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;

/** Horaires lisibles : '12:00 à 14:00, 19:00 à 21:00' ou la note. */
export const horaireTexte = (h: Horaire) =>
  h.creneaux.length ? h.creneaux.map((c) => `${c.ouverture} à ${c.fermeture}`).join(', ') : h.note || 'fermé';

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;

/** Lien d'itinéraire : recherche d'adresse (pas de coordonnées au dossier). */
export const itineraire = `https://www.openstreetmap.org/search?query=${encodeURIComponent(`${site.adresse.rue} ${site.adresse.numero}, ${site.adresse.cp} ${site.adresse.commune}`)}`;

// ---------------------------------------------------------------------------------------------
// Contenu propre à la variante « O'Poké » (gabarit Guinguette : objets dessinés au trait).
// Tout ce qui n'est pas prouvé par dossier.md porte `placeholder: true` et une marque visible.
// ---------------------------------------------------------------------------------------------

export type ObjetId = 'bol' | 'baguettes' | 'gyoza' | 'crevette' | 'bouteille' | 'citron' | 'bento' | 'takoyaki';
export interface Objet { id: ObjetId; label: string; x: number; y: number; r: number; taille: number; mobile: boolean; mx?: number }
/** Une pièce de la table : objet dessiné, légende et prix réels (carte), position en % et rotation. */
export interface Piece { id: ObjetId; legende: string; detail: string; prix: string; x: number; y: number; r: number }
export interface Picto { categorie: string; picto: ObjetId }

export const guinguette = {
  heroTitre: ['Poké bowls,', 'bento & gyoza'],
  slogan: { texte: 'un bol, des baguettes, et le Marché Saint-Rémy', placeholder: true },
  objets: [
    { id: 'bol', label: 'Bol dessiné au trait', x: 6, y: 10, r: -10, taille: 160, mobile: true, mx: 4 },
    { id: 'baguettes', label: 'Baguettes dessinées au trait', x: 84, y: 8, r: 18, taille: 120, mobile: false },
    { id: 'gyoza', label: 'Gyoza dessiné au trait', x: 10, y: 66, r: 8, taille: 120, mobile: true, mx: 40 },
    { id: 'takoyaki', label: 'Takoyaki dessinés au trait', x: 30, y: 78, r: -14, taille: 110, mobile: false },
    { id: 'bouteille', label: 'Flacon de sauce dessiné au trait', x: 80, y: 60, r: 14, taille: 130, mobile: true, mx: 74 },
    { id: 'citron', label: 'Citron coupé dessiné au trait', x: 62, y: 82, r: -6, taille: 90, mobile: false },
  ] as Objet[],
  /** La table : huit pièces de la carte réelle, à attraper. */
  pieces: [
    { id: 'bol', legende: 'Poké bowl petit', detail: 'Le petit bol', prix: '15,90 €', x: 6, y: 4, r: -7 },
    { id: 'bol', legende: 'Poké bowl grand', detail: 'Le grand bol', prix: '19,90 €', x: 28, y: 1, r: 5 },
    { id: 'bento', legende: 'Bento', detail: 'La boîte', prix: '20,90 €', x: 50, y: 5, r: -4 },
    { id: 'gyoza', legende: 'Gyoza', detail: 'Légumes, poulet ou porc, 6 pièces', prix: '6,50 €', x: 72, y: 2, r: 7 },
    { id: 'takoyaki', legende: 'Takoyaki', detail: '5 pièces', prix: '6,90 €', x: 6, y: 62, r: 6 },
    { id: 'crevette', legende: 'Tempura crevette', detail: '5 pièces', prix: '6,90 €', x: 28, y: 66, r: -8 },
    { id: 'baguettes', legende: 'Brochettes de poulet', detail: '3 pièces', prix: '6,90 €', x: 50, y: 61, r: 4 },
    { id: 'bouteille', legende: 'Onze sauces', detail: 'Du tériyaki au chilli', prix: '0,80 €', x: 72, y: 64, r: -6 },
  ] as Piece[],
  pictos: [
    { categorie: 'Poké bowl', picto: 'bol' },
    { categorie: 'Bento', picto: 'bento' },
    { categorie: 'Entrées', picto: 'gyoza' },
    { categorie: 'Accompagnements', picto: 'baguettes' },
    { categorie: 'Sauces', picto: 'bouteille' },
    { categorie: 'Boissons', picto: 'citron' },
    { categorie: 'Mangajo', picto: 'citron' },
  ] as Picto[],
  manifeste: {
    titre: ['Un bol, des baguettes,', 'et vous'],
    motItalique: 'vous',
    texte: 'Du mercredi au dimanche, midi et soir. La commande se fait en ligne, sur Takeaway.com.',
  },
  finale: 'À table !',
  /** Composition des bowls : inconnue au dossier, jamais décrite. */
  bowl: { composition: null as string | null },
};
