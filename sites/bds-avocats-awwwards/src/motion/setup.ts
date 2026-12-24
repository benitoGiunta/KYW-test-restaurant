// Appelé une fois par le moteur (boot) : transition du concept, module pilote, menu mobile.
import { gsap } from 'gsap';
import { ease, onPage, prefersReducedMotion, setTransition, startScroll, stopScroll } from '../engine';
import { initRive } from './rive';

// Transition « la même rive » : l'eau profonde monte et couvre la page (sa ligne de rive en tête),
// puis se retire vers le bas sur la page suivante. 0,75 s puis 0,85 s.
function transition() {
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { yPercent: 104 }, { yPercent: 0, duration: 0.75, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { yPercent: 104, duration: 0.85, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
}

// Intro de chaque page : la ligne de rive se trace sous le titre, la photo d'équipe se pose.
function intros() {
  onPage(({ intro }) => {
    if (prefersReducedMotion()) return;
    const rive = document.querySelector<HTMLElement>('main .rive');
    if (rive) intro.from(rive, { scaleX: 0, transformOrigin: '0% 50%', duration: 1.2, ease: ease.inOut }, 0.15);
    const pano = document.querySelector<HTMLElement>('.panorama img');
    if (pano) intro.from(pano, { scale: 1.06, transformOrigin: '50% 62%', duration: 1.6, ease: ease.out }, 0);
  });
}

// Menu mobile : bouton « Menu » (aria-expanded), panneau plein écran, focus piégé, Échap, focus rendu.
function menu() {
  onPage(() => {
    const btn = document.querySelector<HTMLButtonElement>('.menu-btn');
    const nav = document.getElementById('menu-nav');
    if (!btn || !nav) return;
    const html = document.documentElement;
    const ouvert = () => btn.getAttribute('aria-expanded') === 'true';
    const pieges = () => [btn, ...nav.querySelectorAll<HTMLElement>('a')];
    const fermer = (rendre = true) => {
      if (!ouvert()) return;
      btn.setAttribute('aria-expanded', 'false');
      btn.textContent = 'Menu';
      html.classList.remove('menu-ouvert');
      startScroll();
      if (rendre) btn.focus();
    };
    const ouvrir = () => {
      btn.setAttribute('aria-expanded', 'true');
      btn.textContent = 'Fermer';
      html.classList.add('menu-ouvert');
      stopScroll();
      nav.querySelector<HTMLElement>('a')?.focus();
      if (!prefersReducedMotion()) {
        gsap.from(nav.querySelectorAll('li'), { yPercent: 60, autoAlpha: 0, duration: 0.6, stagger: 0.05, ease: ease.out });
      }
    };
    const clic = () => (ouvert() ? fermer() : ouvrir());
    const touche = (e: KeyboardEvent) => {
      if (!ouvert()) return;
      if (e.key === 'Escape') { e.preventDefault(); fermer(); return; }
      if (e.key !== 'Tab') return;
      const f = pieges();
      const i = f.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    };
    const large = matchMedia('(min-width: 47.5rem)');
    const bascule = () => { if (large.matches) fermer(false); };
    btn.addEventListener('click', clic);
    document.addEventListener('keydown', touche);
    large.addEventListener('change', bascule);
    return () => {
      fermer(false);
      btn.removeEventListener('click', clic);
      document.removeEventListener('keydown', touche);
      large.removeEventListener('change', bascule);
    };
  });
}

export function setupMotion() {
  transition();
  intros();
  initRive();
  menu();
}
