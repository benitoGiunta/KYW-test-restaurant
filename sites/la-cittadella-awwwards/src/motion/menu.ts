// Menu mobile plein écran (motion.md « Full-screen menu overlay ») : bouton « Menu » avec aria-expanded,
// le panneau rayonne depuis le bouton (clip-path circulaire), focus piégé, Échap ferme, focus rendu au bouton.
import { gsap } from 'gsap';
import { onPage, stopScroll, startScroll, prefersReducedMotion, ease } from '../engine';

export function startMenu() {
  onPage(() => {
    const tete = document.querySelector<HTMLElement>('.tete');
    const btn = tete?.querySelector<HTMLButtonElement>('.tete__menu');
    const nav = tete?.querySelector<HTMLElement>('#menu');
    if (!tete || !btn || !nav) return;
    const txt = btn.querySelector<HTMLElement>('.tete__menu-txt');
    const mobile = matchMedia('(max-width: 40rem)');
    let ouvert = false;
    let tl: gsap.core.Timeline | null = null;

    const focusables = () => [btn, ...nav.querySelectorAll<HTMLElement>('a[href]')].filter((el) => el.offsetParent !== null || el === btn);
    const origine = () => {
      const r = btn.getBoundingClientRect();
      return `at ${(r.left + r.width / 2).toFixed(0)}px ${(r.top + r.height / 2).toFixed(0)}px`;
    };

    function ouvrir() {
      ouvert = true;
      tete.dataset.menu = 'ouvert';
      btn.setAttribute('aria-expanded', 'true');
      if (txt) txt.textContent = 'Fermer';
      stopScroll();
      tl?.kill();
      if (!prefersReducedMotion()) {
        const at = origine();
        tl = gsap.timeline()
          .fromTo(nav, { clipPath: `circle(0% ${at})` }, { clipPath: `circle(160% ${at})`, duration: 0.7, ease: ease.inOut })
          .fromTo(nav.querySelectorAll('.tete__ligne'), { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: ease.out, stagger: 0.06 }, 0.2);
      }
      nav.querySelector<HTMLElement>('a[href]')?.focus();
    }

    function fermer(rendre = true) {
      if (!ouvert) return;
      ouvert = false;
      btn.setAttribute('aria-expanded', 'false');
      if (txt) txt.textContent = 'Menu';
      startScroll();
      tl?.kill();
      const fin = () => { delete tete.dataset.menu; gsap.set(nav, { clearProps: 'clipPath' }); gsap.set(nav.querySelectorAll('.tete__ligne'), { clearProps: 'transform' }); };
      if (prefersReducedMotion() || !rendre) fin();
      else tl = gsap.timeline({ onComplete: fin }).to(nav, { clipPath: `circle(0% ${origine()})`, duration: 0.5, ease: ease.inOut });
      if (rendre) btn.focus();
    }

    const surClic = () => (ouvert ? fermer() : ouvrir());
    const surTouche = (e: KeyboardEvent) => {
      if (!ouvert) return;
      if (e.key === 'Escape') { e.preventDefault(); fermer(); return; }
      if (e.key !== 'Tab') return;
      const f = focusables();
      const i = f.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      else if (i === -1) { e.preventDefault(); f[0].focus(); }
    };
    const surLargeur = () => { if (!mobile.matches) fermer(false); };

    btn.addEventListener('click', surClic);
    document.addEventListener('keydown', surTouche);
    mobile.addEventListener('change', surLargeur);
    return () => {
      btn.removeEventListener('click', surClic);
      document.removeEventListener('keydown', surTouche);
      mobile.removeEventListener('change', surLargeur);
      if (ouvert) { ouvert = false; startScroll(); }
    };
  });
}
