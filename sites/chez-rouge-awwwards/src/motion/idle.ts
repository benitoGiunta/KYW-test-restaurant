// Entrée de repos (recette motion.md « Idle state ») : t en secondes, x et y de -0,5 à 0,5, amortis.
// Une seule horloge : gsap.ticker. Rien en mouvement réduit (idle reste à zéro).
import { gsap } from 'gsap';
import { onScroll, prefersReducedMotion, isTouch } from '../engine';

export const idle = { t: 0, x: 0, y: 0, v: 0 };
let started = false;

export function startIdle() {
  if (started || prefersReducedMotion()) return;
  started = true;
  const touch = isTouch();
  const aim = { x: 0, y: 0 };
  onScroll(({ velocity }) => { idle.v = gsap.utils.clamp(-1, 1, velocity / 30); if (touch) aim.y = idle.v * 0.5; });
  if (!touch) addEventListener('pointermove', (e) => { aim.x = e.clientX / innerWidth - 0.5; aim.y = e.clientY / innerHeight - 0.5; }, { passive: true });
  gsap.ticker.add((t) => {
    const r = gsap.ticker.deltaRatio();
    if (touch) aim.y *= Math.pow(0.9, r);
    idle.v *= Math.pow(0.92, r);
    const k = 1 - Math.pow(0.95, r);
    idle.t = t; idle.x += (aim.x - idle.x) * k; idle.y += (aim.y - idle.y) * k;
  });
}
