// Module pilote « borner ». Une seule variable par objet, le tracé (0 à 1), distribuée à tout ce qui porte le concept :
// bornes (--b), limites (--k), cadre du plan (--cadre), limites de section (.limite), rideau de transition.
// Ordre constant : la borne se pose, puis la limite se trace depuis elle. Influence du pointeur : la borne la plus
// proche grandit (on « pose un repère »). Repos : immobilité décidée (DESIGN.md, site sobre pour un public sous stress).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, isTouch, prefersReducedMotion } from '../engine';

const fini = (el: HTMLElement) => () => { el.classList.add('est-trace'); gsap.set(el, { clearProps: '--cadre,--k,--b' }); };

/** Timeline de tracé d'un plan (bornes, limites, cadre), en pause. */
export function tracerPlan(plan: HTMLElement, vitesse = 1) {
  const parcelles = gsap.utils.toArray<HTMLElement>(plan.querySelectorAll('.parcelle'));
  const tl = gsap.timeline({ paused: true, onComplete: () => { parcelles.forEach((p) => gsap.set(p, { clearProps: '--k,--b' })); fini(plan)(); } });
  tl.fromTo(parcelles, { '--b': 0 }, { '--b': 1, duration: 0.5 / vitesse, stagger: 0.07 / vitesse, ease: ease.spring }, 0)
    .fromTo(parcelles, { '--k': 0 }, { '--k': 1, duration: 0.9 / vitesse, stagger: 0.08 / vitesse, ease: ease.inOut }, 0.3 / vitesse)
    .fromTo(plan, { '--cadre': 0 }, { '--cadre': 1, duration: 1.2 / vitesse, ease: ease.inOut }, 0.15 / vitesse);
  return tl;
}

/** Limite de section : la borne se pose, la limite part d'elle vers la droite, une fois, à l'entrée dans l'écran. */
export function tracerLimites(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('.limite').forEach((el) => {
    const tl = gsap.timeline({ paused: true, onComplete: fini(el) })
      .fromTo(el, { '--b': 0 }, { '--b': 1, duration: 0.45, ease: ease.spring }, 0)
      .fromTo(el, { '--k': 0 }, { '--k': 1, duration: 1.1, ease: ease.inOut }, 0.15);
    ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => tl.play() });
  });
}

/** Les plans réduits (page matières) se tracent à leur entrée dans l'écran. */
export function tracerAuDefilement(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('.plan--mini[data-plan]').forEach((plan) => {
    const tl = tracerPlan(plan, 1.4);
    ScrollTrigger.create({ trigger: plan, start: 'top 90%', once: true, onEnter: () => tl.play() });
  });
}

/** Pointeur : la borne la plus proche grandit, jusqu'à 1,8 fois, dans un rayon de 260 px. Retourne le nettoyage. */
export function pointeur(plan: HTMLElement) {
  if (isTouch() || prefersReducedMotion()) return () => {};
  const parcelles = gsap.utils.toArray<HTMLElement>(plan.querySelectorAll('.parcelle'));
  const move = (e: PointerEvent) => {
    if (!plan.classList.contains('est-trace')) return;
    parcelles.forEach((p) => {
      const r = p.getBoundingClientRect();
      const d = Math.hypot(e.clientX - r.right, e.clientY - r.bottom);
      gsap.to(p, { '--b': 1 + 0.8 * Math.max(0, 1 - d / 260), duration: 0.5, ease: ease.soft, overwrite: true });
    });
  };
  const sortie = () => gsap.to(parcelles, { '--b': 1, duration: 0.6, ease: ease.soft, overwrite: true });
  plan.addEventListener('pointermove', move);
  plan.addEventListener('pointerleave', sortie);
  return () => { plan.removeEventListener('pointermove', move); plan.removeEventListener('pointerleave', sortie); };
}

/** Repos : volontairement immobile (DESIGN.md, « Repos »). Point d'entrée unique si la décision change. */
export function startIdle() {
  return () => {};
}
