// Astro adapter (ClientRouter). Call start(setup) once from the layout's <script>.
// The leave animation runs IN PARALLEL with fetching the next page, so transitions add no latency.
import { boot, cleanup, enter, leave, syncFlags } from './index';
import { placeScroll } from './scroll';

let navigating = false;
let retour: number | null = null; // retour ou avance du navigateur : position enregistrée dans l’entrée d’historique

// Position d\u2019arrivée : position restaurée au retour, ancre sous l\u2019en-tête, sinon haut de page.
function arrivee() {
  if (retour !== null) return retour;
  const cible = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
  if (!cible) return 0;
  const marge = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  return Math.max(0, Math.round(cible.getBoundingClientRect().top + scrollY - marge));
}

export function start(setup?: () => void) {
  document.addEventListener('astro:before-preparation', (e) => {
    navigating = true;
    // Lue avant l’échange : Astro la restaure sur une page pas encore à sa hauteur finale, et la réécrit.
    retour = e.navigationType === 'traverse' ? (history.state?.scrollY ?? null) : null;
    const load = e.loader;
    e.loader = async () => { await Promise.all([leave(), load()]); };
  });
  document.addEventListener('astro:before-swap', () => cleanup());
  document.addEventListener('astro:after-swap', () => {
    syncFlags(); // Astro replaces <html> attributes; restore flags before paint
    document.getElementById('loader')?.remove(); // the loader is first-load only
  });
  document.addEventListener('astro:page-load', () => {
    if (!navigating) return void boot(setup); // first load (boot is idempotent)
    navigating = false;
    enter({ scrollTop: false, position: arrivee }).then(() => {
      // Les découpes et ScrollTrigger.refresh ont fini : retour ou ancre reposés à la hauteur finale.
      if (retour !== null || location.hash) placeScroll(arrivee());
    });
  });
  // Module scripts run after parsing: boot now instead of waiting for the first astro:page-load.
  boot(setup);
}
