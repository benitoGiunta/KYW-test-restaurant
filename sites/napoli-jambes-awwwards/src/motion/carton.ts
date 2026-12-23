// Module pilote « Le carton ». Une seule variable : g, la croissance du rond, de 0 (30 cm) à 1 (50 cm).
// g est distribuée à tout ce qui porte le concept : l'anneau du hero (intro : il grandit de 30 à 50),
// la figure à l'échelle de la section « diam » (le rond plein remplit l'anneau, la cote compte de 30 à 50),
// et les anneaux pointillés, qui défilent au repos (ticker) avec une influence du pointeur.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, prefersReducedMotion, ease } from '../engine';
import { idle } from './idle';

const virgule = (n: number) => n.toFixed(1).replace('.', ',');

let anneaux: SVGCircleElement[] = [];
const visibles = new Set<SVGCircleElement>();
const etat = { g: 0 };
let fig: HTMLElement | null = null;
let cm: HTMLElement | null = null;
let fois: HTMLElement | null = null;

function apply() {
  if (!fig) return;
  const g = etat.g;
  const d = Math.round(30 + 20 * g);
  fig.style.setProperty('--g', g.toFixed(4));
  const texteCm = `${d} cm`;
  if (cm && cm.textContent !== texteCm) cm.textContent = texteCm;
  const texteX = `surface × ${virgule((d / 30) ** 2)}`;
  if (fois && fois.textContent !== texteX) fois.textContent = texteX;
}

// Repos (5 s au plus, puis fixe) : les pointillés défilent comme un carton qui tourne sur le comptoir (0,5 unité/s sur 100),
// le pointeur les pousse un peu, g y ajoute un quart de tour. Seuls les anneaux à l'écran sont écrits.
function tick() {
  for (const c of visibles) {
    const off = -(Math.min(idle.t, 5) * 0.5) - idle.x * 3 - etat.g * 25;
    c.style.strokeDashoffset = off.toFixed(3);
  }
}

export function startCarton() {
  gsap.ticker.add(tick);
  onPage(({ intro }) => {
    const reduit = prefersReducedMotion();
    anneaux = [...document.querySelectorAll<SVGCircleElement>('[data-anneau] circle')];
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const c = e.target.querySelector('circle') as SVGCircleElement;
      if (e.isIntersecting && !reduit) visibles.add(c); else visibles.delete(c);
    }));
    anneaux.forEach((c) => io.observe(c.ownerSVGElement!));

    // Intro du hero : le rond de 30 cm devient celui de 50 (l'anneau part du bord de la photo).
    const anneauHero = document.querySelector<SVGElement>('[data-hero-anneau]');
    const photo = document.querySelector<HTMLElement>('[data-hero-photo]');
    if (anneauHero && photo && !reduit) {
      const cotes = document.querySelectorAll('.hero .disque__cote');
      intro
        .from(photo, { scale: 0.86, autoAlpha: 0, duration: 1, ease: ease.out }, 0.15)
        .from(anneauHero, { scale: 0.6, autoAlpha: 0, duration: 1.2, ease: ease.inOut }, 0.35)
        .from(cotes, { autoAlpha: 0, y: 8, duration: 0.6, stagger: 0.06, ease: ease.out }, 1.1);
    }

    // Signature : section « diam ». Au bureau, la section s'épingle et le défilement fait grandir le rond.
    fig = document.querySelector<HTMLElement>('[data-diam]');
    cm = fig?.querySelector('[data-diam-cm]') ?? null;
    fois = fig?.querySelector('[data-diam-x]') ?? null;
    const sec = document.querySelector<HTMLElement>('[data-diam-sec]');
    etat.g = 0;
    let mm: gsap.MatchMedia | null = null;
    if (fig && sec && !reduit) {
      apply();
      mm = gsap.matchMedia();
      const tween = (st: ScrollTrigger.Vars) => gsap.to(etat, { g: 1, ease: 'none', onUpdate: apply, scrollTrigger: { ...st, invalidateOnRefresh: true } });
      mm.add('(min-width: 48rem)', () => { tween({ trigger: sec, start: 'top top', end: '+=90%', pin: true, scrub: 0.6 }); });
      mm.add('(max-width: 47.99rem)', () => { tween({ trigger: fig, start: 'top 75%', end: 'bottom 45%', scrub: 0.6 }); });
    } else if (fig) {
      fig.classList.add('is-statique');
    }
    return () => { io.disconnect(); visibles.clear(); anneaux = []; mm?.revert(); fig = cm = fois = null; };
  });
}
