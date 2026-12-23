// Module pilote « Quarante ». Une variable : le numéro choisi (1 à 40), avec deux entrées de repos.
//   - au défilement de la carte, la ligne qui passe au milieu de l'écran devient le numéro choisi (compteur du rail) ;
//   - au survol d'une ligne (bureau), le numéro choisi s'imprime sur un ticket de comptoir qui suit le curseur ;
//   - au repos, le tampon d'encre du grand nombre (accueil, 404) dérive quelques secondes autour de son repère, poussé par
//     le pointeur (ou par la vitesse de défilement au toucher) : un tampon jamais tout à fait calé, comme sur la boîte.
// Une seule horloge (gsap.ticker), rien au niveau module qui touche le DOM, tout le code de page dans onPage().
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, onScroll, isTouch, prefersReducedMotion, ease } from '../engine';

export const idle = { t: 0, x: 0, y: 0 };
export const etat = { n: 0 };

/** Entrée de repos : temps lent et pointeur retardé (ou vitesse de défilement au toucher). Une fois. */
export function startIdle() {
  if (prefersReducedMotion()) return; // le tampon reste à son décalage dessiné en CSS
  const touch = isTouch();
  const aim = { x: 0, y: 0 };
  if (touch) onScroll(({ velocity }) => { aim.y = gsap.utils.clamp(-0.5, 0.5, velocity / 40); });
  else addEventListener('pointermove', (e) => { aim.x = e.clientX / innerWidth - 0.5; aim.y = e.clientY / innerHeight - 0.5; }, { passive: true });
  gsap.ticker.add((t) => {
    const r = gsap.ticker.deltaRatio();
    if (touch) aim.y *= Math.pow(0.9, r);
    const k = 1 - Math.pow(0.95, r);
    idle.t = t; idle.x += (aim.x - idle.x) * k; idle.y += (aim.y - idle.y) * k;
  });
}

const deuxChiffres = (n: number) => String(n).padStart(2, '0');

function choisir(n: number) {
  if (n === etat.n) return;
  etat.n = n;
  document.querySelectorAll<HTMLElement>('[data-compteur]').forEach((el) => { el.textContent = deuxChiffres(n); });
}

export function startQuarante() {
  // 1. Tampon d'encre : copie décorative (aria-hidden) du grand nombre, qui dérive 4,5 s puis suit le pointeur.
  onPage(({ intro }) => {
    if (prefersReducedMotion()) return;
    const encres = [...document.querySelectorAll<HTMLElement>('[data-encre]')];
    if (!encres.length) return;
    const amp = { v: 0 }; // 0 = calé sur le nombre, 1 = décalage complet (l'intro « tamponne »)
    const pos = encres.map((el) => ({ x: gsap.quickSetter(el, 'x', 'px'), y: gsap.quickSetter(el, 'y', 'px') }));
    let t0 = -1;
    const tick = () => {
      if (t0 < 0) t0 = idle.t;
      const a = Math.min(idle.t - t0, 4.5) * 0.55; // dérive de repos arrêtée après 4,5 s ; le pointeur reste suivi
      encres.forEach((el, i) => {
        const r = (el.offsetHeight || 300) * 0.018 * amp.v; // ~6 px sur un 40 de 330 px
        pos[i].x(Math.cos(a) * r + idle.x * r * 1.6);
        pos[i].y(Math.sin(a) * r + idle.y * r * 1.6);
      });
    };
    const vus = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? vus.add(e.target) : vus.delete(e.target)));
      vus.size ? gsap.ticker.add(tick) : gsap.ticker.remove(tick);
    });
    encres.forEach((el) => io.observe(el));
    intro.to(amp, { v: 1, duration: 1.1, ease: ease.out }, 0.25);
    return () => { io.disconnect(); gsap.ticker.remove(tick); };
  });

  // 2. Compteur de la carte : la pizza qui passe au milieu de l'écran devient le numéro choisi.
  onPage(() => {
    const lignes = [...document.querySelectorAll<HTMLElement>('.plat[data-n]')];
    if (!lignes.length) return;
    etat.n = -1; choisir(0);
    // Une seule lecture : dernière ligne passée sous le repère à 55 % de l'écran : sûre aussi après un saut de défilement
    // (les repères par ligne sautent des bascules sur téléphone).
    const lire = () => {
      const repere = innerHeight * 0.55;
      let n = 0;
      for (const li of lignes) { if (li.getBoundingClientRect().top <= repere) n = +li.dataset.n!; else break; }
      choisir(n);
    };
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: lire, onRefresh: lire });
    // Polices et mise en page tardives (téléphone bridé) décalent les repères : recalcule-les une fois stable.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  });

  // 3. Ticket de comptoir qui suit le curseur sur les lignes de pizzas (bureau, pointeur fin).
  onPage(() => {
    const ticket = document.querySelector<HTMLElement>('.ticket');
    const listes = [...document.querySelectorAll<HTMLElement>('[data-index]')];
    if (!ticket || !listes.length || isTouch() || prefersReducedMotion()) return;
    const tn = ticket.querySelector<HTMLElement>('[data-ticket-n]')!;
    const tnom = ticket.querySelector<HTMLElement>('[data-ticket-nom]')!;
    const tprix = ticket.querySelector<HTMLElement>('[data-ticket-prix]')!;
    const x = gsap.quickTo(ticket, 'x', { duration: 0.6, ease: ease.soft });
    const y = gsap.quickTo(ticket, 'y', { duration: 0.6, ease: ease.soft });
    const rot = gsap.quickTo(ticket, 'rotation', { duration: 0.8, ease: ease.soft });
    let px = 0, py = 0, lastX = 0, visible = false, actif: HTMLElement | null = null;
    const montrer = (li: HTMLElement) => {
      if (li === actif && visible) return;
      actif = li;
      tn.textContent = deuxChiffres(+li.dataset.n!);
      tnom.textContent = li.querySelector('.plat__nom')?.textContent ?? '';
      tprix.textContent = li.querySelector('.plat__prix')?.textContent ?? '';
      choisir(+li.dataset.n!);
      gsap.fromTo(tn, { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.35, ease: ease.soft, overwrite: true });
      if (!visible) { visible = true; gsap.to(ticket, { autoAlpha: 1, scale: 1, duration: 0.45, ease: ease.out, overwrite: 'auto' }); }
    };
    const cacher = () => {
      if (!visible) return;
      visible = false; actif = null;
      gsap.to(ticket, { autoAlpha: 0, scale: 0.85, duration: 0.3, ease: ease.soft, overwrite: 'auto' });
    };
    const bouge = (e: PointerEvent) => {
      px = e.clientX; py = e.clientY;
      x(px); y(py); rot(gsap.utils.clamp(-10, 10, (px - lastX) * 0.5)); lastX = px;
      const li = (e.target as HTMLElement).closest<HTMLElement>('[data-index] .plat[data-n]');
      li ? montrer(li) : cacher();
    };
    gsap.set(ticket, { x: innerWidth / 2, y: innerHeight / 2, scale: 0.85 });
    addEventListener('pointermove', bouge, { passive: true });
    // pointerleave ne part pas quand la page défile sous un pointeur immobile : vérifier au défilement.
    const off = onScroll(() => {
      const li = document.elementFromPoint(px, py)?.closest<HTMLElement>('[data-index] .plat[data-n]');
      li ? (visible && montrer(li)) : cacher();
    });
    return () => { removeEventListener('pointermove', bouge); off(); };
  });
}
