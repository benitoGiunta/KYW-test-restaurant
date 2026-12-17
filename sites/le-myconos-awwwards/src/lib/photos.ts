// Photos du client (data/restaurants/le-myconos/photos/). Crédit : « Photos : Le Myconos ». Alt d'après le champ `sujet` de photos/index.json.
// Non utilisées : 08 et 09 (horodatées 2005), voir RAPPORT.
import facade from '../assets/photos/01-facade-terrasse.jpg';
import entree from '../assets/photos/02-salle-entree.jpg';
import brique from '../assets/photos/03-salle-brique.jpg';
import service from '../assets/photos/04-salle-service.jpg';
import ruelle from '../assets/photos/05-terrasse-ruelle.jpg';
import parasol from '../assets/photos/06-terrasse-parasol.jpg';
import convives from '../assets/photos/07-terrasse-convives.jpg';
import fleurie from '../assets/photos/10-terrasse-fleurie.jpg';

export const photos = {
  facade: { src: facade, alt: 'La façade sous l’enseigne « Le Myconos », et la terrasse dressée de nappes bleues.' },
  entree: { src: entree, alt: 'La salle intérieure, murs de brique, tables dressées, lumière chaude.' },
  brique: { src: brique, alt: 'La salle aux murs de brique et ses tables dressées de nappes blanches.' },
  service: { src: service, alt: 'La salle, décor grec, un serveur dresse les tables.' },
  ruelle: { src: ruelle, alt: 'La terrasse dans la ruelle piétonne : un parasol et la file des tables à nappes bleues.' },
  parasol: { src: parasol, alt: 'La terrasse piétonne, un parasol et la rangée de tables à nappes bleues.' },
  convives: { src: convives, alt: 'La terrasse en service, tablées de convives sous les parasols.' },
  fleurie: { src: fleurie, alt: 'La terrasse fleurie le long de la façade, une longue file de tables à nappes bleues et blanches.' },
} as const;
export type CleePhoto = keyof typeof photos;
