// Astro adapter (ClientRouter). Call start(setup) once from the layout's <script>.
// The leave animation runs IN PARALLEL with fetching the next page, so transitions add no latency.
import { boot, cleanup, enter, leave, syncFlags } from './index';
import { prefersReducedMotion } from './env';

let navigating = false;
let retour = false; // précédent / suivant : le navigateur restaure la position
let ancre = '';

export function start(setup?: () => void) {
  document.addEventListener('astro:before-preparation', (e) => {
    navigating = true;
    retour = e.navigationType === 'traverse';
    ancre = retour ? '' : e.to.hash;
    const load = e.loader;
    e.loader = async () => { await Promise.all([leave(), load()]); };
  });
  document.addEventListener('astro:before-swap', (e) => {
    cleanup();
    const h = e.newDocument.documentElement.classList;
    h.add('js', 'is-booted');
    if (!prefersReducedMotion()) h.add('motion');
  });
  document.addEventListener('astro:after-swap', () => {
    syncFlags(); // Astro replaces <html> attributes; restore flags before paint
    document.getElementById('loader')?.remove(); // the loader is first-load only
  });
  document.addEventListener('astro:page-load', () => {
    if (!navigating) return void boot(setup); // first load (boot is idempotent)
    navigating = false;
    enter({ scrollTop: !retour && !ancre, hash: ancre });
  });
  // Module scripts run after parsing: boot now instead of waiting for the first astro:page-load.
  boot(setup);
}
