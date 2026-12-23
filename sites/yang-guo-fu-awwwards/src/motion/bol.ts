// Module pilote « le bol » : une seule variable, le geste en cours (0 à 3, chapitre de la narration),
// distribuée à tout ce qui porte le concept : compteur collant, barre des quatre gestes, geste actif,
// vapeur du bol (plus dense au geste « Composer »). Entrée de repos : la vapeur monte en continu
// au-dessus du bol du hero pendant 4,8 s (gsap.ticker, en pause hors écran, immobile en mouvement réduit) et se
// penche vers le pointeur (au toucher : vitesse de défilement).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, onScroll, ease, isTouch, prefersReducedMotion } from '../engine';

export const idle = { t: 0, x: 0, v: 0 };
let geste = 0; // la variable du concept

export function startIdle() {
  if (prefersReducedMotion()) return; // tout reste à zéro : la vapeur dessinée est statique
  const touch = isTouch();
  let aim = 0;
  if (touch) onScroll(({ velocity }) => { aim = gsap.utils.clamp(-0.5, 0.5, velocity / 40); });
  else addEventListener('pointermove', (e) => { aim = e.clientX / innerWidth - 0.5; }, { passive: true });
  gsap.ticker.add((t) => {
    const r = gsap.ticker.deltaRatio();
    if (touch) aim *= Math.pow(0.9, r);
    idle.t = t;
    idle.x += (aim - idle.x) * (1 - Math.pow(0.95, r));
  });
}

// Vapeur : chaque volute monte à vitesse constante et revient par le bas (wrap), puis s’arrête à 4,8 s.
function vapeur(root: HTMLElement) {
  const volutes = [...root.querySelectorAll<HTMLElement>('[data-volute]')];
  if (!volutes.length || prefersReducedMotion()) return () => {};
  const wrap = gsap.utils.wrap(0, 1);
  const sets = volutes.map((v) => ({ y: gsap.quickSetter(v, 'yPercent'), x: gsap.quickSetter(v, 'xPercent'), o: gsap.quickSetter(v, 'opacity') }));
  let visible = true;
  const st = ScrollTrigger.create({ trigger: root, start: 'top bottom', end: 'bottom top', onToggle: (s) => { visible = s.isActive; } });
  let debut = -1; // la montée dure moins de 5 s, puis les volutes restent posées
  const tick = () => {
    if (!visible) return;
    if (debut < 0) debut = idle.t;
    if (idle.t - debut > 4.8) { gsap.ticker.remove(tick); return; }
    const dense = 0.75 + geste * 0.08;
    sets.forEach((s, i) => {
      const p = wrap(idle.t * 0.09 + i / sets.length); // 0 en bas, 1 en haut
      s.y(-p * 38);
      s.x(Math.sin(idle.t * 0.7 + i * 2.1) * 3 + idle.x * 14 * p);
      s.o(Math.sin(p * Math.PI) * dense);
    });
  };
  gsap.ticker.add(tick);
  return () => { gsap.ticker.remove(tick); st.kill(); };
}

// Chapitres : chaque geste qui passe le milieu de l'écran devient la variable.
function chapitres(section: HTMLElement) {
  const items = [...section.querySelectorAll<HTMLElement>('.geste')];
  const piste = section.querySelector<HTMLElement>('[data-compteur-piste]');
  const verbe = section.querySelector<HTMLElement>('[data-compteur-verbe]');
  const segments = [...section.querySelectorAll<HTMLElement>('[data-segment]')];
  const apply = (i: number) => {
    geste = i;
    items.forEach((el, k) => el.classList.toggle('is-actif', k === i));
    segments.forEach((el, k) => el.classList.toggle('is-on', k <= i));
    if (verbe && items[i]) verbe.textContent = items[i].querySelector('.geste__verbe')?.textContent ?? '';
    if (piste) gsap.to(piste, { yPercent: -25 * i, duration: 0.7, ease: ease.out, overwrite: true });
  };
  items.forEach((el, i) => ScrollTrigger.create({
    trigger: el, start: 'top 55%', end: 'bottom 55%', invalidateOnRefresh: true,
    onToggle: (s) => { if (s.isActive) apply(i); },
  }));
  apply(0);
}

export function startBol() {
  onPage(() => {
    geste = 0;
    const hero = document.querySelector<HTMLElement>('.hero');
    const section = document.querySelector<HTMLElement>('.gestes');
    if (section) chapitres(section);
    const stop = hero ? vapeur(hero) : () => {};
    return () => { stop(); };
  });
}
