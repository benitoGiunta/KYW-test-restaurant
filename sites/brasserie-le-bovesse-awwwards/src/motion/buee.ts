// Pilote « La buée » (patterns.md § 1) : une seule variable, l'essuyage, distribuée à chaque vitre embuée ([data-verre]).
// Sources : le pointeur (la plage essuyée le suit, vite à l'aller, lente au retour), le défilement (la vitre s'éclaircit
// en montant dans l'écran, plus vite si l'on défile vite), le repos (la plage dérive lentement, comme la buée qui revient).
// Écrit --wx, --wy, --wr, --ouv sur les seules vitres visibles, une horloge (gsap.ticker). Mouvement réduit : rien ne
// démarre, la plage essuyée placée à la main dans le CSS reste telle quelle.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, ease, isTouch, prefersReducedMotion } from '../engine';
import { idle, startIdle } from './idle';

type Vitre = {
  el: HTMLElement; bx: number; by: number; br: number; seed: number; age?: number;
  x: number; y: number; r: number; ouv: number; dessus: boolean;
};

const visibles = new Set<Vitre>();
let toutes: Vitre[] = [];
let actif = false;
let touch = false;

const lirePct = (el: HTMLElement, nom: string, def: number) => {
  const v = parseFloat(getComputedStyle(el).getPropertyValue(nom));
  return Number.isFinite(v) ? v : def;
};

function tick() {
  const r = gsap.ticker.deltaRatio();
  const t = idle.t;
  const h = innerHeight;
  for (const v of visibles) {
    const b = v.el.getBoundingClientRect();
    // Défilement : 0 quand la vitre entre par le bas, 1 quand elle sort par le haut.
    const p = gsap.utils.clamp(0, 1, (h - b.top) / (h + b.height));
    const ecl = 0.86 + 0.26 * p + idle.vitesse * 0.18;
    // Repos : dérive brève (moins de 5 s), puis la buée se fige jusqu'au prochain geste ou défilement.
    v.age = (v.age ?? 0) + r / 60;
    const a = Math.max(0, 1 - v.age / 4.5);
    let tx = v.bx + Math.sin(t * 0.55 + v.seed) * 4 * a;
    let ty = v.by + Math.cos(t * 0.41 + v.seed) * 3 * a + (touch ? idle.y * 24 : 0);
    let tr = v.br * ecl + Math.sin(t * 0.8 + v.seed) * 1.5 * a;
    v.dessus = !touch && idle.px >= b.left && idle.px <= b.right && idle.py >= b.top && idle.py <= b.bottom;
    if (v.dessus) {
      tx = ((idle.px - b.left) / b.width) * 100;
      ty = ((idle.py - b.top) / b.height) * 100;
      tr = v.br * 0.85; // plage plus petite au geste : les clients des photos restent surtout sous la buée
    }
    // S'éclaircir : rapide au geste (~0,35 s), lent au retour (~1,2 s).
    const k = 1 - Math.pow(v.dessus ? 0.84 : 0.955, r);
    v.x += (tx - v.x) * k; v.y += (ty - v.y) * k; v.r += (tr - v.r) * k;
    const s = v.el.style;
    s.setProperty('--wx', v.x.toFixed(2) + '%');
    s.setProperty('--wy', v.y.toFixed(2) + '%');
    s.setProperty('--wr', v.r.toFixed(2) + '%');
    s.setProperty('--ouv', v.ouv.toFixed(3));
  }
}

function majHorloge() {
  const doit = visibles.size > 0;
  if (doit && !actif) gsap.ticker.add(tick);
  if (!doit && actif) gsap.ticker.remove(tick);
  actif = doit;
}

export function startBuee() {
  if (prefersReducedMotion()) return;
  touch = isTouch();
  startIdle();
  onPage(({ intro }) => {
    const els = [...document.querySelectorAll<HTMLElement>('[data-verre]')];
    if (!els.length) return;
    toutes = els.map((el, i) => {
      const bx = lirePct(el, '--wx', 62), by = lirePct(el, '--wy', 30), br = lirePct(el, '--wr', 38);
      return { el, bx, by, br, seed: i * 1.7, x: bx, y: by, r: br, ouv: 0.15, dessus: false };
    });
    const io = new IntersectionObserver((entrees) => {
      for (const e of entrees) {
        const v = toutes.find((x) => x.el === e.target);
        if (!v) continue;
        if (e.isIntersecting) visibles.add(v); else visibles.delete(v);
      }
      majHorloge();
    });
    const sts: ScrollTrigger[] = [];
    toutes.forEach((v) => {
      io.observe(v.el);
      // L'essuyage d'entrée : la vitre du hero s'éclaircit avec l'intro, les autres en entrant à l'écran.
      if (v.el.closest('[data-intro-verre]')) {
        intro.to(v, { ouv: 1, duration: 1.5, ease: ease.out }, 0.15);
      } else {
        sts.push(ScrollTrigger.create({
          trigger: v.el, start: 'top 82%', once: true,
          onEnter: () => gsap.to(v, { ouv: 1, duration: 1.4, ease: ease.out }),
        }));
      }
    });
    return () => {
      io.disconnect();
      sts.forEach((s) => s.kill());
      gsap.killTweensOf(toutes);
      visibles.clear(); toutes = [];
      majHorloge();
    };
  });
}
