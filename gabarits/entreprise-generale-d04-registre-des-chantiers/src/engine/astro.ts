// Astro adapter (ClientRouter). Call start(setup) once from the layout's <script>.
// The leave animation runs IN PARALLEL with fetching the next page, so transitions add no latency.
import { boot, cleanup, enter, leave, syncFlags } from './index';

let navigating = false;

// Morph ligne -> fiche : l'image d'en-tête de la page suivante doit être décodée avant la capture « new »,
// sinon la vignette se fond dans un cadre vide. Plafond 600 ms : la navigation n'attend jamais plus.
async function precharger(doc?: Document) {
  const src = doc?.querySelector<HTMLImageElement>('main img[fetchpriority="high"]');
  if (!src) return;
  const img = new Image();
  img.sizes = src.getAttribute('sizes') ?? ''; img.srcset = src.getAttribute('srcset') ?? ''; img.src = src.getAttribute('src') ?? '';
  await Promise.race([img.decode().catch(() => {}), new Promise((r) => setTimeout(r, 600))]);
}

export function start(setup?: () => void) {
  document.addEventListener('astro:before-preparation', (e) => {
    navigating = true;
    const load = e.loader;
    e.loader = async () => { await Promise.all([leave(), load()]); await precharger(e.newDocument); };
  });
  document.addEventListener('astro:before-swap', () => cleanup());
  document.addEventListener('astro:after-swap', () => {
    syncFlags(); // Astro replaces <html> attributes; restore flags before paint
    document.getElementById('loader')?.remove(); // the loader is first-load only
  });
  document.addEventListener('astro:page-load', () => {
    if (!navigating) return void boot(setup); // first load (boot is idempotent)
    navigating = false;
    enter();
  });
  // Module scripts run after parsing: boot now instead of waiting for the first astro:page-load.
  boot(setup);
}
