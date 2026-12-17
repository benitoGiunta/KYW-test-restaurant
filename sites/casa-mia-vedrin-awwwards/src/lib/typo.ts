// Typographie française : apostrophes courbes, insécables avant « : ; ? ! € » et à l'intérieur des guillemets.
export const typo = (s: string) =>
  s
    .replace(/(\p{L})'(\p{L})/gu, '$1\u2019$2')
    .replace(/ ([:;?!€»])/g, '\u00a0$1')
    .replace(/« /g, '«\u00a0')
    .replace(/(\d) (h|min|€)/g, '$1\u00a0$2');

/** 16.5 → « 16,50 € » (deux décimales : colonne tabulaire alignée). */
export const prix = (n: number) => `${n.toFixed(2).replace('.', ',')}\u00a0€`;
