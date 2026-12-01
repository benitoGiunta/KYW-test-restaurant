// Menu mobile : <dialog> modal (Échap natif), focus bouclé sur le premier et le dernier focalisable, focus rendu au
// bouton « Menu ». Le volet arrive comme un service relaie l'autre : de gauche à droite, puis les lignes une à une.
import { gsap } from 'gsap';
import { onPage, prefersReducedMotion, ease, stopScroll, startScroll } from '../engine';

function initMenu() {
  const volet = document.querySelector<HTMLDialogElement>('#volet');
  const ouvrir = document.querySelector<HTMLButtonElement>('[data-menu-ouvrir]');
  if (!volet || !ouvrir || typeof volet.showModal !== 'function') return () => {};
  const fermer = volet.querySelector<HTMLButtonElement>('[data-menu-fermer]');
  const lignes = volet.querySelectorAll<HTMLElement>('.volet__lien > span');
  const open = () => {
    volet.showModal();
    stopScroll();
    ouvrir.setAttribute('aria-expanded', 'true');
    if (!prefersReducedMotion()) {
      gsap.fromTo(volet, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: ease.inOut });
      gsap.fromTo(lignes, { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: ease.out, stagger: 0.06, delay: 0.25 });
    }
  };
  const close = () => { if (volet.open) volet.close(); };
  const onClose = () => {
    ouvrir.setAttribute('aria-expanded', 'false');
    gsap.set([volet, ...lignes], { clearProps: 'clipPath,transform' });
    startScroll();
    ouvrir.focus();
  };
  const piege = (e: KeyboardEvent) => {
    if (e.key !== 'Tab') return;
    const f = [...volet.querySelectorAll<HTMLElement>('a[href], button')];
    const premier = f[0], dernier = f[f.length - 1];
    if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
    else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
  };
  // Un lien ferme le menu avant la navigation : le <dialog> modal passerait au-dessus du rideau.
  const onClic = (e: MouseEvent) => { if ((e.target as HTMLElement).closest('a') || e.target === volet) close(); };
  ouvrir.addEventListener('click', open);
  fermer?.addEventListener('click', close);
  volet.addEventListener('close', onClose);
  volet.addEventListener('click', onClic);
  volet.addEventListener('keydown', piege);
  const mq = matchMedia('(min-width: 47.5625rem)');
  const largeur = () => { if (mq.matches) close(); };
  mq.addEventListener('change', largeur);
  return () => {
    ouvrir.removeEventListener('click', open);
    fermer?.removeEventListener('click', close);
    volet.removeEventListener('close', onClose);
    volet.removeEventListener('click', onClic);
    volet.removeEventListener('keydown', piege);
    mq.removeEventListener('change', largeur);
    if (volet.open) volet.close();
  };
}

export function setupMenu() {
  onPage(() => initMenu());
}
