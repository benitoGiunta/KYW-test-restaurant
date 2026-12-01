import type { ImageMetadata } from 'astro';
import { photos } from './site';
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', { eager: true });
export function photo(id: string) {
  const f = files[`../assets/photos/${id}.jpg`];
  if (!f) throw new Error(`photo manquante : ${id}`);
  return { src: f.default, alt: photos[id]?.alt ?? '' };
}
