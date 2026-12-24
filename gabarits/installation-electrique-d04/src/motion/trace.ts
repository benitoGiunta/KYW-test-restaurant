// Verbe unique du gabarit : tracer. Les filets d'en-tête de planche et la ligne des étapes se tracent
// quand ils entrent dans l'écran (classe est-vu). Sans .motion (reduced motion, sans JS) tout est déjà tracé.
import { onPage } from '../engine';

export function startTrace() {
  onPage(() => {
    if (!document.documentElement.classList.contains('motion')) return;
    const cibles = document.querySelectorAll<HTMLElement>('.planche__tete, .etapes, .ligne');
    const io = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('est-vu');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    cibles.forEach((c) => io.observe(c));
    return () => io.disconnect();
  });
}
