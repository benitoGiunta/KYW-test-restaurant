// Interactions et états : menu repliable, ancres après transition de page, bloc visé.
import { onPage } from '../engine';

/** Bloc désigné par l'ancre : ClientRouter navigue par pushState, `:target` ne suit donc pas. */
function viser(defiler: boolean) {
  document.querySelectorAll('.est-visee').forEach((e) => e.classList.remove('est-visee'));
  const id = decodeURIComponent(location.hash.slice(1));
  const cible = id ? document.getElementById(id) : null;
  if (!cible) return;
  cible.classList.add('est-visee');
  if (defiler) cible.scrollIntoView();
}

export function initEtats() {
  let premiere = true;
  onPage(({ intro }) => {
    const nettoyer = new AbortController();
    const { signal } = nettoyer;
    const menu = document.querySelector<HTMLDetailsElement>('.header__menu');
    if (menu) {
      const fermer = () => { menu.open = false; };
      document.addEventListener('click', (e) => {
        const t = e.target as HTMLElement;
        if (!menu.contains(t) || t.closest('nav a')) fermer();
      }, { signal });
      menu.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape' || !menu.open) return;
        fermer();
        menu.querySelector('summary')?.focus();
      }, { signal });
      menu.addEventListener('focusout', (e) => {
        if (e.relatedTarget && !menu.contains(e.relatedTarget as Node)) fermer();
      }, { signal });
    }
    addEventListener('hashchange', () => viser(false), { signal });
    // Ancre de la page courante : ClientRouter la traite sans défiler, on rend la main au navigateur.
    document.addEventListener('click', (e) => {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href]:not(.skip-link)');
      if (!a?.hash || a.origin !== location.origin || a.pathname !== location.pathname) return;
      e.preventDefault();
      if (location.hash === a.hash) viser(true);
      else { location.hash = a.hash; viser(false); }
    }, { capture: true, signal });
    // Au premier chargement le navigateur défile seul ; après une transition, le moteur ramène en haut :
    // on recale dès que le défilement est rendu (l'intro démarre après).
    const defiler = !premiere;
    premiere = false;
    viser(false);
    if (defiler && location.hash) intro.call(() => viser(true), undefined, 0.02);
    return () => nettoyer.abort();
  });
}
