// Transition de page : un pan de mortier monte (on maçonne la page suivante) puis se lève.
// Depuis une brique photo, la brique reste au-dessus du mortier et s'ouvre en photo de la fiche (Flip à la main :
// le clone vit dans #curtain, persistant entre les pages ; la cible est l'image de même `data-photo`).
import { gsap } from 'gsap';
import { ease, prefersReducedMotion, setTransition } from '../engine';

type Vol = { photo: string; src: string; pos: string; rect: DOMRect; clone?: HTMLImageElement };
let vol: Vol | null = null;

function armer(e: MouseEvent) {
  vol = null;
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || prefersReducedMotion()) return;
  const a = (e.target as Element).closest?.('a.brique--photo[data-photo]') as HTMLAnchorElement | null;
  const img = a?.querySelector('img');
  if (!a || !img || a.classList.contains('hors')) return;
  vol = { photo: a.dataset.photo!, src: img.currentSrc || img.src, pos: img.style.objectPosition, rect: a.getBoundingClientRect() };
}

const panneau = (c: HTMLElement) => c.querySelector<HTMLElement>('.curtain__panel');

export function setupTransition() {
  document.addEventListener('click', armer, true);
  document.addEventListener('astro:after-swap', () => { if (vol && !vol.clone) vol = null; });
  setTransition({
    leave: (c) => {
      const tl = gsap.timeline().set(c, { autoAlpha: 1 })
        .fromTo(panneau(c), { yPercent: 100 }, { yPercent: 0, duration: vol ? 0.6 : 0.7, ease: ease.inOut });
      if (vol) {
        const { rect } = vol;
        const img = Object.assign(document.createElement('img'), { src: vol.src, alt: '', className: 'vol' });
        Object.assign(img.style, {
          left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px`, objectPosition: vol.pos,
        });
        c.appendChild(img);
        vol.clone = img;
        tl.to(img, { y: -6, boxShadow: '0 18px 32px -14px rgb(27 26 24 / 0.55)', duration: 0.3, ease: 'power2.out' }, 0);
      }
      return tl;
    },
    enter: (c) => {
      const v = vol;
      vol = null;
      const tl = gsap.timeline();
      const clone = v?.clone;
      if (v && clone) {
        const cible = document.querySelector<HTMLImageElement>(`img[data-photo="${CSS.escape(v.photo)}"]`);
        const r = cible?.getBoundingClientRect();
        if (cible && r && r.top < innerHeight * 0.85) {
          gsap.set(cible, { visibility: 'hidden' });
          tl.to(clone, { left: r.left, top: r.top, width: r.width, height: r.height, y: 0, boxShadow: 'none', objectPosition: '50% 50%', duration: 0.95, ease: ease.inOut }, 0)
            .add(() => { gsap.set(cible, { clearProps: 'visibility' }); clone.remove(); });
        } else {
          tl.to(clone, { autoAlpha: 0, y: -24, duration: 0.5, ease: 'power2.in', onComplete: () => clone.remove() }, 0);
        }
      }
      tl.to(panneau(c), { yPercent: -100, duration: 0.85, ease: ease.inOut }, clone ? 0.12 : 0).set(c, { autoAlpha: 0 });
      return tl;
    },
  });
}
