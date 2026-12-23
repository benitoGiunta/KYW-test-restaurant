// Module pilote « le ticket de composition » (patterns.md § 1).
// Une variable : `ticket.fill` (0 à 1), la part du bol composée. Elle est distribuée à tout ce qui
// porte le concept : photos des quatre étapes qui se remplissent, lignes du ticket cochées, barre
// tomate, total qui roule jusqu'au vrai prix (12,60 €). Le pointeur (et la vitesse de défilement
// au toucher) oriente le bol du hero et accélère l'imprimante ; au repos, la perforation du ticket
// défile (startIdle). Une seule horloge : gsap.ticker. Tout est à zéro en mouvement réduit.
import { gsap } from 'gsap';
import { onPage, onScroll, ease, isTouch, prefersReducedMotion } from '../engine';

export const ticket = { fill: 1, t: 0, x: 0, y: 0, v: 0 };
const PRIX = 12.6;
const NB = ' ';
const prix = (n: number) => n.toFixed(2).replace('.', ',') + NB + '€';

/** Entrée de repos : pointeur lissé (bureau) ou vitesse de défilement (toucher), horloge du ticker. */
export function startIdle() {
  if (prefersReducedMotion()) return;
  const touch = isTouch();
  const aim = { x: 0, y: 0, v: 0 };
  if (touch) onScroll(({ velocity }) => { aim.v = Math.abs(velocity); });
  else addEventListener('pointermove', (e) => { aim.x = e.clientX / innerWidth - 0.5; aim.y = e.clientY / innerHeight - 0.5; }, { passive: true });
  onScroll(({ velocity }) => { aim.v = Math.max(aim.v, Math.abs(velocity)); });
  gsap.ticker.add((t) => {
    const r = gsap.ticker.deltaRatio();
    const k = 1 - Math.pow(0.94, r);
    aim.v *= Math.pow(0.9, r);
    ticket.t = t; ticket.x += (aim.x - ticket.x) * k; ticket.y += (aim.y - ticket.y) * k; ticket.v += (aim.v - ticket.v) * k;
  });
}

/** Distribue `fill` au ticket de la section des étapes. */
function render(lines: HTMLElement[], total: HTMLElement | null, compose: HTMLElement) {
  const f = ticket.fill;
  compose.style.setProperty('--fill', f.toFixed(4));
  lines.forEach((l, i) => l.classList.toggle('is-on', f >= (i + 0.5) / lines.length));
  // Le total cumule dès la première étape cochée (« — » avant), jusqu'au vrai prix plancher.
  if (total) total.textContent = f < 0.125 ? '—' : prix(PRIX * gsap.utils.clamp(0, 1, f / 0.9));
}

export const startTicket = () => onPage(({ intro }) => {
  if (prefersReducedMotion()) return;
  const cleanups: (() => void)[] = [];

  // 1. Hero : le bol se remplit depuis le bas (intro), puis suit le pointeur ; la perforation suit le défilement.
  const bowl = document.querySelector<HTMLElement>('[data-bowl]');
  const img = bowl?.querySelector<HTMLElement>('img');
  const six = document.querySelector<HTMLElement>('[data-six]');
  const perf = document.querySelector<HTMLElement>('[data-perf]');
  if (bowl && img) {
    if (window.matchMedia('(min-width: 60rem)').matches) intro.fromTo(bowl, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: ease.out }, 0.1);
    intro.fromTo(img, { scale: 1.25, rotation: -14 }, { scale: 1.08, rotation: 0, duration: 1.6, ease: ease.out }, 0.1);
  }
  if (six) intro.from(six, { yPercent: -30, autoAlpha: 0, duration: 0.7, ease: ease.out }, 0.35);
  if (perf) intro.from(perf, { autoAlpha: 0, y: 12, duration: 0.6, ease: ease.soft }, 0.9);

  if (bowl && img) {
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(bowl);
    const rot = gsap.quickTo(img, 'rotation', { duration: 0.9, ease: ease.soft });
    const tx = gsap.quickTo(img, 'xPercent', { duration: 0.9, ease: ease.soft });
    const ty = gsap.quickTo(img, 'yPercent', { duration: 0.9, ease: ease.soft });
    let pos = 0;
    const tick = () => {
      if (!visible || !intro.progress || intro.progress() < 1) return;
      rot(ticket.x * 7); tx(ticket.x * -3); ty(ticket.y * -3);
      // Imprimante : la perforation avance avec le défilement, immobile au repos.
      pos = (pos + (Math.min(ticket.v, 40) * 6) * gsap.ticker.deltaRatio() / 60) % 12;
      perf?.style.setProperty('--perf', pos.toFixed(2));
    };
    gsap.ticker.add(tick);
    cleanups.push(() => { gsap.ticker.remove(tick); io.disconnect(); });
  }

  // 2. Signature : section épinglée, le bol se compose étape par étape (bureau) ; au téléphone,
  // chaque étape se remplit en entrant dans la bande horizontale.
  const section = document.querySelector<HTMLElement>('[data-compose-section]');
  const compose = document.querySelector<HTMLElement>('[data-compose]');
  if (section && compose) {
    const steps = [...section.querySelectorAll<HTMLElement>('.step')];
    const pics = steps.map((s) => s.querySelector<HTMLElement>('.step__pic')!);
    const lines = [...compose.querySelectorAll<HTMLElement>('.compose__line')];
    const total = compose.querySelector<HTMLElement>('[data-total]');
    compose.dataset.live = '';
    const mm = gsap.matchMedia();
    mm.add('(min-width: 60rem)', () => {
      ticket.fill = 0; render(lines, total, compose);
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section, start: 'top top', end: () => '+=' + Math.round(innerHeight * 2.2),
          pin: true, scrub: 0.6, invalidateOnRefresh: true,
          onUpdate: (st) => { ticket.fill = st.progress; render(lines, total, compose); },
        },
      });
      steps.forEach((s, i) => {
        tl.fromTo(s.querySelector('h3'), { opacity: 0.5 }, { opacity: 1, duration: 0.25 }, i)
          .fromTo(pics[i], { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9 }, i);
      });
      return () => { ticket.fill = 1; render(lines, total, compose); };
    });
    mm.add('(max-width: 59.99rem)', () => {
      ticket.fill = 1; render(lines, total, compose);
      pics.forEach((p) => gsap.fromTo(p, { clipPath: 'inset(100% 0% 0% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: ease.out,
        scrollTrigger: { trigger: section, start: 'top 75%', once: true },
        delay: pics.indexOf(p) * 0.08,
      }));
    });
    cleanups.push(() => { mm.revert(); delete compose.dataset.live; ticket.fill = 1; });
  }

  return () => cleanups.forEach((c) => c());
});
