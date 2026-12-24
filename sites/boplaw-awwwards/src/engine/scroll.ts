// Smooth scroll on ONE clock: Lenis is driven by gsap.ticker, ScrollTrigger reads Lenis.
// Reduced motion → native scroll, no Lenis.
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './env';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
const listeners = new Set<(s: ScrollState) => void>();

export type ScrollState = { y: number; velocity: number; progress: number };
const state: ScrollState = { y: 0, velocity: 0, progress: 0 };

export function initScroll() {
  if (lenis || prefersReducedMotion()) {
    // Still publish native scroll position for WebGL sync.
    if (!lenis) addEventListener('scroll', nativeTick, { passive: true });
    return;
  }
  // Pas d'`anchors: true` (incompatible avec le ClientRouter) : les liens #… de la page courante
  // sont interceptés en capture et passent par lenis.scrollTo ; le focus suit la cible.
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, touchMultiplier: 1.2 });
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
    if (!a || a.origin !== location.origin || a.pathname !== location.pathname || !a.hash) return;
    const cible = document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if (!cible) return;
    e.preventDefault();
    e.stopPropagation();
    const marge = parseFloat(getComputedStyle(cible).scrollMarginTop) || 0;
    lenis!.scrollTo(cible, { offset: -marge, duration: 1.2, easing: (t) => 1 - Math.pow(1 - t, 4) });
    history.replaceState(history.state, '', a.hash); // replace : le routeur garde son index d'historique
    if (!cible.hasAttribute('tabindex')) cible.setAttribute('tabindex', '-1');
    cible.focus({ preventScroll: true });
  }, { capture: true });
  lenis.on('scroll', (l: Lenis) => {
    state.y = l.scroll;
    state.velocity = l.velocity;
    state.progress = l.limit > 0 ? l.scroll / l.limit : 0; // Lenis reports 1 on pages that cannot scroll
    ScrollTrigger.update();
    listeners.forEach((fn) => fn(state));
  });
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

function nativeTick() {
  const max = document.documentElement.scrollHeight - innerHeight;
  state.velocity = scrollY - state.y;
  state.y = scrollY;
  state.progress = max > 0 ? scrollY / max : 0;
  listeners.forEach((fn) => fn(state));
}

export const onScroll = (fn: (s: ScrollState) => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
export const scrollState = () => state;
export const stopScroll = () => lenis?.stop();
export const startScroll = () => lenis?.start();
export function resetScroll() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else scrollTo(0, 0);
  state.y = 0;
  state.velocity = 0;
}
/** Cible de l'ancre de l'URL (#penal), si elle existe dans la page. */
export function hashTarget() {
  return location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
}
/** Défile sans animation vers un élément ou une position, après remplacement de la page. */
export function jumpTo(target: HTMLElement | number) {
  const marge = typeof target === 'number' ? 0 : parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  const y = typeof target === 'number' ? target : target.getBoundingClientRect().top + scrollY - marge;
  if (lenis) { lenis.resize(); lenis.scrollTo(y, { immediate: true, force: true }); }
  else scrollTo(0, y);
  state.y = y;
  state.velocity = 0;
}
export function scrollToTarget(target: string | HTMLElement | number) {
  if (lenis) lenis.scrollTo(target, { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) });
  else if (typeof target === 'number') scrollTo({ top: target });
  else (typeof target === 'string' ? document.querySelector(target) : target)?.scrollIntoView();
}
