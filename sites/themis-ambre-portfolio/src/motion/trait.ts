// Tracer un trait SVG au stylo. Les traits sont en `vector-effect: non-scaling-stroke` dans un viewBox étiré :
// Chromium applique alors les pointillés en pixels écran, et `pathLength` ne les rattrape pas (trait tronqué).
// On mesure donc la longueur à l'écran au moment du geste, puis on retire les pointillés une fois le trait posé.
import { gsap } from 'gsap';

function longueurEcran(p: SVGPathElement): number {
  const m = p.getScreenCTM();
  const total = p.getTotalLength();
  if (!m) return total;
  let longueur = 0;
  let a = p.getPointAtLength(0);
  for (let i = 1; i <= 80; i++) {
    const b = p.getPointAtLength((total * i) / 80);
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    longueur += Math.hypot(m.a * dx + m.c * dy, m.b * dx + m.d * dy);
    a = b;
  }
  return Math.ceil(longueur * 1.02) + 2;
}

/** Tween 0 → 1 qui dessine le trait, à poser dans une timeline. */
export function tracer(p: SVGPathElement, duration: number, ease = 'power2.inOut'): gsap.core.Tween {
  const etat = { t: 0 };
  let l = 0;
  return gsap.to(etat, {
    t: 1,
    duration,
    ease,
    onStart: () => { l = longueurEcran(p); },
    onUpdate: () => {
      l ||= longueurEcran(p);
      p.style.strokeDasharray = `${l} ${l + 4}`;
      p.style.strokeDashoffset = String((l + 2) * (1 - etat.t));
      p.style.opacity = etat.t > 0 ? '1' : '0';
    },
    onComplete: () => { p.style.strokeDasharray = 'none'; p.style.strokeDashoffset = '0'; p.style.opacity = '1'; },
  });
}
