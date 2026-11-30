// Module pilote « la bouche du four » (patterns.md § 1). Une variable : la chaleur (0 à 1),
// tirée du défilement dans le hero (on enfourne en descendant), du pointeur et du temps (la braise vit).
// Elle se distribue à tout ce qui porte l'arche : l'arche du hero grandit, la photo s'enfonce,
// la lueur de braise monte ; la flamme de la porte du pied respire ; la règle des heures se remplit.
// Une seule horloge (gsap.ticker), consommateurs en pause hors écran, rien en mouvement réduit.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, prefersReducedMotion, ease } from '../engine';
import { idle, startIdle } from './idle';

// Braise : deux sinus incommensurables, comme un feu, jamais une boucle visible.
const braise = (t: number) => Math.sin(t * 2.3) * 0.5 + Math.sin(t * 5.1 + 1.3) * 0.3 + Math.sin(t * 0.7) * 0.2;

export function startFour() {
  startIdle();
  if (prefersReducedMotion()) return;
  onPage(() => {
    const ticks = new Set<() => void>();
    const run = () => ticks.forEach((f) => f());
    gsap.ticker.add(run);
    // onToggle ne part pas pour un élément déjà à l'écran au chargement : onRefresh le rattrape.
    const watch = (trigger: Element, tick: () => void, vars: ScrollTrigger.Vars = {}) => {
      const sync = (s: ScrollTrigger) => (s.isActive ? ticks.add(tick) : ticks.delete(tick));
      const st = ScrollTrigger.create({ trigger, start: 'top bottom', end: 'bottom top', ...vars, onToggle: sync, onRefresh: sync });
      sync(st);
    };

    // 1. Hero : l'arche grandit au défilement, la photo recule dans le four, la lueur monte.
    const arch = document.querySelector<HTMLElement>('[data-four]');
    if (arch) {
      const img = arch.querySelector('img');
      const heat = arch.querySelector<HTMLElement>('[data-heat]');
      let p = 0;
      const tick = () => {
        const t = idle.t;
        gsap.set(arch, { scale: 1 + p * 0.1 });
        if (img) gsap.set(img, {
          scale: 1.1 - p * 0.06,
          xPercent: idle.x * -2.4 + Math.sin(t * 0.25) * 0.25,
          yPercent: idle.y * -1.6 + p * 3 + Math.cos(t * 0.19) * 0.2,
        });
        if (heat) heat.style.opacity = String(0.42 + p * 0.4 + braise(t) * 0.18 + idle.y * 0.08);
      };
      watch(arch.closest('section') ?? arch, tick, { start: -1, end: 'bottom top', onUpdate: (s) => { p = s.progress; } });
    }

    // 2. Pied : la flamme de la porte respire (repos du site entier, une fois en bas).
    const flame = document.querySelector<HTMLElement>('.site-footer__flame');
    if (flame) watch(flame, () => gsap.set(flame, { scaleY: 1 + braise(idle.t) * 0.09 + idle.y * 0.05, scaleX: 1 - braise(idle.t + 2) * 0.03 }));

    // 3. Règle des heures : les deux services se remplissent depuis 12 h.
    document.querySelectorAll<HTMLElement>('.ruler__seg--on').forEach((seg, i) => {
      gsap.from(seg, { '--fill': 0, duration: 1.2, ease: ease.out, delay: i * 0.08,
        scrollTrigger: { trigger: seg, start: 'top 85%', once: true } });
    });

    return () => { gsap.ticker.remove(run); ticks.clear(); };
  });
}
