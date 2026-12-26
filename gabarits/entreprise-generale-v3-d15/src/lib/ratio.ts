// Jury final 3 : rapport largeur / hauteur d'une photo lu dans le fichier (les données chargées n'ont pas la hauteur
// source). Sert à écrire des `sizes` justes pour les cadres en cover (largeur affichée = hauteur du cadre × ratio).
const fichiers = import.meta.glob<{ default: ImageMetadata }>('../photos/**/*.{jpg,jpeg,png,webp,avif}', { eager: true });
export const ratioPhoto = (src: string | null | undefined, defaut = 1.5): number => {
  const m = src ? fichiers[`../${src.replace(/^\.?\//, '')}`]?.default : undefined;
  return m ? m.width / m.height : defaut;
};
/** Facteur de cover : un cadre de rapport `cadre` rempli par la photo l'affiche `k` fois plus large que lui. */
export const facteurCover = (src: string | null | undefined, cadre: number) => Math.max(1, ratioPhoto(src) / cadre);
