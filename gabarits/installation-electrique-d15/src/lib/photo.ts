import { dimensions } from '../data/site';
import { asset } from './url';

/** srcset des variantes 640/960 générées à côté de chaque photo de public/photos/. */
export const srcset = (src: string) =>
  [`${asset(src.replace('.webp', '-640.webp'))} 640w`, `${asset(src.replace('.webp', '-960.webp'))} 960w`, `${asset(src)} ${dimensions[src].largeur}w`].join(', ');
