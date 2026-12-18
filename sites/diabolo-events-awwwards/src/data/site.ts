// Données de La Piste Mettet (société : Diabolo Events). Source : data/restaurants/diabolo-events/{donnees.json,dossier.md}.
// Hypothèses (voir RAPPORT.md) :
//  - L'enseigne publique est « La Piste Mettet » (le domaine diabolo-events.be redirige vers lapiste-bistro.be) ; le lieu est à Mettet, pas à Namur.
//  - Saison du 19/11/2026 au 07/02/2027, jeudi au dimanche dès 18 h ; horaires hors saison inconnus, non affichés.
//  - Aucun avis, aucune note, aucun chef actuel : rien d'inventé. Tout ce qui est `placeholder: true` est illustratif.
//  - Coordonnées GPS non relevées : plan en lien externe par adresse.
import type { ImageMetadata } from 'astro';

export const restaurant = {
  nom: 'La Piste Mettet',
  societe: 'Diabolo Events',
  bce: '0741705847',
  baseline: 'Le Grand Prix de la Raclette',
  accroche: 'À table. Prêts. Raclez.',
  cuisine: 'Raclette à volonté, cuisine de brasserie',
  rue: 'Rue Saint-Donat 6',
  cp: '5640',
  commune: 'Mettet',
  lieu: 'Tour du circuit Jules Tacheny, 2e étage, ascenseur',
  tel: '0499 47 94 95',
  telHref: 'tel:+32499479495',
  email: 'info@lapiste-bistro.be',
  instagram: 'https://www.instagram.com/lapiste.brasserie/',
  reservationUrl: 'https://lapiste-bistro.be/#inscription',
  siteClient: 'https://lapiste-bistro.be/',
  plan: 'https://www.openstreetmap.org/search?query=Rue%20Saint-Donat%206%2C%205640%20Mettet',
  saison: { debut: '19.11', fin: '07.02', debutLong: '19 novembre 2026', finLong: '7 février 2027' },
  groupe: { min: 2, max: 20 },
  privatisation: { min: 30, max: 75 },
};

export const horaires = [
  { jour: 'Lundi', h: 'Fermé' },
  { jour: 'Mardi', h: 'Fermé' },
  { jour: 'Mercredi', h: 'Fermé' },
  { jour: 'Jeudi', h: 'Dès 18 h' },
  { jour: 'Vendredi', h: 'Dès 18 h' },
  { jour: 'Samedi', h: 'Dès 18 h' },
  { jour: 'Dimanche', h: 'Dès 18 h' },
];

export type Plat = { nom: string; description: string; prix: number; placeholder?: boolean };
export type Manche = { id: string; titre: string; nature: string; plats: Plat[] };

const chicane = (f: string) => `Plateau de charcuteries et grenailles rôties à l’huile et à l’ail. ${f}`;

