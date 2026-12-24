// Module pilote « napper » : une seule variable, l'angle de la Margherita (`spin`), distribuée à tout
// ce qui porte le concept (anneau du hero, Margherita en couches, 404). Le défilement l'accélère, le
// pointeur l'incline ; au repos elle tourne d'un tour en 120 s (startIdle). Les couches se posent
// en rond qui grandit (clip-path circle) : à l'entrée des sections, au hero et à la transition de page.
// Aucun code DOM au niveau module : tout passe par initMargherita() (setup) et onPage().
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, isTouch, onPage, onScroll, prefersReducedMotion, setTransition } from '../engine';

gsap.registerPlugin(ScrollTrigger);

const TOUR_S = 120; // un tour complet en 120 s au repos (DESIGN.md, état de repos)
const BASE = 360 / TOUR_S; // degrés par seconde
let spin = 0; // la variable pilote, en degrés
let boost = 0; // supplément venu du défilement, amorti
let lean = 0; // inclinaison venue du pointeur, lissée
let leanTarget = 0;
let idleOn = false;
let rest = 0; // secondes de rotation de repos écoulées (bornée sous 5 s)
const REPOS_S = 4.8;
const visible = new Set<HTMLElement>();

// Point de départ du geste : la nappe part de l'endroit cliqué (centre du lien au clavier).
let origin = { x: 0, y: 0 };
const farthest = (x: number, y: number) =>
  Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 2;

function tick(_t: number, dt: number) {
  const s = Math.min(dt, 64) / 1000;
  boost *= 0.92;
  lean += (leanTarget - lean) * 0.06;
  rest += s;
  const base = BASE * Math.min(1, Math.max(0, REPOS_S - rest)); // s'éteint en douceur
  spin = (spin + (base + boost) * s) % 360;
  visible.forEach((el) => gsap.set(el, { rotation: spin + lean * Number(el.dataset.spin || 1) }));
  // Plus rien ne bouge : on rend l'horloge ; le défilement ou le pointeur la relancent.
  if (rest >= REPOS_S && Math.abs(boost) < 0.05 && Math.abs(leanTarget - lean) < 0.05) {
    gsap.ticker.remove(tick);
    idleOn = false;
  }
}

/** La Margherita tourne quelques secondes au repos, puis seulement avec le défilement ou le pointeur. */
export function startIdle() {
  if (idleOn || prefersReducedMotion()) return;
  idleOn = true;
  gsap.ticker.add(tick);
}

function circle(r: string | number, x: string | number, y: string | number) {
  const u = (v: string | number) => (typeof v === 'number' ? `${v}px` : v);
  return `circle(${u(r)} at ${u(x)} ${u(y)})`;
}

export function initMargherita() {
  if (prefersReducedMotion()) return; // repli statique : ni rotation, ni nappe (l'engine fond le rideau)

  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest('a');
    if (!a) return;
    if (e.detail === 0) {
      const r = a.getBoundingClientRect();
      origin = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    } else origin = { x: e.clientX, y: e.clientY };
  }, true);

  // Transition de page : sauce, mozzarella, basilic nappent l'écran depuis le clic,
  // puis se retirent en anneaux concentriques vers le centre (la Margherita vue de dessus).
  setTransition({
    leave: (c) => {
      const panels = c.querySelectorAll('.curtain__panel');
      const { x, y } = origin.x || origin.y ? origin : { x: innerWidth / 2, y: innerHeight / 2 };
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(panels, { clipPath: circle(0, x, y) }, { clipPath: circle(farthest(x, y), x, y), duration: 0.7, ease: ease.inOut, stagger: 0.12 });
    },
    enter: (c) => {
      const panels = [...c.querySelectorAll('.curtain__panel')].reverse();
      const cx = innerWidth / 2, cy = innerHeight / 2;
      origin = { x: 0, y: 0 };
      return gsap.timeline()
        .fromTo(panels, { clipPath: circle(farthest(cx, cy), cx, cy) }, { clipPath: circle(0, cx, cy), duration: 0.62, ease: ease.inOut, stagger: 0.09 })
        .set(c, { autoAlpha: 0 });
    },
  });

  onScroll((s) => {
    boost = Math.min(boost + Math.abs(s.velocity || 0) * 0.9, 90);
    if (boost > 0.05) startIdle();
  });

  onPage(({ intro }) => {
    // Rotation : seuls les objets visibles reçoivent l'angle (pas d'écriture hors écran).
    const spinners = [...document.querySelectorAll<HTMLElement>('[data-spin]')];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => (en.isIntersecting ? visible.add(en.target as HTMLElement) : visible.delete(en.target as HTMLElement)));
    });
    spinners.forEach((el) => io.observe(el));
    rest = 0;
    startIdle();

    const move = (e: PointerEvent) => { leanTarget = (e.clientX / innerWidth - 0.5) * 16; startIdle(); };
    if (!isTouch()) addEventListener('pointermove', move, { passive: true });

    // Hero : la pizza se pose en rond qui grandit, en tournant d'un quart (premier frame déjà composé).
    const heroDisc = document.querySelector<HTMLElement>('.hero__disc .disc');
    if (heroDisc) {
      intro.fromTo(heroDisc, { clipPath: circle('0%', '50%', '50%'), rotation: -50 },
        { clipPath: circle('71%', '50%', '50%'), rotation: 0, duration: 1.1, ease: ease.out }, 0.1);
      const ring = document.querySelector('.hero__ring');
      if (ring) intro.fromTo(ring, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: ease.soft }, 0.6);
    }

    // Entrée de section : chaque rond photo se nappe depuis son centre.
    document.querySelectorAll<HTMLElement>('main .disc').forEach((d) => {
      if (d.closest('.hero__disc')) return;
      gsap.fromTo(d, { clipPath: circle('0%', '50%', '50%') }, {
        clipPath: circle('71%', '50%', '50%'), duration: 1.1, ease: ease.out,
        scrollTrigger: { trigger: d, start: 'top 88%', once: true },
      });
    });

    // La Margherita se compose couche par couche : sauce, puis mozzarella, puis basilic.
    document.querySelectorAll<HTMLElement>('main .margherita').forEach((m) => {
      const layers = [m, m.querySelector('.margherita__l2'), m.querySelector('.margherita__l3')].filter(Boolean);
      gsap.fromTo(layers, { clipPath: circle('0%', '50%', '50%') }, {
        clipPath: circle('71%', '50%', '50%'), duration: 0.9, ease: ease.out, stagger: 0.16,
        scrollTrigger: { trigger: m, start: 'top 85%', once: true },
      });
    });

    // CTA : la nappe part du point d'entrée du pointeur.
    const btns = [...document.querySelectorAll<HTMLElement>('.btn, .nav__cta')];
    const enter = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--x', `${e.clientX - r.left}px`);
      el.style.setProperty('--y', `${e.clientY - r.top}px`);
    };
    if (!isTouch()) btns.forEach((b) => b.addEventListener('pointerenter', enter));

    return () => {
      io.disconnect();
      visible.clear();
      removeEventListener('pointermove', move);
      btns.forEach((b) => b.removeEventListener('pointerenter', enter));
    };
  });

  startIdle();
}
