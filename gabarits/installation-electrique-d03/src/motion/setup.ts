// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
import { gsap } from 'gsap';
import { setLoaderFormat, setTransition, onPage, prefersReducedMotion, ease } from '../engine';
import { regleVive } from './regle';

export function setupMotion() {
  setLoaderFormat((p) => String(Math.round(p)).padStart(3, '0'));

  // Transition de page : le rideau se déroule de gauche à droite, comme la journée sur la frise.
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { xPercent: -100, yPercent: 0 }, { xPercent: 0, duration: 0.75, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { xPercent: 100, duration: 0.85, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });

  // Pages intérieures : la veilleuse part de 7h et glisse jusqu'à l'heure de la page.
  onPage(() => {
    if (prefersReducedMotion()) return;
    const nav = document.querySelector<HTMLElement>('.bandeau [data-regle]');
    const cible = Number(nav?.querySelector<HTMLElement>('a[aria-current]')?.dataset.h);
    if (!nav || !cible) return; // 404 : heure inconnue, pas de curseur
    const r = regleVive(nav);
    if (!r) return;
    const o = { h: 7 };
    r.aller(7);
    gsap.to(o, { h: cible, duration: 1.5, ease: ease.out, delay: 0.25, onUpdate: () => r.aller(o.h) });
    gsap.from(nav.querySelectorAll('.regle__tick'), { scaleY: 0, transformOrigin: '50% 100%', duration: 0.9, ease: ease.out, stagger: 0.03, delay: 0.15 });
    return () => r.detruire();
  });
}
