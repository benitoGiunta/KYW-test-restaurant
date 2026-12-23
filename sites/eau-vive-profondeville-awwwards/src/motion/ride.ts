// Module pilote « la ride » (DESIGN.md, Concept Card). Une variable, l'agitation de la surface :
// 0 au repos, portée à 1 par un contact (clic, toucher), relevée par la vitesse de défilement,
// puis retombée lentement. Elle est distribuée à tout ce qui porte le concept :
//  - les rides de contact (anneaux émis du point touché, calque #rides) ;
//  - l'émission de repos des sources [data-ride] (un seul anneau de 4,5 s à l'affichage, sans boucle) ;
//  - les anneaux dessinés (.rings) qui se gonflent avec l'agitation et penchent vers le pointeur.
// Une seule horloge (gsap.ticker), en pause hors écran, rien en mouvement réduit.
import { gsap } from 'gsap';
import { onPage, onScroll, prefersReducedMotion, isTouch, ease } from '../engine';

const NS = 'http://www.w3.org/2000/svg';
const PERIODE = 4.5; // durée de l’unique ride de repos, jouée une fois par page

let agitation = 0;
let px = 0.5;
let py = 0.5;
let contact: { x: number; y: number } | null = null;

type Source = { el: HTMLElement; c: SVGCircleElement; t: number; facteur: number; vu: boolean };
type Anneaux = { g: SVGGElement; vu: boolean; gx: number; gy: number; s: number };
let sources: Source[] = [];
let anneaux: Anneaux[] = [];

const calque = () => document.getElementById('rides') as SVGSVGElement | null;

/** Point du dernier contact (clic, toucher, Entrée sur un lien) : origine de la transition « goutte ». */
export const pointDeContact = () => contact ?? { x: innerWidth / 2, y: innerHeight / 2 };

/** Émet n anneaux depuis (x, y) en pixels de la fenêtre. */
export function rider(x: number, y: number, { n = 3, rayon = 140, duree = 1.4 } = {}) {
  const svg = calque();
  if (!svg || prefersReducedMotion()) return;
  agitation = Math.min(1, agitation + 0.6);
  for (let i = 0; i < n; i++) {
    const c = document.createElementNS(NS, 'circle');
    c.setAttribute('cx', String(x));
    c.setAttribute('cy', String(y));
    c.setAttribute('r', '0');
    c.setAttribute('class', 'rides__c');
    svg.appendChild(c);
    gsap.fromTo(c, { attr: { r: 2 }, opacity: 0.85 - i * 0.2 }, {
      attr: { r: rayon * (1 - i * 0.22) },
      opacity: 0,
      duration: duree,
      delay: i * 0.12,
      ease: ease.out,
      onComplete: () => c.remove(),
    });
  }
}

function tick(_t: number, dms: number) {
  const dt = Math.min(dms, 100) / 1000;
  agitation *= Math.pow(0.35, dt); // retombe d'environ 65 % par seconde
  const vitesse = 1 + agitation * 2.5;

  for (const s of sources) {
    if (!s.vu) continue;
    s.t = Math.min(s.t + dt * vitesse, PERIODE); // s'arrête : pas de boucle
    const k = s.t / PERIODE;
    const r = s.el.getBoundingClientRect();
    const r0 = (r.width / 2) * s.facteur;
    s.c.setAttribute('cx', String(r.left + r.width / 2));
    s.c.setAttribute('cy', String(r.top + r.height / 2));
    s.c.setAttribute('r', String(r0 * (1 + k * 1.6)));
    s.c.style.opacity = String(Math.sin(Math.PI * k) * 0.5);
  }

  const tx = (px - 0.5) * 5;
  const ty = (py - 0.5) * 5;
  const ts = 1 + agitation * 0.05;
  for (const a of anneaux) {
    if (!a.vu) continue;
    const nx = a.gx + (tx - a.gx) * 0.06;
    const ny = a.gy + (ty - a.gy) * 0.06;
    const ns = a.s + (ts - a.s) * 0.12;
    if (Math.abs(nx - a.gx) + Math.abs(ny - a.gy) + Math.abs(ns - a.s) < 0.002) continue;
    a.gx = nx; a.gy = ny; a.s = ns;
    a.g.setAttribute('transform', `translate(${nx.toFixed(3)} ${ny.toFixed(3)}) scale(${ns.toFixed(4)})`);
  }
}

