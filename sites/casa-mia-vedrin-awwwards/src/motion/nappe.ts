// Pilote du concept « la nappe » : une seule variable, --nappe (0 = table nue, 1 = nappe dressée), distribuée à tout
// ce qui porte des carreaux. Les sections nappe se déroulent du haut vers le bas, les bandes de gauche à droite, le
// carré du hero depuis son coin. Visible au chargement : la nappe se pose avec l'intro ; plus bas : elle suit le
// défilement (scrub). Repos : les carreaux glissent de 16 px puis s'arrêtent (4,8 s), le pointeur les tire de quelques pixels.
// Mouvement réduit : rien ne tourne, --nappe vaut 1 par défaut en CSS (tout est dressé).
import { gsap } from 'gsap';
import { onPage, prefersReducedMotion, ease } from '../engine';
import { idle } from './idle';

type Derive = { el: HTMLElement; vu: boolean; vitesse: number; tire: number };
const NAPPES = '.nappe, .bande, .pied__nappe, .hero__media, .panneau__nappe';
let derives: Derive[] = [];

export function startNappe() {
  if (prefersReducedMotion()) return;
  gsap.ticker.add(() => {
    for (const d of derives) {
      if (!d.vu) continue;
      // Dérive de repos bornée : 16 px en 4,8 s puis arrêt (le pointeur continue de tirer les carreaux).
      const u = 1 - Math.min(idle.t / 4.8, 1);
      const x = (1 - u * u) * 16 * d.vitesse + idle.x * d.tire;
      const y = idle.y * d.tire * 0.5;
      d.el.style.setProperty('--dx', `${x.toFixed(2)}px`);
      d.el.style.setProperty('--dy', `${y.toFixed(2)}px`);
    }
  });
  onPage(({ intro }) => {
    const els = gsap.utils.toArray<HTMLElement>(NAPPES).filter((el) => !el.closest('dialog'));
    els.forEach((el, i) => {
      const top = el.getBoundingClientRect().top;
      if (top < innerHeight * 0.9) {
        // Déjà à l'écran : la nappe se pose avec l'intro (dresser : ease.out, 0,9 s).
        intro.fromTo(el, { '--nappe': 0 }, { '--nappe': 1, duration: 0.9, ease: ease.out }, 0.15 + i * 0.08);
      } else {
        gsap.fromTo(el, { '--nappe': 0 }, {
          '--nappe': 1, ease: 'none',
          scrollTrigger: { trigger: el, start: 'clamp(top 95%)', end: 'clamp(top 45%)', scrub: 0.6, invalidateOnRefresh: true },
        });
      }
    });
    // Repos : seuls le carré du hero, les bandes et le pied dérivent (les grandes nappes portent du texte).
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) { const d = derives.find((x) => x.el === e.target); if (d) d.vu = e.isIntersecting; }
    });
    derives = gsap.utils.toArray<HTMLElement>('.hero__media, .bande, .pied__nappe').map((el) => {
      io.observe(el);
      return { el, vu: false, vitesse: el.classList.contains('hero__media') ? -1 : 1, tire: 8 };
    });
    return () => { io.disconnect(); derives = []; };
  });
}
