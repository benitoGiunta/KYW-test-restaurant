// Axonométrie militaire (plan vrai tourné à 45°, verticales verticales), aplats sans trait, calculée au build.
// Unités : x vers la droite du pignon, y vers le jardin, z vers le haut. 1 unité = 40 px SVG.
import type { VolumeId } from '../data/site';

export type Pt = [number, number, number];
export interface Forme { points: string; fill: string }
const C = Math.SQRT1_2, K = 40;
const proj = ([x, y, z]: Pt): [number, number] => [(x - y) * C * K, ((x + y) * C - z) * K];
export const forme = (pts: Pt[], fill: string): Forme => ({
  points: pts.map((p) => proj(p).map((n) => n.toFixed(1)).join(',')).join(' '),
  fill,
});

interface Teintes { dessus: string; gauche: string; droite: string }
export const teintes: Record<VolumeId, Teintes> = {
  annexe: { dessus: '#4F9A69', gauche: '#2F7A4A', droite: '#235D38' },
  garage: { dessus: '#CC6A52', gauche: '#B4472F', droite: '#8D3624' },
  carport: { dessus: '#5E7F9B', gauche: '#3D5A73', droite: '#2C4256' },
  terrasse: { dessus: '#DBA348', gauche: '#C68A2C', droite: '#9D6C1F' },
};

/** Faces visibles d'un pavé : face y max (gauche à l'écran), face x max (droite), dessus. */
const pave = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, t: Teintes): Forme[] => [
  forme([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], t.gauche),
  forme([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], t.droite),
  forme([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], t.dessus),
];
/** Rectangle posé sur une face « gauche » (plan y) ou « droite » (plan x). */
const surY = (y: number, u0: number, u1: number, v0: number, v1: number, fill: string) =>
  forme([[u0, y, v0], [u1, y, v0], [u1, y, v1], [u0, y, v1]], fill);
const surX = (x: number, u0: number, u1: number, v0: number, v1: number, fill: string) =>
  forme([[x, u0, v0], [x, u1, v0], [x, u1, v1], [x, u0, v1]], fill);

const beton = { dessus: '#DAD8D2', gauche: '#CFCCC6', droite: '#B6B2AA' };
const ardoise = { arriere: '#646C73', avant: '#4B5258' };
const verre = '#5C6B72';

export function maison(porte = true): Forme[] {
  const f: Forme[] = [...pave(0, 0, 0, 10, 7, 5, beton).slice(0, 2)];
  // Fenêtres de l'étage (restent visibles au-dessus des volumes) puis du rez.
  f.push(surY(7, 1, 2.6, 3.4, 4.5, verre), surY(7, 3.8, 5.4, 3.4, 4.5, verre), surY(7, 7.2, 8.8, 3.4, 4.5, verre));
  f.push(surX(10, 1.2, 2.6, 3.5, 4.6, verre), surX(10, 4.2, 5.6, 3.5, 4.6, verre));
  f.push(surY(7, 1.4, 3.4, 0.9, 2.3, verre));
  if (porte) f.push(surY(7, 6.4, 7.6, 0, 2.5, '#151515'));
  // Toit à deux pans, faîtage selon x : pan arrière, pignon, pan avant, cheminée.
  f.push(forme([[-0.3, -0.25, 4.85], [10.3, -0.25, 4.85], [10.3, 3.5, 7.8], [-0.3, 3.5, 7.8]], ardoise.arriere));
  f.push(forme([[10, 0, 5], [10, 7, 5], [10, 3.5, 7.6]], beton.droite));
  f.push(forme([[-0.3, 3.5, 7.8], [10.3, 3.5, 7.8], [10.3, 7.3, 4.8], [-0.3, 7.3, 4.8]], ardoise.avant));
  f.push(
    forme([[1.8, 5, 6.6], [2.9, 5, 6.6], [2.9, 5, 8.8], [1.8, 5, 8.8]], beton.gauche),
    forme([[2.9, 4.1, 7.3], [2.9, 5, 6.6], [2.9, 5, 8.8], [2.9, 4.1, 8.8]], beton.droite),
    forme([[1.8, 4.1, 8.8], [2.9, 4.1, 8.8], [2.9, 5, 8.8], [1.8, 5, 8.8]], '#151515'),
  );
  return f;
}

