// Géométrie de l'anneau (viewBox 200×200) et lecture du déroulé « Préparation : a, b » / « Action : c, d ».
export interface Temps { temps: string; jalons: string[] }

export function lireDeroule(deroule: string[] | null | undefined): Temps[] {
  return (deroule ?? []).map((ligne) => {
    const m = ligne.match(/^\s*([^:]+?)\s*:\s*(.+)$/s);
    return m ? { temps: m[1].trim(), jalons: m[2].split(/,\s+/).map((j) => j.trim()).filter(Boolean) } : { temps: '', jalons: [ligne] };
  });
}

export const RAYON_EXT = 96;
export const RAYON_INT = 70;
export const RAYON_NUM = 83;

/** Point de la couronne ; angle en degrés, 0 = haut, sens horaire. */
export function point(r: number, angle: number): [number, number] {
  const a = ((angle - 90) * Math.PI) / 180;
  return [Math.round((100 + r * Math.cos(a)) * 100) / 100, Math.round((100 + r * Math.sin(a)) * 100) / 100];
}

/** Secteur de couronne à bouts droits, de `de` à `a` degrés. */
export function secteur(de: number, a: number): string {
  const grand = a - de > 180 ? 1 : 0;
  const [x1, y1] = point(RAYON_EXT, de);
  const [x2, y2] = point(RAYON_EXT, a);
  const [x3, y3] = point(RAYON_INT, a);
  const [x4, y4] = point(RAYON_INT, de);
  return `M${x1} ${y1}A${RAYON_EXT} ${RAYON_EXT} 0 ${grand} 1 ${x2} ${y2}L${x3} ${y3}A${RAYON_INT} ${RAYON_INT} 0 ${grand} 0 ${x4} ${y4}Z`;
}

/** Arc médian (rayon des numéros) de `de` à `a` degrés : tracé de la bande de remplissage (stroke, pathLength 1). */
export function median(de: number, a: number): string {
  const grand = a - de > 180 ? 1 : 0;
  const [x1, y1] = point(RAYON_NUM, de);
  const [x2, y2] = point(RAYON_NUM, a);
  return `M${x1} ${y1}A${RAYON_NUM} ${RAYON_NUM} 0 ${grand} 1 ${x2} ${y2}`;
}
export const medianPlein = `M100 ${100 - RAYON_NUM}A${RAYON_NUM} ${RAYON_NUM} 0 1 1 100 ${100 + RAYON_NUM}A${RAYON_NUM} ${RAYON_NUM} 0 1 1 100 ${100 - RAYON_NUM}`;
export const EPAISSEUR = RAYON_EXT - RAYON_INT;

/** Couronne entière (arc unique fermé). */
export const couronne = () => {
  const c = (r: number) => `M100 ${100 - r}a${r} ${r} 0 1 1 0 ${2 * r}a${r} ${r} 0 1 1 0 ${-2 * r}Z`;
  return `${c(RAYON_EXT)} ${c(RAYON_INT)}`;
};

/**
 * `n` arcs égaux dans le sens horaire à partir du haut. `coupe` (nombre d'arcs du premier temps) élargit l'intervalle
 * au passage d'un temps à l'autre et au bouclage.
 */
export function arcs(n: number, coupe: number | null = null, ouverture = 0): { d: string; m: string; num: [number, number] }[] {
  if (n <= 1 && !ouverture) return [{ d: couronne(), m: medianPlein, num: point(RAYON_NUM, 0) }];
  const jeu = 2.4;
  const large = coupe ? 9 : jeu;
  const coupures = (i: number) => (coupe && (i === 0 || i === coupe) ? large : jeu);
  const total = 360 - ouverture;
  const pas = (total - Array.from({ length: n }, (_, i) => coupures(i)).reduce((s, v) => s + v, 0)) / n;
  let angle = ouverture / 2;
  return Array.from({ length: n }, (_, i) => {
    angle += coupures(i) / 2 + (i ? coupures(i - 1) / 2 : 0);
    const de = i ? angle : ouverture / 2 + coupures(0) / 2;
    angle = de;
    const res = { d: secteur(de, de + pas), m: median(de, de + pas), num: point(RAYON_NUM, de + pas / 2) };
    angle = de + pas;
    return res;
  });
}

/** Angle du milieu de chaque arc (degrés, 0 = haut), lu sur les tracés de `arcs` (même découpe). */
export function milieux(n: number, coupe: number | null = null, ouverture = 0): number[] {
  return arcs(n, coupe, ouverture).map((a) => {
    const [x, y] = a.num;
    return ((Math.atan2(y - 100, x - 100) * 180) / Math.PI + 90 + 360) % 360;
  });
}

/**
 * Chemin d'un libellé posé à l'extérieur de la couronne (textPath), centré sur l'angle `c`, sur ±`demi` degrés.
 * En haut, sens horaire, lettres vers l'extérieur ; en bas, sens inverse (lecture de gauche à droite), lettres
 * suspendues sous le cercle (dominant-baseline: hanging, classe `est-bas`).
 */
export function cheminLibelle(c: number, demi = 70): { d: string; bas: boolean } {
  const bas = c > 95 && c < 265;
  const r = bas ? RAYON_EXT + 4 : RAYON_EXT + 5;
  const [de, a] = bas ? [c + demi, c - demi] : [c - demi, c + demi];
  const [x1, y1] = point(r, de);
  const [x2, y2] = point(r, a);
  const grand = 2 * demi > 180 ? 1 : 0;
  return { d: `M${x1} ${y1}A${r} ${r} 0 ${grand} ${bas ? 0 : 1} ${x2} ${y2}`, bas };
}
