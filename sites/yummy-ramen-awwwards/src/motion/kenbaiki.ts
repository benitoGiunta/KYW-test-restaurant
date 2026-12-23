// Module pilote du concept « kenbaiki » (distributeur de tickets) : l'afficheur (hero et têtes de page) avance au défilement
// et aux appuis, le panneau des touches A à E (la touche s'enfonce, son ticket sort en clip-path) et le ticket de la 404 qui s'imprime.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, ease, prefersReducedMotion } from '../engine';

const VEILLE = 34; // px/s de base de l'afficheur après un appui
const etat = { reveil: 0 }; // 0 = à l'arrêt, monte avec les appuis, retombe seul
const reveiller = (n: number) => { etat.reveil = Math.min(1, etat.reveil + n); };

const CACHE = 'inset(0% 0% 100% 0%)';
const PLEIN = 'inset(0% 0% 0% 0%)';

/** L'afficheur avance avec le défilement de la page et après un appui de touche, puis s'arrête : aucune boucle au repos. */
function startAfficheur(): () => void {
  const bandes = [...document.querySelectorAll<HTMLElement>('.afficheur__bande')];
  const pos = new Map<HTMLElement, number>();
  let dernierY = scrollY;
  const tick = (_time: number, dt: number) => {
    const s = Math.min(dt, 64) / 1000;
    etat.reveil = etat.reveil < 0.02 ? 0 : etat.reveil * Math.pow(0.25, s);
    const pas = Math.abs(scrollY - dernierY) * 0.5 + etat.reveil * VEILLE * 3 * s;
    dernierY = scrollY;
    if (!pas) return;
    bandes.forEach((b) => {
      const w = (b.firstElementChild as HTMLElement | null)?.offsetWidth || 0;
      if (!w) return;
      const x = gsap.utils.wrap(-w, 0, (pos.get(b) || 0) - pas);
      pos.set(b, x);
      gsap.set(b, { x });
    });
  };
  gsap.ticker.add(tick);
  return () => gsap.ticker.remove(tick);
}

/** Signature : panneau des touches A à E. Une touche appuyée à la fois, son ticket sort du bas. */
function panneau(root: HTMLElement, reduit: boolean): () => void {
  const touches = [...root.querySelectorAll<HTMLElement>('.touche')];
  const tickets = touches.map((t) => t.querySelector<HTMLElement>('.touche__ticket'));
  let actif = touches.findIndex((t) => t.classList.contains('is-appuyee'));
  const appuyer = (i: number, force = false) => {
    if (i === actif && !force) return;
    const avant = actif;
    actif = i;
    if (avant >= 0 && avant !== i) {
      touches[avant].classList.remove('is-appuyee');
      const tk = tickets[avant];
      if (tk) reduit ? gsap.set(tk, { clipPath: CACHE }) : gsap.to(tk, { clipPath: CACHE, duration: 0.3, ease: ease.soft, overwrite: true });
    }
    touches[i].classList.add('is-appuyee');
    const tk = tickets[i];
    if (!tk) return;
    if (reduit) { gsap.set(tk, { clipPath: PLEIN }); return; }
    reveiller(0.5);
    gsap.fromTo(tk, { clipPath: CACHE, y: -6 }, { clipPath: PLEIN, y: 0, duration: 0.6, delay: 0.14, ease: ease.out, overwrite: true });
  };
  tickets.forEach((tk, i) => tk && gsap.set(tk, { clipPath: i === actif ? PLEIN : CACHE }));
  const off: (() => void)[] = [];
  touches.forEach((t, i) => {
    const go = () => appuyer(i);
    t.addEventListener('pointerenter', go);
    t.addEventListener('pointerdown', go);
    t.addEventListener('focus', go);
    off.push(() => { t.removeEventListener('pointerenter', go); t.removeEventListener('pointerdown', go); t.removeEventListener('focus', go); });
  });
  // Téléphone et tablette : la rangée défile en scroll-snap ; la touche entièrement visible la plus à gauche est appuyée.
  const strip = matchMedia('(max-width: 64rem)');
  let io: IntersectionObserver | null = null;
  const pleines = new Set<number>();
  const brancher = () => {
    io?.disconnect(); io = null; pleines.clear();
    if (!strip.matches) return;
    io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        const i = touches.indexOf(e.target as HTMLElement);
        e.intersectionRatio >= 0.92 ? pleines.add(i) : pleines.delete(i);
      });
      if (pleines.size) appuyer(Math.min(...pleines));
    }, { root, threshold: [0.92] });
    touches.forEach((t) => io!.observe(t));
  };
  brancher();
  strip.addEventListener('change', brancher);
  off.push(() => { io?.disconnect(); strip.removeEventListener('change', brancher); });
  // Bureau : à l'arrivée du panneau, les cinq lampes s'allument de A à E puis A s'enfonce.
  if (!reduit && !strip.matches) {
    touches[actif]?.classList.remove('is-appuyee');
    if (tickets[actif]) gsap.set(tickets[actif]!, { clipPath: CACHE });
    const premier = actif < 0 ? 0 : actif;
    actif = -1;
    const tl = gsap.timeline({ paused: true });
    touches.forEach((t, i) => {
      tl.call(() => t.classList.add('is-allumee'), [], i * 0.07);
      tl.call(() => t.classList.remove('is-allumee'), [], i * 0.07 + 0.32);
    });
    tl.call(() => { if (actif < 0) appuyer(premier); }, [], touches.length * 0.07 + 0.3);
    const st = ScrollTrigger.create({ trigger: root, start: 'top 75%', once: true, onEnter: () => tl.play() });
    off.push(() => { st.kill(); tl.kill(); });
  }
  return () => off.forEach((f) => f());
}

/** 404 : le ticket « non imprimé » sort de la fente à l'arrivée. */
function imprimer(el: HTMLElement, intro: gsap.core.Timeline) {
  intro.fromTo(el, { clipPath: CACHE }, { clipPath: PLEIN, duration: 1, ease: ease.out }, 0);
}

export function initKenbaiki() {
  onPage(({ intro }) => {
    const reduit = prefersReducedMotion();
    const off: (() => void)[] = [];
    const root = document.querySelector<HTMLElement>('[data-panneau]');
    if (root) off.push(panneau(root, reduit));
    if (!reduit) {
      off.push(startAfficheur());
      const t = document.querySelector<HTMLElement>('[data-imprime]');
      if (t) imprimer(t, intro);
    }
    return () => off.forEach((f) => f());
  });
}
