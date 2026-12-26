// Chemin d'une photo : sa version recadrée quand elle existe (c'est celle que les données désignent).
const recadrages = import.meta.glob('../photos/recadrages/*.webp');
export const p = (n: string) => (recadrages[`../photos/recadrages/${n}.webp`] ? `photos/recadrages/${n}.webp` : `photos/${n}.webp`);
