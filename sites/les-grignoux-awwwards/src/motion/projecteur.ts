// Module pilote du concept « le générique » (patterns.md § 1) : le projecteur de rail.
// UNE variable : la hauteur du faisceau (ligne de lecture de l'écran, + pointeur, + dérive de repos).
// Elle est distribuée à tout ce qui porte le concept :
//   - la tête du projecteur glisse sur l'axe central du générique (le rail) ;
//   - le faisceau chaud éclaire la bande de l'écran à cette hauteur ;
//   - la ligne du générique sous le faisceau s'allume (classe is-lit : prix et rôle dans la lumière) ;
//   - sur l'accueil, la tache de lumière du hero dérive sur la photo de la salle (repos).
// Au survol d'un plat (bureau), le projecteur va chercher la ligne : rôle de hover n°2.
// Mouvement réduit : rien ne démarre ; le CSS garde l'axe dessiné et l'état allumé au survol ou au focus.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, prefersReducedMotion } from '../engine';
import { idle, startIdle } from './idle';

type Bloc = { el: HTMLElement; items: HTMLElement[]; actif: boolean };

export function startProjecteur() {
  startIdle();
  if (prefersReducedMotion()) return;

  onPage(() => {
    const proj = document.getElementById('projecteur');
    const tete = proj?.querySelector<HTMLElement>('.projecteur__tete');
    const faisceau = proj?.querySelector<HTMLElement>('.projecteur__faisceau');
    const tache = document.querySelector<HTMLElement>('.hero__faisceau');
    const blocs: Bloc[] = [...document.querySelectorAll<HTMLElement>('.credits')].map((el) => {
      const plats = [...el.querySelectorAll<HTMLElement>('.plats > .plat')];
      const items = plats.length ? plats : [...el.querySelectorAll<HTMLElement>(':scope > .credits__ligne')];
      return { el, items, actif: false };
    });
    const triggers: ScrollTrigger[] = [];
    const offs: (() => void)[] = [];
    let allume: HTMLElement | null = null;
    let survol: HTMLElement | null = null;
    let y = -1; // position lissée du faisceau (px, repère de la fenêtre)
    let alpha = 0;
    let heroVisible = false;
    const t0 = idle.t; // la dérive de repos s’arrête après 4,5 s (le pointeur, lui, tire toujours la lumière)

    for (const b of blocs) {
      triggers.push(ScrollTrigger.create({ trigger: b.el, start: 'top bottom', end: 'bottom top', onToggle: (s) => { b.actif = s.isActive; } }));
      const over = (e: PointerEvent) => { if (e.pointerType === 'mouse') survol = b.items.find((i) => i.contains(e.target as Node)) ?? survol; };
      const out = () => { survol = null; };
      b.el.addEventListener('pointerover', over);
      b.el.addEventListener('pointerleave', out);
      offs.push(() => { b.el.removeEventListener('pointerover', over); b.el.removeEventListener('pointerleave', out); });
    }
    if (tache) triggers.push(ScrollTrigger.create({ trigger: tache.parentElement!, start: 'top bottom', end: 'bottom top', onToggle: (s) => { heroVisible = s.isActive; } }));

    const allumer = (el: HTMLElement | null) => {
      if (el === allume) return;
      allume?.classList.remove('is-lit');
      el?.classList.add('is-lit');
      allume = el;
    };

    const tick = () => {
      const r = gsap.ticker.deltaRatio();
      const repos = gsap.utils.clamp(0, 1, 1 - (idle.t - t0) / 4.5);
      // Repos : la tache de lumière dérive sur la photo du hero (quelques % de sa largeur), le pointeur la tire.
      if (tache && heroVisible) {
        gsap.set(tache, { xPercent: Math.sin(idle.t * 0.6) * 32 * repos + idle.x * 18, yPercent: Math.cos(idle.t * 0.45) * 16 * repos + idle.y * 10 });
      }
      if (!proj || !tete || !faisceau) return;
      // La variable : hauteur de lecture + pointeur (±10 %) + dérive lente (±12 px).
      const cible0 = innerHeight * 0.48 + (idle.touch ? 0 : idle.y * innerHeight * 0.2) + Math.sin(idle.t * 0.6) * 12 * repos;
      // Lectures d'abord (rectangles), écritures ensuite.
      let best: { b: Bloc; rect: DOMRect; c: number; d: number } | null = null;
      for (const b of blocs) {
        if (!b.actif) continue;
        const rect = b.el.getBoundingClientRect();
        let cible = cible0;
        if (survol && b.el.contains(survol)) { const s = survol.getBoundingClientRect(); cible = s.top + s.height / 2; }
        const c = gsap.utils.clamp(rect.top, rect.bottom, cible);
        const d = Math.abs(c - cible);
        if (!best || d < best.d) best = { b, rect, c, d };
      }
      if (!best) {
        alpha += (0 - alpha) * (1 - Math.pow(0.85, r));
        gsap.set(proj, { autoAlpha: alpha < 0.01 ? 0 : alpha });
        allumer(null);
        return;
      }
      const { b, rect, c, d } = best;
      y = y < 0 ? c : y + (c - y) * (1 - Math.pow(0.82, r));
      const lit = b.items.find((i) => { const q = i.getBoundingClientRect(); return y >= q.top && y < q.bottom; }) ?? null;
      const visee = gsap.utils.clamp(0, 1, 1 - d / 220);
      alpha += (visee - alpha) * (1 - Math.pow(0.85, r));
      const axe = innerWidth <= 960 ? rect.left : rect.left + rect.width / 2; // axe à gauche sous 60 rem (site.css)
      gsap.set(proj, { autoAlpha: alpha });
      gsap.set(tete, { x: axe, y });
      gsap.set(faisceau, { y, x: rect.left, width: rect.width, '--ax': `${axe - rect.left}px` });
      allumer(alpha > 0.35 ? lit : null);
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      triggers.forEach((t) => t.kill());
      offs.forEach((f) => f());
      allumer(null);
    };
  });
}
