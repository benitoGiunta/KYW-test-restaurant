// Module pilote du concept « Le lien causal ». Une seule variable : le tracé du fil (0 à 1),
// écrite en propriétés CSS (--n noeud, --v / --h coude, --trace segment) sur ce qui porte le fil :
// coudes du héros (intro), chaîne des matières, faute-lien-dommage, maillons de la page Matières,
// lien rompu de la 404. Influence du pointeur : le noeud le plus proche grossit (héros).
// Repos : une seule impulsion le long des noeuds après 3 s sans interaction (1,3 s), puis immobile
// jusqu'à l'interaction suivante (WCAG 2.2.2). Rien en mouvement réduit : les variables valent 1 en CSS.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, ease, prefersReducedMotion, isTouch } from '../engine';

gsap.registerPlugin(ScrollTrigger);

type Nettoyage = () => void;

export function setupLien() {
  onPage(({ intro }) => {
    if (prefersReducedMotion()) return;
    const nettoyages: Nettoyage[] = [];
    heros(intro, nettoyages);
    chaine('.chaine', '.chaine > li', 'top 78%', 'bottom 62%');
    trois();
    maillons();
    rompu(intro);
    nettoyages.push(startIdle());
    return () => nettoyages.forEach((n) => n());
  });
}

const fixe = (el: HTMLElement, nom: string, v: number) => el.style.setProperty(nom, v.toFixed(4));

// Héros : chaque mot reçoit son noeud, puis le coude descend et file jusqu'au mot suivant.
function heros(intro: gsap.core.Timeline, nettoyages: Nettoyage[]) {
  const mots = gsap.utils.toArray<HTMLElement>('.hero .mot');
  if (!mots.length) return;
  const tl = gsap.timeline();
  mots.forEach((m, i) => {
    const t = 0.15 + i * 0.75;
    if (i > 0) {
      tl.to(m, { '--v': 1, duration: 0.38, ease: ease.inOut }, t - 0.55);
      tl.to(m, { '--h': 1, duration: 0.34, ease: ease.inOut }, t - 0.2);
    }
    tl.to(m, { '--n': 1, duration: 0.6, ease: ease.spring }, t + 0.1);
  });
  intro.add(tl, 0);

  if (isTouch()) return;
  const hero = document.querySelector<HTMLElement>('.hero');
  if (!hero) return;
  const vers = mots.map((m) => gsap.quickTo(m, '--proche', { duration: 0.5, ease: ease.soft }));
  const bouge = (e: PointerEvent) => {
    mots.forEach((m, i) => {
      const r = m.getBoundingClientRect();
      const d = Math.hypot(e.clientX - r.left, e.clientY - (r.top + r.height / 2));
      vers[i](Math.max(0, 1 - d / 320));
    });
  };
  const sort = () => vers.forEach((v) => v(0));
  hero.addEventListener('pointermove', bouge, { passive: true });
  hero.addEventListener('pointerleave', sort);
  nettoyages.push(() => { hero.removeEventListener('pointermove', bouge); hero.removeEventListener('pointerleave', sort); });
}

// Un fil vertical qui se trace au défilement ; chaque noeud s'allume quand le tracé l'atteint.
function chaine(sel: string, items: string, start: string, end: string) {
  const el = document.querySelector<HTMLElement>(sel);
  if (!el) return;
  const lis = gsap.utils.toArray<HTMLElement>(items, el);
  let seuils: number[] = [];
  const mesure = () => { seuils = lis.map((li) => (li.offsetTop + 30) / Math.max(1, el.offsetHeight)); };
  const ecrit = (p: number) => {
    fixe(el, '--trace', p);
    lis.forEach((li, i) => li.classList.toggle('is-relie', p >= seuils[i] - 0.02));
  };
  ScrollTrigger.create({
    trigger: el, start, end, scrub: true, invalidateOnRefresh: true,
    onRefresh: (s) => { mesure(); ecrit(s.progress); },
    onUpdate: (s) => ecrit(s.progress),
  });
}

// Faute, lien, dommage : trois segments tracés l'un après l'autre.
function trois() {
  const ol = document.querySelector<HTMLElement>('.trois');
  if (!ol) return;
  const lis = gsap.utils.toArray<HTMLElement>('li', ol);
  const n = lis.length - 1;
  const ecrit = (p: number) => lis.forEach((li, i) => {
    fixe(li, '--trace', gsap.utils.clamp(0, 1, p * n - i));
    li.classList.toggle('is-relie', p * n >= i - 0.001 && p > 0.01);
  });
  ScrollTrigger.create({
    trigger: ol, start: 'top 82%', end: 'bottom 45%', scrub: true,
    onRefresh: (s) => ecrit(s.progress),
    onUpdate: (s) => ecrit(s.progress),
  });
}

// Page Matières : chaque maillon trace son tronçon pendant qu'on le lit.
function maillons() {
  gsap.utils.toArray<HTMLElement>('.maillon').forEach((m) => {
    const ecrit = (p: number) => { fixe(m, '--trace', p); m.classList.toggle('is-relie', p > 0.001); };
    ScrollTrigger.create({
      trigger: m, start: 'top 75%', end: 'bottom 75%', scrub: true,
      onRefresh: (s) => ecrit(s.progress),
      onUpdate: (s) => ecrit(s.progress),
    });
  });
}

// 404 : les deux moitiés du fil avancent l'une vers l'autre et s'arrêtent avant de se toucher.
function rompu(intro: gsap.core.Timeline) {
  const bouts = gsap.utils.toArray<HTMLElement>('.rompu span');
  if (!bouts.length) return;
  intro.add(gsap.fromTo(bouts, { scaleX: 0 }, {
    scaleX: 1, duration: 1.1, ease: ease.out, stagger: 0.06,
    transformOrigin: (i: number) => (i === 0 ? '0% 50%' : '100% 50%'),
  }), 0.25);
}

// Repos : une impulsion parcourt les noeuds du héros, une fois, puis s'arrête.
export function startIdle(): Nettoyage {
  const noeuds = gsap.utils.toArray<HTMLElement>('.hero .mot');
  if (!noeuds.length || prefersReducedMotion()) return () => {};
  let arme = true;
  let attente: gsap.core.Tween | null = null;
  let visible = true;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(noeuds[0].closest('.hero')!);
  const impulsion = () => {
    if (!visible || !arme) return;
    arme = false;
    gsap.timeline()
      .to(noeuds, { '--pouls': 1, duration: 0.3, ease: ease.soft, stagger: 0.25 })
      .to(noeuds, { '--pouls': 0, duration: 0.45, ease: ease.soft, stagger: 0.25 }, 0.3);
  };
  const relance = () => {
    arme = true;
    attente?.kill();
    attente = gsap.delayedCall(3, impulsion);
  };
  const evts = ['pointermove', 'keydown', 'wheel', 'touchstart'] as const;
  evts.forEach((t) => addEventListener(t, relance, { passive: true }));
  attente = gsap.delayedCall(3.5, impulsion);
  return () => {
    attente?.kill();
    io.disconnect();
    evts.forEach((t) => removeEventListener(t, relance));
  };
}
