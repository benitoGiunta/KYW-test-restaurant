/** Découpe une phrase en lignes équilibrées, chaque ligne en deux moitiés qui encadrent l'arche. */
export interface Mot { texte: string; pilule: boolean }
export interface Ligne { gauche: Mot[]; droite: Mot[] }

const longueur = (m: string[]) => m.join(' ').length;
const nu = (m: string) => m.replace(/[.,;:!?]+$/, '').replace(/^.*[’']/, '').toLowerCase();
// Une ligne ne finit pas sur un mot-outil (« DE / LA CIRCULATION », « D’UN / ACCIDENT »).
const OUTILS = new Set(['de', 'la', 'le', 'les', 'un', 'une', 'du', 'des', 'et', 'ou', 'me', 'je', 'à', 'au', 'aux', 'mon', 'ma', 'mes', 'son', 'sa', 'ses', 'en', 'ne', 'qui', 'que', 'pour', 'par', 'sur', 'avec', 'dans', 'mais', 'd’un', 'd’une', "d'un", "d'une", 'l’', 'j’ai', "j'ai"]);
const fin = (l: string[]) => (OUTILS.has(l[l.length - 1].toLowerCase().replace(/[.,;:!?]+$/, '')) ? 120 : 0)
  + (l.slice(0, -1).some((w) => /[.!?]$/.test(w)) ? 150 : 0); // une phrase finie finit la ligne

export function composer(texte: string, pilule = '') {
  const mots = texte.replace(/\s*[.]$/, '').split(/\s+/);
  const total = longueur(mots);
  const n = Math.min(mots.length, total <= 30 ? 2 : total <= 52 ? 3 : total <= 80 ? 4 : total <= 104 ? 5 : 6);
  const cible = total / n;
  // Partition optimale : minimise l'écart quadratique des lignes à la longueur moyenne.
  const memo = new Map<string, { cout: number; lignes: string[][] }>();
  const couper = (i: number, k: number): { cout: number; lignes: string[][] } => {
    const cle = `${i}:${k}`;
    const vu = memo.get(cle);
    if (vu) return vu;
    let best = { cout: Infinity, lignes: [] as string[][] };
    if (k === 1) {
      const l = mots.slice(i);
      best = { cout: (longueur(l) - cible) ** 2, lignes: [l] };
    } else {
      for (let j = i + 1; j <= mots.length - k + 1; j++) {
        const l = mots.slice(i, j);
        const suite = couper(j, k - 1);
        const cout = (longueur(l) - cible) ** 2 + fin(l) + suite.cout;
        if (cout < best.cout) best = { cout, lignes: [l, ...suite.lignes] };
      }
    }
    memo.set(cle, best);
    return best;
  };
  let demi = 6;
  const cle = pilule.toLowerCase();
  const marquer = (m: string): Mot => ({ texte: m, pilule: !!cle && nu(m) === cle });
  const lignes: Ligne[] = couper(0, n).lignes.map((l) => {
    let coupe = 1;
    let pire = Infinity;
    for (let k = 0; k <= l.length; k++) {
      const p = Math.max(longueur(l.slice(0, k)), longueur(l.slice(k)));
      if (p < pire) { pire = p; coupe = k; }
    }
    demi = Math.max(demi, pire);
    return { gauche: l.slice(0, coupe).map(marquer), droite: l.slice(coupe).map(marquer) };
  });
  return { lignes, demi, n };
}
