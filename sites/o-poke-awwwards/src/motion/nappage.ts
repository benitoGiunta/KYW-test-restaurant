// Module pilote d'O'Poké : le nappage (DESIGN.md, Concept Card). Une variable, la couverture n (0 à 1)
// d'une nappe de sauce, distribuée à tout ce qui porte le concept :
//   [data-nappe]          bandes de l'accueil et lignes de sauce de la carte : n suit le défilement (scrub)
//   [data-nappe="once"]   barre des onze sauces du pied : nappée une fois à l'entrée, en cascade
//   [data-nappe="intro"]  bande de la 404 : nappée avec l'intro de la page
//   rideau de transition  une sauce tirée au sort nappe l'écran, puis s'écoule par le bas
// Le bord de la nappe coule en gouttes (polygone recalculé) ; le pointeur penche les gouttes, l'horloge
// les fait trembler tant qu'une nappe est en mouvement (entrée de repos). Le rond du hero respire.
// Mouvement réduit : rien n'est découpé, tout est nappé d'emblée (aucun clip-path posé).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, setTransition, ease, prefersReducedMotion } from '../engine';
import { idle } from './idle';
import { sauces } from '../data/site';

gsap.registerPlugin(ScrollTrigger);

const POINTS = 24;
const fract = (v: number) => v - Math.floor(v);
type Nappe = { el: HTMLElement; n: number; seed: number; maj?: number };

/** Profil des gouttes (0 à 1) en x, trois gouttes par nappe, penchées par `lean` (-0,5 à 0,5). */
function goutte(x: number, seed: number, lean: number) {
  let v = 0;
  for (let k = 0; k < 3; k++) {
    const c = fract(Math.sin((seed + 1) * (k + 1) * 12.9898) * 43758.5453);
    const cx = 0.1 + c * 0.8 + lean * 0.12;
    const w = 0.035 + 0.035 * fract(c * 7.3);
    v = Math.max(v, Math.exp(-((x - cx) ** 2) / (2 * w * w)) * (0.45 + 0.55 * fract(c * 3.1)));
  }
  return v;
}

/** Polygone de la nappe : bord haut droit, bord bas qui coule. Les gouttes valent zéro à n = 0 et n = 1. */
function bord(n: number, seed: number, lean = 0, wob = 0, max = 38) {
  const c = gsap.utils.clamp(0, 1, n);
  const a = Math.sin(Math.PI * c) * max * (1 + wob);
  const pts = ['0 0', '100% 0'];
  for (let i = POINTS; i >= 0; i--) {
    const x = i / POINTS;
    pts.push(`${(x * 100).toFixed(2)}% calc(${(c * 100).toFixed(2)}% + ${(goutte(x, seed, lean) * a).toFixed(1)}px)`);
  }
  return `polygon(${pts.join(',')})`;
}

// Les gouttes ne tremblent que pendant la coulée, puis s'apaisent en 2 s (pas de boucle sans fin).
const calme = (s: Nappe) => Math.max(0, 1 - (gsap.ticker.time - (s.maj ?? 0)) / 2);

const draw = (s: Nappe) => {
  s.el.style.clipPath = s.n >= 1 ? 'none' : bord(s.n, s.seed, idle.x, Math.sin(idle.t * 1.7 + s.seed) * 0.18 * calme(s));
};

export function startNappage() {
  // Transition de page : la nappe d'une sauce couvre l'écran (0,75 s), puis s'écoule par le bas (0,8 s).
  let derniere = -1;
  setTransition({
    leave: (c) => {
      const panel = c.querySelector<HTMLElement>('.curtain__panel')!;
      const mot = c.querySelector<HTMLElement>('.curtain__mot');
      let i = Math.floor(Math.random() * sauces.length);
      if (i === derniere) i = (i + 1) % sauces.length;
      derniere = i;
      panel.style.setProperty('--bg', sauces[i].bg);
      panel.style.setProperty('--fg', sauces[i].fg);
      if (mot) mot.textContent = sauces[i].nom;
      const s = { n: 0 };
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .set(panel, { clipPath: bord(0, i) })
        .to(s, { n: 1, duration: 0.75, ease: ease.inOut, onUpdate: () => { panel.style.clipPath = bord(s.n, i, idle.x, 0, 90); } })
        .fromTo(mot, { autoAlpha: 0, y: -24 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: ease.out }, 0.45);
    },
    enter: (c) => {
      const panel = c.querySelector<HTMLElement>('.curtain__panel')!;
      const mot = c.querySelector<HTMLElement>('.curtain__mot');
      return gsap.timeline()
        .to(mot, { autoAlpha: 0, y: 24, duration: 0.3, ease: ease.soft }, 0)
        .fromTo(panel, { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: 'inset(100% 0% 0% 0%)', duration: 0.8, ease: ease.inOut }, 0.05)
        .set(c, { autoAlpha: 0 });
    },
  });

  if (prefersReducedMotion()) return;

  onPage(({ intro }) => {
    const actives: Nappe[] = [];
    const triggers: ScrollTrigger[] = [];
    document.querySelectorAll<HTMLElement>('[data-nappe]').forEach((el, idx) => {
      const s: Nappe = { el, n: 0, seed: idx * 1.618 };
      const mode = el.dataset.nappe;
      draw(s);
      if (mode === 'intro' || mode === 'once') {
        const tw = gsap.to(s, {
          n: 1, duration: mode === 'intro' ? 1 : 0.9, ease: ease.inOut, paused: true,
          delay: mode === 'once' ? (el.parentElement ? [...el.parentElement.children].indexOf(el) * 0.04 : 0) : 0.1,
          onStart: () => { actives.push(s); }, onUpdate: () => { s.maj = gsap.ticker.time; draw(s); },
          onComplete: () => { actives.splice(actives.indexOf(s), 1); draw(s); },
        });
        if (mode === 'intro') intro.add(() => { tw.play(); }, 0);
        else triggers.push(ScrollTrigger.create({ trigger: el, start: 'top 98%', once: true, onEnter: () => { tw.play(); } }));
      } else {
        triggers.push(ScrollTrigger.create({
          trigger: el, start: 'top 94%', end: 'top 38%', scrub: true, invalidateOnRefresh: true,
          onUpdate: (st) => { s.n = st.progress; s.maj = gsap.ticker.time; draw(s); },
          onToggle: (st) => { const i = actives.indexOf(s); if (st.isActive && i < 0) actives.push(s); else if (!st.isActive && i >= 0) actives.splice(i, 1); },
          onRefresh: (st) => { s.n = st.progress; draw(s); },
        }));
      }
    });

    // Repos : les gouttes des nappes en mouvement tremblent et suivent le pointeur ; le rond du hero respire une fois.
    const anneau = document.querySelector<HTMLElement>('[data-anneau]');
    let anneauVisible = false;
    if (anneau) triggers.push(ScrollTrigger.create({ trigger: anneau, start: 'top bottom', end: 'bottom top', onToggle: (st) => { anneauVisible = st.isActive; } }));
    const debut = gsap.ticker.time;
    const tick = () => {
      const souffle = Math.min(1, (gsap.ticker.time - debut) / 4.8); // une seule respiration
      for (const s of actives) draw(s);
      if (anneau && anneauVisible) gsap.set(anneau, { scale: 1 + 0.03 * Math.sin(Math.PI * souffle) ** 2, x: idle.x * 14, y: idle.y * 10 });
    };
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); triggers.forEach((t) => t.kill()); };
  });
}
