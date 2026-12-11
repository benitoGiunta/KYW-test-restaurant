// Entrée de repos (motion.md « Idle state ») : t en secondes, x et y du pointeur de -0,5 à 0,5, retardés.
// Au toucher, la vitesse de défilement remplace le pointeur. En mouvement réduit, tout reste à zéro.
import { gsap } from 'gsap';
import { onScroll, prefersReducedMotion, isTouch } from '../engine';

export const idle = { t: 0, x: 0, y: 0, vitesse: 0, px: -1, py: -1 };

let started = false;
export function startIdle() {
  if (started || prefersReducedMotion()) return;
  started = true;
  const touch = isTouch();
  const aim = { x: 0, y: 0, v: 0 };
  onScroll((s) => {
    const v = (s && typeof s.velocity === 'number') ? s.velocity : 0; // Lenis peut émettre avant le premier onPage
    aim.v = gsap.utils.clamp(0, 1, Math.abs(v) / 30);
    if (touch) aim.y = gsap.utils.clamp(-0.5, 0.5, v / 40);
  });
  if (!touch) addEventListener('pointermove', (e) => {
    idle.px = e.clientX; idle.py = e.clientY;
    aim.x = e.clientX / innerWidth - 0.5; aim.y = e.clientY / innerHeight - 0.5;
  }, { passive: true });
  if (!touch) document.addEventListener('pointerleave', () => { idle.px = -1; idle.py = -1; });
  gsap.ticker.add((t) => {
    const r = gsap.ticker.deltaRatio();
    aim.v *= Math.pow(0.92, r);
    if (touch) aim.y *= Math.pow(0.9, r);
    const k = 1 - Math.pow(0.95, r);
    idle.t = t; idle.x += (aim.x - idle.x) * k; idle.y += (aim.y - idle.y) * k;
    idle.vitesse += (aim.v - idle.vitesse) * k;
  });
}
