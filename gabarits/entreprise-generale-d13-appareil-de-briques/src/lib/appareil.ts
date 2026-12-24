// L'appareil : répartit des briques en rangs alternés (rang plein, puis rang décalé entre deux demi-briques).
// Un seul DOM sert le bureau (4 briques par rang) et le mobile (2) : les demi-briques et les briques de
// remplissage portent la classe de leur format (`d` ou `m`) et sont masquées dans l'autre.
export type Piece = { genre: 'demi' | 'vide'; format: 'd' | 'm' };
export interface Pose<T> { brique: T; avant: Piece[]; rangD: number; rangM: number; hauteD: boolean; hauteM: boolean }

// Brique haute (révision finale, brique maîtresse) : double hauteur. Pleine largeur, elle occupe deux rangs de grille
// pour un seul rang d'appareil. Plus étroite, elle n'est haute qu'en tête d'un rang plein : le rang décalé suivant
// s'appuie contre elle (demi-brique, briques, demi-brique sur la largeur restante), comme un mur contre un pilier.
function poser(tailles: number[], plein: number, hauts: boolean[] = []) {
  const hautes: boolean[] = tailles.map(() => false);
  let reserve = 0; // largeur prise dans le rang suivant par une brique haute
  let appui = false; // le rang courant s'appuie contre une brique haute (pas de linteau)
  const avant: Piece['genre'][][] = tailles.map(() => []);
  const rangs: number[] = [];
  let rang = 0;
  let decale = false; // rang décalé : entre deux demi-briques, une brique de moins
  let vierge = true; // rien n'est encore posé dans le rang courant
  let reste = plein;
  const capacite = () => (decale ? plein - 1 : plein);
  const suivant = (pieces: Piece['genre'][]) => {
    if (decale) pieces.push('demi');
    rang++;
    decale = !decale;
    reste = capacite() - reserve;
    appui = reserve > 0;
    reserve = 0;
    if (decale) pieces.push('demi');
    vierge = true;
  };
  // Linteau : une brique pleine largeur qui tombe sur un rang décalé encore vide prend tout le rang
  // (pas de rang de remplissage entre deux cartes pleine largeur, en mobile surtout).
  const linteau = (i: number, taille: number) => {
    if (!(vierge && decale && taille >= plein) || appui) return;
    if (avant[i].at(-1) === 'demi') avant[i].pop();
    decale = false;
    reste = plein;
  };
  tailles.forEach((taille, i) => {
    linteau(i, taille);
    if (taille > reste) {
      for (; reste > 0; reste--) avant[i].push('vide');
      suivant(avant[i]);
      linteau(i, taille);
    }
    rangs[i] = rang;
    if (hauts[i] && taille >= plein) hautes[i] = true;
    else if (hauts[i] && vierge && !decale) { hautes[i] = true; reserve = taille; }
    reste -= taille;
    vierge = false;
    if (reste === 0) {
      const suite = avant[i + 1] ?? (avant[i + 1] = []);
      if (i + 1 < tailles.length) suivant(suite);
      else if (decale) suite.push('demi');
    }
  });
  const fin = avant[tailles.length] ?? [];
  if (reste > 0 && !vierge) {
    for (; reste > 0; reste--) fin.push('vide');
    if (decale) fin.push('demi');
  }
  return { avant, rangs, fin, hautes };
}

export function appareil<T extends { double?: boolean; doubleM?: boolean; haute?: boolean; genre?: string }>(briques: T[], plein = 4) {
  const hauts = briques.map((b) => !!b.haute || b.genre === 'maitresse');
  // La brique maîtresse prend un rang entier en bureau comme en mobile.
  const d = poser(briques.map((b) => (b.genre === 'maitresse' ? plein : b.double ? 2 : 1)), plein, hauts);
  // En mobile, seules la brique du nom et les briques marquées `doubleM` restent doubles (pleine largeur).
  const m = poser(briques.map((b) => ((b.double && b.genre === 'nom') || b.doubleM || b.genre === 'maitresse' ? 2 : 1)), 2, hauts);
  const pieces = (x: Piece['genre'][] | undefined, format: 'd' | 'm'): Piece[] => (x ?? []).map((genre) => ({ genre, format }));
  const poses: Pose<T>[] = briques.map((brique, i) => ({
    brique,
    avant: [...pieces(d.avant[i], 'd'), ...pieces(m.avant[i], 'm')],
    rangD: d.rangs[i],
    rangM: m.rangs[i],
    hauteD: d.hautes[i],
    hauteM: m.hautes[i],
  }));
  return { poses, fin: [...pieces(d.fin, 'd'), ...pieces(m.fin, 'm')] };
}
