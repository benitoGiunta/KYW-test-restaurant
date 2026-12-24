// Module pilote « Carreaux fous » (patterns.md § 1). Verbe : retourner.
// Une variable, la bascule : vitesse de défilement lissée + pointeur décalé (idle.ts). Elle est
// distribuée à tout ce qui porte le concept :
//   - mosaïque 2 x 2 du héros : entrée carreau par carreau, penche vers le pointeur, et au repos
//     deux carreaux échangent leur place en se retournant (un échange toutes les 2,2 s, en pause hors écran) ;
//   - mur des quinze recettes : se retourne carreau par carreau à l'entrée, puis vacille avec la vitesse ;
//   - 404 : le carreau manquant cherche sa place (même échange que le héros).
// Mouvement réduit : rien n'est appelé, tout est peint à plat (repli statique dessiné en CSS).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, onPage, onScroll, prefersReducedMotion } from '../engine';
import { idle, startIdle } from './idle';

gsap.registerPlugin(ScrollTrigger);

const bascule = { v: 0, cible: 0 }; // -1..1, vitesse lissée

// Échange de deux carreaux : chacun se retourne sur la tranche, les faces passent de l'un à l'autre.
function echanger(a: HTMLElement, b: HTMLElement) {
  const tl = gsap.timeline();
  tl.to([a, b], { rotationY: 90, duration: 0.22, ease: 'power3.in', stagger: 0.06 });
  tl.add(() => {
    const fa = [...a.childNodes];
    const fb = [...b.childNodes];
    a.replaceChildren(...fb);
    b.replaceChildren(...fa);
  });
  tl.to([a, b], { rotationY: 0, duration: 0.3, ease: ease.soft, stagger: 0.06 });
  return tl;
}

// Mosaïque (héros ou 404) : entrée, penchant au pointeur, échanges au repos.
function mosaique(root: HTMLElement, intro: gsap.core.Timeline) {
  const faces = [...root.querySelectorAll<HTMLElement>('[data-face]')];
  if (faces.length < 2) return;
  gsap.set(faces, { transformPerspective: 900 });
  intro.fromTo(faces, { rotationY: -90 }, { rotationY: 0, duration: 0.55, ease: ease.out, stagger: Math.min(0.12, 0.9 / faces.length) }, 0.1);
  let prochain = 0;
  let visible = true;
  let pret = false;
  intro.add(() => { pret = true; prochain = idle.t + 1.2; });
  let restants = 2; // deux échanges puis repos : le mouvement s'arrête avant 5 s
  const st = ScrollTrigger.create({ trigger: root, start: 'top bottom', end: 'bottom top', onToggle: (s) => { visible = s.isActive; } });
  const penche = gsap.quickTo(root, 'rotationY', { duration: 0.8, ease: ease.soft });
  const penche2 = gsap.quickTo(root, 'rotationX', { duration: 0.8, ease: ease.soft });
  gsap.set(root, { transformPerspective: 1600 });
  let dernier = -1;
  const tick = () => {
    if (!visible) return;
    penche(idle.x * 10 + bascule.v * 4);
    penche2(-idle.y * 8);
    if (!pret || restants <= 0 || idle.t < prochain) return;
    restants -= 1;
    prochain = idle.t + 1.8;
    let i = Math.floor(Math.random() * faces.length);
    if (i === dernier) i = (i + 1) % faces.length;
    dernier = i;
    const j = (i + 1 + Math.floor(Math.random() * (faces.length - 1))) % faces.length;
    echanger(faces[i], faces[j]);
  };
  gsap.ticker.add(tick);
  return () => { gsap.ticker.remove(tick); st.kill(); };
}

// Mur des quinze carreaux : retournement en cascade à l'entrée, puis vacille avec la vitesse.
function mur(root: HTMLElement) {
  const cases = [...root.querySelectorAll<HTMLElement>(':scope > li')];
  if (!cases.length) return;
  const colonnes = getComputedStyle(root).gridTemplateColumns.split(' ').length || 5;
  gsap.set(root, { perspective: 1400 });
  gsap.set(cases, { rotationX: -90, transformOrigin: '50% 0%' });
  let pret = false;
  const tl = gsap.to(cases, {
    rotationX: 0, duration: 0.6, ease: ease.out,
    stagger: { each: 0.05, grid: [Math.ceil(cases.length / colonnes), colonnes], from: 'start' },
    paused: true, onComplete: () => { pret = true; },
  });
  const st = ScrollTrigger.create({ trigger: root, start: 'top 85%', once: true, onEnter: () => tl.play() });
  const vacille = cases.map((c) => gsap.quickTo(c, 'rotationX', { duration: 0.5, ease: ease.soft }));
  const tick = () => {
    if (!pret) return;
    const v = bascule.v;
    if (Math.abs(v) < 0.002 && Math.abs(gsap.getProperty(cases[0], 'rotationX') as number) < 0.05) return;
    vacille.forEach((q, k) => q(v * (14 + (k % colonnes) * 2)));
  };
  gsap.ticker.add(tick);
  return () => { gsap.ticker.remove(tick); st.kill(); };
}

export function startCarreaux() {
  startIdle();
  if (prefersReducedMotion()) return;
  onScroll((s) => { bascule.cible = gsap.utils.clamp(-1, 1, (s?.velocity ?? 0) / 60); });
  gsap.ticker.add(() => {
    const r = gsap.ticker.deltaRatio();
    bascule.cible *= Math.pow(0.88, r);
    bascule.v += (bascule.cible - bascule.v) * (1 - Math.pow(0.85, r));
  });
  onPage(({ intro }) => {
    const nettoyages: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>('[data-mosaique]').forEach((m) => { const c = mosaique(m, intro); if (c) nettoyages.push(c); });
    document.querySelectorAll<HTMLElement>('[data-mur]').forEach((m) => { const c = mur(m); if (c) nettoyages.push(c); });
    return () => nettoyages.forEach((c) => c());
  });
}
