// Entrée de repos (motion.md « Idle state ») : t en secondes, x et y du pointeur dans -0,5..0,5, retardés.
// Ne bouge rien par elle-même : le projecteur (projecteur.ts) décide ce qu'elle veut dire. Une seule horloge : gsap.ticker.
import { gsap } from 'gsap';
import { onScroll, prefersReducedMotion, isTouch } from '../engine';

export const idle = { t: 0, x: 0, y: 0, touch: false };

export function startIdle() {
  if (prefersReducedMotion()) return; // le repos reste à zéro : la lumière ne bouge pas
  const touch = (idle.touch = isTouch());
  const aim = { x: 0, y: 0 };
  if (touch) onScroll(({ velocity }) => { aim.y = gsap.utils.clamp(-0.5, 0.5, velocity / 40); });
  else addEventListener('pointermove', (e) => { aim.x = e.clientX / innerWidth - 0.5; aim.y = e.clientY / innerHeight - 0.5; }, { passive: true });
  gsap.ticker.add((t) => {
    const r = gsap.ticker.deltaRatio();
    if (touch) aim.y *= Math.pow(0.9, r);
    const k = 1 - Math.pow(0.95, r);
    idle.t = t; idle.x += (aim.x - idle.x) * k; idle.y += (aim.y - idle.y) * k;
  });
}
