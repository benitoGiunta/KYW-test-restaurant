// Photos du client (data/restaurants/yummy-ramen/photos/). Alt d'après `sujet` de photos/index.json.
// Non utilisées : 05 (bibimbap absent de la carte), 06 (logo 70 px), 07 à 10 (planches illustrées et carte imprimée).
import ramen from '../assets/photos/01-ramen-signature.jpg';
import gyoza from '../assets/photos/02-gyoza.jpg';
import tempura from '../assets/photos/03-tempura.jpg';
import yakitori from '../assets/photos/04-yakitori.jpg';
import { photos as meta } from '../data/site';

const src = { ramen, gyoza, tempura, yakitori };
export const photos = Object.fromEntries(meta.map((m) => [m.cle, { src: src[m.cle], alt: m.alt, credit: m.credit }])) as Record<keyof typeof src, { src: ImageMetadata; alt: string; credit: string }>;
export type CleePhoto = keyof typeof src;
