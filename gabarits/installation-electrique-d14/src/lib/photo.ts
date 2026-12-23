import { asset } from './url';
import { dimensions } from '../data/site';

// Variantes WebP générées dans public/photos : <nom>-640 / -960 (et -1800 / -2800 pour les tableaux, zoom x3,2 net).
const HD = ['tableau-electrique', 'tableau-domotique'];
export function photo(nom: string) {
  const d = dimensions[`photos/${nom}.webp`];
  const larg = [640, 960, ...(HD.includes(nom) ? [1800, 2800] : [])];
  return {
    src: asset(`photos/${nom}-960.webp`),
    srcset: larg.map((w) => `${asset(`photos/${nom}-${w}.webp`)} ${w}w`).join(', '),
    width: d.largeur,
    height: d.hauteur,
  };
}
export const nomPhoto = (src: string) => src.replace(/^photos\//, '').replace(/\.webp$/, '');
