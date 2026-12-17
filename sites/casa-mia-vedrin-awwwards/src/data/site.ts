// Contenu de Casa Mia (Vedrin, Namur). Sources : data/restaurants/casa-mia-vedrin/{donnees.json,dossier.md,photos/}.
// HYPOTHESES (voir RAPPORT.md) : baseline rédigée d'après le positionnement du dossier ; pas d'équipe nommée (aucune donnée,
// aucun visage inventé) ; carte relevée en octobre 2023 (la-carte.be), prix à confirmer ; e-mail = adresse de la société
// (fiche la-carte.be), à confirmer ; réservation : aucun outil en ligne, seul le téléphone est donné par les données.
import carteJson from './carte.json';

export type Plat = { nom: string; desc: string | null; prix: number };
export type Categorie = { id: string; titre: string; note: string | null; boisson: boolean; plats: Plat[]; placeholder?: boolean };

const slug = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const carte: Categorie[] = carteJson.map((c) => ({ ...c, id: slug(c.titre) }));
export const cuisine = carte.filter((c) => !c.boisson);
export const boissons = carte.filter((c) => c.boisson);
export const pizzas = carte.find((c) => c.id === 'pizzas')!;
export const dateCarte = 'octobre 2023';

export const site = {
  nom: 'Casa Mia',
  baseline: 'Pizzeria familiale à Vedrin',
  description: 'Pizzeria familiale au cœur de Vedrin, à Namur : pizzas au four à bois, pâtes et escalopes. Ouvert du mercredi au dimanche soir, le vendredi midi aussi.',
  typeCuisine: 'Pizzeria italienne',
  adresse: { rue: 'Rue de la Sitrée', numero: '1', cp: '5020', commune: 'Vedrin (Namur)', ville: 'Namur', pays: 'BE' },
  geo: { lat: 50.5031132, lon: 4.8730307 },
  telephone: '081 21 50 22',
  telephoneHref: '+3281215022',
  email: 'famigliadellaquila@dellaquila.be',
  siteClient: 'http://casamiavedrin.be/',
  plan: 'https://g.page/pizzeria-casa-mia-vedrin?share',
  reseaux: [
    { nom: 'Facebook', url: 'https://www.facebook.com/1492433131067959' },
    { nom: 'Fiche Google', url: 'https://g.page/pizzeria-casa-mia-vedrin?share' },
  ],
  citation: { texte: 'Simplicité, convivialité, générosité', source: 'ce que la maison dit d\u2019elle-même sur la-carte.be' },
};

export type Jour = { nom: string; court: string; en: string; ouvert: boolean; creneaux: string[] };
export const horaires: Jour[] = [
  { nom: 'Lundi', court: 'Lun', en: 'Monday', ouvert: false, creneaux: [] },
  { nom: 'Mardi', court: 'Mar', en: 'Tuesday', ouvert: false, creneaux: [] },
  { nom: 'Mercredi', court: 'Mer', en: 'Wednesday', ouvert: true, creneaux: ['18:00-22:00'] },
  { nom: 'Jeudi', court: 'Jeu', en: 'Thursday', ouvert: true, creneaux: ['18:00-22:00'] },
  { nom: 'Vendredi', court: 'Ven', en: 'Friday', ouvert: true, creneaux: ['12:00-13:30', '18:00-22:00'] },
  { nom: 'Samedi', court: 'Sam', en: 'Saturday', ouvert: true, creneaux: ['18:00-22:00'] },
  { nom: 'Dimanche', court: 'Dim', en: 'Sunday', ouvert: true, creneaux: ['18:00-22:00'] },
];
/** « 18:00-22:00 » → « 18 h à 22 h » ; « 12:00-13:30 » → « 12 h à 13 h 30 ». */
export const creneauLisible = (c: string) =>
  c.split('-').map((h) => { const [hh, mm] = h.split(':'); return mm === '00' ? `${+hh}\u00a0h` : `${+hh}\u00a0h\u00a0${mm}`; }).join(' à ');

export const pratique = ['Terrasse', 'Parking public', 'Wifi', 'Plats enfants', 'Plats végétariens', 'Service traiteur'];
export const paiements = ['Visa', 'MasterCard', 'Maestro', 'Bancontact'];

// Prénoms qui signent des plats sur la carte (relevé dans carte.json ; aucun lien de parenté affirmé).
export const prenoms = [
  { prenom: 'Dima', plat: 'pizza' }, { prenom: 'Pietro', plat: 'pizza' }, { prenom: 'Gianni', plat: 'pizza' },
  { prenom: 'Salvo', plat: 'pizza' }, { prenom: 'Riccardo', plat: 'pizza' }, { prenom: 'Graziella', plat: 'pizza' },
  { prenom: 'Bruno', plat: 'macaroni' }, { prenom: 'Loli', plat: 'escalope' },
];

export const photos: Record<string, { alt: string; w: number; h: number }> = {
  salle: { alt: 'La salle de Casa Mia : tables noires, murs rouges et gris, cuisine ouverte au fond', w: 800, h: 564 },
  'salle-nappes': { alt: 'La salle aux nappes à carreaux rouges et blancs, comptoir à pizzas au fond', w: 580, h: 427 },
  'salle-vins': { alt: 'Une table dressée sous les étagères à bouteilles', w: 620, h: 349 },
  'pizza-four': { alt: 'Une pizza margherita à la sortie du four à bois', w: 450, h: 393 },
  four: { alt: 'L\u2019intérieur du four, pizzas en cuisson', w: 350, h: 309 },
  plateaux: { alt: 'Deux plateaux de charcuteries et d\u2019antipasti', w: 940, h: 705 },
  planche: { alt: 'Planche de charcuteries italiennes sur un plateau en bois', w: 450, h: 300 },
  carpaccio: { alt: 'Carpaccio de bœuf, roquette, parmesan et tomates cerises', w: 600, h: 434 },
  scampis: { alt: 'Tagliatelles aux scampis et à la roquette', w: 450, h: 600 },
  'pizza-jambon': { alt: 'Pizza au jambon et aux artichauts', w: 287, h: 287 },
  melone: { alt: 'Assiette de jambon cru et de melon', w: 287, h: 287 },
};
export const creditPhotos = 'Photos : Casa Mia';
