// Contenu de L'Atelier Terroirs. Source : data/restaurants/atelier-terroirs/ (donnees.json, dossier.md), 11/12/2026.
// HYPOTHESES : adresse Floreffe (BCE) alors que le site client dit « Namur (Suarlée) » : à confirmer ;
// horaires du site client ; aucune histoire, équipe, avis ni photo de plat dans le dossier : rien d'inventé ici.
// Les entrées marquées placeholder: true sont des compléments illustratifs (aucun pour l'instant, sauf mention).
import plats from './plats.json';

export type Plat = { nom: string; description: string | null; prix: number; categorie: string; placeholder?: boolean };

export const restaurant = {
  nom: "L’Atelier Terroirs",
  cuisine: 'cuisine de terroir belge',
  description: "Cuisine de terroir belge, café de spécialité, plats à emporter et vins de vignerons, rue des Hayettes à Floreffe. Réservez au 081 840 625.",
  adresse: { rue: 'Rue des Hayettes 3', cp: '5150', commune: 'Floreffe' },
  geo: { lat: 50.4226228, lon: 4.7537811 },
  telephone: '+32 81 840 625',
  telephoneAffiche: '081 840 625',
  email: 'info@atelierterroirs.be',
  reservationUrl: 'https://www.atelierterroirs.be/reservation',
  siteClient: 'https://www.atelierterroirs.be',
  facebook: 'https://www.facebook.com/profile.php?id=61586873099791',
  instagram: 'https://www.instagram.com/atelierterroirs',
  plan: 'https://www.openstreetmap.org/?mlat=50.4226228&mlon=4.7537811#map=17/50.4226228/4.7537811',
};

/** Horaires du site client (11/12/2026). Heures décimales pour la frise de la semaine. */
export const horaires = [
  { jour: 'Lundi', texte: '10 h à 16 h', de: 10, a: 16, ton: 'sel', ouvert: ['10:00', '16:00'] },
  { jour: 'Mardi', texte: '10 h à 16 h', de: 10, a: 16, ton: 'sel', ouvert: ['10:00', '16:00'] },
  { jour: 'Mercredi', texte: '10 h à 16 h', de: 10, a: 16, ton: 'sel', ouvert: ['10:00', '16:00'] },
  { jour: 'Jeudi', texte: '10 h à 23 h', de: 10, a: 23, ton: 'poivre', ouvert: ['10:00', '23:00'] },
  { jour: 'Vendredi', texte: '10 h à 23 h', de: 10, a: 23, ton: 'poivre', ouvert: ['10:00', '23:00'] },
  { jour: 'Samedi', texte: '18 h à 23 h', de: 18, a: 23, ton: 'poivre', ouvert: ['18:00', '23:00'] },
  { jour: 'Dimanche', texte: 'Fermé', de: 0, a: 0, ton: 'sel', ouvert: null },
] as const;

export const categories = [
  { id: 'menu', titre: 'Le menu du moment', note: 'Du 7 au 20 décembre 2026', ton: 'sel' },
  { id: 'suggestions', titre: 'Suggestions du moment', note: null, ton: 'sel' },
  { id: 'fetes', titre: 'Menu des Fêtes', note: 'Par personne, à composer', ton: 'sel' },
  { id: 'partager', titre: 'À partager (ou pas)', note: null, ton: 'poivre' },
  { id: 'entrees', titre: 'Entrées', note: null, ton: 'poivre' },
  { id: 'plats', titre: 'Plats', note: null, ton: 'poivre' },
  { id: 'enfants', titre: 'Plats enfants', note: null, ton: 'poivre' },
  { id: 'desserts', titre: 'Desserts', note: null, ton: 'poivre' },
  { id: 'emporter', titre: 'À emporter', note: 'Semaine du 11 décembre 2026, au comptoir de 10 h à 16 h', ton: 'sel' },
] as const;

export const carte: Plat[] = plats as Plat[];
export const parCategorie = (id: string) => carte.filter((p) => p.categorie === id);

const NBSP = ' ';
/** 24 → « 24 € », 7,5 → « 7,50 € » (insécable). */
export const prix = (n: number) => `${n.toLocaleString('fr-BE', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2 })}${NBSP}€`;

/** Produits locaux nommés par la carte, avec leur lieu (dossier.md, carte du 11/12/2026). */
export const terroir = [
  { produit: 'Truite fumée', lieu: 'Jardin d’Annevoie', plat: 'Éclair à la mousse de truite fumée' },
  { produit: 'Petits-gris', lieu: 'Warnant', plat: 'Bouchées à l’ail' },
  { produit: 'Foie gras', lieu: 'Upigny', plat: 'Escalopes poêlées, chutney chaud' },
  { produit: 'Moutarde', lieu: 'Bister', plat: 'Avisance, feuilleté artisanal' },
  { produit: 'Sauce', lieu: 'Sambre et Meuse', plat: 'Vitoulets, ballottine, scampis' },
  { produit: 'Sauce', lieu: 'Bertinchamps', plat: 'Joue de veau' },
] as const;

export const vignerons = ['La Bastide Saint-Dominique', 'Meyer Jean-Luc & Bruno', 'Château La Prise', 'Domaine Passot'] as const;

export const salles = [
  { nom: 'Sel', detail: '20 à 25 personnes', tarif: 'dès 180 € HTVA la demi-journée, 300 € la journée' },
  { nom: 'Poivre', detail: 'Salle de réunion', tarif: 'dès 180 € HTVA la demi-journée' },
  { nom: 'Sel & Poivre', detail: '40 à 45 personnes', tarif: 'dès 350 € HTVA la demi-journée, 500 € la journée' },
] as const;

export const equipements = ['écran', 'wifi', 'tableau blanc', 'extras repas à la demande'];
export const credit = 'Photos : L’Atelier Terroirs';
