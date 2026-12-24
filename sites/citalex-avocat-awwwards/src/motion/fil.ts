// Module pilote du concept « le fil de la Meuse » (verbe : suivre).
// Une variable par fil, p (0 à 1), distribuée à tout ce qui porte le concept :
//   tracé de la ligne (stroke-dashoffset), point qui suit la tête du tracé, courant qui ne coule qu'une fois la
//   ligne tracée, grand « CITALEX » du pied qui dérive dans le sens du fleuve.
// Une seule horloge (gsap.ticker) ; le courant est l'état de repos (startIdle), en pause hors écran, absent en
// mouvement réduit ; le pointeur accélère un peu le courant (influence lente, lissée).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, isTouch, onPage, prefersReducedMotion } from '../engine';

gsap.registerPlugin(ScrollTrigger);

type Fil = {
  root: HTMLElement; trace: SVGPathElement; courant: SVGPathElement; point: HTMLElement;
  total: number; p: number; visible: boolean; offset: number; duree: number;
};

const fils = new Set<Fil>();
const BASE = 0.012; // vitesse du courant au repos, en longueur de tracé par seconde (~17 px/s à 1440)
const DUREE = 4.5; // secondes de courant à chaque passage à l’écran, puis repos (WCAG 2.2.2 : moins de 5 s)
let boost = 0; // influence du pointeur, lissée
let cible = 0;

function paint(f: Fil) {
  const o = 1.05 * (1 - f.p);
  f.trace.style.strokeDashoffset = String(o);
  const tete = Math.max(0, 1 - o);
  const pt = f.trace.getPointAtLength(tete * f.total);
  const box = (f.trace.ownerSVGElement as SVGSVGElement).viewBox.baseVal;
  f.point.style.left = `${(pt.x / box.width) * 100}%`;
  f.point.style.top = `${(pt.y / box.height) * 100}%`;
  f.root.classList.toggle('is-trace', f.p >= 0.995);
  f.root.classList.toggle('is-en-cours', f.p > 0.001 && f.p < 0.995);
}

function tick(_t: number, dt: number) {
  boost += (cible - boost) * 0.04;
  cible *= 0.94;
  const v = (BASE * (1 + boost) * dt) / 1000;
  fils.forEach((f) => {
    if (!f.visible || f.p < 0.995 || f.duree >= DUREE) return;
    f.duree += dt / 1000;
    f.offset = (f.offset - v) % 1;
    f.courant.style.strokeDashoffset = String(f.offset);
  });
}

let idle = false;
/** Entrée de repos : le courant coule quelques secondes quand un fil tracé arrive à l'écran. Appelée une fois. */
export function startIdle() {
  if (idle || prefersReducedMotion()) return;
  idle = true;
  gsap.ticker.add(tick);
  if (!isTouch()) {
    let lastX = -1;
    addEventListener('pointermove', (e) => {
      if (lastX >= 0) cible = Math.min(3, cible + Math.abs(e.clientX - lastX) / 120);
      lastX = e.clientX;
    }, { passive: true });
  }
}

export function setupFil() {
  startIdle();
  onPage(({ intro }) => {
    if (prefersReducedMotion()) return;
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      fils.forEach((f) => { if (f.root !== en.target) return;
        f.visible = en.isIntersecting;
        if (!en.isIntersecting) f.duree = 0;
      });
    }));
    const tweens: gsap.core.Animation[] = [];
    document.querySelectorAll<HTMLElement>('.fil').forEach((root) => {
      const trace = root.querySelector<SVGPathElement>('.fil__trace');
      const courant = root.querySelector<SVGPathElement>('.fil__courant');
      const point = root.querySelector<HTMLElement>('.fil__point');
      if (!trace || !courant || !point) return;
      const f: Fil = { root, trace, courant, point, total: trace.getTotalLength(), p: 0, visible: false, offset: 0, duree: 0 };
      fils.add(f);
      io.observe(root);
      paint(f);
      // Fil d'ouverture dans le premier écran : tracé avec l'intro ; sous la flottaison (téléphone) : au défilement.
      if (root.dataset.fil === 'intro' && root.getBoundingClientRect().top < innerHeight * 0.9) {
        intro.to(f, { p: 1, duration: 1.3, ease: ease.inOut, onUpdate: () => paint(f) }, 0.3);
      } else {
        tweens.push(gsap.to(f, {
          p: 1, ease: 'none', onUpdate: () => paint(f),
          scrollTrigger: {
            trigger: root, scrub: 0.6, invalidateOnRefresh: true,
            start: root.classList.contains('fil--vertical') ? 'top 75%' : 'top 92%',
            end: root.classList.contains('fil--vertical') ? 'bottom 60%' : 'bottom 62%',
          },
        }));
      }
    });
    const nom = document.querySelector<HTMLElement>('.pied__nom');
    if (nom) {
      tweens.push(gsap.fromTo(nom, { xPercent: -5 }, {
        xPercent: 3, ease: 'none',
        scrollTrigger: { trigger: '.pied', start: 'top bottom', end: 'bottom bottom', scrub: 0.8 },
      }));
    }
    return () => {
      io.disconnect();
      tweens.forEach((t) => { t.scrollTrigger?.kill(); t.kill(); });
      fils.clear();
    };
  });
}
