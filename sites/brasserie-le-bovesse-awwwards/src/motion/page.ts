// Mouvements de page, dans le verbe « s'éclaircir » : les barres horaires se remplissent de 9 h vers la fermeture,
// l'index de la carte suit la rubrique lue. Tout dans onPage(), nettoyé par le contexte de l'engine.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, ease, prefersReducedMotion } from '../engine';

export function startPage() {
  onPage(() => {
    const sts: ScrollTrigger[] = [];

    // Accueil : la journée se remplit, jour après jour (stagger 60 ms).
    const barres = document.querySelectorAll<HTMLElement>('.jour__bar i');
    if (barres.length && !prefersReducedMotion()) {
      gsap.set(barres, { scaleX: 0, transformOrigin: '0 50%' });
      sts.push(ScrollTrigger.create({
        trigger: barres[0].closest('.jours')!, start: 'top 85%', once: true,
        onEnter: () => gsap.to(barres, { scaleX: 1, duration: 1.2, ease: ease.out, stagger: 0.06, clearProps: 'transform' }),
      }));
    }

    // Carte : l'index marque la rubrique en cours de lecture (aria-current="location").
    const liens = [...document.querySelectorAll<HTMLAnchorElement>('.carte__nav a[href*="#"]')];
    liens.forEach((a) => {
      const id = decodeURIComponent(a.hash.slice(1));
      const cible = id && document.getElementById(id);
      if (!cible) return;
      sts.push(ScrollTrigger.create({
        trigger: cible, start: 'top 40%', end: 'bottom 40%',
        onToggle: (s) => {
          if (!s.isActive) return;
          liens.forEach((l) => l.removeAttribute('aria-current'));
          a.setAttribute('aria-current', 'location');
          if (getComputedStyle(a.parentElement!.closest('nav')!).overflowX === 'auto') {
            const nav = a.closest('nav')!;
            nav.scrollTo({ left: a.offsetLeft - nav.clientWidth / 2 + a.clientWidth / 2, behavior: 'smooth' });
          }
        },
      }));
    });

    return () => sts.forEach((s) => s.kill());
  });
}
