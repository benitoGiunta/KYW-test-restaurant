const NB = ' ';
export const fmtPrix = (n: number) => `${n.toFixed(2).replace('.', ',')}${NB}€`;
export const fmtTel = (t: string) => t.replace(/\s/g, NB);