export const carte: Manche[] = [
  { id: 'chauffe', titre: 'Le tour de chauffe', nature: 'Entrées', plats: [
    { nom: 'L’Escargot turbo', description: 'Six escargots au beurre d’ail persillé, mouillettes grillées.', prix: 15 },
    { nom: 'Rodéo sur 2 roues', description: 'Soupe à l’oignon longuement mijotée, gratinée au fromage à raclette.', prix: 10 },
    { nom: 'La Croquette en solo', description: 'Croquette de crevettes grises, citron, persil frit et rémoulade.', prix: 15 },
    { nom: 'Concerto pour pilotes', description: 'Foie gras, figues et pain perdu.', prix: 19.5 },
  ] },
  { id: 'course', titre: 'La course', nature: 'Raclettes', plats: [
    { nom: 'La Chicane, Jura', description: chicane('Fromage jurassien de chez Maître Corbeau, à Bouge.'), prix: 25 },
    { nom: 'La Chicane, Morbier', description: 'Charcuteries et grenailles rôties, servies avec du morbier.', prix: 29 },
    { nom: 'La Chicane, fumé', description: 'Charcuteries et grenailles rôties, servies avec du fromage fumé.', prix: 33 },
  ] },
  { id: 'echappee', titre: 'L’échappée', nature: 'Viandes', plats: [
    { nom: 'L’Entrecôte Aubrac', description: 'Entrecôte de bœuf Aubrac grillée, grenailles et salade composée.', prix: 35 },
    { nom: 'L’Escalope en glissade', description: 'Escalope de poulet panée maison, fromage à raclette fondu, grenailles et salade composée.', prix: 24 },
  ] },
  { id: 'karting', titre: 'Le karting', nature: 'Enfants', plats: [
    { nom: 'Le Baby Kart', description: 'Poulet croustillant, grenailles et salade.', prix: 15 },
    { nom: 'La Raclette enfant, moins de 12 ans', description: 'Fromage, charcuterie et grenailles.', prix: 17 },
  ] },
  { id: 'arrivee', titre: 'La ligne d’arrivée', nature: 'Desserts', plats: [
    { nom: 'La Mousse du vainqueur', description: 'Mousse au chocolat noir Callebaut.', prix: 11 },
    { nom: 'La Dame blanche du pilote', description: 'Glace vanille Fleur de Lait (Wépion), chocolat chaud et chantilly.', prix: 11 },
    { nom: 'La Gaufre du chef', description: 'La gaufre, version du chef.', prix: 11 },
    { nom: 'Le Nougat glacé', description: 'Le classique, bien froid.', prix: 11 },
  ] },
];

export type Formule = { nom: string; prix: number; dès: number; services: string; detail: string };
export const formules: Formule[] = [
  { nom: 'La Grande Tablée', prix: 44, dès: 4, services: '2 services', detail: 'Raclette à volonté au fromage de votre choix, plateaux de charcuteries, grenailles, dessert au choix.' },
  { nom: 'Le Grand Prix', prix: 65, dès: 4, services: '4 services', detail: 'Bulle ou cocktail des montagnes, entrée au choix, raclette à volonté, charcuteries et grenailles, dessert et café.' },
  { nom: 'Le Podium', prix: 95, dès: 6, services: '4 services et boissons', detail: 'Le Grand Prix, plus boissons à volonté pendant 3 heures, trophée d’écurie et photo encadrée.' },
];
export const qualifs = { enLigne: 15, surPlace: 20, minutes: 20, dès: 4, lieu: 'Sim-Area, au même circuit' };

export const fournisseurs = [
  { nom: 'Maître Corbeau', lieu: 'Bouge', produit: 'les fromages à raclette' },
  { nom: 'Fleur de Lait', lieu: 'Wépion', produit: 'la glace vanille de la dame blanche' },
  { nom: 'Callebaut', lieu: '', produit: 'le chocolat noir de la mousse' },
];

import hero from '../assets/photos/01-raclette-table-vertical.webp';
import charcut from '../assets/photos/02-raclette-table-charcuteries.webp';
import trinquer from '../assets/photos/03-table-trinquer-vue-dessus.webp';
import logoImg from '../assets/photos/logo.png';

export const credit = 'Photos : La Piste Mettet';
export const photos: Record<'hero' | 'charcut' | 'trinquer', { src: ImageMetadata; alt: string }> = {
  hero: { src: hero, alt: 'Raclette sur une table en bois, charcuteries et cocktails' },
  charcut: { src: charcut, alt: 'Table de raclette, plateau de charcuteries, bouteille et verres' },
  trinquer: { src: trinquer, alt: 'Vue de dessus d’une tablée qui trinque, assiettes de charcuteries' },
};
export const logo = { src: logoImg, alt: 'Logo de La Piste Mettet' };

export const prix = (n: number) => `${n.toLocaleString('fr-BE', { minimumFractionDigits: n % 1 ? 2 : 0 })}\u00a0€`;
