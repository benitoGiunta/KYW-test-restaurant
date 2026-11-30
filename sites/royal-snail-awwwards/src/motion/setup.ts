// Mouvement global : rideau en iris (depuis le point de clic), pilote du hublot (iris, regard, repos), hovers des CTA,
// menu mobile. Appelé une fois par start() (engine/astro.ts).
import { gsap } from 'gsap';
import { setTransition, ease, onPage } from '../engine';
import { startHublot } from './hublot';
import { startMenu } from './menu';

// Dernier point de clic, en % de la fenêtre : le rideau s'ouvre de là (patterns.md § 8, clip-path depuis le clic).
const clic = { x: 50, y: 50 };

export function setupMotion() {
  addEventListener('pointerdown', (e) => { clic.x = (e.clientX / innerWidth) * 100; clic.y = (e.clientY / innerHeight) * 100; }, { passive: true });
  addEventListener('keydown', (e) => { if (e.key === 'Enter') { clic.x = 50; clic.y = 50; } });

  // Le rideau est un iris bleu piscine : il se ferme sur la page depuis le point de clic, puis s'ouvre sur la suivante
  // depuis le centre (on regarde la nouvelle page par le hublot). 0,8 s par sens.
  setTransition({
    leave: (c) => {
      const p = c.querySelector<HTMLElement>('.curtain__panel')!;
      const o = `${clic.x.toFixed(1)}% ${clic.y.toFixed(1)}%`;
      return gsap.timeline().set(c, { autoAlpha: 1 }).fromTo(p, { clipPath: `circle(0% at ${o})` }, { clipPath: `circle(150% at ${o})`, duration: 0.8, ease: ease.inOut }, 0);
    },
    enter: (c) => {
      const p = c.querySelector<HTMLElement>('.curtain__panel')!;
      const v = { r: 0 };
      return gsap.timeline()
        .to(v, { r: 80, duration: 0.8, ease: ease.inOut, onUpdate: () => {
          const m = `radial-gradient(circle at 50% 50%, transparent ${v.r}%, #000 ${v.r + 0.5}%)`;
          p.style.setProperty('mask-image', m); p.style.setProperty('-webkit-mask-image', m);
        } }, 0)
        .set(c, { autoAlpha: 0 })
        .add(() => { p.style.removeProperty('mask-image'); p.style.removeProperty('-webkit-mask-image'); gsap.set(p, { clipPath: 'circle(0% at 50% 50%)' }); });
    },
  });

  startHublot();
  startMenu();

  // CTA : l'iris de couleur s'ouvre depuis le point d'entrée du pointeur (CSS lit --ix, --iy).
  onPage(() => {
    const entree = (e: PointerEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLElement>('.cta');
      if (!a || e.pointerType !== 'mouse') return;
      const r = a.getBoundingClientRect();
      a.style.setProperty('--ix', `${(((e.clientX - r.left) / r.width) * 100).toFixed(0)}%`);
      a.style.setProperty('--iy', `${(((e.clientY - r.top) / r.height) * 100).toFixed(0)}%`);
    };
    document.addEventListener('pointerover', entree);
    return () => document.removeEventListener('pointerover', entree);
  });
}
