// Menu plein écran du téléphone : aria-expanded, focus piégé, Échap ferme, focus rendu au bouton.
import { onPage, stopScroll, startScroll } from '../engine';

export function startMenu() {
  onPage(() => {
    const tete = document.querySelector<HTMLElement>('.tete');
    const btn = tete?.querySelector<HTMLButtonElement>('.tete__menu');
    const nav = document.getElementById('menu');
    if (!tete || !btn || !nav) return;
    const mq = matchMedia('(max-width: 760px)');
    let ouvert = false;
    const regler = (v: boolean, rendre = false) => {
      if (v === ouvert) return;
      ouvert = v;
      tete.classList.toggle('is-open', v);
      btn.setAttribute('aria-expanded', String(v));
      btn.textContent = v ? 'Fermer' : 'Menu';
      v ? stopScroll() : startScroll();
      if (v) nav.querySelector<HTMLElement>('a')?.focus();
      else if (rendre) btn.focus();
    };
    const clic = () => regler(!ouvert);
    const touche = (e: KeyboardEvent) => {
      if (!ouvert) return;
      if (e.key === 'Escape') { e.preventDefault(); regler(false, true); return; }
      if (e.key !== 'Tab') return;
      const f = [btn, ...nav.querySelectorAll<HTMLElement>('a')];
      const i = f.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    };
    const large = () => { if (!mq.matches) regler(false); };
    btn.addEventListener('click', clic);
    document.addEventListener('keydown', touche);
    mq.addEventListener('change', large);
    return () => {
      btn.removeEventListener('click', clic);
      document.removeEventListener('keydown', touche);
      mq.removeEventListener('change', large);
      if (ouvert) startScroll();
    };
  });
}
