// Module pilote « le tour de moulin ». Une seule variable, le tour (en tours de manivelle), distribuée à tout ce qui
// porte le concept : manivelle des moulins (hero, en-têtes de page), chute de grains, graine du logo, titre moulu.
// Le tour avance seul au repos (startIdle : un tour en 12 s, les grains tombent), plus vite quand on défile
// (vélocité Lenis) ou qu'on « tourne » à la main (mouvement du pointeur). Une horloge : gsap.ticker.
// En mouvement réduit : rien ne tourne, les grains restent en tas (CSS), le titre n'est pas moulu.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { onPage, onScroll, prefersReducedMotion, isMobile } from '../engine';

gsap.registerPlugin(ScrollTrigger, SplitText);

const REPOS = 1 / 12; // tours par seconde quand personne ne fait rien
const tourne = { tour: 0, elan: 0 }; // tour cumulé, élan ajouté par le défilement et le pointeur

type Moulin = { el: HTMLElement; rot: (v: number) => void; grains: { el: HTMLElement; o: number; v: number }[]; h: number; vu: boolean };
let moulins: Moulin[] = [];
let grainLogo: HTMLElement | null = null;
let scrubTour = 0; // tours ajoutés par le défilement du hero (scrub)
let actif = false;
let repos = 0; // secondes de dérive au repos depuis l'arrivée sur la page : bornée à 4 s, puis le moulin ne tourne plus qu'à l'élan

function tick(_t: number, dt: number) {
  const s = Math.min(dt, 64) / 1000;
  tourne.elan *= Math.pow(0.04, s); // l'élan retombe en ~1 s
  repos += s;
  tourne.tour += s * (REPOS * gsap.utils.clamp(0, 1, 4 - repos) + (tourne.elan > 0.01 ? tourne.elan : 0));
  const tour = tourne.tour + scrubTour;
  if (grainLogo) grainLogo.style.rotate = `${(tour * 360 - 8).toFixed(2)}deg`;
  for (const m of moulins) {
    if (!m.vu) continue;
    m.rot(tour * 360);
    for (const g of m.grains) {
      const p = gsap.utils.wrap(0, 1, tour * 1.6 * g.v + g.o); // un écoulement constant qui revient par le haut
      g.el.style.translate = `0 ${(p * m.h).toFixed(1)}px`;
      g.el.style.opacity = (p < 0.08 ? p / 0.08 : 1 - Math.pow(p, 4)).toFixed(2);
    }
  }
}

export function startIdle() {
  if (prefersReducedMotion()) return;
  if (!actif) { gsap.ticker.add(tick); actif = true; }
}

export function startMoulin() {
  if (prefersReducedMotion()) return;
  // Le défilement donne de l'élan à la manivelle (une liste d'écoute de l'engine, pas de listener scroll).
  onScroll((st) => { tourne.elan = Math.min(1.6, tourne.elan + Math.abs(st.velocity) * 0.004); });

  onPage(() => {
    repos = 0;
    grainLogo = document.querySelector<HTMLElement>('.marque__grain');
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const m = moulins.find((x) => x.el === e.target);
      if (m) m.vu = e.isIntersecting;
    }));
    moulins = [...document.querySelectorAll<HTMLElement>('[data-moulin]')].map((el) => {
      const g = el.querySelector('.moulin__manivelle')!;
      gsap.set(g, { svgOrigin: '50 50' });
      const chute = el.querySelector<HTMLElement>('.moulin__chute');
      const m: Moulin = {
        el,
        rot: gsap.quickSetter(g, 'rotation', 'deg') as (v: number) => void,
        grains: [...el.querySelectorAll<HTMLElement>('.moulin__chute i')].map((i) => ({
          el: i, o: parseFloat(i.style.getPropertyValue('--o')) || 0, v: parseFloat(i.style.getPropertyValue('--v')) || 1,
        })),
        h: chute?.clientHeight ?? 0,
        vu: true,
      };
      io.observe(el);
      return m;
    });
    const mesure = () => moulins.forEach((m) => { m.h = m.el.querySelector<HTMLElement>('.moulin__chute')?.clientHeight ?? 0; });
    addEventListener('resize', mesure);

    // Tourner à la main : le pointeur qui passe sur la page ajoute un peu d'élan.
    const main = (e: PointerEvent) => { tourne.elan = Math.min(1.6, tourne.elan + Math.abs(e.movementX) * 0.0012); };
    addEventListener('pointermove', main, { passive: true });

    // Intro : la manivelle fait un tour complet en entrant (le premier frame reste l'affiche, rien n'est caché).
    const intro = gsap.fromTo(scrubState, { v: -1 }, { v: 0, duration: 1.6, ease: 'expo.out', onUpdate: () => { scrubTour = scrubState.v + scrubState.s; } });

    // Accueil : le défilement du hero tourne la manivelle de deux tours et moud « Terroirs » en grains.
    const hero = document.querySelector<HTMLElement>('.hero');
    const mot = hero?.querySelector<HTMLElement>('h1 span + span');
    let split: SplitText | null = null;
    if (hero && mot) {
      split = SplitText.create(mot, { type: 'chars', charsClass: 'grain-lettre', aria: 'none' });
      const r = gsap.utils.random;
      const tl = gsap.timeline({
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true },
      });
      tl.to(scrubState, { s: 2, ease: 'none', duration: 1, onUpdate: () => { scrubTour = scrubState.v + scrubState.s; } }, 0);
      tl.to(split.chars, {
        y: () => r(isMobile() ? 30 : 60, isMobile() ? 90 : 180),
        rotation: () => r(-28, 28),
        opacity: 0.12,
        ease: 'power1.in',
        duration: 0.8,
        stagger: { each: 0.025, from: 'random' },
      }, 0);
    }
    return () => {
      intro.kill();
      io.disconnect();
      removeEventListener('resize', mesure);
      removeEventListener('pointermove', main);
      split?.revert();
      scrubState.s = 0; scrubState.v = 0; scrubTour = 0;
      moulins = [];
    };
  });
}

const scrubState = { v: 0, s: 0 };
