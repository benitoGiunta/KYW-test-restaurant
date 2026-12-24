// Pavage d'une lettre : chaque pavé couvre 1, 2 ou 3 modules en ligne ou en colonne et porte UN titre entier.
// Partagé entre le build (estimation en signes, premier rendu) et le navigateur (mesure réelle).
export interface Titre { id: string; titre: string; faq: boolean }
export interface Pave { lettre: number; col: number; row: number; w: number; h: number; id: string | null }
export type Tient = (t: Titre, w: number, h: number) => boolean;

/** Ordre de service des titres : les liens avant les FAQ (les FAQ s'ouvrent dans la mosaïque), du plus court au plus long. */
export const trier = (titres: Titre[]) =>
  [...titres].sort((a, b) => Number(a.faq) - Number(b.faq) || a.titre.length - b.titre.length || a.id.localeCompare(b.id));

export function paver(glyphes: string[][], titres: Titre[], tient: Tient): Pave[] {
  const libres = trier(titres);
  const paves: Pave[] = [];
  glyphes.forEach((g, lettre) => {
    const vide = new Set<string>();
    g.forEach((ligne, r) => [...ligne].forEach((v, c) => v === '1' && vide.add(`${c},${r}`)));
    const voisins = (k: string, sans: string[] = []) => {
      const [c, r] = k.split(',').map(Number);
      return [`${c - 1},${r}`, `${c + 1},${r}`, `${c},${r - 1}`, `${c},${r + 1}`].filter((v) => vide.has(v) && !sans.includes(v)).length;
    };
    while (vide.size) {
      // La case la plus contrainte d'abord, pour ne pas laisser de module isolé.
      const k = [...vide].sort((a, b) => voisins(a) - voisins(b) || Number(a.split(',')[1]) - Number(b.split(',')[1]) || a.localeCompare(b))[0];
      const [c, r] = k.split(',').map(Number);
      const formes: { col: number; row: number; w: number; h: number; cases: string[]; isoles: number }[] = [];
      for (const [w, h] of [[1, 1], [2, 1], [1, 2], [3, 1], [1, 3]])
        for (let dc = 0; dc < w; dc++)
          for (let dr = 0; dr < h; dr++) {
            const cases: string[] = [];
            for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) cases.push(`${c - dc + i},${r - dr + j}`);
            if (!cases.every((x) => vide.has(x))) continue;
            const isoles = [...vide].filter((x) => !cases.includes(x) && voisins(x) > 0 && voisins(x, cases) === 0).length;
            formes.push({ col: c - dc, row: r - dr, w, h, cases, isoles });
          }
      // Un pavé sur trois vise deux modules : le nom mêle tailles et titres longs (une quarantaine de pavés).
      const vise = paves.length % 3 === 1 ? 2 : 1;
      formes.sort((a, b) => a.isoles - b.isoles || Math.abs(a.cases.length - vise) - Math.abs(b.cases.length - vise));
      let choisi: { f: (typeof formes)[number]; t: Titre } | null = null;
      for (const f of formes) {
        // Les titres courts restent aux pavés d'un module.
        const t = (f.cases.length > 1 && libres.find((x) => tient(x, f.w, f.h) && !tient(x, 1, 1))) || libres.find((x) => tient(x, f.w, f.h));
        if (t) { choisi = { f, t }; break; }
      }
      if (choisi) {
        const { f, t } = choisi;
        paves.push({ lettre, col: f.col, row: f.row, w: f.w, h: f.h, id: t.id });
        libres.splice(libres.indexOf(t), 1);
        f.cases.forEach((x) => vide.delete(x));
        continue;
      }
      // Aucun titre ne tient : le module rejoint un pavé voisin aligné (3 modules au plus), sinon reste plein.
      const voisin = paves.find((p) => p.lettre === lettre && (
        (p.h === 1 && p.w < 3 && p.row === r && (p.col === c + 1 || p.col + p.w === c)) ||
        (p.w === 1 && p.h < 3 && p.col === c && (p.row === r + 1 || p.row + p.h === r))));
      if (voisin) {
        if (voisin.row === r && voisin.h === 1) { voisin.col = Math.min(voisin.col, c); voisin.w++; }
        else { voisin.row = Math.min(voisin.row, r); voisin.h++; }
      } else paves.push({ lettre, col: c, row: r, w: 1, h: 1, id: null });
      vide.delete(k);
    }
  });
  return paves;
}

/** Estimation de build pour un module mw × mh (px), texte 13 px, interligne 16 px. */
export const estimation = (mw: number, mh: number): Tient => (t, w, h) => {
  if (w === 1 && h > 1 && t.titre.length > 30) return false;
  const parLigne = Math.floor((w * mw - 16) / 6.4);
  const lignes = Math.floor((h * mh - 12) / 15);
  let n = 1, x = 0;
  for (const mot of t.titre.split(/[^\S\u00A0\u202F]+/)) {
    if (mot.length > parLigne) return false;
    if (x && x + 1 + mot.length > parLigne) { n++; x = mot.length; } else x += (x ? 1 : 0) + mot.length;
  }
  return n <= lignes;
};
