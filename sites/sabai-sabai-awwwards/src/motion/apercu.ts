// Carte : aperçu agrandi au pointeur (recette « index avec aperçu au curseur »). Pointeur fin seulement ;
// au toucher et en mouvement réduit, les vignettes en ligne suffisent. L'assiette se pose (scale 0,92 → 1, ease.soft).
import { gsap } from 'gsap';
import { ease, onPage, isTouch, prefersReducedMotion } from '../engine';

const plusGrande = (img: HTMLImageElement) => {
  const src = img.closest('picture')?.querySelector('source')?.srcset || img.srcset;
  const c = src.split(',').map((s) => s.trim().split(/\s+/)).filter((p) => p[0]);
  c.sort((a, b) => parseInt(b[1] || '0') - parseInt(a[1] || '0'));
  return c[0]?.[0] || img.currentSrc || img.src;
};

export function apercu() {
  onPage(() => {
    const liste = document.querySelectorAll<HTMLElement>('.plat--photo');
    if (!liste.length || isTouch() || prefersReducedMotion()) return;
    const box = document.createElement('div');
    box.className = 'apercu';
    box.setAttribute('aria-hidden', 'true');
    const img = document.createElement('img');
    img.alt = '';
    box.append(img);
    document.body.append(box);
    gsap.set(box, { autoAlpha: 0, scale: 0.92, xPercent: -50, yPercent: -50 });
    const x = gsap.quickTo(box, 'x', { duration: 0.5, ease: ease.soft });
    const y = gsap.quickTo(box, 'y', { duration: 0.5, ease: ease.soft });
    const move = (e: PointerEvent) => { x(e.clientX + 150); y(e.clientY); };
    const show = (e: PointerEvent) => {
      const v = (e.currentTarget as HTMLElement).querySelector('img');
      if (!v) return;
      const s = plusGrande(v);
      if (img.getAttribute('src') !== s) img.src = s;
      gsap.set(box, { x: e.clientX + 150, y: e.clientY });
      gsap.to(box, { autoAlpha: 1, scale: 1, duration: 0.35, ease: ease.soft, overwrite: 'auto' });
    };
    const hide = () => gsap.to(box, { autoAlpha: 0, scale: 0.92, duration: 0.25, ease: ease.soft, overwrite: 'auto' });
    liste.forEach((li) => { li.addEventListener('pointerenter', show); li.addEventListener('pointerleave', hide); li.addEventListener('pointermove', move); });
    return () => {
      liste.forEach((li) => { li.removeEventListener('pointerenter', show); li.removeEventListener('pointerleave', hide); li.removeEventListener('pointermove', move); });
      box.remove();
    };
  });
}
