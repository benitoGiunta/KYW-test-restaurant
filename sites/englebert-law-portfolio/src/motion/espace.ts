// Verbe « espacer » appliqué aux listes : à l'entrée dans la fenêtre, les lignes s'écartent jusqu'à leur interligne.
// Le CSS (html.motion [data-espace]) peint l'état serré ; sans JS ou en mouvement réduit, la liste est déjà ouverte.
import { onPage, prefersReducedMotion } from '../engine';

export function initEspace() {
  onPage(() => {
    if (prefersReducedMotion()) return;
    const io = new IntersectionObserver((entrees) => {
      for (const e of entrees) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('est-ouvert');
        io.unobserve(e.target);
      }
    }, { rootMargin: '0px 0px -15% 0px' });
    document.querySelectorAll('[data-espace]').forEach((l) => io.observe(l));
    return () => io.disconnect();
  });
}
