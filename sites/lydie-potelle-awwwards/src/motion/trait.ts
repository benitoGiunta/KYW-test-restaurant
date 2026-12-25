// Module pilote « Le trait ». Une variable, la lecture (progression du défilement, 0 à 1), est
// distribuée à tout ce qui porte le concept : le fil fixe au bord droit (--lire), et le tracé des
// deux verticales du monogramme (--t1, --t2) et de la panse (clip-path) qui se dessinent à l'entrée.
// Le pointeur décale à peine le portrait dans sa panse (--mx, --my). Repos : startIdle() retrace
// une seule fois la seconde verticale après 6 s sans interaction (1,6 s), puis tout s'arrête
// jusqu'à l'interaction suivante (WCAG 2.2.2). Rien de tout cela en mouvement réduit.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, isTouch, onPage, onScroll, prefersReducedMotion, scrollState } from '../engine';

gsap.registerPlugin(ScrollTrigger);

const REPOS = 6; // secondes sans interaction avant le retracé
let repos: gsap.core.Tween | null = null;
let retrace: gsap.core.Tween | null = null;

function startIdle() {
  repos?.kill();
  repos = gsap.delayedCall(REPOS, () => {
    if (document.hidden) return;
    const t = [...document.querySelectorAll<HTMLElement>('.trait')].find((el) => {
      const r = el.getBoundingClientRect();
      return r.bottom > 0 && r.top < innerHeight;
    });
    if (!t || gsap.isTweening(t)) return;
    retrace = gsap.fromTo(t, { '--t2': 1 }, { '--t2': 0.2, duration: 0.8, ease: ease.inOut, yoyo: true, repeat: 1 });
  });
}

function interaction() {
  if (retrace) { retrace.progress(1).kill(); retrace = null; }
  startIdle();
}

function enVue(el: Element) {
  return el.getBoundingClientRect().top < innerHeight * 0.92;
}

export function initTrait() {
  if (prefersReducedMotion()) return;
  const root = document.documentElement;

  onScroll((s) => {
    root.style.setProperty('--lire', s.progress.toFixed(4));
    interaction();
  });

  if (!isTouch()) {
    const p = { x: 0, y: 0 };
    const pose = () => { root.style.setProperty('--mx', p.x.toFixed(3)); root.style.setProperty('--my', p.y.toFixed(3)); };
    const qx = gsap.quickTo(p, 'x', { duration: 1.2, ease: ease.soft, onUpdate: pose });
    const qy = gsap.quickTo(p, 'y', { duration: 1.2, ease: ease.soft, onUpdate: pose });
    addEventListener('pointermove', (e) => {
      qx((e.clientX / innerWidth) * 2 - 1);
      qy((e.clientY / innerHeight) * 2 - 1);
      interaction();
    }, { passive: true });
  }
  addEventListener('keydown', interaction, { passive: true });
  addEventListener('pointerdown', interaction, { passive: true });

  onPage(({ intro }) => {
    root.style.setProperty('--lire', scrollState().progress.toFixed(4));

    // Les deux verticales : la première descend, la seconde monte, comme le monogramme.
    document.querySelectorAll<HTMLElement>('.trait').forEach((t) => {
      const tl = gsap.timeline({ paused: true })
        .fromTo(t, { '--t1': 0 }, { '--t1': 1, duration: 0.9, ease: ease.inOut })
        .fromTo(t, { '--t2': 0 }, { '--t2': 1, duration: 0.9, ease: ease.inOut }, 0.3);
      if (enVue(t)) intro.add(() => { tl.play(); }, 0);
      else ScrollTrigger.create({ trigger: t, start: 'top 85%', once: true, onEnter: () => { tl.play(); } });
    });

    // La panse : le portrait s'ouvre depuis un trait vertical, de gauche à droite.
    document.querySelectorAll<HTMLElement>('.panse, .figure--arc').forEach((f) => {
      const img = f.querySelector('img');
      const tl = gsap.timeline({ paused: true })
        .fromTo(f, { clipPath: 'inset(0% 99% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: ease.inOut })
        .fromTo(img, { scale: 1.12 }, { scale: 1, duration: 1.4, ease: ease.out }, 0);
      if (enVue(f)) intro.add(() => { tl.play(); }, 0.35);
      else ScrollTrigger.create({ trigger: f, start: 'top 85%', once: true, onEnter: () => { tl.play(); } });
    });

    startIdle();
    return () => { repos?.kill(); retrace?.kill(); repos = retrace = null; };
  });
}