/** Emprise au sol de chaque volume (zone d'accroche). */
export const emprises: Record<VolumeId, [number, number, number, number]> = {
  annexe: [0.4, 7, 5.8, 10.8],
  garage: [10, 0.6, 14.4, 5.4],
  carport: [10.6, 5.9, 14.8, 10.1],
  terrasse: [6.1, 7, 9.9, 11.6],
};
/** Parcelle sous la maison et les zones d'accroche (plateau) : les zones posent sur un sol, elles ne flottent plus. */
export const terrain = (): Forme => forme([[-0.6, -0.4, 0], [15.6, -0.4, 0], [15.6, 12.4, 0], [-0.6, 12.4, 0]], '#E4E3DE');
export const zone = (id: VolumeId): Forme => {
  const [x0, y0, x1, y1] = emprises[id];
  return forme([[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]], 'currentColor');
};

export function volume(id: VolumeId): Forme[] {
  const [x0, y0, x1, y1] = emprises[id];
  const t = teintes[id];
  if (id === 'annexe') {
    return [
      ...pave(x0, y0, 0, x1, y1, 3, t),
      surY(y1, 1.2, 4.9, 0, 2.35, '#163D25'),
      surY(y1, 3.0, 3.12, 0, 2.35, t.gauche),
      surX(x1, 8, 9.9, 0.9, 2.2, '#163D25'),
      ...pave(x0 - 0.1, y0, 3, x1 + 0.1, y1 + 0.1, 3.3, t),
    ];
  }
  if (id === 'garage') {
    return [
      ...pave(x0, y0, 0, x1, y1, 3.1, t),
      surX(x1, y0 + 0.6, y1 - 0.6, 0, 2.3, '#E2DFD9'),
      surX(x1, y0 + 0.6, y1 - 0.6, 0.75, 0.85, '#B6B2AA'),
      surX(x1, y0 + 0.6, y1 - 0.6, 1.5, 1.6, '#B6B2AA'),
      ...pave(x0, y0 - 0.1, 3.1, x1 + 0.1, y1 + 0.1, 3.35, t),
    ];
  }
  if (id === 'carport') {
    // Abri : dalle pavée, voiture garée, poteaux minces, toiture débordante à rive sombre (pas une table).
    const poteau = (x: number, y: number) => pave(x, y, 0.08, x + 0.22, y + 0.22, 2.55, t);
    const auto = { dessus: '#9AA0A5', gauche: '#7D8389', droite: '#646A70' };
    return [
      ...pave(x0, y0, 0, x1, y1, 0.08, { dessus: '#D3D1CB', gauche: '#BDBAB3', droite: '#A9A69F' }),
      ...poteau(x0 + 0.15, y0 + 0.15), ...poteau(x1 - 0.37, y0 + 0.15), ...poteau(x0 + 0.15, y1 - 0.37),
      ...pave(x0 + 0.6, y0 + 1.1, 0.25, x1 - 0.5, y1 - 1.1, 0.95, auto),
      ...pave(x0 + 1.4, y0 + 1.25, 0.95, x1 - 1.4, y1 - 1.25, 1.5, { ...auto, gauche: '#5C6B72', droite: '#4E5C63' }),
      ...poteau(x1 - 0.37, y1 - 0.37),
      ...pave(x0 - 0.25, y0 - 0.25, 2.55, x1 + 0.25, y1 + 0.25, 2.75, { ...t, dessus: t.dessus }),
      ...pave(x0 - 0.25, y0 - 0.25, 2.75, x1 + 0.25, y1 + 0.25, 2.9, { dessus: t.dessus, gauche: t.droite, droite: '#1F3243' }),
    ];
  }
  const dalles: Forme[] = [];
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 4; j++) {
      if ((i + j) % 2) continue;
      const a = x0 + (i * (x1 - x0)) / 3, b = y0 + (j * (y1 - y0)) / 4;
      const w = (x1 - x0) / 3, d = (y1 - y0) / 4;
      dalles.push(forme([[a, b, 0.35], [a + w, b, 0.35], [a + w, b + d, 0.35], [a, b + d, 0.35]], '#E4B25E'));
    }
  }
  return [...pave(x0, y0, 0, x1, y1, 0.35, t), ...dalles];
}

/** viewBox ajustée à une liste de formes, avec marge. */
export function cadre(formes: Forme[], marge = 12): string {
  const xs: number[] = [], ys: number[] = [];
  for (const f of formes) for (const p of f.points.split(' ')) { const [x, y] = p.split(',').map(Number); xs.push(x); ys.push(y); }
  const x = Math.min(...xs) - marge, y = Math.min(...ys) - marge;
  return [x, y, Math.max(...xs) + marge - x, Math.max(...ys) + marge - y].map((n) => n.toFixed(0)).join(' ');
}
