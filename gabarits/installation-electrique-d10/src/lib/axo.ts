// Projection isométrique de la maquette. x descend vers la droite, y vers la gauche, z monte.
export const VUE = { l: 1100, h: 790 };
export const p = (x: number, y: number, z = 0): [number, number] => [
  Math.round((477 + (x - y) * 31.2) * 10) / 10,
  Math.round((240 + (x + y) * 18 - z * 36) * 10) / 10,
];
export type P3 = [number, number, number];
export const pts = (l: P3[]) => l.map((c) => p(...c).join(',')).join(' ');
export const trace = (l: P3[]) => l.map((c, i) => `${i ? 'L' : 'M'}${p(...c).join(' ')}`).join(' ');
/** Les trois faces visibles d'un pavé : face +y (gauche), face +x (droite), dessus. */
export const pave = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => ({
  gauche: pts([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]),
  droite: pts([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]]),
  dessus: pts([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]),
});
/** Arc du soleil : courbe quadratique, partagée par le SVG et le script. */
export const ARC = { a: [60, 350], c: [550, -290], b: [1040, 350] } as const;
export const surArc = (t: number): [number, number] => {
  const q = (i: 0 | 1) => (1 - t) ** 2 * ARC.a[i] + 2 * (1 - t) * t * ARC.c[i] + t ** 2 * ARC.b[i];
  return [q(0), q(1)];
};
