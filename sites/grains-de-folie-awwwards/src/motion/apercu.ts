// Index des formules (accueil) : au survol d'une ligne, la vignette quitte sa case et suit le pointeur en grand
// (motion.md « Index list with cursor-following preview »). Bureau seulement ; au toucher, la vignette reste en ligne.
import { gsap } from 'gsap';
import { onPage, onScroll, isTouch, prefersReducedMotion } from '../engine';

export function startApercu() {
  onPage(() => {
    const list = document.querySelector<HTMLElement>('[data-index]');
    const box = document.querySelector<HTMLElement>('.apercu');
    if (!list || !box || isTouch()) return;
    const img = box.querySelector('img')!;
    const reduit = prefersReducedMotion();
    const x = gsap.quickTo(box, 'x', { duration: reduit ? 0.01 : 0.6, ease: 'power3.out' });
    const y = gsap.quickTo(box, 'y', { duration: reduit ? 0.01 : 0.6, ease: 'power3.out' });
    const rot = gsap.quickTo(box, 'rotate', { duration: 0.8, ease: 'power3.out' });
    let lastX = 0, px = 0, py = 0;
    const move = (e: PointerEvent) => {
      px = e.clientX; py = e.clientY;
      x(px); y(py); if (!reduit) rot(gsap.utils.clamp(-8, 8, (px - lastX) * 0.5)); lastX = px;
    };
    const show = (li: HTMLElement) => {
      const src = li.querySelector<HTMLImageElement>('.t img');
      if (src) { img.srcset = src.srcset; img.src = src.currentSrc || src.src; }
      list.querySelectorAll('.is-vu').forEach((n) => n.classList.remove('is-vu'));
      li.classList.add('is-vu');
      gsap.to(box, { autoAlpha: 1, scale: 1, duration: reduit ? 0.01 : 0.5, ease: 'expo.out' });
    };
    const hide = () => {
      list.querySelectorAll('.is-vu').forEach((n) => n.classList.remove('is-vu'));
      gsap.to(box, { autoAlpha: 0, scale: 0.85, duration: reduit ? 0.01 : 0.4, ease: 'expo.out' });
    };
    const lis = [...list.querySelectorAll<HTMLElement>(':scope > li')];
    const enter = (e: Event) => show(e.currentTarget as HTMLElement);
    lis.forEach((li) => li.addEventListener('pointerenter', enter));
    list.addEventListener('pointerleave', hide);
    addEventListener('pointermove', move, { passive: true });
    const off = onScroll(() => { if (!list.contains(document.elementFromPoint(px, py))) hide(); });
    gsap.set(box, { autoAlpha: 0, scale: 0.85 });
    return () => {
      lis.forEach((li) => li.removeEventListener('pointerenter', enter));
      list.removeEventListener('pointerleave', hide);
      removeEventListener('pointermove', move);
      off();
    };
  });
}
