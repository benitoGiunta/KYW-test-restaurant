// Menu mobile plein écran (motion.md « Full-screen menu overlay ») : bouton avec aria-expanded,
// panneau qui s'ouvre depuis la pique, focus piégé, Échap ferme, focus rendu au bouton.
import { gsap } from 'gsap';
import { onPage, ease, prefersReducedMotion, startScroll, stopScroll } from '../engine';

let fermerCourant: (rendre?: boolean, relancer?: boolean) => void = () => {};
/** Fermeture immédiate, appelée par la transition de page. */
export const fermerMenu = () => fermerCourant(false, false);

export function startMenu() {
  onPage(() => {
    const entete = document.querySelector<HTMLElement>('.entete');
    const btn = entete?.querySelector<HTMLButtonElement>('.entete__menu');
    const menu = document.getElementById('menu');
    if (!entete || !btn || !menu) return;
    const label = btn.querySelector('span');
    let ouvert = false;
    let anim: gsap.core.Timeline | null = null;

    const focusables = () => [...entete.querySelectorAll<HTMLElement>('a[href], button')]
      .filter((el) => el.getClientRects().length > 0);
    const autres = () => [...document.body.children].filter((el) => el !== entete && el.id !== 'curtain') as HTMLElement[];

    function ouvrir() {
      ouvert = true;
      btn!.setAttribute('aria-expanded', 'true');
      if (label) label.textContent = 'Fermer';
      menu!.hidden = false;
      document.documentElement.classList.add('menu-ouvert');
      autres().forEach((el) => { el.inert = true; });
      stopScroll();
      anim?.kill();
      if (!prefersReducedMotion()) {
        anim = gsap.timeline()
          .fromTo(menu, { '--ouvre': 0 }, { '--ouvre': 1, duration: 0.8, ease: ease.inOut })
          .fromTo(menu!.querySelectorAll('.menu__ligne > *'), { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: ease.out, stagger: 0.06 }, 0.3);
      }
      menu!.querySelector<HTMLElement>('a')?.focus();
    }

    function fermer(rendre = true, relancer = true) {
      if (!ouvert) return;
      ouvert = false;
      btn!.setAttribute('aria-expanded', 'false');
      if (label) label.textContent = 'Menu';
      document.documentElement.classList.remove('menu-ouvert');
      autres().forEach((el) => { el.inert = false; });
      if (relancer) startScroll();
      anim?.kill();
      const fin = () => { menu!.hidden = true; gsap.set(menu, { clearProps: '--ouvre' }); };
      if (rendre && !prefersReducedMotion()) anim = gsap.timeline({ onComplete: fin }).to(menu, { '--ouvre': 0, duration: 0.6, ease: ease.inOut });
      else fin();
      if (rendre) btn!.focus();
    }

    const onKey = (e: KeyboardEvent) => {
      if (!ouvert) return;
      if (e.key === 'Escape') { e.preventDefault(); fermer(); return; }
      if (e.key !== 'Tab') return;
      const f = focusables();
      const i = f.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    };
    const onClick = () => (ouvert ? fermer() : ouvrir());
    const surMobile = matchMedia('(max-width: 760px)');
    const onMq = () => { if (!surMobile.matches) fermer(false); };

    btn.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    surMobile.addEventListener('change', onMq);
    fermerCourant = fermer;
    return () => {
      fermer(false, false);
      btn.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
      surMobile.removeEventListener('change', onMq);
      fermerCourant = () => {};
    };
  });
}
