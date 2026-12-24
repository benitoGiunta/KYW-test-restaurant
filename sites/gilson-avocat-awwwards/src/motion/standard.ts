// Module pilote « standard » (concept « La ligne directe », verbe : brancher).
// Une variable par rang du tableau des matières : le branchement `b` (0 à 1), distribué aux cordons SVG
// (tracé mesuré en pixels, SVG à l'échelle 1, sans pathLength) et aux fiches qui s'enfichent au bout.
// Le pointeur tend le cordon du rang survolé (`mou`). Repos : immobilité décidée (DESIGN.md, WCAG 2.2.2) :
// aucun mouvement sans interaction, le branchement d'entrée dure moins d'une seconde par rang.
// Sur l'accueil, le même verbe enfiche les sept portraits (filet rouge `--b`) à l'intro.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, isTouch, onPage, prefersReducedMotion } from '../engine';

const NS = 'http://www.w3.org/2000/svg';
const etroit = () => matchMedia('(max-width: 59.99rem)').matches;

type Cordon = { path: SVGPathElement; fiche: SVGRectElement; lien: HTMLElement };
type Rang = { el: HTMLElement; svg: SVGSVGElement; jack: SVGCircleElement; cordons: Cordon[]; b: number; mou: number };

const droiteTexte = (el: Element | null) => {
  if (!el) return 0;
  const r = document.createRange();
  r.selectNodeContents(el);
  return r.getBoundingClientRect().right;
};

function creer(el: HTMLElement): Rang {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'cordons');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const jack = document.createElementNS(NS, 'circle');
  jack.setAttribute('r', '4.5');
  jack.setAttribute('class', 'cordons__jack');
  const cordons = [...el.querySelectorAll<HTMLElement>('.registre__lignes a')].map((lien) => {
    const path = document.createElementNS(NS, 'path');
    const fiche = document.createElementNS(NS, 'rect');
    fiche.setAttribute('width', '9');
    fiche.setAttribute('height', '12');
    fiche.setAttribute('class', 'cordons__fiche');
    svg.append(path, fiche);
    return { path, fiche, lien };
  });
  svg.append(jack);
  el.prepend(svg);
  return { el, svg, jack, cordons, b: 0, mou: 0 };
}

