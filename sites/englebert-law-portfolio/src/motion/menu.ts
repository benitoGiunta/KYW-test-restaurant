// Menu mobile (<details>) : Échap et clic à l'extérieur le referment ; le focus revient sur « Menu ».
import { onPage } from '../engine';

export function initMenu() {
  onPage(() => {
    const menu = document.querySelector<HTMLDetailsElement>('.header__menu');
    if (!menu) return;
    const clic = (e: Event) => { if (menu.open && !menu.contains(e.target as Node)) menu.open = false; };
    const touche = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || !menu.open) return;
      menu.open = false;
      menu.querySelector('summary')?.focus();
    };
    const lien = (e: Event) => { if ((e.target as HTMLElement).closest('a')) menu.open = false; };
    document.addEventListener('click', clic);
    document.addEventListener('keydown', touche);
    menu.addEventListener('click', lien);
    return () => {
      document.removeEventListener('click', clic);
      document.removeEventListener('keydown', touche);
      menu.removeEventListener('click', lien);
    };
  });
}
