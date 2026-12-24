// Module pilote « Bon pour accord ». Une seule variable : l'avancement du paraphe (strokeDashoffset 1,2 -> 0,
// pathLength = 1) de chaque case, distribuée à tout ce qui porte le concept :
//   - fil du dossier ([data-fil]) : chaque case se paraphe, puis le fil descend vers la suivante (--fil 0 -> 1) ;
//     dans le hero, avec l'intro ; ailleurs, une fois à l'entrée dans l'écran ;
//   - autres cases (fiches des matières) : paraphées par lot à l'entrée, décalage 60 ms ;
//   - case du visiteur ([data-attente], pied et 404) : vide ; la plume y bat (repos, startIdle) ;
//     survol ou focus de « Prendre rendez-vous » dans le pied : la case se paraphe (influence du pointeur).
// Pointeur : survoler une étape déjà validée la re-paraphe. Une horloge : gsap.ticker. Rien en mouvement réduit.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, ease, prefersReducedMotion, isTouch } from '../engine';
import type { Transition } from '../engine/transition';

const TRACE = 0.5; // tracé d'une case (Timing : petit objet)
const DECALAGE = 0.06; // stagger 60 ms
const DESCENTE = 0.35; // le fil qui rejoint la case suivante
const VIDE = 1.2; // dashoffset d'une case vide (le bout arrondi reste hors du tracé)

const paraphe = (p: Element | null, duration = TRACE) =>
  p ? gsap.fromTo(p, { strokeDashoffset: VIDE }, { strokeDashoffset: 0, duration, ease: ease.soft, overwrite: true }) : null;

// Repos : la plume bat dans chaque case vide visible (0,6 s allumée, 0,6 s éteinte), en pause hors écran.
export function startIdle() {
  if (prefersReducedMotion()) return () => {};
  const visibles = new Set<Element>();
  const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target))));
  const plumes = [...document.querySelectorAll<SVGElement>('[data-attente] .plume')];
  plumes.forEach((p) => io.observe(p));
  let etat = -1;
  const tick = (t: number) => {
    const allume = Math.floor(t / 0.6) % 2 === 0 ? 1 : 0;
    if (allume === etat) return;
    etat = allume;
    visibles.forEach((p) => gsap.set(p, { opacity: allume }));
  };
  gsap.ticker.add(tick);
  return () => { gsap.ticker.remove(tick); io.disconnect(); };
}

export const accord = () => onPage(({ intro }) => {
  const nettoyages: (() => void)[] = [];
  const reduit = prefersReducedMotion();

  // 1. Fils du dossier
  document.querySelectorAll<HTMLElement>('[data-fil]').forEach((fil) => {
    if (reduit) return;
    const etapes = [...fil.querySelectorAll<HTMLElement>(':scope > li')];
    const dansHero = !!fil.closest('.hero');
    const tl = gsap.timeline({ paused: !dansHero });
    etapes.forEach((li, i) => {
      const p = li.querySelector('[data-accord] path');
      if (p) tl.to(p, { strokeDashoffset: 0, duration: TRACE, ease: ease.soft }, i ? `>-${DECALAGE}` : 0);
      if (i < etapes.length - 1) tl.to(li, { '--fil': 1, duration: DESCENTE, ease: ease.inOut }, '>-0.1');
    });
    if (dansHero) intro.add(tl, 0.45);
    else ScrollTrigger.create({ trigger: fil, start: 'top 80%', once: true, onEnter: () => tl.play() });

    // Pointeur : une étape validée se re-paraphe au survol.
    if (!isTouch()) etapes.forEach((li) => {
      const p = li.querySelector('[data-accord] path');
      const sur = () => { if (tl.progress() === 1) paraphe(p, 0.45); };
      li.addEventListener('pointerenter', sur);
      nettoyages.push(() => li.removeEventListener('pointerenter', sur));
    });
  });

  // 2. Autres cases paraphées (fiches des matières)
  const libres = [...document.querySelectorAll<SVGElement>('[data-accord]:not([data-attente])')]
    .filter((c) => !c.closest('[data-fil], .index'));
  if (!reduit && libres.length) ScrollTrigger.batch(libres, {
    start: 'top 88%', once: true,
    onEnter: (els) => gsap.to(els.map((e) => e.querySelector('path')), { strokeDashoffset: 0, duration: TRACE, stagger: DECALAGE, ease: ease.soft }),
  });

  // 3. Case du visiteur : le rendez-vous la paraphe
  document.querySelectorAll<HTMLElement>('[data-signer]').forEach((zone) => {
    const p = zone.querySelector('[data-attente] path');
    const cta = zone.querySelector<HTMLElement>('[data-signe]');
    if (!p || !cta) return;
    const d = reduit ? 0 : TRACE;
    const signer = () => { zone.classList.add('is-signe'); gsap.to(p, { strokeDashoffset: 0, duration: d, ease: ease.soft, overwrite: true }); };
    const retirer = () => { zone.classList.remove('is-signe'); gsap.to(p, { strokeDashoffset: VIDE, duration: d * 0.6, ease: ease.soft, overwrite: true }); };
    const evts: [string, () => void][] = [['pointerenter', signer], ['pointerleave', retirer], ['focus', signer], ['blur', retirer]];
    evts.forEach(([n, f]) => cta.addEventListener(n, f));
    nettoyages.push(() => evts.forEach(([n, f]) => cta.removeEventListener(n, f)));
  });

  nettoyages.push(startIdle());
  return () => nettoyages.forEach((n) => n());
});

// Transition de page : un trait d'encre barre l'écran de gauche à droite, la case se paraphe au centre,
// puis la feuille suivante se découvre vers la droite (0,85 s à l'aller, 0,6 s au retour).
export const transitionAccord: Transition = {
  leave: (c) => {
    const panel = c.querySelector('.curtain__panel');
    const p = c.querySelector('.curtain__case path');
    return gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .set(p, { strokeDashoffset: VIDE })
      .fromTo(panel, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.55, ease: ease.inOut })
      .to(p, { strokeDashoffset: 0, duration: 0.3, ease: ease.soft }, '>-0.05');
  },
  enter: (c) => gsap.timeline()
    .to(c.querySelector('.curtain__panel'), { clipPath: 'inset(0% 0% 0% 100%)', duration: 0.6, ease: ease.inOut })
    .set(c, { autoAlpha: 0 }),
};
