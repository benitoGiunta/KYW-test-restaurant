// Menu mobile : <dialog> modal plein écran, ouvert par le bouton « Menu » (aria-expanded).
// Le bleu descend jusqu'au trait, le blanc monte jusqu'à lui (clip-path, 0,5 s) ; Échap ferme ;
// Tab boucle entre le premier et le dernier élément ; le focus revient au bouton ; un lien ferme le menu
// avant la navigation (sinon la couche supérieure resterait au-dessus du rideau).
import { gsap } from 'gsap';
import { ease, onPage, prefersReducedMotion } from '../engine';

export function initMenu() {
  onPage(() => {
    const bouton = document.querySelector<HTMLButtonElement>('[data-menu-ouvrir]');
    const d = document.querySelector<HTMLDialogElement>('#menu');
    if (!bouton || !d) return;
    const fermer = d.querySelector<HTMLButtonElement>('[data-menu-fermer]')!;
    const moitiés = d.querySelectorAll<HTMLElement>('.menu__haut, .menu__bas');

    const ouvrir = () => {
      d.showModal();
      bouton.setAttribute('aria-expanded', 'true');
      if (!prefersReducedMotion()) {
        gsap.fromTo(moitiés[0], { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: ease.out, clearProps: 'clipPath' });
        gsap.fromTo(moitiés[1], { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: ease.out, clearProps: 'clipPath' });
      }
    };
    const surFermeture = () => { bouton.setAttribute('aria-expanded', 'false'); bouton.focus(); };
    const piege = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const f = [...d.querySelectorAll<HTMLElement>('a[href], button')];
      const premier = f[0], dernier = f[f.length - 1];
      if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
      else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
    };
    const surLien = (e: Event) => { if ((e.target as Element).closest('a')) d.close(); };
    const auBureau = matchMedia('(min-width: 60rem)');
    const surLargeur = () => { if (auBureau.matches && d.open) d.close(); };

    bouton.addEventListener('click', ouvrir);
    fermer.addEventListener('click', () => d.close());
    d.addEventListener('close', surFermeture);
    d.addEventListener('keydown', piege);
    d.addEventListener('click', surLien);
    auBureau.addEventListener('change', surLargeur);
    return () => {
      bouton.removeEventListener('click', ouvrir);
      d.removeEventListener('close', surFermeture);
      d.removeEventListener('keydown', piege);
      d.removeEventListener('click', surLien);
      auBureau.removeEventListener('change', surLargeur);
      if (d.open) d.close();
    };
  });
}
