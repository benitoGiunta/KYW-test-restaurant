// Astro adapter (ClientRouter). Call start(setup) once from the layout's <script>.
// The leave animation runs IN PARALLEL with fetching the next page, so transitions add no latency.
import { boot, cleanup, enter, leave, syncFlags } from './index';

let navigating = false;
let retour = false; // précédent / suivant : la position restaurée par le routeur est gardée

export function start(setup?: () => void) {
  document.addEventListener('astro:before-preparation', (e) => {
    navigating = true;
    retour = e.navigationType === 'traverse';
    const load = e.loader;
    e.loader = async () => { await Promise.all([leave(), load()]); };
  });
  document.addEventListener('astro:before-swap', (e) => {
    // Sans ces classes, la mise en page du nouveau document est celle sans JS au moment où le routeur restaure la position.
    const racine = document.documentElement.classList;
    for (const c of ['js', 'motion']) if (racine.contains(c)) e.newDocument.documentElement.classList.add(c);
    cleanup();
  });
  document.addEventListener('astro:after-swap', () => {
    syncFlags(); // Astro replaces <html> attributes; restore flags before paint
    document.getElementById('loader')?.remove(); // the loader is first-load only
  });
  document.addEventListener('astro:page-load', () => {
    if (!navigating) return void boot(setup); // first load (boot is idempotent)
    navigating = false;
    enter({ scrollTop: !retour });
  });
  // Module scripts run after parsing: boot now instead of waiting for the first astro:page-load.
  boot(setup);
}
