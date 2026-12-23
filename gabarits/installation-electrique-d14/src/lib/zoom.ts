// Zone = [x, y, largeur, hauteur] en fractions de la scène 3:4 (photo recadrée en « cover »).
export type Zone = [number, number, number, number];
const borne = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const pct = (v: number) => `${+(v * 100).toFixed(2)}%`;
const r3 = (v: number) => +v.toFixed(4);

/**
 * Vue d'une zone : transformation de la photo, rectangle du repère et placement de l'étiquette (en % de la scène).
 * `data` = valeurs numériques lues par GSAP (motion/vue.ts) : « tx ty s | l t w h | ex ey bas droite ».
 */
export function zoom(zone: Zone | null) {
  if (!zone) return { transform: 'translate(0%, 0%) scale(1)', repere: null, etiquette: null, data: '0 0 1' };
  const [x, y, w, h] = zone;
  const s = borne(Math.min(0.9 / w, 0.9 / h), 1, 3.2);
  const tx = borne(0.5 - s * (x + w / 2), 1 - s, 0);
  const ty = borne(0.5 - s * (y + h / 2), 1 - s, 0);
  const g = borne(tx + s * x, 0.02, 0.96);
  const t = borne(ty + s * y, 0.02, 0.96);
  const d = borne(tx + s * (x + w), 0.04, 0.98);
  const b = borne(ty + s * (y + h), 0.04, 0.98);
  // L'étiquette se pose sous le repère (au-dessus s'il touche le bas), alignée sur son bord gauche
  // (sur son bord droit s'il commence dans la moitié droite) : son filet pointe l'organe.
  const bas = b < 0.8;
  const droite = g > 0.5;
  const ex = droite ? d : g;
  const ey = bas ? b : t;
  return {
    transform: `translate(${pct(tx)}, ${pct(ty)}) scale(${+s.toFixed(3)})`,
    repere: { left: pct(g), top: pct(t), width: pct(d - g), height: pct(b - t) },
    etiquette: { '--ex': pct(ex), '--ey': pct(ey), '--bas': bas ? '1' : '0', '--droite': droite ? '1' : '0' },
    data: [[tx, ty, s], [g, t, d - g, b - t], [ex, ey, +bas, +droite]].map((a) => a.map(r3).join(' ')).join('|'),
  };
}
export const style = (o: Record<string, string>) => Object.entries(o).map(([k, v]) => `${k}:${v}`).join(';');
