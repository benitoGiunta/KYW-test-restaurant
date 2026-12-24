// Le geste unique du site : le trait minium qui suit une couche de l'enveloppe, comme une plume.
// Une couche peut compter plusieurs tronçons (les murs : trois) : un seul crayon les parcourt dans l'ordre,
// au prorata de leur longueur, sur 0,6 s. Retirer un poste rétracte le trait vers son départ (0,3 s).
// Interruptible : une case recochée pendant l'effacement repart de là où le trait en est.
import { gsap } from 'gsap';
import { prefersReducedMotion } from '../engine/env';

type Etat = { p: number; tween?: gsap.core.Tween };
const etats = new WeakMap<SVGGElement, Etat>();

function peindre(g: SVGGElement, p: number) {
  const nets = g.querySelectorAll<SVGPathElement>('.trace__net');
  const bandes = g.querySelectorAll<SVGPathElement>('.trace__bande');
  const longueurs = [...nets].map((n) => n.getTotalLength() || 1);
  const total = longueurs.reduce((a, b) => a + b, 0);
  let debut = 0;
  longueurs.forEach((l, i) => {
    const s = Math.min(1, Math.max(0, (p * total - debut) / l));
    debut += l;
    const style = { strokeDashoffset: 1 - s, opacity: s > 0 ? 1 : 0 };
    gsap.set([nets[i], bandes[i]], style);
  });
}

/** Trace (`on`) ou efface une couche. `anime: false` pose l'état sans mouvement (premier rendu, reduced motion). */
export function tracer(g: SVGGElement, on: boolean, anime: boolean) {
  const e = etats.get(g) ?? { p: on ? 0 : 1 };
  etats.set(g, e);
  e.tween?.kill();
  const cible = on ? 1 : 0;
  if (!anime || prefersReducedMotion()) {
    e.p = cible;
    peindre(g, cible);
    return;
  }
  const reste = Math.abs(cible - e.p);
  e.tween = gsap.to(e, {
    p: cible,
    duration: (on ? 0.6 : 0.3) * Math.max(reste, 0.35),
    ease: on ? 'trait' : 'power2.in',
    onUpdate: () => peindre(g, e.p),
  });
}

