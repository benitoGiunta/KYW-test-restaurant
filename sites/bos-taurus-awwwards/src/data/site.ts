// Contenu de Bos Taurus. Sources : data/restaurants/bos-taurus/{donnees.json,dossier.md}.
// Hypothèses : (1) adresse réelle = Rue du Lombard 50, Namur (le siège BCE d'Yvoir est écarté) ;
// (2) date des prix de la carte inconnue (PDF sans date) : carte présentée « du moment » ;
// (3) histoire, chef, année d'ouverture, équipe, desserts, boissons : inconnus, rien d'inventé, signalé au visiteur ;
// (4) note Google 4,7 / 160 avis non affichée (source Rankeat à confirmer) ; (5) pas de logo : mot en Big Shoulders.
import type { ImageMetadata } from 'astro';
import planche from '../assets/photos/planche.jpg';
import salle from '../assets/photos/salle.jpg';
import vache from '../assets/photos/vache.jpg';
import coteCrue from '../assets/photos/cote-crue.jpg';
import coteTablier from '../assets/photos/cote-tablier.jpg';
import viandeGantee from '../assets/photos/viande-gantee.jpg';
import salleCave from '../assets/photos/salle-cave.jpg';
import filetTruffe from '../assets/photos/filet-truffe.jpg';
import cotePlat from '../assets/photos/cote-plat.jpg';
import croquettes from '../assets/photos/croquettes.jpg';
import pateCroute from '../assets/photos/pate-croute.jpg';
import carpaccio from '../assets/photos/carpaccio.jpg';
import tableBurger from '../assets/photos/table-burger.jpg';
import coteFrites from '../assets/photos/cote-frites.jpg';
import salleVache from '../assets/photos/salle-vache.jpg';
import chartreuse from '../assets/photos/chartreuse.jpg';
import salleFenetres from '../assets/photos/salle-fenetres.jpg';

export const site = {
  nom: 'Bos Taurus',
  baseline: 'Restaurant de bœuf à Namur',
  description: 'Bos Taurus, restaurant de bœuf maturé rue du Lombard à Namur : côtes à l’os, filet de Salers, Wagyu, croquettes de bœuf. Ouvert du mardi au samedi, de 18 h à 22 h.',
  typeCuisine: 'Restaurant belge, viandes, bœuf maturé',
  telephone: '081 23 13 15',
  telephoneHref: '+3281231315',
  email: 'bostaurus.namur@gmail.com',
  reservationUrl: 'https://bookings.zenchef.com/gtc?rid=376775&host=www.bostaurus.be',
  siteClient: 'https://www.bostaurus.be',
  adresse: { rue: 'Rue du Lombard', numero: '50', cp: '5000', commune: 'Namur', pays: 'BE' },
  geo: { lat: 50.465602, lon: 4.87172 },
  planUrl: 'https://www.openstreetmap.org/?mlat=50.465602&mlon=4.87172#map=18/50.465602/4.87172',
  paiements: 'Carte, sans contact, Bancontact',
  reseaux: [
    { nom: 'Instagram', url: 'https://www.instagram.com/bostaurusnamur/', pseudo: '@bostaurusnamur' },
    { nom: 'Facebook', url: 'https://www.facebook.com/profile.php?id=100028941476662', pseudo: 'Bos Taurus' },
  ],
};

export const horaires = [
  { jour: 'Lundi', ouvert: false, plage: 'Fermé' },
  { jour: 'Mardi', ouvert: true, plage: '18 h à 22 h', en: 'Tuesday' },
  { jour: 'Mercredi', ouvert: true, plage: '18 h à 22 h', en: 'Wednesday' },
  { jour: 'Jeudi', ouvert: true, plage: '18 h à 22 h', en: 'Thursday' },
  { jour: 'Vendredi', ouvert: true, plage: '18 h à 22 h', en: 'Friday' },
  { jour: 'Samedi', ouvert: true, plage: '18 h à 22 h', en: 'Saturday' },
  { jour: 'Dimanche', ouvert: false, plage: 'Fermé' },
];
export const service = { ouverture: '18:00', fermeture: '22:00' };

