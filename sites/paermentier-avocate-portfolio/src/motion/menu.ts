// Menu du téléphone (<details>) : se ferme au choix d'un lien, à Échap (focus rendu au bouton) et au toucher
// hors du menu. Sans script, il reste un dépliant ordinaire.
import { onPage } from '../engine';

onPage(() => {
  const menu = document.querySelector<HTMLDetailsElement>('.menu-m');
  if (!menu) return;
  const clic = (e: Event) => {
    const cible = e.target as HTMLElement;
    if (!menu.contains(cible) || cible.closest('a')) menu.open = false;
  };
  const touche = (e: KeyboardEvent) => {
    if (e.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    menu.querySelector('summary')?.focus();
  };
  document.addEventListener('click', clic);
  document.addEventListener('keydown', touche);
  return () => {
    document.removeEventListener('click', clic);
    document.removeEventListener('keydown', touche);
  };
});
