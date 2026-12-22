// Entrée de repos (motion.md « Idle state ») : t en secondes, x et y du pointeur en -0,5..0,5, retardés.
// Au toucher, la vitesse de défilement remplace le pointeur. Rien en mouvement réduit.
import { gsap } from 'gsap';
import { onScroll, prefersReducedMotion, isTouch } from '../engine';

// antislop R-39 : la dérive ne tourne que 5 s après le dernier geste (pointeur, défilement) et s'arrête
// sur demande (bouton de la bande, idle.pause). Plus de mouvement perpétuel sans contrôle.
export const idle = { t: 0, x: 0, y: 0, on: false, pause: false };
const ELAN = 5; // secondes de dérive après un geste

export function startIdle() {
  if (prefersReducedMotion()) return;
  idle.on = true;
  const touch = isTouch();
  const aim = { x: 0, y: 0 };
  let geste = 0, avant = 0;
  onScroll(() => { geste = gsap.ticker.time; });
  if (touch) onScroll(({ velocity }) => { aim.x = gsap.utils.clamp(-0.5, 0.5, velocity / 40); });
  else addEventListener('pointermove', (e) => { geste = gsap.ticker.time; aim.x = e.clientX / innerWidth - 0.5; aim.y = e.clientY / innerHeight - 0.5; }, { passive: true });
  gsap.ticker.add((t) => {
    const dt = t - avant; avant = t;
    if (!idle.pause && t - geste < ELAN) idle.t += dt;
    const r = gsap.ticker.deltaRatio();
    if (touch) aim.x *= Math.pow(0.9, r);
    const k = 1 - Math.pow(0.95, r);
    idle.x += (aim.x - idle.x) * k; idle.y += (aim.y - idle.y) * k;
  });
}