// Géométrie relue à chaque rendu (quelques chemins par rang) : suit polices, largeur et pointeur.
function rendre(r: Rang) {
  const box = r.el.getBoundingClientRect();
  const w = Math.round(box.width), h = Math.round(box.height);
  r.svg.setAttribute('width', String(w));
  r.svg.setAttribute('height', String(h));
  r.svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  const nom = r.el.querySelector('.registre__nom a')!.getBoundingClientRect();
  const court = r.el.querySelector('.registre__court');
  const n = r.cordons.length;
  let sx: number, sy: number;
  if (etroit()) {
    sx = 9;
    sy = (court ? court.getBoundingClientRect().bottom : nom.bottom) - box.top + 8;
  } else {
    sx = Math.max(droiteTexte(r.el.querySelector('.registre__nom a')), droiteTexte(court)) - box.left + 18;
    sy = nom.top + nom.height / 2 - box.top;
  }
  r.jack.setAttribute('cx', sx.toFixed(1));
  r.jack.setAttribute('cy', sy.toFixed(1));
  r.cordons.forEach((c, i) => {
    const lb = c.lien.getBoundingClientRect();
    const ex = lb.left - box.left - 12, ey = lb.top + lb.height / 2 - box.top;
    let d: string;
    if (etroit()) {
      const rayon = 10, coude = Math.max(sy, ey - rayon);
      d = `M${sx} ${sy} V${coude.toFixed(1)} Q${sx} ${ey.toFixed(1)} ${sx + rayon} ${ey.toFixed(1)} H${ex.toFixed(1)}`;
    } else {
      const dx = ex - sx, mou = 14 + 8 * i + r.mou;
      d = `M${sx.toFixed(1)} ${sy.toFixed(1)} C${(sx + dx * 0.45).toFixed(1)} ${(sy + mou).toFixed(1)} ${(ex - dx * 0.45).toFixed(1)} ${(ey + mou * 0.6).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
    }
    c.path.setAttribute('d', d);
    // Branchement échelonné : chaque cordon part 25 % après le précédent.
    const p = gsap.utils.clamp(0, 1, r.b * (1 + 0.25 * (n - 1)) - 0.25 * i);
    const len = c.path.getTotalLength();
    c.path.style.strokeDasharray = `${len} ${len + 2}`;
    c.path.style.strokeDashoffset = String(len * (1 - p));
    c.fiche.setAttribute('x', (ex - 1).toFixed(1));
    c.fiche.setAttribute('y', (ey - 6).toFixed(1));
    c.fiche.style.opacity = String(gsap.utils.clamp(0, 1, (p - 0.85) / 0.15));
  });
  r.jack.style.opacity = r.b > 0 ? '1' : '0';
}

export function initStandard() {
  onPage(({ intro }) => {
    const calme = prefersReducedMotion();

    // Accueil : les portraits s'enfichent (filet rouge de chaque fiche), sans cacher les images.
    const fiches = document.querySelectorAll<HTMLElement>('.fiches a');
    if (fiches.length && !calme) {
      intro.fromTo(fiches, { '--b': 0 }, { '--b': 1, duration: 0.5, stagger: 0.06, ease: ease.inOut }, 0.1);
    }

    const tableau = document.querySelector<HTMLElement>('[data-standard]');
    if (!tableau) return;
    const rangs = [...tableau.querySelectorAll<HTMLElement>('.registre__rang')].map(creer);
    const off: (() => void)[] = [];

    rangs.forEach((r) => {
      if (calme) { r.b = 1; rendre(r); return; }
      rendre(r);
      ScrollTrigger.create({
        trigger: r.el,
        start: 'top 78%',
        once: true,
        onEnter: () => gsap.to(r, { b: 1, duration: 0.45 + 0.1 * r.cordons.length, ease: ease.inOut, onUpdate: () => rendre(r) }),
      });
      // Pointeur : la main tend ou relâche le cordon du rang (bureau, pointeur fin seulement).
      if (isTouch()) return;
      const tendre = gsap.quickTo(r, 'mou', { duration: 0.6, ease: ease.soft, onUpdate: () => rendre(r) });
      const bouge = (e: PointerEvent) => {
        if (r.b < 1 || etroit()) return;
        const box = r.el.getBoundingClientRect();
        tendre(gsap.utils.clamp(-14, 26, (e.clientY - (box.top + box.height / 2)) * 0.22));
      };
      const sort = () => tendre(0);
      r.el.addEventListener('pointermove', bouge);
      r.el.addEventListener('pointerleave', sort);
      off.push(() => { r.el.removeEventListener('pointermove', bouge); r.el.removeEventListener('pointerleave', sort); });
    });

    // Un cordon s'allume avec sa ligne (survol ou focus clavier).
    const allume = (e: Event) => {
      const a = (e.target as Element).closest?.('.registre__lignes a');
      rangs.forEach((r) => r.cordons.forEach((c) => c.path.classList.toggle('is-on', e.type !== 'pointerout' && e.type !== 'focusout' && c.lien === a)));
    };
    ['pointerover', 'pointerout', 'focusin', 'focusout'].forEach((t) => tableau.addEventListener(t, allume));

    const ro = new ResizeObserver(() => rangs.forEach(rendre));
    ro.observe(tableau);
    document.fonts?.ready.then(() => rangs.forEach(rendre));

    return () => {
      ro.disconnect();
      off.forEach((f) => f());
      ['pointerover', 'pointerout', 'focusin', 'focusout'].forEach((t) => tableau.removeEventListener(t, allume));
      rangs.forEach((r) => r.svg.remove());
    };
  });
}
