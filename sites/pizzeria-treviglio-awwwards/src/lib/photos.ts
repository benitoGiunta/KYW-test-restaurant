import type { ImageMetadata } from 'astro';
const tout = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.{jpg,png}', { eager: true });
/** Renvoie l'image importée pour un nom de fichier de src/assets/photos. */
export const image = (fichier: string): ImageMetadata => {
  const e = tout[`../assets/photos/${fichier}`];
  if (!e) throw new Error(`Photo absente : ${fichier}`);
  return e.default;
};
