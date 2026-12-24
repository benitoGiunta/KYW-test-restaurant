// Module pilote « La ligne lue ». Une variable : la ligne de lecture (45 % de la fenêtre).
// Dans chaque registre, la règle jaune surligne la ligne que croise la lecture ; le pointeur
// et le focus clavier la déplacent ; au repos, un trait d'encre (le doigt) suit la ligne
// surlignée à vitesse constante, puis s'arrête 5 s après le changement de ligne. Une horloge : gsap.ticker.
// Hors écran, un registre est en pause ; en mouvement réduit, rien ne tourne (CSS statique).
import { gsap } from 'gsap';
import { ease, isTouch, onPage, prefersReducedMotion } from '../engine';

type Registre = {
  el: HTMLElement;
  rows: HTMLElement[];
  cur: number; // ligne surlignée
  force: number; // ligne imposée par le pointeur ou le focus (-1 : la lecture décide)
  fx: number; // position du doigt
  repos: number; // temps de dérive écoulé sur la ligne (ms)
  px: number | null; // abscisse du pointeur dans le registre
  dirty: boolean;
};

const LECTURE = 0.45;
const VITESSE = 64; // px par seconde
const DOIGT = 64; // largeur du trait d'encre (4rem)
const DERIVE = 5000; // ms : aucun mouvement automatique au-delà (WCAG 2.2.2)

function aller(r: Registre, i: number, remesure = false) {
  if (i === r.cur && !remesure) return;
  const row = r.rows[i];
  r.rows[r.cur]?.classList.remove('is-lue');
  row.classList.add('is-lue');
  const vars = { '--ry': `${row.offsetTop}px`, '--rh': `${row.offsetHeight}px` };
  if (r.cur < 0 || remesure) gsap.set(r.el, vars);
  else gsap.to(r.el, { ...vars, duration: 0.6, ease: ease.out, overwrite: 'auto' });
  r.cur = i;
  r.repos = 0;
  r.fx = 0;
}

export function initRegle() {
  onPage(({ intro }) => {
    if (prefersReducedMotion()) return;

    // Intro : le surligneur passe sous le titre (le titre est peint dès le premier frame).
    const hl = gsap.utils.toArray<HTMLElement>('.hl');
    if (hl.length) intro.fromTo(hl, { '--hl': 0 }, { '--hl': 1, duration: 1.1, ease: ease.out, stagger: 0.06 }, 0.15);

    const regs: Registre[] = gsap.utils.toArray<HTMLElement>('.registre')
      .map((el) => ({
        el,
        rows: [...el.children]
          .map((c) => (c.matches('.ligne') ? c : c.querySelector('.ligne')) as HTMLElement | null)
          .filter((x): x is HTMLElement => !!x),
        cur: -1, force: -1, fx: 0, repos: 0, px: null, dirty: true,
      }))
      .filter((r) => r.rows.length > 1);
    if (!regs.length) return;

    const off: (() => void)[] = [];
    const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement, type: K, fn: (e: HTMLElementEventMap[K]) => void) => {
      el.addEventListener(type, fn);
      off.push(() => el.removeEventListener(type, fn));
    };

    regs.forEach((r) => {
      r.el.classList.add('has-regle');
      const viser = (e: Event) => {
        const i = r.rows.indexOf((e.target as Element).closest('.ligne') as HTMLElement);
        if (i >= 0) { r.force = i; aller(r, i); }
      };
      const relacher = () => { r.force = -1; r.px = null; r.dirty = true; };
      if (!isTouch()) {
        on(r.el, 'pointermove', (e) => { viser(e); r.px = e.clientX - r.el.getBoundingClientRect().left - DOIGT / 2; });
        on(r.el, 'pointerleave', relacher);
      }
      on(r.el, 'focusin', viser);
      on(r.el, 'focusout', relacher);
    });

    let lastY = NaN, lastW = 0, lastH = 0;
    const tick = (_t: number, dt: number) => {
      const vh = innerHeight;
      const resized = innerWidth !== lastW || vh !== lastH;
      const moved = resized || scrollY !== lastY;
      lastY = scrollY; lastW = innerWidth; lastH = vh;
      for (const r of regs) {
        const b = r.el.getBoundingClientRect();
        if (b.bottom < 0 || b.top > vh) continue; // pause hors écran
        if (r.force < 0 && (moved || r.dirty)) {
          const y = vh * LECTURE - b.top;
          const i = r.rows.findIndex((row) => y < row.offsetTop + row.offsetHeight);
          aller(r, i < 0 ? r.rows.length - 1 : i, resized);
          r.dirty = false;
        }
        const max = Math.max(1, r.el.clientWidth - DOIGT);
        const pas = Math.min(dt, 50);
        if (r.px !== null) r.fx += (gsap.utils.clamp(0, max, r.px) - r.fx) * 0.18;
        else if (r.repos < DERIVE) {
          r.repos += pas;
          r.fx = Math.min(max, r.fx + (VITESSE * pas) / 1000);
        }
        r.el.style.setProperty('--fx', `${r.fx.toFixed(1)}px`);
      }
    };
    gsap.ticker.add(tick);
    document.fonts?.ready.then(() => { lastW = 0; }); // polices chargées : remesurer les lignes

    return () => {
      gsap.ticker.remove(tick);
      off.forEach((f) => f());
      regs.forEach((r) => { r.el.classList.remove('has-regle'); r.rows.forEach((row) => row.classList.remove('is-lue')); });
    };
  });
}
