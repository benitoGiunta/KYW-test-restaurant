const NB = ' ';
/** Typographie française : apostrophes, œ, virgule décimale, insécables. */
export function typo(s: string): string {
  return s
    .replace(/\(nouveau\)/gi, '')
    .replace(/\boeuf/g, 'œuf').replace(/\bboeuf/g, 'bœuf').replace(/\bOeuf/g, 'Œuf')
    .replace(/(\d)\.(\d{2})/g, '$1,$2')
    .replace(/(\p{L})'(\p{L})/gu, '$1’$2')
    .replace(/ ?€/g, `${NB}€`)
    .replace(/ ([:;!?»])/g, `${NB}$1`).replace(/« /g, `«${NB}`)
    .replace(/\s{2,}/g, ' ').trim();
}
export const slug = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
