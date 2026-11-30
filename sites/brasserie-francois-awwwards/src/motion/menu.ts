// Menu du téléphone (motion.md « Full-screen menu overlay ») : bouton « Menu » avec aria-expanded, panneau plein
// écran bordeaux qui se hisse depuis le bas (le verbe du concept), focus piégé, Échap ferme, focus rendu au bouton.
// Un clic sur un lien ferme le panneau avant le rideau de transition. Sans JS, la nav reste en ligne.
import { gsap } from 'gsap';
import { onPage, ease, prefersReducedMotion, stopScroll, startScroll } from '../engine';

export function startMenu() {
  onPage(() => {
    const top = document.querySelector<HTMLElement>('.top');
    const bouton = top?.querySelector<HTMLButtonElement>('.top__menu');
    const nav = top?.querySelector<HTMLElement>('.top__nav');
    if (!top || !bouton || !nav) return;
    const mobile = matchMedia('(max-width: 40rem)');
    const liens = () => [...nav.querySelectorAll<HTMLElement>('a')];
    let ouvert = false;

    const fermer = (rendreFocus = true) => {
      if (!ouvert) return;
      ouvert = false;
      top.classList.remove('is-open');
      bouton.setAttribute('aria-expanded', 'false');
      bouton.firstElementChild!.textContent = 'Menu';
      gsap.set([nav, ...liens()], { clearProps: 'clipPath,y,opacity' });
      startScroll();
      if (rendreFocus) bouton.focus();
    };
    const ouvrir = () => {
      ouvert = true;
      top.classList.add('is-open');
      bouton.setAttribute('aria-expanded', 'true');
      bouton.firstElementChild!.textContent = 'Fermer';
      stopScroll();
      if (!prefersReducedMotion()) {
        gsap.fromTo(nav, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: ease.inOut });
        gsap.fromTo(liens(), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: ease.out, stagger: 0.06, delay: 0.3 });
      }
      liens()[0]?.focus();
    };
    const basculer = () => (ouvert ? fermer() : ouvrir());
    const clavier = (e: KeyboardEvent) => {
      if (!ouvert) return;
      if (e.key === 'Escape') { e.preventDefault(); fermer(); return; }
      if (e.key !== 'Tab') return;
      const cibles = [bouton, ...liens()];
      const i = cibles.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); cibles[cibles.length - 1].focus(); }
      else if (!e.shiftKey && i === cibles.length - 1) { e.preventDefault(); cibles[0].focus(); }
    };
    const surLien = (e: Event) => { if ((e.target as HTMLElement).closest('a')) fermer(false); };
    const surTaille = () => { if (!mobile.matches) fermer(false); };

    bouton.addEventListener('click', basculer);
    document.addEventListener('keydown', clavier);
    nav.addEventListener('click', surLien);
    mobile.addEventListener('change', surTaille);
    return () => {
      fermer(false);
      bouton.removeEventListener('click', basculer);
      document.removeEventListener('keydown', clavier);
      nav.removeEventListener('click', surLien);
      mobile.removeEventListener('change', surTaille);
    };
  });
}
