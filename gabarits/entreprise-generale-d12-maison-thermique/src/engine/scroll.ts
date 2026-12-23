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

// Liens d'ancre de la même page (« Demander un devis » → #devis). Ni l'option `anchors` de Lenis ni le
// ClientRouter d'Astro ne s'en chargent ici : le routeur saute nativement au clic (preventDefault puis
// scrollIntoView), puis Lenis calcule sa cible avec sa position animée restée à 0 et ramène la page en
// haut. On intercepte donc le clic en capture, avant les deux, et on défile une seule fois.
let ancresPosees = false;
function poserAncres() {
  if (ancresPosees) return;
  ancresPosees = true;
  addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
    if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search || url.hash.length < 2) return;
    const cible = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!cible) return;
    e.preventDefault();
    e.stopPropagation(); // le routeur d'Astro écoute sur document : il ne voit pas ce clic
    if (location.hash !== url.hash) history.replaceState(history.state, '', url.hash);
    scrollToTarget(cible);
    // Clavier et lecteurs d'écran : le focus suit la cible, sans second défilement.
    if (!cible.matches('a[href], button, input, select, textarea, [tabindex]')) cible.setAttribute('tabindex', '-1');
    cible.focus({ preventScroll: true });
  }, { capture: true });
}

export function initScroll() {
  poserAncres();
  if (lenis || prefersReducedMotion()) {
    // Still publish native scroll position for WebGL sync.
    if (!lenis) addEventListener('scroll', nativeTick, { passive: true });
    return;
  }
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, touchMultiplier: 1.2 }); // ancres : poserAncres()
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
export function scrollToTarget(target: string | HTMLElement | number) {
  if (lenis) {
    // La cible est calculée au départ ; si des images paresseuses changent la hauteur en route,
    // on rattrape l'écart à l'arrivée (deux passes au plus).
    const l = lenis;
    const aller = (reste: number, duration: number) => l.scrollTo(target, {
      duration,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      onComplete: () => {
        if (reste === 0 || typeof target === 'number') return;
        const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
        if (!el) return;
        const marge = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
        const ecart = el.getBoundingClientRect().top - marge;
        if (Math.abs(ecart) > 2 && !(ecart > 0 && l.scroll >= l.limit - 1)) aller(reste - 1, 0.5);
      },
    });
    aller(2, 1.4);
  }
  else if (typeof target === 'number') scrollTo({ top: target });
  else (typeof target === 'string' ? document.querySelector(target) : target)?.scrollIntoView();
}
