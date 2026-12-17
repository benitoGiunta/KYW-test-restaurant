// Index de la carte : au survol d'une ligne qui a une vraie photo, l'aperçu se pose près du curseur (desktop,
// pointeur fin seulement). Le lien reste un lien : rien ne dépend du survol, le toucher ignore l'aperçu.
import { gsap } from 'gsap';
import { onPage, prefersReducedMotion, ease } from '../engine';

export function setupApercu() {
  onPage(() => {
    const boite = document.querySelector<HTMLElement>('.apercu');
    if (!boite || prefersReducedMotion() || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const img = boite.querySelector('img')!;
    const liens = gsap.utils.toArray<HTMLAnchorElement>('[data-apercu]');
    const xTo = gsap.quickTo(boite, 'x', { duration: 0.5, ease: ease.soft });
    const yTo = gsap.quickTo(boite, 'y', { duration: 0.5, ease: ease.soft });
    const suit = (e: PointerEvent) => { xTo(e.clientX + 24); yTo(e.clientY - boite.offsetHeight / 2); };
    const entre = (e: PointerEvent) => {
      const a = e.currentTarget as HTMLAnchorElement;
      if (img.getAttribute('src') !== a.dataset.apercu) img.src = a.dataset.apercu!;
      gsap.set(boite, { x: e.clientX + 24, y: e.clientY - boite.offsetHeight / 2 });
      gsap.to(boite, { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: ease.out, overwrite: 'auto' });
    };
    const sort = () => gsap.to(boite, { autoAlpha: 0, clipPath: 'inset(0% 0% 100% 0%)', duration: 0.3, ease: ease.soft, overwrite: 'auto' });
    gsap.set(boite, { autoAlpha: 0, clipPath: 'inset(0% 0% 100% 0%)' });
    liens.forEach((a) => { a.addEventListener('pointerenter', entre); a.addEventListener('pointerleave', sort); a.addEventListener('pointermove', suit); });
    return () => liens.forEach((a) => { a.removeEventListener('pointerenter', entre); a.removeEventListener('pointerleave', sort); a.removeEventListener('pointermove', suit); });
  });
}