/** Démarre le pilote : une fois, depuis setup.ts. */
export function startRide() {
  if (prefersReducedMotion()) return;

  // Contact : la pierre posée dans l'eau. Toucher compris (rien ne dépend du survol).
  addEventListener('pointerdown', (e) => {
    contact = { x: e.clientX, y: e.clientY };
    rider(e.clientX, e.clientY);
  }, { passive: true });
  // Clavier : Entrée sur un lien, la ride part du lien.
  addEventListener('click', (e) => {
    if (e.detail !== 0) return;
    const a = (e.target as HTMLElement).closest('a, button');
    if (!a) return;
    const r = a.getBoundingClientRect();
    contact = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }, true);
  if (!isTouch()) {
    addEventListener('pointermove', (e) => { px = e.clientX / innerWidth; py = e.clientY / innerHeight; }, { passive: true });
  }
  onScroll(({ velocity }) => { agitation = Math.min(1, Math.max(agitation, Math.abs(velocity) / 60)); });

  gsap.ticker.add(tick);

  onPage(({ intro }) => {
    const svg = calque();
    const io = new IntersectionObserver((entrees) => {
      for (const en of entrees) {
        const s = sources.find((x) => x.el === en.target);
        if (s) { s.vu = en.isIntersecting; s.c.style.opacity = '0'; }
        const a = anneaux.find((x) => x.g.ownerSVGElement === en.target);
        if (a) a.vu = en.isIntersecting;
      }
    });

    sources = [...document.querySelectorAll<HTMLElement>('[data-ride]')].map((el, i) => {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('class', 'rides__c rides__c--repos');
      c.style.opacity = '0';
      svg?.appendChild(c);
      io.observe(el);
      return { el, c, t: Math.min(i * 0.3, 0.6), facteur: parseFloat(el.dataset.ride || '1'), vu: false };
    });
    anneaux = [...document.querySelectorAll<SVGGElement>('.rings__g')].map((g) => {
      if (g.ownerSVGElement) io.observe(g.ownerSVGElement);
      return { g, vu: false, gx: 0, gy: 0, s: 1 };
    });

    // Intro de l'accueil : l'assiette se pose sur l'eau, trois rides en partent.
    const rond = document.querySelector<HTMLElement>('.hero__rond');
    if (rond) {
      intro.fromTo(rond, { scale: 0.9 }, { scale: 1, duration: 1.4, ease: ease.out, clearProps: 'transform' }, 0);
      intro.call(() => {
        const r = rond.getBoundingClientRect();
        rider(r.left + r.width / 2, r.top + r.height / 2, { n: 3, rayon: r.width * 0.9, duree: 1.8 });
      }, [], 0.25);
    }

    // Carte : chaque ligne survolée fait frémir le rond collant (aperçu).
    const cote = document.querySelector<HTMLElement>('.papier__cote .rond');
    const lignes = cote && !isTouch() ? [...document.querySelectorAll<HTMLElement>('.index--carte .index__ligne')] : [];
    const survol = () => {
      const r = cote!.getBoundingClientRect();
      rider(r.left + r.width / 2, r.top + r.height / 2, { n: 1, rayon: r.width * 0.75, duree: 1.2 });
    };
    lignes.forEach((l) => l.addEventListener('pointerenter', survol));

    return () => {
      io.disconnect();
      sources.forEach((s) => s.c.remove());
      sources = [];
      anneaux = [];
      lignes.forEach((l) => l.removeEventListener('pointerenter', survol));
    };
  });
}
