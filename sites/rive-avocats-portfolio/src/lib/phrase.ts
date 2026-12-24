/** Découpe une phrase en lignes équilibrées, chaque ligne en deux moitiés qui encadrent l'arche. */
export interface Mot { texte: string; pilule: boolean }
export interface Ligne { gauche: Mot[]; droite: Mot[] }

const longueur = (m: string[]) => m.join(' ').length;
const nu = (m: string) => m.replace(/[.,;:!?]+$/, '').replace(/^.*[’']/, '').toLowerCase();
// Une ligne ne finit pas sur un mot-outil (« DE / LA CIRCULATION », « D’UN / ACCIDENT »).
const OUTILS = new Set(['de', 'la', 'le', 'les', 'un', 'une', 'du', 'des', 'et', 'ou', 'me', 'je', 'à', 'au', 'aux', 'mon', 'ma', 'mes', 'son', 'sa', 'ses', 'en', 'ne', 'qui', 'que', 'pour', 'par', 'sur', 'avec', 'dans', 'mais', 'd’un', 'd’une', "d'un", "d'une", 'l’', 'j’ai', "j'ai"]);
const fin = (l: string[]) => (OUTILS.has(l[l.length - 1].toLowerCase().replace(/[.,;:!?]+$/, '')) ? 120 : 0)
  + (l.slice(0, -1).some((w) => /[.!?]$/.test(w)) ? 150 : 0); // une phrase finie finit la ligne

// Une demi-ligne d'un seul mot court (« JE », « À », « OU ») reste orpheline au bord de l'arche (jury 2, n° 3).
const orphelin = (m: string[]) => m.length === 1 && m[0].replace(/[^\p{L}]/gu, '').length <= 3;
// Coupe d'une ligne en deux moitiés : la plus longue est la plus courte possible, sans moitié orpheline.
function scinder(l: string[], strict = true) {
  let coupe = 1;
  let pire = Infinity;
  let cout = Infinity;
  for (let k = 0; k <= l.length; k++) {
    const g = l.slice(0, k);
    const d = l.slice(k);
    const p = Math.max(longueur(g), longueur(d));
    const c = p + ((l.length > 1 ? strict && (orphelin(g) || orphelin(d)) : orphelin(l)) ? 100 : 0) + (l.length > 1 && (!g.length || !d.length) ? 150 : 0);
    if (c < cout) { cout = c; pire = p; coupe = k; }
  }
  return { coupe, pire, orph: cout - pire >= 100 ? 1 : 0 };
}

export function composer(texte: string, pilule = '') {
  const mots = texte.replace(/\s*[.]$/, '').split(/\s+/);
  const total = longueur(mots);
  // Phrase courte : aucune moitié orpheline ; phrase longue : la colonne de gauche faite de mots courts est voulue,
  // seule la première ligne (« JE » seul) est surveillée.
  const court = mots.length <= 6;
  const n0 = Math.min(mots.length, total <= 30 ? 2 : total <= 52 ? 3 : total <= 80 ? 4 : total <= 104 ? 5 : 6);
  // Partition optimale : minimise l'écart quadratique des lignes à la longueur moyenne, plus les orphelins.
  const partition = (n: number) => {
    const cible = total / n;
    const memo = new Map<string, { cout: number; lignes: string[][] }>();
    const couper = (i: number, k: number): { cout: number; lignes: string[][] } => {
      const cle = `${i}:${k}`;
      const vu = memo.get(cle);
      if (vu) return vu;
      let best = { cout: Infinity, lignes: [] as string[][] };
      if (k === 1) {
        const l = mots.slice(i);
        best = { cout: (longueur(l) - cible) ** 2 + scinder(l, court || i === 0).orph * 400, lignes: [l] };
      } else {
        for (let j = i + 1; j <= mots.length - k + 1; j++) {
          const l = mots.slice(i, j);
          const suite = couper(j, k - 1);
          const cout = (longueur(l) - cible) ** 2 + fin(l) + scinder(l, court || i === 0).orph * 400 + suite.cout;
          if (cout < best.cout) best = { cout, lignes: [l, ...suite.lignes] };
        }
      }
      memo.set(cle, best);
      return best;
    };
    return couper(0, n).lignes;
  };
  // Si une moitié reste orpheline (ou vide), on essaie une ligne de plus, puis de moins en moins de lignes :
  // une phrase courte tient alors sur une ligne écartée, deux mots au moins de chaque côté.
  const orph = (ls: string[][]) => ls.reduce((s, l, i) => s + scinder(l, court || i === 0).orph, 0);
  let choix = partition(n0);
  for (const n of [n0 + 1, n0 - 1, n0 - 2, n0 - 3]) {
    if (!orph(choix) || n < 1 || n > mots.length) continue;
    const autre = partition(n);
    if (orph(autre) < orph(choix)) choix = autre;
  }
  const n = choix.length;
  let demi = 6;
  const cle = pilule.toLowerCase();
  const marquer = (m: string): Mot => ({ texte: m, pilule: !!cle && nu(m) === cle });
  const lignes: Ligne[] = choix.map((l, i) => {
    const { coupe, pire } = scinder(l, court || i === 0);
    demi = Math.max(demi, pire);
    return { gauche: l.slice(0, coupe).map(marquer), droite: l.slice(coupe).map(marquer) };
  });
  return { lignes, demi, n };
}
