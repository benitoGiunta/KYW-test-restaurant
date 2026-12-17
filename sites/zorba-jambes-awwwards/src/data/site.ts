// Contenu du site Le Zorba (Jambes). Sources : data/restaurants/zorba-jambes/ (donnees.json, dossier.md, photos/).
// Hypothèses : (1) horaires du site officiel (11 h 30 à 14 h, 18 h à 22 h, fermé le mardi) ; le flyer 2023 annonce 15 h et 23 h,
// Trouve Ton Resto 22 h 30 : non tranché, noté dans RAPPORT.md. (2) Réservation par téléphone uniquement (flyer 2023).
// (3) Aucun avis, note, distinction ni citation : aucun n'est citable dans le dossier. (4) Pas d'e-mail personnel : seul info@zorbajambes.be (site officiel).
// Aucun contenu fictif dans ce fichier : tout élément `placeholder: true` serait marqué ; il n'y en a pas en phase 1.
import carteJson from './carte.json';

export const restaurant = {
  nom: 'Le Zorba',
  enseigne: 'Le Zorba Jambes',
  baseline: 'Depuis 1972',
  cuisine: 'Cuisine grecque',
  url: 'https://kyw-test-restaurant.vercel.app',
  adresse: { rue: 'Avenue du Bourgmestre Jean Materne', numero: '179', cp: '5100', commune: 'Jambes (Namur)', communeCourte: 'Jambes' },
  geo: { lat: 50.45555, lon: 4.87495 },
  telephone: '081\u00a030\u00a031\u00a098',
  telephoneHref: '+3281303198',
  email: 'info@zorbajambes.be',
  facebook: 'https://www.facebook.com/LeZorbaJambes/',
  siteActuel: 'http://www.zorbajambes.be/',
  reservationUrl: null as string | null,
  paiement: 'Bancontact, Maestro, Visa, Mastercard, Sodexo',
} as const;

export type Service = { id: 'midi' | 'soir'; label: string; ouvre: [number, number]; ferme: [number, number]; texte: string };
export const services: Service[] = [
  { id: 'midi', label: 'Midi', ouvre: [11, 30], ferme: [14, 0], texte: '11\u00a0h\u00a030 à 14\u00a0h' },
  { id: 'soir', label: 'Soir', ouvre: [18, 0], ferme: [22, 0], texte: '18\u00a0h à 22\u00a0h' },
];
// 0 = dimanche … 6 = samedi (Date.getDay). Le mardi (2) est fermé.
export const jourFerme = 2;
export const jours = [
  { nom: 'Lundi', ouvert: true }, { nom: 'Mardi', ouvert: false }, { nom: 'Mercredi', ouvert: true },
  { nom: 'Jeudi', ouvert: true }, { nom: 'Vendredi', ouvert: true }, { nom: 'Samedi', ouvert: true }, { nom: 'Dimanche', ouvert: true },
];

export type Plat = { nom: string; description: string | null; prix: number | null; prixTexte: string; vegetarien: boolean | null; placeholder?: boolean };
export type Categorie = { id: string; categorie: string; note: string | null; plats: Plat[] };
export const carte = carteJson as Categorie[];
export const nbPlats = carte.reduce((n, c) => n + c.plats.length, 0);

export const histoire = {
  depuis: 1972,
  famille: 1982,
  texte: [
    'Le Zorba est une maison de Jambes qui existe depuis 1972. Depuis 1982, la famille Sopa Ekrem et ses fils la tient et vous y accueille.',
    'Ici, on cuisine grec : les brochettes à la grecque sont la spécialité, les grillades passent au feu de bois, le mezze se partage. Chaque plat arrive avec une salade mixte et un accompagnement à choisir : pâtes grecques, frites maison ou pomme de terre au four beurre à l\u2019ail.',
  ],
};
export const equipe = [{ nom: 'Famille Sopa Ekrem et fils', role: 'Propriétaires et exploitants depuis 1982', source: 'zorbajambes.be' }];

// alt = ce que montre la photo (champ « sujet » de photos/index.json). Crédit : photos : Le Zorba.
export const credit = 'Photos\u00a0: Le Zorba';
export const photos = {
  facade: { fichier: 'facade-soir', alt: 'La façade du Zorba à la tombée de la nuit, enseigne au néon bleu et terrasse avec parasols' },
  salle: { fichier: 'salle', alt: 'La salle du restaurant : tables dressées de nappes rouges et blanches, bar au fond' },
  grillades: { fichier: 'grillades', alt: 'Assiette de grillades : côtelettes et brochette, salade, feta et pâtes grecques à la sauce tomate' },
  scampis: { fichier: 'scampis', alt: 'Scampis grillés alignés sur une assiette, avec salade et sauce, pain en arrière-plan' },
  poisson: { fichier: 'poisson', alt: 'Filets de poisson poêlés avec salade, feta et pâtes grecques' },
  grilladeGP: { fichier: 'grillade-gros-plan', alt: 'Gros plan sur de la viande grillée, chou rouge et carottes râpées' },
  salade: { fichier: 'salade-assiette', alt: 'Salade mixte en assiette vue du dessus : tomate, olive, oignon, feta, chou rouge, carotte râpée' },
  saladeFeta: { fichier: 'salade-feta', alt: 'Salade composée sur une assiette carrée : feta, olive, piment doux, chou, carotte râpée' },
  saladeBol: { fichier: 'salade-bol', alt: 'Salade grecque dans un bol : tomate, olives, feta, piments et oignon, avec du pain' },
} as const;

export const pratique = {
  emporter: 'Tous les plats sont à emporter.',
  addition: 'Une table, une addition, un seul paiement par Bancontact.',
  evenement: 'Pour fêter un événement, le samedi soir, la maison accueille jusqu\u2019à 10 personnes avec un menu adapté sur demande.',
  tableMax: 'Le soir, les tables sont limitées à 6 personnes (indication du flyer 2023).',
};
export const mapUrl = `https://www.openstreetmap.org/?mlat=${restaurant.geo.lat}&mlon=${restaurant.geo.lon}#map=18/${restaurant.geo.lat}/${restaurant.geo.lon}`;
