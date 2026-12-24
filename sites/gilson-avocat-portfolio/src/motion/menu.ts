// Menu du téléphone (<details>, fonctionne sans JS) : se ferme à Échap, au toucher hors du menu et au choix d'un lien.
import { onPage } from '../engine';

onPage(() => {
  const menu = document.querySelector<HTMLDetailsElement>('.menu-m');
  if (!menu) return;
  const fermer = () => (menu.open = false);
  const dehors = (e: Event) => {
    if (menu.open && !menu.contains(e.target as Node)) fermer();
  };
  const touche = (e: KeyboardEvent) => {
    if (e.key !== 'Escape' || !menu.open) return;
    fermer();
    menu.querySelector('summary')?.focus();
  };
  const choix = (e: Event) => {
    if ((e.target as HTMLElement).closest('a')) fermer();
  };
  document.addEventListener('pointerdown', dehors);
  document.addEventListener('keydown', touche);
  menu.addEventListener('click', choix);
  return () => {
    document.removeEventListener('pointerdown', dehors);
    document.removeEventListener('keydown', touche);
  };
});
