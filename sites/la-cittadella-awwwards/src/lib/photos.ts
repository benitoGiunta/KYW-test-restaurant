// Photos du client (data/restaurants/la-cittadella/photos/). Crédit : « photos : La Cittadella Pizzeria ».
// Alt d'après le champ `sujet` de photos/index.json. La boîte est recadrée à gauche : le « -10 % » et le bouton
// « Commander » incrustés dans l'original ne sont pas repris (un faux bouton n'a pas sa place dans une photo).
import pizza from '../assets/photos/01-pizza-hero.jpg';
import boite from '../assets/photos/02-boite-recadree.jpg';

export const photos = {
  pizza: { src: pizza, alt: 'Pizza à la viande, poivron vert et tomate, croûte dorée, servie dans une assiette blanche.' },
  boite: { src: boite, alt: 'Une pizza garnie dans sa boîte ouverte portant l’inscription La Cittadella Pizzeria, posée sur une table en bois.' },
} as const;
export type CleePhoto = keyof typeof photos;
