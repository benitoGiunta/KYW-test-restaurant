import { dimensions } from '../data/site';
import { asset } from './url';
/** Variantes 640 / 960 générées à côté de chaque photo ; jamais plus larges que la source. */
export const srcset = (src: string) => {
  const l = dimensions[src].largeur;
  const variantes = [640, 960].filter((w) => w < l).map((w) => `${asset(src.replace('.webp', `-${w}.webp`))} ${w}w`);
  return [...variantes, `${asset(src)} ${l}w`].join(', ');
};
