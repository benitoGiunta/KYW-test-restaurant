// Module pilote « deux temps ». Une variable, l'écart du second temps (--ecart, en em), portée par
// toutes les paires du site ([data-paire] : hero, en-têtes, 404, pied, marque). Le temps plein est posé
// d'emblée ; le temps doux sort de derrière lui et se pose à sa place (verbe : poser, ease.out, sans rebond).
// Au repos, le temps doux respire 4,5 s puis se pose (pas de boucle sans fin) : --souffle (≤ 0, l'écart se resserre) suit l'horloge lente et le pointeur
// (la vitesse de défilement au toucher). Une seule horloge : gsap.ticker. Rien en mouvement réduit.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, onPage, onScroll, isTouch, prefersReducedMotion } from '../engine';

gsap.registerPlugin(ScrollTrigger);

/** Entrée de repos : t en secondes, x et y dans -0,5..0,5, retardés. Reste à zéro en mouvement réduit. */
export const idle = { t: 0, x: 0, y: 0 };
let idleOn = false;
export function startIdle() {
  if (idleOn || prefersReducedMotion()) return;
  idleOn = true;
  const touch = isTouch();
  const aim = { x: 0, y: 0 };
  if (touch) onScroll(({ velocity }) => { aim.x = gsap.utils.clamp(-0.5, 0.5, Math.abs(velocity) / 40); });
  else addEventListener('pointermove', (e) => { aim.x = e.clientX / innerWidth - 0.5; aim.y = e.clientY / innerHeight - 0.5; }, { passive: true });
  gsap.ticker.add((t) => {
    const r = gsap.ticker.deltaRatio();
    if (touch) aim.x *= Math.pow(0.92, r);
    const k = 1 - Math.pow(0.95, r);
    idle.t = t; idle.x += (aim.x - idle.x) * k; idle.y += (aim.y - idle.y) * k;
  });
}

// Souffle : de 0 (posé) à environ -0,14 em (le temps doux se rapproche du plein), jamais vers la droite
// (pas de débordement à 320 px). Vitesse non nulle presque partout : la respiration ne marque pas d'arrêt long.
const REPOS = 4.5; // secondes de respiration après l'arrivée à l'écran
const souffle = (phase: number, depuis: number) => {
  const reste = Math.max(0, 1 - (idle.t - depuis) / REPOS);
  const lent = 0.045 * (Math.sin(idle.t * 0.9 + phase) - 1) * reste;  // -0,09..0, puis 0
  const main = -0.05 * (0.5 - idle.x);                         // pointeur à gauche : la paire se resserre
  return Math.min(0, lent + main);
};

const actives = new Map<HTMLElement, number>(); // élément → instant d'arrivée à l'écran
function tick() {
  let i = 0;
  for (const [el, depuis] of actives) el.style.setProperty('--souffle', souffle(i++ * 1.3, depuis).toFixed(4));
}

export function startDeuxTemps() {
  if (prefersReducedMotion()) return;
  startIdle();
  gsap.ticker.add(tick);
  onPage(({ intro }) => {
    const paires = [...document.querySelectorAll<HTMLElement>('[data-paire]')];
    const triggers: ScrollTrigger[] = [];
    paires.forEach((p) => {
      const doux = p.querySelector<HTMLElement>('[data-temps="2"]');
      if (!doux) return;
      const mode = p.dataset.paire;
      if (mode === 'intro') {
        // Signature : le temps doux sort du temps plein et se pose (0,25 s après l'arrivée de la page).
        intro.add(gsap.to(doux, { '--ecart': 0, opacity: 1, duration: 1.1, ease: ease.out }), 0.25);
      } else if (mode === 'scroll') {
        // Pied : la paire se pose au fil du défilement, puis respire.
        gsap.to(doux, { '--ecart': 0, ease: 'none', scrollTrigger: { trigger: p, start: 'top 95%', end: 'top 45%', scrub: 0.6, invalidateOnRefresh: true } });
      }
      // Repos : seulement quand la paire est à l'écran.
      triggers.push(ScrollTrigger.create({ trigger: p, start: 'top bottom', end: 'bottom top',
        onToggle: (s) => { if (s.isActive) actives.set(p, gsap.ticker.time); else { actives.delete(p); p.style.setProperty('--souffle', '0'); } } }));
    });
    return () => { triggers.forEach((t) => t.kill()); actives.clear(); };
  });
}