export type Photo = { src: ImageMetadata; alt: string };
export const photos: Record<string, Photo> = {
  planche: { src: planche, alt: 'Trois pièces de bœuf crues, côtes à l’os et entrecôte, sur une planche ronde' },
  salle: { src: salle, alt: 'La salle en longueur : boiseries orange, banquette en cuir et suspensions chaudes' },
  vache: { src: vache, alt: 'Portrait peint d’une vache et mur de carreaux couvert de signatures' },
  coteCrue: { src: coteCrue, alt: 'Côte de bœuf maturée crue sur une planche en bois' },
  coteTablier: { src: coteTablier, alt: 'Côte de bœuf crue sur une assiette, devant un tablier noir brodé Bos Taurus' },
  viandeGantee: { src: viandeGantee, alt: 'Une main gantée de noir tient une tranche de viande maturée marbrée' },
  salleCave: { src: salleCave, alt: 'La salle vue en perspective, le mur de mosaïque cuivrée et la cave à vin' },
  filetTruffe: { src: filetTruffe, alt: 'Truffe versée sur un filet de bœuf tranché servi avec des frites' },
  cotePlat: { src: cotePlat, alt: 'Côte tranchée sur un plat rouge, frites, salade et sauces dans des petits cuivres' },
  croquettes: { src: croquettes, alt: 'Petites croquettes de bœuf dans une assiette bleutée, tomates et pignons' },
  pateCroute: { src: pateCroute, alt: 'Pâté en croûte, cornichons et pain, avec le beurre marqué Bos Taurus' },
  carpaccio: { src: carpaccio, alt: 'Carpaccio de viande maturée, croquettes sur un plateau blanc, cornichons et pain' },
  tableBurger: { src: tableBurger, alt: 'Table vue du dessus : viande, burger, frites et verres de vin rouge' },
  coteFrites: { src: coteFrites, alt: 'Côte à l’os tranchée sur un plat, frites maison' },
  salleVache: { src: salleVache, alt: 'La salle, une affiche de vache highland, l’arche et le bar' },
  chartreuse: { src: chartreuse, alt: 'Rangée de bouteilles de Chartreuse' },
  salleFenetres: { src: salleFenetres, alt: 'La salle côté rue : tables en bois et suspensions' },
};
export const creditPhotos = 'Photos : Bos Taurus';

/** Le herd-book : provenances citées par la carte. `code` = pays d'origine (préfixe de la boucle d'oreille). */
export const registre = [
  { code: 'DK', race: 'Himmerland', pays: 'Danemark', piece: 'Côte à l’os, maturée 4 à 6 semaines', prix: '150 € / kg', note: 'Ribeye à 53 €' },
  { code: 'ES', race: 'Rubia Gallega', pays: 'Espagne', piece: 'Côte à l’os', prix: '130 € / kg' },
  { code: 'FR', race: 'Salers', pays: 'Auvergne, France', piece: 'Filet pur, 250 g', prix: '42 €' },
  { code: 'NZ', race: 'Black Angus', pays: 'Nouvelle-Zélande', piece: 'Tagliata, 300 g', prix: '41 €' },
  { code: 'JP', race: 'Wagyu', pays: 'Kagoshima, Japon', piece: 'Filet pur, 200 g', prix: '90 €', note: 'Burger A5 à 50 €' },
  { code: 'AU', race: 'Aberdeen', pays: 'Australie', piece: 'Ribeye', prix: '55 €' },
  { code: 'PL', race: 'Clandestino', pays: 'Pologne', piece: 'Ribeye', prix: '52 €' },
];

