// Motion globale du gabarit (verbe : espacer). Pas de préchargeur ; transition de page en trois bandes qui
// se referment comme trois lignes, puis s'écartent depuis l'interligne du milieu.
import { gsap } from 'gsap';
import { ease, onPage, setTransition, startScroll } from '../engine';
import { initEmpile } from './empile';

export function setupMotion() {
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelectorAll('.curtain__panel'), { yPercent: 101, scaleY: 1 }, { yPercent: 0, duration: 0.7, ease: ease.inOut, stagger: 0.06 }),
    enter: (c) => {
      const [haut, milieu, bas] = c.querySelectorAll<HTMLElement>('.curtain__panel');
      return gsap.timeline({ defaults: { duration: 0.9, ease: ease.inOut } })
        .to(haut, { yPercent: -101 }, 0)
        .to(bas, { yPercent: 101 }, 0)
        .to(milieu, { scaleY: 0 }, 0)
        .set(c, { autoAlpha: 0 });
    },
  });
  initEmpile();
  initAncre();
  initMenu();
}

// Lien vers une matière ou un avocat depuis une autre page : le moteur remonte en haut à chaque arrivée,
// on revient donc sur l'ancre une fois la page posée (sous le rideau).
function initAncre() {
  onPage(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const t = setTimeout(() => {
      startScroll();
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
    });
    return () => clearTimeout(t);
  });
}

// Menu en <details> : utilisable sans script ; le script ajoute la fermeture par Échap, clic ou focus à l'extérieur.
function initMenu() {
  onPage(() => {
    const menu = document.querySelector<HTMLDetailsElement>('.header__menu');
    if (!menu) return;
    const c = new AbortController();
    const opts = { signal: c.signal };
    const dehors = (e: Event) => { if (menu.open && !menu.contains(e.target as Node)) menu.open = false; };
    document.addEventListener('pointerdown', dehors, opts);
    document.addEventListener('focusin', dehors, opts);
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || !menu.open) return;
      menu.open = false;
      menu.querySelector('summary')?.focus();
    }, opts);
    // Lien de la page courante : rien ne navigue, le menu se ferme quand même.
    menu.querySelector('nav')?.addEventListener('click', () => { menu.open = false; }, opts);
    return () => c.abort();
  });
}
