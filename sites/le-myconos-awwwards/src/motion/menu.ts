// Menu plein écran du téléphone (motion.md « Full-screen menu overlay ») : la nappe bleue est tirée
// de gauche à droite sur l'écran, les lignes montent ; Échap ferme, le focus reste piégé, puis revient au bouton.
import { gsap } from 'gsap';
import { onPage, stopScroll, startScroll, ease, prefersReducedMotion } from '../engine';

export function startMenu() {
  onPage(() => {
    const bouton = document.querySelector<HTMLButtonElement>('[data-menu-bouton]');
    const panneau = document.getElementById('menu');
    if (!bouton || !panneau) return;
    const tete = bouton.closest<HTMLElement>('.tete');
    const etiquette = bouton.querySelector<HTMLElement>('[data-menu-label]');
    const lignes = panneau.querySelectorAll<HTMLElement>('[data-menu-ligne]');
    let ouvert = false;
    let anim: gsap.core.Timeline | null = null;
    const cibles = () => [bouton, ...panneau.querySelectorAll<HTMLElement>('a[href]')];

    const etat = (o: boolean) => {
      ouvert = o;
      bouton.setAttribute('aria-expanded', String(o));
      if (etiquette) etiquette.textContent = o ? 'Fermer' : 'Menu';
      tete?.classList.toggle('is-open', o);
    };
    const ouvrir = () => {
      anim?.kill();
      panneau.hidden = false;
      etat(true);
      stopScroll();
      if (!prefersReducedMotion()) {
        anim = gsap.timeline()
          .fromTo(panneau, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: ease.inOut })
          .fromTo(lignes, { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: ease.out, stagger: 0.06 }, 0.28);
      }
      lignes[0]?.focus();
    };
    const fermer = (rendre = true) => {
      anim?.kill();
      const fin = () => { panneau.hidden = true; gsap.set(panneau, { clearProps: 'clipPath' }); };
      etat(false);
      startScroll();
      if (prefersReducedMotion()) fin();
      else anim = gsap.timeline({ onComplete: fin }).to(panneau, { clipPath: 'inset(0% 0% 0% 100%)', duration: 0.55, ease: ease.inOut });
      if (rendre) bouton.focus();
    };
    const clic = () => (ouvert ? fermer() : ouvrir());
    const clavier = (e: KeyboardEvent) => {
      if (!ouvert) return;
      if (e.key === 'Escape') { e.preventDefault(); fermer(); return; }
      if (e.key !== 'Tab') return;
      const c = cibles();
      const i = c.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); c[c.length - 1].focus(); }
      else if (!e.shiftKey && i === c.length - 1) { e.preventDefault(); c[0].focus(); }
      else if (i === -1) { e.preventDefault(); c[0].focus(); }
    };
    const grand = matchMedia('(min-width: 52.01rem)');
    const auBureau = () => { if (grand.matches && ouvert) fermer(false); };
    bouton.addEventListener('click', clic);
    document.addEventListener('keydown', clavier);
    grand.addEventListener('change', auBureau);
    return () => {
      bouton.removeEventListener('click', clic);
      document.removeEventListener('keydown', clavier);
      grand.removeEventListener('change', auBureau);
      anim?.kill();
    };
  });
}
