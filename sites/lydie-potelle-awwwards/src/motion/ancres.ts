// Liens « #ancre » de la page courante (lien d'évitement, sommaire des matières, lien d'accueil
// vers /matieres/#… quand on y est déjà) : interceptés en capture, avant le ClientRouter, et
// conduits par Lenis jusqu'à une position calculée en nombre (marge de l'en-tête déduite).
// Le focus suit la cible ; l'adresse prend le fragment sans créer d'entrée d'historique.
import { cibleY, scrollToTarget } from '../engine';

let pose = false;
export function initAncres() {
  if (pose) return;
  pose = true;
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
    if (!a || a.target) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname || url.hash.length < 2) return;
    const cible = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!cible) return;
    e.preventDefault();
    e.stopPropagation();
    scrollToTarget(cibleY(cible));
    if (!cible.hasAttribute('tabindex')) cible.setAttribute('tabindex', '-1');
    cible.focus({ preventScroll: true });
    history.replaceState(history.state, '', url.hash);
  }, true);
}
