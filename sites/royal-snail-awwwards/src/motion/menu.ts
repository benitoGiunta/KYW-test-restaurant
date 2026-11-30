// Menu mobile (sous 900 px) : bouton « Menu » avec aria-expanded, panneau plein écran, focus piégé, Échap ferme,
// focus rendu au bouton. Le panneau s'ouvre en iris depuis le bouton (verbe du concept) ; instantané en mouvement réduit.
import { gsap } from 'gsap';
import { onPage, ease, prefersReducedMotion, stopScroll, startScroll } from '../engine';

export function startMenu() {
  onPage(() => {
    const bouton = document.querySelector<HTMLButtonElement>('.tete__menu');
    const panneau = document.getElementById('menu');
    if (!bouton || !panneau) return;
    const focusables = () => [...panneau.querySelectorAll<HTMLElement>('a[href], button')];
    let ouvert = false;

    const origine = () => {
      const r = bouton.getBoundingClientRect();
      return `${(r.left + r.width / 2).toFixed(0)}px ${(r.top + r.height / 2).toFixed(0)}px`;
    };
    const ouvrir = () => {
      ouvert = true;
      panneau.hidden = false;
      bouton.setAttribute('aria-expanded', 'true');
      document.documentElement.classList.add('menu-ouvert');
      stopScroll();
      if (!prefersReducedMotion()) {
        gsap.fromTo(panneau, { clipPath: `circle(0% at ${origine()})` }, { clipPath: `circle(150% at ${origine()})`, duration: 0.8, ease: ease.inOut });
        gsap.fromTo(panneau.querySelectorAll('.menu__lien'), { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.06, ease: ease.out, delay: 0.2 });
      }
      focusables()[0]?.focus();
    };
    const fermer = (rendre = true) => {
      if (!ouvert) return;
      ouvert = false;
      bouton.setAttribute('aria-expanded', 'false');
      document.documentElement.classList.remove('menu-ouvert');
      startScroll();
      const fin = () => { panneau.hidden = true; gsap.set(panneau, { clearProps: 'clipPath' }); };
      if (prefersReducedMotion() || !rendre) fin();
      else gsap.to(panneau, { clipPath: `circle(0% at ${origine()})`, duration: 0.6, ease: ease.inOut, onComplete: fin });
      if (rendre) bouton.focus();
    };
    const clavier = (e: KeyboardEvent) => {
      if (!ouvert) return;
      if (e.key === 'Escape') { e.preventDefault(); fermer(); return; }
      if (e.key !== 'Tab') return;
      const f = focusables();
      const premier = f[0], dernier = f[f.length - 1];
      if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
      else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
    };
    const basculer = () => (ouvert ? fermer() : ouvrir());
    // Lien interne : le panneau reste sous le rideau jusqu'au changement de page (l'en-tête est remplacé).
    // Lien d'appel ou externe : on referme, la page reste là.
    const lien = (e: Event) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a');
      if (a && (a.protocol === 'tel:' || a.origin !== location.origin)) fermer();
    };
    const fermerBouton = panneau.querySelector<HTMLButtonElement>('.menu__fermer');
    const surFermer = () => fermer();
    bouton.addEventListener('click', basculer);
    fermerBouton?.addEventListener('click', surFermer);
    panneau.addEventListener('click', lien);
    document.addEventListener('keydown', clavier);
    const mq = matchMedia('(min-width: 900px)');
    const large = () => { if (mq.matches) fermer(false); };
    mq.addEventListener('change', large);
    return () => {
      bouton.removeEventListener('click', basculer);
      fermerBouton?.removeEventListener('click', surFermer);
      panneau.removeEventListener('click', lien);
      document.removeEventListener('keydown', clavier);
      mq.removeEventListener('change', large);
      document.documentElement.classList.remove('menu-ouvert');
    };
  });
}
