// Micro-interaction des CTA : le disque vert pomme naît sous le pointeur (--x, --y) et remplit la
// pilule. Au clavier, il naît au centre (valeur par défaut). Un seul écouteur délégué par page.
import { onPage, isTouch } from '../engine';

export function initBoutons() {
  onPage(() => {
    if (isTouch()) return;
    const surEntree = (e: PointerEvent) => {
      const b = (e.target as Element).closest<HTMLElement>('.btn, .nav__cta');
      if (!b) return;
      const r = b.getBoundingClientRect();
      b.style.setProperty('--x', `${e.clientX - r.left}px`);
      b.style.setProperty('--y', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointerover', surEntree);
    return () => document.removeEventListener('pointerover', surEntree);
  });
}
