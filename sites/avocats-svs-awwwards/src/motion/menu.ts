// Menu mobile : <dialog> modal plein écran (focus piégé et Échap natifs, focus rendu au bouton).
// Appelé par onPage à chaque page (l'en-tête est remplacé à chaque navigation).
export function initMenu() {
  const bouton = document.querySelector<HTMLButtonElement>('.menu-btn');
  const menu = document.getElementById('menu') as HTMLDialogElement | null;
  if (!bouton || !menu) return;
  const ouvrir = () => { menu.showModal(); bouton.setAttribute('aria-expanded', 'true'); };
  const fermer = () => menu.close();
  const ferme = () => { bouton.setAttribute('aria-expanded', 'false'); bouton.focus(); };
  // Un lien ferme le menu avant la navigation : un dialog modal resterait au-dessus du rideau.
  const lien = (e: Event) => { if ((e.target as HTMLElement).closest('a')) fermer(); };
  bouton.addEventListener('click', ouvrir);
  menu.querySelector('.menu__fermer')?.addEventListener('click', fermer);
  menu.addEventListener('close', ferme);
  menu.addEventListener('click', lien);
  return () => {
    bouton.removeEventListener('click', ouvrir);
    menu.removeEventListener('close', ferme);
    menu.removeEventListener('click', lien);
    if (menu.open) menu.close();
  };
}
