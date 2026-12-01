// Typographie française : apostrophes courbes, espaces insécables avant ? ! : ; » € et après «.
export const t = (s: string) =>
  s.replace(/(\p{L})'(\p{L})/gu, '$1’$2').replace(/ ([?!:;»€%])/g, ' $1').replace(/« /g, '« ');
export const euro = (n: number) => `${n.toFixed(2).replace('.', ',')} €`;
