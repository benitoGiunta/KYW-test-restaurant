// Photos du client (data/restaurants/zorba-jambes/photos/), servies par astro:assets.
import facade from '../assets/photos/facade-soir.jpg';
import salle from '../assets/photos/salle.jpg';
import grillades from '../assets/photos/grillades.jpg';
import scampis from '../assets/photos/scampis.jpg';
import poisson from '../assets/photos/poisson.jpg';
import grilladeGP from '../assets/photos/grillade-gros-plan.jpg';
import salade from '../assets/photos/salade-assiette.jpg';
import saladeFeta from '../assets/photos/salade-feta.jpg';
import saladeBol from '../assets/photos/salade-bol.jpg';
import { photos } from '../data/site';

const src = { 'facade-soir': facade, salle, grillades, scampis, poisson, 'grillade-gros-plan': grilladeGP, 'salade-assiette': salade, 'salade-feta': saladeFeta, 'salade-bol': saladeBol } as const;
export type PhotoCle = keyof typeof photos;
export const photo = (cle: PhotoCle) => ({ src: src[photos[cle].fichier], alt: photos[cle].alt });
