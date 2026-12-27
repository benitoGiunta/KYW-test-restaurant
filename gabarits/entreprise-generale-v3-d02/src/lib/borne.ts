// Revue b (image-agrandie) : largeur maximale d'un cadre de rapport `boite` rempli en cover par la photo `src`, pour
// qu'elle ne soit jamais peinte à plus de 1,12 fois le fichier servi (plafond de Photo.astro : largeur du fichier,
// largeur_max, 480 px si exclue du grand format).
import type { ImageMetadata } from 'astro';
import { site } from '../data/site';
const fichiers = import.meta.glob<{ default: ImageMetadata }>('../photos/**/*.{jpg,jpeg,png,webp,avif}', { eager: true });
export const borne = (src: string | null | undefined, boite: number): number => {
  const m = src ? fichiers[`../${src.replace(/^\.?\//, '')}`]?.default : undefined;
  if (!m || !src) return 1600;
  const a = site.actifs[src];
  const plafond = Math.min(m.width, a?.largeur_max ?? Infinity, a?.cadre === 'exclure_grand_format' ? 480 : Infinity);
  return Math.floor((1.12 * plafond) / Math.max(1, m.width / m.height / boite));
};
/** sizes d'une photo peinte en cover dans un cadre de rapport `boite` et de largeur `vw` (vw au bureau). */
export const taillesCover = (src: string | null | undefined, boite: number, vwBureau: number, vwMobile = 100): string => {
  const m = src ? fichiers[`../${src.replace(/^\.?\//, '')}`]?.default : undefined;
  const k = m ? Math.max(1, m.width / m.height / boite) : 1;
  return `(min-width: 900px) ${Math.ceil(vwBureau * k)}vw, ${Math.ceil(vwMobile * k)}vw`;
};
/** Rapport largeur / hauteur du fichier réellement servi (un recadrage peut différer de la source d'actifs.json). */
export const ratioFichier = (src: string | null | undefined): number => {
  const m = src ? fichiers[`../${src.replace(/^\.?\//, '')}`]?.default : undefined;
  return m ? m.width / m.height : 4 / 3;
};
