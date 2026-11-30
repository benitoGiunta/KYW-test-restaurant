// Faits du restaurant : tout vient de data/restaurants/loco-lunch/ (donnees.json, dossier.md, site-actuel/). Rien d'inventé.
import carteBrute from './carte.json';
import photosBrut from './photos.json';

export const NB = ' ';
// Typographie : apostrophe courbe, insécable avant € et signes doubles.
export const t = (s: string) => s.replace(/'/g, '’').replace(/ ([€:;!?»])/g, `${NB}$1`).replace(/« /g, `«${NB}`).replace(/\.\.\./g, '…');

export const resto = {
  nom: 'Loco',
  enseigne: 'Loco Lunch',
  baseline: 'Lunch, sandwichs, salades',
  rue: 'Rue de Bruxelles 80',
  cp: '5000',
  ville: 'Namur',
  tel: '081/24.10.21',
  telHref: 'tel:+3281241021',
  email: 'info@loco-lunch.be',
  facebook: 'https://www.facebook.com/loconamur',
  instagram: 'https://www.instagram.com/loco_lunch',
  siteOrigine: 'https://www.loco-lunch.be',
  geo: { lat: 50.4667453, lon: 4.8600365 },
  carte: 'https://www.openstreetmap.org/?mlat=50.4667453&mlon=4.8600365#map=18/50.4667453/4.8600365',
};

// Horaires du site d'origine (/contact) : lundi au vendredi, 11 h à 14 h. Le Petit Futé indique 14 h 30 : à confirmer.
export const jours = [
  { id: 1, nom: 'Lundi', h: `11${NB}h${NB}00 à 14${NB}h${NB}00` },
  { id: 2, nom: 'Mardi', h: `11${NB}h${NB}00 à 14${NB}h${NB}00` },
  { id: 3, nom: 'Mercredi', h: `11${NB}h${NB}00 à 14${NB}h${NB}00` },
  { id: 4, nom: 'Jeudi', h: `11${NB}h${NB}00 à 14${NB}h${NB}00` },
  { id: 5, nom: 'Vendredi', h: `11${NB}h${NB}00 à 14${NB}h${NB}00` },
  { id: 6, nom: 'Samedi', h: null },
  { id: 0, nom: 'Dimanche', h: null },
];

// Routes du site d'origine gardées : /, /loco, /la-carte, /business-lunch-event, /contact. /actu (page vide) : dropped.
export const nav = [
  { href: 'loco/', label: 'Loco', id: 'loco' },
  { href: 'la-carte/', label: 'La carte', id: 'carte' },
  { href: 'business-lunch-event/', label: 'Business lunch et event', id: 'business' },
  { href: 'contact/', label: 'Contact', id: 'contact' },
];

// Trois niveaux de prix du site d'origine (wrap, sandwich, salade).
const prix = [
  { wrap: `5,50${NB}€`, sandwich: `6,50${NB}€`, salade: `9,50${NB}€` },
  { wrap: `6,50${NB}€`, sandwich: `7,50${NB}€`, salade: `10,50${NB}€` },
  { wrap: `7${NB}€`, sandwich: `8${NB}€`, salade: `11${NB}€` },
];
export const niveaux = carteBrute.map((c, i) => ({ ...prix[i], plats: c.plats.map((p) => ({ nom: t(p.nom), description: t(p.description) })) }));

export const photos = photosBrut as Record<string, { file: string; w: number; h: number; ws: number[] }>;
export const sujets: Record<string, string> = {
  'chou-rouge': 'Préparation de chou rouge en cuisine',
  trancheuse: 'Trancheuse et bacs de garnitures en cuisine',
  comptoir: 'Comptoir et lampes chauffantes de la salle',
  'patates-poires': 'Bacs de patates douces et poires épluchées',
  equipe: 'Équipe au travail en cuisine',
  facade: 'Intérieur vu de la vitrine, comptoir et boiseries',
  couteaux: 'Couteaux et poignées colorées au mur de la cuisine',
  'eplucher-poire': 'Mains épluchant une poire au-dessus de l’évier',
  duo: 'Deux cuisiniers en cuisine',
  cuisinier: 'Cuisinier en tablier devant une écumoire',
  'cuisine-large': 'Deux cuisiniers en cuisine, plan large',
  ardoise: 'Ardoise « Suggestions de saison » sur mur carrelé',
};
