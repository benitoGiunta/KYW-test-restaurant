// Liens d'ancre de la page courante (« #… », lien d'évitement compris, ou « page/#… » sur cette page) :
// interceptés en capture, avant le routeur, et défilés par Lenis (pas d'« anchors » dans Lenis,
// incompatible avec le ClientRouter). La cible reçoit le focus sans second défilement.
import { scrollToTarget } from '../engine';

export function ancres() {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href]');
    if (!a || a.target) return;
    const url = new URL(a.href, location.href);
    if (!url.hash || url.origin !== location.origin || url.pathname !== location.pathname) return;
    const cible = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!cible) return;
    e.preventDefault();
    e.stopPropagation();
    history.replaceState(history.state, '', url.hash);
    const marge = parseFloat(getComputedStyle(cible).scrollMarginTop) || 0;
    scrollToTarget(Math.max(0, cible.getBoundingClientRect().top + scrollY - marge));
    if (!cible.matches('a[href], button, input, select, textarea, [tabindex]')) cible.setAttribute('tabindex', '-1');
    cible.focus({ preventScroll: true });
  }, true);
}
