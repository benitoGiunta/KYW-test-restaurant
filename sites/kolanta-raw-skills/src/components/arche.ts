// Tracé unique de l'arche de l'enseigne (viewBox 0 0 100 120, ratio 5:6). Source de tous les composants R1.
export const ARCHE = 'M0 120 V58 C0 40 18 34 30 27 C40 21 46 12 50 0 C54 12 60 21 70 27 C82 34 100 40 100 58 V120 Z';
export const ARCHE_MASK = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 120' preserveAspectRatio='none'><path d='${ARCHE}'/></svg>`)}")`;
