// Engine core: framework-agnostic page lifecycle. No DOM access at import time (SSR-safe).
// A framework adapter calls:
//   boot(setup)            once, on first load: setup → loader → page init → intro
//   leave() → cleanup()    before the route swaps (leave can run in parallel with the fetch)
//   enter()                after the new page is in the DOM: init → enter animation → intro
// Project code hooks in with onPage(fn): fn runs on every page load inside a gsap.context, so the
// tweens and ScrollTriggers it creates are reverted automatically. Return a cleanup for the rest.
// Socle KYW : le module WebGL optionnel (webgl.md) n'est pas inclus ; les lignes `// GL` de
// engine.md ont été retirées comme le prévoit engine.md. Pour l'ajouter, suivre webgl.md.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initScroll, resetScroll, startScroll, stopScroll, syncScroll, jumpToHash, initAnchors } from './scroll';
import { initReveals } from './reveal';
import { initCursor, initMagnetic } from './interactions';
import { runLoader } from './loader';
import { playEnter, playLeave } from './transition';
import { prefersReducedMotion } from './env';

export { onScroll, scrollState, scrollToTarget, stopScroll, startScroll } from './scroll';
export { setTransition } from './transition';
export { setLoaderFormat, setLoaderExit } from './loader';
export { ease, isTouch, isMobile, prefersReducedMotion } from './env';

export type PageFn = (page: { intro: gsap.core.Timeline; path: string }) => void | (() => void);
const pageFns = new Set<PageFn>();
const cleanups: (() => void)[] = [];
let ctx: gsap.Context | null = null;
let intro: gsap.core.Timeline | null = null;
let ready = false;
let booted = false;

/** Run fn on every page load (and now, if a page is ready). Returns an unsubscribe. */
export function onPage(fn: PageFn) {
  pageFns.add(fn);
  if (ready) runPageFn(fn);
  return () => { pageFns.delete(fn); };
}

function runPageFn(fn: PageFn) {
  ctx?.add(() => {
    const c = fn({ intro: intro!, path: location.pathname });
    if (typeof c === 'function') cleanups.push(c);
  });
}

// Flags on <html>. Re-applied on every page because some routers swap root attributes.
export function syncFlags() {
  const h = document.documentElement.classList;
  h.add('js', 'is-booted');
  h.toggle('motion', !prefersReducedMotion());
  if (document.querySelector('.gl-canvas')) h.add('gl-on');
}

function initPage() {
  syncFlags();
  document.getElementById('cursor')?.classList.remove('is-active'); // stale label from the previous page
  ctx = gsap.context(() => {
    intro = initReveals(document);
    initMagnetic(document);
  });
  ready = true;
  pageFns.forEach(runPageFn);
  requestAnimationFrame(() => ScrollTrigger.refresh());
}

/** First load. `setup` runs once on the client after scroll/GL init and before the first page:
 *  register setTransition, setLoaderFormat, setLoaderExit, setBackground and driver modules there. */
export async function boot(setup?: () => void) {
  if (booted) return;
  booted = true;
  syncFlags();
  initScroll();
  initAnchors();
  initCursor();
  setup?.();
  stopScroll();
  initPage();
  await runLoader();
  startScroll();
  intro?.play();
}

/** Play the leave animation (resolve when the screen is covered). */
export async function leave() {
  stopScroll();
  await playLeave();
}

/** Tear down the current page: reverts every tween, ScrollTrigger and split; removes GL planes. */
export function cleanup() {
  if (!ready) return;
  ready = false;
  cleanups.splice(0).forEach((c) => c());
  ctx?.revert();
  ctx = null;
}

/** Après une navigation vers `/page/#ancre`, la mise en page bouge encore (polices, entrée, défilement du
 *  routeur) : on rejoue le saut une fois posée, sauf si la personne a déjà défilé ou changé de page. */
async function replacerAncre() {
  const { pathname, hash } = location;
  let repris = false;
  const ac = new AbortController();
  ['wheel', 'touchstart', 'keydown'].forEach((t) => addEventListener(t, () => { repris = true; }, { signal: ac.signal, passive: true }));
  await document.fonts.ready;
  for (const delai of [50, 400]) {
    await new Promise((r) => setTimeout(r, delai));
    if (repris || location.pathname !== pathname || location.hash !== hash) break;
    jumpToHash(hash);
  }
  ac.abort();
}

/** Init the new page. `transition: false` for back/forward, where no leave ran. */
export async function enter({ transition = true, scrollTop = true } = {}) {
  if (!booted) return;
  cleanup(); // no-op if the adapter already cleaned up
  if (scrollTop) resetScroll();
  initPage();
  if (!scrollTop) syncScroll();
  else if (location.hash) jumpToHash(location.hash);
  if (transition) await playEnter();
  startScroll();
  intro?.play();
  if (scrollTop && location.hash) replacerAncre();
}
