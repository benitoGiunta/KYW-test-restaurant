// Photos du client (data/restaurants/les-grignoux/photos/). Crédit : « Photos : Les Grignoux ».
// Alt d'après le champ `sujet` de photos/index.json. Non utilisées : 03 à 05 (logos), 06 (affiche du label, trop petite).
import salle from '../assets/photos/01-salle-brasserie-sauveniere.jpg';
import cafeo from '../assets/photos/02-salle-cafeo-namur.jpg';

export const photos = {
  salle: { src: salle, alt: 'La salle de la Brasserie Sauvenière : un escalier tournant noir, des banquettes vertes, des tables hautes et des projecteurs sur rail au plafond.' },
  cafeo: { src: cafeo, alt: 'La salle du Caféo, à Namur : des clients attablés devant leurs assiettes, sous un plafond à rails de spots.' },
} as const;
export type CleePhoto = keyof typeof photos;
