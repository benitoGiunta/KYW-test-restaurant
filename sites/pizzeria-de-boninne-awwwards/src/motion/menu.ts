// Menu plein écran (motion.md « Full-screen menu overlay ») : aria-expanded, focus piégé,
// Échap ferme, focus rendu au bouton, défilement arrêté pendant l'ouverture.
import { gsap } from 'gsap';
import { onPage, stopScroll, startScroll, prefersReducedMotion, ease } from '../engine';

let closeMenu: (() => void) | null = null;
/** Fermé avant chaque transition de page (le rideau passe au-dessus d'un menu vide). */
export const closeMenuNow = () => closeMenu?.();

export function startMenu() {
  onPage(() => {
    const btn = document.querySelector<HTMLButtonElement>('[data-menu-btn]');
    const menu = document.getElementById('menu');
    if (!btn || !menu) return;
    const label = btn.querySelector('[data-menu-label]');
    const lines = menu.querySelectorAll('.menu__line > *');
    const focusables = () => [btn, ...menu.querySelectorAll<HTMLElement>('a[href]')];
    let open = false;

    const onKey = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === 'Escape') { e.preventDefault(); close(true); return; }
      if (e.key !== 'Tab') return;
      const f = focusables(); const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    function show() {
      open = true;
      menu!.hidden = false;
      btn!.setAttribute('aria-expanded', 'true');
      if (label) label.textContent = 'Fermer';
      document.documentElement.classList.add('menu-open');
      stopScroll();
      if (!prefersReducedMotion()) {
        gsap.fromTo(menu, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: ease.out });
        gsap.fromTo(lines, { yPercent: 110 }, { yPercent: 0, duration: 0.8, stagger: 0.05, ease: ease.out, delay: 0.1 });
      }
      menu!.querySelector<HTMLElement>('a[href]')?.focus();
    }
    function close(refocus: boolean) {
      if (!open) return;
      open = false;
      gsap.killTweensOf([menu, ...lines]);
      gsap.set([menu, ...lines], { clearProps: 'clipPath,transform' });
      menu!.hidden = true;
      btn!.setAttribute('aria-expanded', 'false');
      if (label) label.textContent = 'Menu';
      document.documentElement.classList.remove('menu-open');
      startScroll();
      if (refocus) btn!.focus();
    }
    const toggle = () => (open ? close(true) : show());
    btn.addEventListener('click', toggle);
    document.addEventListener('keydown', onKey);
    const mq = matchMedia('(min-width: 48rem)');
    const onMq = () => { if (mq.matches) close(false); };
    mq.addEventListener('change', onMq);
    closeMenu = () => close(false);
    return () => {
      btn.removeEventListener('click', toggle);
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
      close(false);
      closeMenu = null;
    };
  });
}
