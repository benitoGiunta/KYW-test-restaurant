// Module pilote : le liseré rose de la veste. Une variable (la position de lecture : scroll + 62 % de
// la fenêtre) tend le fil dans la gouttière, allume les étapes qu'il atteint et fait courir ses points
// de couture au repos. Le pointeur (ou la vitesse au toucher) tire légèrement la pointe.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, onScroll, ease, prefersReducedMotion } from '../engine';
import { idle } from './idle';

const READ = 0.62; // la pointe suit la ligne de lecture (62 % de la hauteur de fenêtre)
const s = { y: 0, k: 0, h: 1, max: 1 };
let root: HTMLElement | null = null;
let fil: HTMLElement | null = null;
let pointe: HTMLElement | null = null;
let still = false;

function apply(drift = 0) {
  if (!fil || !pointe || !root) return;
  // 404 : le fil s'arrête à une hauteur fixe ; mouvement réduit : le fil est entièrement cousu.
  const reach = s.max < 1 ? innerHeight * s.max : still ? s.h : s.y + innerHeight * READ;
  const L = gsap.utils.clamp(0, s.h, (reach + drift) * s.k);
  fil.style.clipPath = `inset(0 0 ${Math.max(0, s.h - L)}px 0)`;
  gsap.set(pointe, { y: L });
}

// Repos : les points de couture courent vers le bas à vitesse constante, la pointe suit le pointeur.
const tick = () => {
  root?.style.setProperty('--flow', `${(Math.min(idle.t, 5) * 14) % 16}px`);
  apply(idle.y * 28);
};

export function startLisere() {
  onScroll(({ y }) => { s.y = y; apply(idle.y * 28); });
  onPage(({ intro }) => {
    root = document.querySelector<HTMLElement>('[data-lisere]');
    fil = root?.querySelector<HTMLElement>('.lisere__fil') ?? null;
    pointe = root?.querySelector<HTMLElement>('.lisere__pointe') ?? null;
    const main = document.getElementById('main');
    if (!root || !fil || !pointe || !main) return;
    const cap = document.querySelector<HTMLElement>('[data-lisere-max]')?.dataset.lisereMax;
    s.max = cap ? +cap : 1;
    s.y = scrollY;
    const ro = new ResizeObserver(() => { s.h = main.offsetHeight || 1; apply(); });
    ro.observe(main);
    s.h = main.offsetHeight || 1;

    // Les étapes du devis s'allument quand la pointe les atteint (réversible, comme le fil).
    document.querySelectorAll<HTMLElement>('[data-etape]').forEach((el) => {
      ScrollTrigger.create({ trigger: el, start: `top ${READ * 100}%`, endTrigger: main, end: 'bottom top', toggleClass: 'is-on' });
    });

    still = prefersReducedMotion();
    if (still) { s.k = 1; apply(); return () => ro.disconnect(); }

    // Intro : le fil se tend du col jusqu'à la ligne de lecture, avec le titre.
    s.k = 0; apply();
    intro.to(s, { k: 1, duration: 1.6, ease: ease.inOut, onUpdate: () => apply(idle.y * 28) }, 0);
    const st = ScrollTrigger.create({
      trigger: main, start: 'top bottom', end: 'bottom top',
      onToggle: (t) => (t.isActive ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)),
    });
    if (st.isActive) gsap.ticker.add(tick);
    return () => { ro.disconnect(); gsap.ticker.remove(tick); root = fil = pointe = null; };
  });
}
