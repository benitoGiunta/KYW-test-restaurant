// Seule image disponible : visuel de banque d'images du site actuel (pas une photo du restaurant), donc placeholder.
import viande from '../assets/photos/viande-grillee.jpg';
export const photos = {
  viande: {
    src: viande,
    alt: 'Pièce de viande grillée sur planche, fumée, poivre et romarin',
    credit: '',
    placeholder: false,
  },
} as const;
export type CleePhoto = keyof typeof photos;
