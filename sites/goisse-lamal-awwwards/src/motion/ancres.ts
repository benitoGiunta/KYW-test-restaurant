// Liens « #… » de la page courante (lien d'évitement compris) : interceptés en capture, avant le
// routeur, et confiés à Lenis (scrollToTarget) ; le focus suit la cible. Lenis n'a pas `anchors`.
import { scrollToTarget } from '../engine';

export function initAncres() {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
    if (!a || a.origin !== location.origin || a.pathname !== location.pathname || !a.hash) return;
    const cible = document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if (!cible) return;
    e.preventDefault();
    history.replaceState(history.state, '', a.hash);
    scrollToTarget(cible);
    if (!cible.hasAttribute('tabindex')) cible.setAttribute('tabindex', '-1');
    cible.focus({ preventScroll: true });
  }, true);
}
