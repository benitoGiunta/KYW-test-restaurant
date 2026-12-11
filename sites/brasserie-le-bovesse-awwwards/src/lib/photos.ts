// Photos du client (data/restaurants/brasserie-le-bovesse/photos/), crédit « photos : Brasserie Le Bovesse ».
// Alt d'après le champ `sujet` de photos/index.json : aucun plat nommé au-delà du sujet, aucune personne nommée.
// `verre: true` : photo avec clients reconnaissables, toujours montrée sous la buée (voile de verre dépoli, voir site.css).
import comptoir from '../assets/photos/01-salle-comptoir.jpg';
import arbre from '../assets/photos/04-veranda-arbre.jpg';
import facade from '../assets/photos/05-terrasse-facade.jpg';
import bieres from '../assets/photos/06-terrasse-bieres.jpg';
import serveur from '../assets/photos/07-serveur-plateau.jpg';
import vue from '../assets/photos/09-terrasse-vue-large.jpg';
import grecque from '../assets/photos/10-plat-salade-grecque.jpg';
import penne from '../assets/photos/11-plat-salade-penne.jpg';
import americain from '../assets/photos/12-plat-americain.jpg';
import grillades from '../assets/photos/13-plat-grillades.jpg';
import escalope from '../assets/photos/14-plat-escalope-champignons.jpg';

export const photos = {
  comptoir: { src: comptoir, verre: true, alt: 'La salle et son comptoir, l’équipe au service, des clients attablés au premier plan.' },
  arbre: { src: arbre, verre: true, alt: 'La véranda couverte sous son store, un arbre en fleurs au milieu des tables occupées.' },
  facade: { src: facade, verre: true, alt: 'La terrasse en plein air devant la façade vitrée de la véranda.' },
  bieres: { src: bieres, verre: true, alt: 'La terrasse, des clients et des bières, la façade vitrée au fond.' },
  serveur: { src: serveur, verre: false, alt: 'Un serveur souriant portant un plateau de bières et de jus sur la terrasse.' },
  vue: { src: vue, verre: true, alt: 'La terrasse et la véranda vues de la place, parasols fermés.' },
  grecque: { src: grecque, verre: false, alt: 'Une salade grecque : feta, olives, oignon rouge.' },
  penne: { src: penne, verre: false, alt: 'Une salade de penne, haricots verts et thon.' },
  americain: { src: americain, verre: false, alt: 'Un américain préparé, salade, cornichons et œuf dur.' },
  grillades: { src: grillades, verre: false, alt: 'Viande grillée sur des légumes, la sauce servie en saucière.' },
  escalope: { src: escalope, verre: false, alt: 'Une escalope panée sauce aux champignons, saucière et salade.' },
} as const;
export type CleePhoto = keyof typeof photos;
