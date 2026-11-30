/** 24 -> « 24 € » (espace insécable), 49.9 -> « 49,90 € ». */
export const euro = (n: number) => `${Number.isInteger(n) ? n : n.toFixed(2).replace('.', ',')} €`;
/** Apostrophes droites -> typographiques. */
export const typo = (s: string) => s.replace(/'/g, '’');
