// Entrée de repos (motion.md « Idle state ») : t en secondes, x et y du pointeur en -0,5..0,5, retardés.
// Au toucher, la vitesse de défilement remplace le pointeur. Reste à zéro en mouvement réduit.
import { gsap } from 'gsap';
import { onScroll, prefersReducedMotion, isTouch } from '../engine';

export const idle = { t: 0, x: 0, y: 0, v: 0 };

let lance = false;
export function startIdle() {
  if (lance || prefersReducedMotion()) return;
  lance = true;
  const touch = isTouch();
  const aim = { x: 0, y: 0, v: 0 };
  onScroll(({ velocity }) => {
    aim.v = gsap.utils.clamp(0, 1, Math.abs(velocity) / 30);
    if (touch) aim.y = gsap.utils.clamp(-0.5, 0.5, velocity / 40);
  });
  if (!touch) addEventListener('pointermove', (e) => { aim.x = e.clientX / innerWidth - 0.5; aim.y = e.clientY / innerHeight - 0.5; }, { passive: true });
  gsap.ticker.add((t) => {
    const r = gsap.ticker.deltaRatio();
    aim.v *= Math.pow(0.92, r);
    if (touch) aim.y *= Math.pow(0.9, r);
    const k = 1 - Math.pow(0.95, r);
    idle.t = t; idle.x += (aim.x - idle.x) * k; idle.y += (aim.y - idle.y) * k; idle.v += (aim.v - idle.v) * k;
  });
}
