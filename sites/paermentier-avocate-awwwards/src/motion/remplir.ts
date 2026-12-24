// Remplissage depuis le côté du pointeur (motion.md, « Button fill from the pointer's side »),
// pour les boutons d'appel et les lignes du registre. Le remplissage est le ::before de l'élément,
// découpé par clip-path: circle(var(--fr) at var(--fx) var(--fy)) : GSAP n'anime que --fr.
import { gsap } from 'gsap';
import { onPage, isTouch, prefersReducedMotion, ease } from '../engine';

export const startRemplir = () => onPage(() => {
  if (isTouch() || prefersReducedMotion()) return; // le CSS (:active, :hover réduit, :focus-visible) couvre ces cas
  const off: (() => void)[] = [];
  document.querySelectorAll<HTMLElement>('.btn, .registre a').forEach((el) => {
    const depuis = (e: PointerEvent) => { const r = el.getBoundingClientRect(); return { '--fx': `${e.clientX - r.left}px`, '--fy': `${e.clientY - r.top}px` }; };
    let ferme = true;
    const ouvrir = (at: Record<string, string>) => {
      if (ferme) gsap.set(el, { ...at, '--fr': 0 });
      ferme = false;
      el.classList.add('is-filled');
      gsap.to(el, { ...at, '--fr': 150, duration: 0.6, ease: ease.soft, overwrite: true });
    };
    const fermer = (at: Record<string, string>) => {
      el.classList.remove('is-filled');
      gsap.to(el, { ...at, '--fr': 0, duration: 0.45, ease: ease.soft, overwrite: true, onComplete: () => { ferme = true; } });
    };
    const centre = { '--fx': '50%', '--fy': '50%' };
    const entre = (e: PointerEvent) => ouvrir(depuis(e));
    const sort = (e: PointerEvent) => { if (!el.matches(':focus-visible')) fermer(depuis(e)); };
    const focus = () => { if (el.matches(':focus-visible')) ouvrir(centre); };
    const blur = () => fermer(centre);
    el.addEventListener('pointerenter', entre); el.addEventListener('pointerleave', sort);
    el.addEventListener('focus', focus); el.addEventListener('blur', blur);
    off.push(() => {
      el.removeEventListener('pointerenter', entre); el.removeEventListener('pointerleave', sort);
      el.removeEventListener('focus', focus); el.removeEventListener('blur', blur);
    });
  });
  return () => off.forEach((f) => f());
});
