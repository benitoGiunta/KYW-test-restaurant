// Module pilote « Le bord » (patterns.md § 1). Une variable : la progression de la page (0 à 1).
// Elle fait tourner le rang de pointillés du marli de chaque assiette marquée [data-bord] ; le pointeur
// le penche (influence avant tout défilement), l'horloge de repos (idle.ts) le fait couler, le survol
// de l'assiette l'accélère. Le liseré bordeaux se trace à l'entrée : avec l'intro de page ou au scroll.
// Une seule horloge (gsap.ticker), pause hors écran, rien en mouvement réduit.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, onScroll, ease, prefersReducedMotion } from '../engine';
import { idle, startIdle } from './idle';

type Ring = { dots: SVGCircleElement; on: boolean; hot: boolean; age: number; v: number; off: number; dir: number };
let rings: Ring[] = [];
let p = 0;
// Une page courte (404, réservation) peut épingler son état : data-state sur un élément.
const pinned = () => { const v = document.querySelector<HTMLElement>('[data-state]')?.dataset.state; return v ? +v : null; };

const SPEED = 0.9; // unités de pathLength (sur 100) par seconde, au repos
const REPOS = 4.5; // secondes de dérive à l’écran, puis le marli se pose (pas de boucle sans fin)

function tick(_t: number, dt: number) {
  const s = Math.min(dt, 64) / 1000;
  for (const r of rings) {
    if (!r.on) continue;
    r.age += s;
    r.v += ((r.hot ? 5 : r.age < REPOS ? 1 : 0) - r.v) * Math.min(1, s * 4); // le survol accélère le bord, puis il revient au calme
    r.off += r.v * SPEED * s * r.dir;
    r.dots.style.strokeDashoffset = (r.off - p * 30 * r.dir + idle.x * 3).toFixed(3);
  }
}

export function startBord() {
  if (prefersReducedMotion()) return; // repli statique : bordure CSS et pointillés immobiles
  startIdle();
  onScroll(({ progress }) => { p = pinned() ?? progress; });
  gsap.ticker.add(tick);

  onPage(({ intro }) => {
    p = pinned() ?? 0;
    const offs: (() => void)[] = [];

    // 1. Le liseré se trace (signature) : 100 → 0 sur un cercle de pathLength 100.
    document.querySelectorAll<HTMLElement>('.rond').forEach((host) => {
      const lisere = host.querySelector<SVGCircleElement>('.rond__lisere');
      if (!lisere) return;
      gsap.set(lisere, { strokeDashoffset: 100 });
      const tw = gsap.to(lisere, { strokeDashoffset: 0, duration: 1.6, ease: ease.out, paused: true });
      if (host.dataset.trace === 'intro') intro.add(() => tw.play(), 0.3);
      else ScrollTrigger.create({ trigger: host, start: 'top 85%', once: true, onEnter: () => tw.play() });
    });

    // 2. Le marli tourne (repos + défilement + pointeur), seulement à l'écran.
    rings = [...document.querySelectorAll<HTMLElement>('[data-bord]')].flatMap((host, i) => {
      const dots = host.querySelector<SVGCircleElement>('.rond__pointille');
      if (!dots) return [];
      const r: Ring = { dots, on: ScrollTrigger.isInViewport(host), hot: false, age: 0, v: 1, off: 0, dir: i % 2 ? -1 : 1 };
      ScrollTrigger.create({ trigger: host, start: 'top bottom', end: 'bottom top', onToggle: (st) => { r.on = st.isActive; } });
      const enterH = () => { r.hot = true; };
      const leaveH = () => { r.hot = false; };
      const zone = host.closest<HTMLElement>('a') ?? host;
      zone.addEventListener('pointerenter', enterH);
      zone.addEventListener('pointerleave', leaveH);
      zone.addEventListener('focusin', enterH);
      zone.addEventListener('focusout', leaveH);
      offs.push(() => { zone.removeEventListener('pointerenter', enterH); zone.removeEventListener('pointerleave', leaveH); zone.removeEventListener('focusin', enterH); zone.removeEventListener('focusout', leaveH); });
      return [r];
    });

    return () => { rings = []; offs.splice(0).forEach((f) => f()); };
  });
}
