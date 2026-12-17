// Menu mobile : bouton « Menu » (aria-expanded), couche basilic plein écran nappée depuis le bouton,
// focus piégé dans l'en-tête, Échap ferme et rend le focus au bouton. Code de page dans onPage().
import { gsap } from 'gsap';
import { ease, onPage, prefersReducedMotion, startScroll, stopScroll } from '../engine';

export function initMenu() {
  onPage(() => {
    const header = document.querySelector<HTMLElement>('.site-header');
    const btn = header?.querySelector<HTMLButtonElement>('.menu-btn');
    const panel = header?.querySelector<HTMLElement>('#menu');
    if (!header || !btn || !panel) return;
    const label = btn.querySelector<HTMLElement>('.menu-btn__t');
    let open = false;

    const focusables = () => [...header.querySelectorAll<HTMLElement>('a[href], button')]
      .filter((el) => el.offsetParent !== null || el === btn);

    const set = (v: boolean, { animate = true, restore = true } = {}) => {
      open = v;
      btn.setAttribute('aria-expanded', String(v));
      if (label) label.textContent = v ? 'Fermer' : 'Menu';
      header.classList.toggle('is-open', v);
      document.documentElement.classList.toggle('menu-open', v);
      gsap.killTweensOf(panel);
      if (v) {
        panel.hidden = false;
        stopScroll();
        if (animate && !prefersReducedMotion()) {
          const r = btn.getBoundingClientRect();
          const x = r.left + r.width / 2, y = r.top + r.height / 2;
          const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
          gsap.fromTo(panel, { clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${R}px at ${x}px ${y}px)`, duration: 0.6, ease: ease.out });
        }
        panel.querySelector<HTMLElement>('a')?.focus();
      } else {
        panel.hidden = true;
        gsap.set(panel, { clearProps: 'clipPath' });
        startScroll();
        if (restore) btn.focus();
      }
    };

    const onBtn = () => set(!open);
    const onKey = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === 'Escape') { e.preventDefault(); set(false); return; }
      if (e.key !== 'Tab') return;
      const f = focusables();
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    // Un lien suivi ferme la couche sans animation, avant la transition de page.
    const onLink = (e: Event) => { if ((e.target as HTMLElement).closest('a')) set(false, { animate: false, restore: false }); };
    const mq = matchMedia('(min-width: 901px)');
    const onMq = () => { if (mq.matches && open) set(false, { restore: false }); };

    btn.addEventListener('click', onBtn);
    document.addEventListener('keydown', onKey);
    panel.addEventListener('click', onLink);
    mq.addEventListener('change', onMq);
    return () => {
      if (open) set(false, { animate: false, restore: false });
      btn.removeEventListener('click', onBtn);
      document.removeEventListener('keydown', onKey);
      panel.removeEventListener('click', onLink);
      mq.removeEventListener('change', onMq);
    };
  });
}
