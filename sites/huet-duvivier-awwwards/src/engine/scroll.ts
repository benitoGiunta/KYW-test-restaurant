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
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, touchMultiplier: 1.2, anchors: false }); // ancres gérées par initAncres (ClientRouter)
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
/** Marge haute d'une ancre : hauteur de l'en-tête s'il colle (bureau), plus un souffle. */
function marge() {
  const h = document.querySelector<HTMLElement>('.entete');
  const colle = h && getComputedStyle(h).position === 'sticky';
  return (colle ? h!.offsetHeight : 0) + 16;
}
const cibleY = (t: HTMLElement) => Math.max(0, t.getBoundingClientRect().top + scrollY - marge());
/** Saut sans animation (ancre à l'arrivée d'une navigation), en nombre après resize. */
export function jumpTo(target: HTMLElement) {
  if (lenis) { lenis.resize(); lenis.scrollTo(cibleY(target), { immediate: true, force: true }); }
  else scrollTo(0, cibleY(target));
}
/** Ré-applique les classes de Lenis sur <html> (le routeur remplace ses attributs). */
export function syncScrollClasses() {
  if (lenis) document.documentElement.classList.add('lenis', 'lenis-smooth');
}
/** Liens #… de la page courante (lien d'évitement compris) : interceptés en capture, défilement
 *  par Lenis, focus rendu à la cible. Une seule fois, au boot. */
let ancres = false;
export function initAncres() {
  if (ancres) return;
  ancres = true;
  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
    const t = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!t) return;
    e.preventDefault();
    e.stopPropagation();
    history.replaceState(history.state, '', url.hash);
    const y = cibleY(t);
    if (lenis) lenis.scrollTo(y, { duration: 1, easing: (k) => 1 - Math.pow(1 - k, 4) });
    else scrollTo(0, y);
    if (!t.hasAttribute('tabindex') && !/^(A|BUTTON|INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) t.setAttribute('tabindex', '-1');
    t.focus({ preventScroll: true });
  }, true);
}
export function scrollToTarget(target: string | HTMLElement | number) {
  if (lenis) lenis.scrollTo(target, { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) });
  else if (typeof target === 'number') scrollTo({ top: target });
  else (typeof target === 'string' ? document.querySelector(target) : target)?.scrollIntoView();
}
