// Menu mobile (motion.md, « Full-screen menu overlay ») : bouton « Menu » avec aria-expanded, panneau de velours
// plein écran qui tombe comme le rideau, focus piégé, Échap ferme, focus rendu au bouton.
// L'en-tête est persistant (transition:persist) : liaison une seule fois, aria-current recalculé à chaque page.
import { gsap } from 'gsap';
import { onPage, stopScroll, startScroll, ease, prefersReducedMotion } from '../engine';

export function startMenu() {
  const header = document.querySelector<HTMLElement>('.site-header');
  const btn = header?.querySelector<HTMLButtonElement>('.menu-btn');
  const nav = header?.querySelector<HTMLElement>('#nav-principale');
  if (!header || !btn || !nav) return;
  const label = btn.querySelector('.menu-btn__txt');
  const mobile = matchMedia('(max-width: 52rem)');
  let ouvert = false;

  const focusables = () => [btn, ...nav.querySelectorAll<HTMLElement>('a[href]')];
  const inerte = (v: boolean) => document.querySelectorAll<HTMLElement>('#main, .pied, .kyw-footer, .marque, .site-header > .bouton')
    .forEach((el) => { el.inert = v; });

  function ouvrir() {
    ouvert = true;
    btn!.setAttribute('aria-expanded', 'true');
    if (label) label.textContent = 'Fermer';
    header!.classList.add('is-open');
    document.documentElement.classList.add('menu-ouvert');
    inerte(true);
    stopScroll();
    if (!prefersReducedMotion()) {
      gsap.fromTo(nav!, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: ease.inOut });
      gsap.fromTo(nav!.querySelectorAll('li, .nav__plus'), { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.8, stagger: 0.06, ease: ease.out, delay: 0.25 });
    }
  }
  function fermer(rendreFocus = true) {
    if (!ouvert) return;
    ouvert = false;
    btn!.setAttribute('aria-expanded', 'false');
    if (label) label.textContent = 'Menu';
    inerte(false);
    const fin = () => {
      header!.classList.remove('is-open');
      document.documentElement.classList.remove('menu-ouvert');
      gsap.set(nav!, { clearProps: 'clipPath' });
    };
    if (prefersReducedMotion() || !rendreFocus) fin();
    else gsap.to(nav!, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.5, ease: ease.inOut, onComplete: fin });
    startScroll();
    if (rendreFocus) btn!.focus();
  }

  btn.addEventListener('click', () => (ouvert ? fermer() : ouvrir()));
  document.addEventListener('keydown', (e) => {
    if (!ouvert) return;
    if (e.key === 'Escape') { e.preventDefault(); fermer(); return; }
    if (e.key !== 'Tab') return;
    const f = focusables();
    const i = f.indexOf(document.activeElement as HTMLElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
  });
  mobile.addEventListener('change', (m) => { if (!m.matches) fermer(false); });
  document.addEventListener('astro:before-preparation', () => fermer(false));

  onPage(() => {
    const path = location.pathname.replace(/\/+$/, '');
    nav.querySelectorAll<HTMLAnchorElement>('ul a').forEach((a) => {
      if (new URL(a.href).pathname.replace(/\/+$/, '') === path) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  });
}
