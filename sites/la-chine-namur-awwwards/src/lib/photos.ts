// Photos du client (data/restaurants/la-chine-namur/photos/), servies par astro:assets. Alt : le champ « sujet » de index.json.
import facade from '../assets/photos/facade.jpg';
import salle from '../assets/photos/salle-soir.jpg';
import jardin from '../assets/photos/jardin.jpg';
import assortiment from '../assets/photos/assortiment.jpg';
import canard from '../assets/photos/canard-crepes.jpg';

export const photos = {
  facade: { src: facade, alt: 'Façade du restaurant : maison blanche à toit d’ardoise, enseigne « Restaurant La Chine » en lettres rouges et caractères chinois' },
  salle: { src: salle, alt: 'La salle le soir : lanternes rouges, tables dressées, statue au fond' },
  jardin: { src: jardin, alt: 'Le jardin : étang, ponton en bambou et pavillon chinois rouge' },
  assortiment: { src: assortiment, alt: 'Assiette compartimentée garnie de plats variés, fleur de radis au centre' },
  canard: { src: canard, alt: 'Canard laqué tranché, crêpes et sauce, dans une assiette bleue et blanche' },
} as const;
export type CleePhoto = keyof typeof photos;
