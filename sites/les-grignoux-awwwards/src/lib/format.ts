/** 24 -> « 24 € », 49.9 -> « 49,90 € » (espace insécable). */
export const euro = (n: number) => `${Number.isInteger(n) ? n : n.toFixed(2).replace('.', ',')} €`;
/** Partie chiffrée seule (le symbole € est composé en Hanken par `.eu`). */
export const montant = (n: number) => euro(n).slice(0, -2);

/** Prix de carte : toujours deux décimales, pour aligner la colonne. */
export const prixCarte = (n: number) => `${n.toFixed(2).replace('.', ',')}\u00a0€`;
