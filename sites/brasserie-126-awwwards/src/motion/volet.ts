// Menu mobile : un battant de porte plein écran (<dialog> modal). Le verbe reste « traverser » : le volet glisse
// d'un bord à l'autre, les liens montent ligne à ligne. Focus piégé (boucle Tab), Échap ferme, focus rendu au bouton.
import { gsap } from 'gsap';
import { onPage, ease, stopScroll, startScroll, prefersReducedMotion } from '../engine';

export function startVolet() {
  onPage(() => {
    const btn = document.querySelector<HTMLButtonElement>('.tete__menu');
    const dlg = document.getElementById('volet') as HTMLDialogElement | null;
    if (!btn || !dlg) return;
    const lignes = () => dlg.querySelectorAll<HTMLElement>('.volet__l > *');
    const focusables = () => Array.from(dlg.querySelectorAll<HTMLElement>('a[href], button'));
    let tl: gsap.core.Timeline | null = null;

    const ouvrir = () => {
      dlg.showModal();
      btn.setAttribute('aria-expanded', 'true');
      stopScroll();
      focusables()[0]?.focus();
      if (prefersReducedMotion()) return;
      tl?.kill();
      tl = gsap.timeline()
        .fromTo(dlg, { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: ease.inOut })
        .fromTo(lignes(), { yPercent: 110 }, { yPercent: 0, duration: 0.8, stagger: 0.05, ease: ease.out }, 0.25);
    };
    const fermer = (immediat = false) => {
      if (!dlg.open) return;
      const fin = () => { dlg.close(); gsap.set(dlg, { clearProps: 'clipPath' }); gsap.set(lignes(), { clearProps: 'transform' }); btn.setAttribute('aria-expanded', 'false'); startScroll(); btn.focus(); };
      tl?.kill();
      if (immediat || prefersReducedMotion()) return fin();
      tl = gsap.timeline({ onComplete: fin }).to(dlg, { clipPath: 'inset(0% 0% 0% 100%)', duration: 0.5, ease: ease.inOut });
    };
    const onBtn = () => (dlg.open ? fermer() : ouvrir());
    const onCancel = (e: Event) => { e.preventDefault(); fermer(); };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const f = focusables();
      const i = f.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('[data-fermer]')) fermer();
      else if (t.closest('a')) fermer(true); // fermer avant la navigation : le dialog modal resterait au-dessus des battants
    };
    btn.addEventListener('click', onBtn);
    dlg.addEventListener('cancel', onCancel);
    dlg.addEventListener('keydown', onKey);
    dlg.addEventListener('click', onClick);
    return () => {
      fermer(true);
      btn.removeEventListener('click', onBtn);
      dlg.removeEventListener('cancel', onCancel);
      dlg.removeEventListener('keydown', onKey);
      dlg.removeEventListener('click', onClick);
    };
  });
}
