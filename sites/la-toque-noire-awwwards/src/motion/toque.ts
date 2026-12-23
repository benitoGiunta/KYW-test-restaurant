// Module pilote « Sous la toque ». Une variable, `lever` (0 à 1) : la part du hero déjà défilée,
// c'est-à-dire de combien la toque s'est levée pour saluer. Elle est distribuée à tout ce qui porte
// le concept : la toque du hero (monte et s'incline), le liseré tricolore (s'écoule), et le pointeur
// ajoute son influence (la toque se tourne vers lui, le liseré le suit). Repos : à l'arrivée le liseré s'écoule et la toque
// oscille d'un degré, puis tout se fige après 4,5 s ; gsap.ticker, en pause hors écran,
// à zéro en mouvement réduit (rien ne démarre). Le dessin au trait de chaque toque joue avec l'intro.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, isTouch, onPage, onScroll, prefersReducedMotion, scrollState } from '../engine';

gsap.registerPlugin(ScrollTrigger);

/** Entrée de repos : t en secondes, x et y du pointeur entre -0,5 et 0,5, amortis. */
export const idle = { t: 0, x: 0, y: 0 };
let idleStarted = false;

export function startIdle() {
  if (idleStarted || prefersReducedMotion()) return;
  idleStarted = true;
  const touch = isTouch();
  const aim = { x: 0, y: 0 };
  if (touch) onScroll(({ velocity }) => { aim.x = gsap.utils.clamp(-0.5, 0.5, (velocity || 0) / 40); });
  else addEventListener('pointermove', (e) => { aim.x = e.clientX / innerWidth - 0.5; aim.y = e.clientY / innerHeight - 0.5; }, { passive: true });
  gsap.ticker.add((t) => {
    const r = gsap.ticker.deltaRatio();
    if (touch) aim.x *= Math.pow(0.9, r);
    const k = 1 - Math.pow(0.95, r);
    idle.t = t; idle.x += (aim.x - idle.x) * k; idle.y += (aim.y - idle.y) * k;
  });
}

// État dérivé de la seule variable `lever` (plus le repos et le pointeur, en petits termes).
const map = (lever: number) => ({ y: -lever * 22, rot: -lever * 9 });
const FLUX = 26; // px par seconde : écoulement du liseré à l'arrivée
const REPOS = 4500; // ms : le mouvement de repos s'éteint ensuite (pas de boucle sans fin)

export function startToque() {
  if (prefersReducedMotion()) return; // repli statique : toque droite, liseré fixe
  startIdle();

  onPage(({ intro }) => {
    // Dessin au trait de chaque toque de la page (hero, histoire, 404), joué avec l'intro.
    document.querySelectorAll<SVGSVGElement>('svg.toque').forEach((svg, i) => {
      const traits = svg.querySelectorAll('.toque__trait path');
      const bandes = svg.querySelectorAll('.toque__lisere rect');
      intro.fromTo(traits, { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 1.3, stagger: 0.06, ease: ease.out }, 0.1 + i * 0.1);
      intro.fromTo(bandes, { scaleX: 0 }, { scaleX: 1, transformOrigin: '0% 50%', duration: 0.6, stagger: 0.08, ease: ease.out }, 0.7 + i * 0.1);
    });

    const hero = document.querySelector<HTMLElement>('.hero');
    const porte = document.querySelector<HTMLElement>('[data-toque]');
    const lisere = document.querySelector<HTMLElement>('.lisere--hero');
    if (!hero || !porte) return;

    const setY = gsap.quickSetter(porte, 'y', 'px') as (v: number) => void;
    const setRot = gsap.quickSetter(porte, 'rotation', 'deg') as (v: number) => void;
    let flux = 0;
    let age = 0;
    const tick = (_t: number, dt: number) => {
      const lever = gsap.utils.clamp(0, 1, scrollState().y / Math.max(1, hero.offsetHeight));
      const s = map(lever);
      age += dt;
      const repos = Math.max(0, 1 - age / REPOS);
      setY(s.y * (porte.offsetHeight / 100) + idle.y * 6);
      setRot(s.rot + idle.x * 7 + Math.sin((age / 1000) * 1.4) * 1.2 * repos);
      if (lisere) {
        flux = (flux + (FLUX * dt * repos) / 1000) % Math.max(1, lisere.offsetWidth);
        lisere.style.setProperty('--flux', `${(flux + idle.x * 60).toFixed(1)}px`);
      }
    };
    const st = ScrollTrigger.create({
      trigger: hero, start: 'top bottom', end: 'bottom top',
      onToggle: (self) => (self.isActive ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)),
    });
    if (st.isActive) gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); st.kill(); };
  });
}
