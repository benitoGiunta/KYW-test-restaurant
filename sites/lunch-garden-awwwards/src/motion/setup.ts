// Mouvement global, appelé une fois par start(setupMotion) : transition du concept, repos, module pilote, menu.
import { gsap } from 'gsap';
import { ease, onPage, setTransition } from '../engine';
import { startIdle } from './idle';
import { startJournee } from './journee';

export function setupMotion() {
  // Transition : un pan de vert balaie l'écran de gauche à droite, bordé d'un trait de frite,
  // comme le curseur qui traverse la règle de la journée (≤ 1 s par sens).
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { xPercent: -101 }, { xPercent: 0, duration: 0.8, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { xPercent: 101, duration: 0.85, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
  startIdle();
  startJournee();
  onPage(menu);
}

// Menu plein écran (téléphone) : <dialog> modal, focus piégé, Échap ferme, focus rendu au bouton.
function menu() {
  const btn = document.querySelector<HTMLButtonElement>('[data-menu-ouvrir]');
  const dlg = document.getElementById('menu-plein') as HTMLDialogElement | null;
  if (!btn || !dlg) return;
  const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ouvrir = () => {
    dlg.showModal();
    btn.setAttribute('aria-expanded', 'true');
    if (!reduit) gsap.fromTo(dlg, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.7, ease: ease.inOut });
  };
  const fermer = () => { if (dlg.open) dlg.close(); };
  const surFermeture = () => {
    gsap.set(dlg, { clearProps: 'clipPath' });
    btn.setAttribute('aria-expanded', 'false');
    btn.focus();
  };
  const tab = (e: KeyboardEvent) => {
    if (e.key !== 'Tab') return;
    const f = [...dlg.querySelectorAll<HTMLElement>('a[href], button')];
    const premier = f[0], dernier = f[f.length - 1];
    if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
    else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
  };
  const clic = (e: Event) => {
    const t = e.target as HTMLElement;
    if (t.closest('[data-menu-fermer]') || t.closest('a[href]')) fermer();
  };
  btn.addEventListener('click', ouvrir);
  dlg.addEventListener('close', surFermeture);
  dlg.addEventListener('keydown', tab);
  dlg.addEventListener('click', clic);
  return () => {
    btn.removeEventListener('click', ouvrir);
    dlg.removeEventListener('close', surFermeture);
    dlg.removeEventListener('keydown', tab);
    dlg.removeEventListener('click', clic);
    if (dlg.open) dlg.close();
  };
}
