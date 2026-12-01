// Menu mobile : <dialog> modal (focus piégé, Échap natif), aria-expanded, focus rendu au bouton.
import { onPage, stopScroll, startScroll } from '../engine';

export function startMenu() {
  onPage(() => {
    const btn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
    const dlg = document.getElementById('panneau') as HTMLDialogElement | null;
    if (!btn || !dlg) return;
    const desk = matchMedia('(min-width: 900px)');
    const open = () => { dlg.showModal(); btn.setAttribute('aria-expanded', 'true'); stopScroll(); };
    const shut = () => { if (dlg.open) dlg.close(); };
    const onClose = () => { btn.setAttribute('aria-expanded', 'false'); startScroll(); btn.focus(); };
    // Un lien referme le menu avant la navigation (le dialog resterait au-dessus du rideau).
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('[data-menu-close]') || t.closest('a')) shut();
      else if (t === dlg) shut(); // clic hors du contenu
    };
    btn.addEventListener('click', open);
    dlg.addEventListener('close', onClose);
    dlg.addEventListener('click', onClick);
    desk.addEventListener('change', shut);
    return () => {
      btn.removeEventListener('click', open); dlg.removeEventListener('close', onClose);
      dlg.removeEventListener('click', onClick); desk.removeEventListener('change', shut);
      if (dlg.open) dlg.close();
    };
  });
}
