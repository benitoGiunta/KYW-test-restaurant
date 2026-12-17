// Menu mobile : <dialog> modal (focus piégé et Échap natifs), aria-expanded tenu à jour, focus rendu au bouton.
import { onPage, stopScroll, startScroll } from '../engine';

export function menu() {
  onPage(() => {
    const btn = document.querySelector<HTMLButtonElement>('[data-menu-btn]');
    const dlg = document.getElementById('menu') as HTMLDialogElement | null;
    if (!btn || !dlg) return;
    const ouvrir = () => { dlg.showModal(); btn.setAttribute('aria-expanded', 'true'); stopScroll(); };
    const fermer = () => { if (dlg.open) dlg.close(); };
    const surFermeture = () => { btn.setAttribute('aria-expanded', 'false'); startScroll(); btn.focus(); };
    const surClic = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('[data-menu-fermer]') || t.closest('a')) fermer();
    };
    btn.addEventListener('click', ouvrir);
    dlg.addEventListener('close', surFermeture);
    dlg.addEventListener('click', surClic);
    return () => {
      btn.removeEventListener('click', ouvrir);
      dlg.removeEventListener('close', surFermeture);
      dlg.removeEventListener('click', surClic);
      if (dlg.open) dlg.close();
    };
  });
}
