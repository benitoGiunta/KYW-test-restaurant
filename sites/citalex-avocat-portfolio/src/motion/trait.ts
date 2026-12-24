// Tracé au stylo d'un path étiré (preserveAspectRatio="none" + non-scaling-stroke) : les pointillés se comptent alors
// en pixels d'écran, pas en unités du path. Un `pathLength=1` laissait le trait troué dès que le mot dépassait le
// viewBox. Au repos le trait est plein (aucun pointillé) ; le temps du tracé, on mesure sa longueur à l'écran.
import { gsap } from 'gsap';

function longueurEcran(p: SVGPathElement): number {
  const svg = p.ownerSVGElement!;
  const boite = svg.getBoundingClientRect();
  const vue = svg.viewBox.baseVal;
  const kx = boite.width / vue.width || 1;
  const ky = boite.height / vue.height || 1;
  const total = p.getTotalLength();
  let longueur = 0;
  let a = p.getPointAtLength(0);
  for (let i = 1; i <= 48; i++) {
    const b = p.getPointAtLength((total * i) / 48);
    longueur += Math.hypot((b.x - a.x) * kx, (b.y - a.y) * ky);
    a = b;
  }
  return Math.ceil(longueur) + 4;
}

/** Trace le path sur la durée donnée puis le rend plein. La longueur est lue au départ du tracé. */
export function tracer(p: SVGPathElement, duration: number): gsap.core.Timeline {
  const tl = gsap.timeline();
  const avance = { v: 0 };
  let longueur = 0;
  tl.to(avance, {
    v: 1, duration, ease: 'power2.inOut',
    onStart: () => { longueur = longueurEcran(p); },
    onUpdate: () => {
      longueur ||= longueurEcran(p);
      gsap.set(p, { opacity: avance.v > 0 ? 1 : 0, strokeDasharray: `${longueur} ${longueur}`, strokeDashoffset: longueur * (1 - avance.v) });
    },
    onComplete: () => { gsap.set(p, { opacity: 1, strokeDasharray: 'none', strokeDashoffset: 0 }); },
  });
  return tl;
}