export type Plat = { nom: string; description?: string; prix: number; unite?: string; photo?: keyof typeof photos; placeholder?: boolean };
export type Rubrique = { id: string; titre: string; sous?: string; plats: Plat[] };
export const carte: Rubrique[] = [
  { id: 'partager', titre: 'À partager ou pas', plats: [
    { nom: 'Petites croquettes de bœuf', description: 'Bœuf effiloché 12 h, anguille fumée, chutney de pommes', prix: 28, photo: 'croquettes' },
    { nom: 'Scampis en panure japonaise Panko', description: 'Panure ultra-croustillante, salade japonaise, sauce tartare maison', prix: 26 },
  ] },
  { id: 'plats', titre: 'Plats', plats: [
    { nom: 'Burger de Wagyu A5', description: 'Pain brioché, cheddar affiné, cecina de Wagyu et sauce Bos Taurus', prix: 50, photo: 'tableBurger' },
    { nom: 'Le duo de solettes meunière', description: 'Frites maison et salade croquante', prix: 35 },
    { nom: 'Lard braisé, cuisson basse température 24 heures', description: 'Tomates, câpres, purée au beurre de ferme, béarnaise', prix: 30 },
    { nom: 'Tagliata de bœuf Black Angus 300 g', description: 'Nouvelle-Zélande. Mi-cuit, mi-cru, roquette, tomates semi-séchées, balsamique de Modène IGP, Belper Knolle', prix: 41 },
    { nom: 'Filet pur de Salers 250 g', description: 'Origine Auvergne, France. Tendreté absolue', prix: 42, photo: 'filetTruffe' },
  ] },
  { id: 'accompagnements', titre: 'Sauces et suppléments', plats: [
    { nom: 'Sauce au choix', description: 'Poivre concassé, béarnaise, roquefort ou archiduc', prix: 4 },
    { nom: 'Supplément croquettes', prix: 4 },
    { nom: 'Supplément frites', prix: 2.5 },
    { nom: 'Supplément mayonnaise maison', prix: 1 },
  ] },
  { id: 'moment-partager', titre: 'Suggestions du moment', sous: 'À partager… ou pas', plats: [
    { nom: 'Cecina de Wagyu', prix: 49 },
    { nom: 'Crémeux de bœuf', prix: 32 },
    { nom: 'Coppa de mon ami Denis', prix: 24 },
    { nom: 'Carpaccio Holstein maturé', prix: 30, photo: 'carpaccio' },
    { nom: 'Os à moelle rôti au four', prix: 22 },
    { nom: 'Foie gras maison, échalotes confites au saké', prix: 28 },
    { nom: 'Pâté croûte maison', description: 'Porc, canard, foie gras', prix: 28, photo: 'pateCroute' },
  ] },
  { id: 'moment-viandes', titre: 'Suggestions du moment', sous: 'Viandes d’exception', plats: [
    { nom: 'Ribeye Aberdeen', description: 'Australie', prix: 55 },
    { nom: 'Ribeye Clandestino', description: 'Pologne', prix: 52 },
    { nom: 'Ribeye Himmerland', description: 'Danemark, maturé 4 à 6 semaines', prix: 53 },
  ] },
  { id: 'moment-chef', titre: 'Suggestions du moment', sous: 'Sélection du chef', plats: [
    { nom: 'Filet pur de Wagyu', description: 'Japon, Kagoshima, 200 g', prix: 90, photo: 'viandeGantee' },
    { nom: 'Côte à l’os Himmerland', description: 'Danemark, maturée 4 à 6 semaines. Prix au kilo', prix: 150, unite: '/ kg', photo: 'coteFrites' },
    { nom: 'Côte à l’os Rubia Gallega', description: 'Espagne. Prix au kilo', prix: 130, unite: '/ kg' },
  ] },
];

/** Règles de la maison, telles qu'affichées sur la carte du restaurant. */
export const regles = [
  'Un plat principal par personne au minimum.',
  'Un seul paiement par table.',
  'Addition déposée pour 23 h 30 au plus tard.',
  'Viandes cuites bleues ou saignantes.',
];

export const eur = (n: number) => `${Number.isInteger(n) ? n : n.toFixed(2).replace('.', ',')} €`;
