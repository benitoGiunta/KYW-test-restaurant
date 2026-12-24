// Module pilote « La journée continue » (patterns.md § 1). Une variable : l'heure de la journée, 8 h 30 à 21 h 30.
// Sources : le défilement de la page (la page est la journée), le pointeur (on pointe une heure sur la règle,
// et une légère avance ou un léger retard selon la position du pointeur), le repos (un passage de la trotteuse).
// Consommateurs : chaque règle de la page (curseur, étiquette d'heure, bande allumée, trotteuse, repère « maintenant »).
// Mouvement réduit : ni défilement ni trotteuse ; le curseur se pose sur l'heure réelle de Bruxelles.
import { gsap } from 'gsap';
import { ease, isTouch, onPage, onScroll, prefersReducedMotion } from '../engine';
import { idle } from './idle';
import { plageDuJour } from '../data/site';

const D = 8.5, F = 21.5, SPAN = F - D;
const ratio = (h: number) => gsap.utils.clamp(0, 1, (h - D) / SPAN);

type Regle = {
  el: HTMLElement; bandes: { el: HTMLElement; de: number; a: number }[]; heure: HTMLElement | null;
  cur: number; pointe: number | null; vu: boolean; intro: { k: number }; texte: string;
};

let regles: Regle[] = [];
let debut = D; // heure du haut de page : maintenant si c'est ouvert, sinon 8 h 30
let cible = D; // heure issue du défilement : le reste de la journée, de debut à 21 h 30
let passage = -1; // instant de départ du passage unique de la trotteuse (remis à -1 à chaque page)

/** Heure décimale à Bruxelles, quel que soit le fuseau du visiteur. */
export function heureBruxelles(d = new Date()) {
  const p = new Intl.DateTimeFormat('fr-BE', { timeZone: 'Europe/Brussels', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(d);
  const v = (t: string) => Number(p.find((x) => x.type === t)?.value ?? 0);
  return v('hour') + v('minute') / 60;
}

/** Jour civil à Bruxelles (année, mois 1-12, jour). */
function dateBruxelles(d = new Date()) {
  const p = new Intl.DateTimeFormat('fr-BE', { timeZone: 'Europe/Brussels', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(d);
  const v = (t: string) => Number(p.find((x) => x.type === t)?.value ?? 0);
  return { a: v('year'), m: v('month'), j: v('day') };
}

/** Prochaine ouverture strictement après maintenant : { aujourdhui, jour (texte), h }. */
function prochaineOuverture(now: number) {
  const { a, m, j } = dateBruxelles();
  const aujourdhui = plageDuJour(m, j);
  if (aujourdhui && now < aujourdhui[0]) return { demain: false, d: new Date(Date.UTC(a, m - 1, j, 12)), h: aujourdhui[0] };
  for (let i = 1; i <= 7; i++) {
    const d = new Date(Date.UTC(a, m - 1, j + i, 12));
    const pl = plageDuJour(d.getUTCMonth() + 1, d.getUTCDate());
    if (pl) return { demain: i === 1, d, h: pl[0] };
  }
  return { demain: false, d: new Date(Date.UTC(a, m - 1, j + 1, 12)), h: D };
}

export function formatHeure(h: number) {
  const m = Math.round((h % 1) * 12) * 5; // pas de 5 minutes
  const H = Math.floor(h) + (m === 60 ? 1 : 0);
  const mm = m === 60 ? 0 : m;
  return mm ? `${H}\u00a0h\u00a0${String(mm).padStart(2, '0')}` : `${H}\u00a0h`;
}

function poser(r: Regle, h: number, trot: number) {
  r.el.style.setProperty('--h', ratio(h).toFixed(4));
  r.el.style.setProperty('--t', trot.toFixed(4));
  const txt = formatHeure(h);
  if (r.heure && txt !== r.texte) { r.heure.textContent = txt; r.texte = txt; }
  for (const b of r.bandes) b.el.classList.toggle('is-on', h >= b.de && h < b.a);
}

function tick() {
  const k = 1 - Math.pow(0.88, gsap.ticker.deltaRatio());
  // la trotteuse traverse la règle une seule fois à l’arrivée sur la page (4,5 s), sans boucle
    if (passage < 0) passage = idle.t;
    const trot = Math.min(1, (idle.t - passage) / 4.5);
  for (const r of regles) {
    if (!r.vu) continue;
    const but = r.pointe ?? gsap.utils.clamp(D, F, cible + idle.x * 0.6); // ± 18 min selon le pointeur
    r.cur += (but - r.cur) * k;
    poser(r, D + (r.cur - D) * r.intro.k, trot);
  }
}

export function startJournee() {
  const reduit = prefersReducedMotion();
  if (!reduit) {
    onScroll(({ progress }) => { cible = debut + (F - debut) * gsap.utils.clamp(0, 1, progress); });
    gsap.ticker.add(tick);
  }

  onPage(({ intro }) => {
    const now = heureBruxelles();
    const { m: mois, j: jourN } = dateBruxelles();
    const plage = plageDuJour(mois, jourN);
    const ouvert = !!plage && now >= plage[0] && now < plage[1];

    const etat = document.querySelector<HTMLElement>('[data-etat]');
    if (etat) {
      etat.textContent = ouvert
        ? `Il est ${formatHeure(now)} à Jambes : c’est ouvert jusqu’à ${formatHeure(plage![1])}.`
        : (() => {
            const n = prochaineOuverture(now);
            const quand = n.d.getTime() === Date.UTC(dateBruxelles().a, mois - 1, jourN, 12) ? 'aujourd’hui'
              : n.demain ? 'demain' : new Intl.DateTimeFormat('fr-BE', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long' }).format(n.d).replace(/ /g, '\u00a0');
            return `Il est ${formatHeure(now)} à Jambes : c’est fermé, réouverture ${quand} à ${formatHeure(n.h)}.`;
          })();
      etat.hidden = false;
    }

    regles = [...document.querySelectorAll<HTMLElement>('[data-regle=""]')].map((el) => ({
      el,
      bandes: [...el.querySelectorAll<HTMLElement>('.regle__bande')].map((b) => ({ el: b, de: +b.dataset.de!, a: +b.dataset.a! })),
      heure: el.querySelector<HTMLElement>('.regle__heure'),
      cur: D, pointe: null, vu: false, intro: { k: 1 }, texte: '',
    }));

    for (const r of regles) {
      const m = r.el.querySelector<HTMLElement>('.regle__maintenant');
      if (m) { m.hidden = !ouvert; r.el.style.setProperty('--now', ratio(now).toFixed(4)); }
      if (reduit) poser(r, ouvert ? now : D, 0);
    }
    if (reduit) return;

    // Haut de page = maintenant : défiler fait courir le reste de la journée jusqu'à la fermeture.
    // Intro : sur les règles du premier écran, le curseur part de 8 h 30 et pointe l'heure ; les graduations se posent.
    debut = ouvert ? now : D;
    cible = debut;
    for (const r of regles) r.cur = debut;
    passage = -1;
    const premiers = regles.filter((r) => r.el.getBoundingClientRect().top < innerHeight);
    for (const r of premiers) {
      r.intro.k = 0;
      intro.to(r.intro, { k: 1, duration: 1.4, ease: ease.out }, 0.25);
      intro.fromTo(r.el.querySelectorAll('.regle__graduations li'), { autoAlpha: 0, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.04, ease: ease.soft }, 0.2);
    }

    // Visibilité : la règle ne calcule que sur écran (IntersectionObserver, pas de listener de défilement).
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const r = regles.find((x) => x.el === e.target);
      if (r) r.vu = e.isIntersecting;
    }));
    regles.forEach((r) => io.observe(r.el));

    // Pointer une heure : le curseur suit le pointeur sur la piste (pointeur fin seulement).
    const offs: (() => void)[] = [];
    if (!isTouch()) for (const r of regles) {
      const piste = r.el.querySelector<HTMLElement>('.regle__piste');
      if (!piste) continue;
      const move = (e: PointerEvent) => {
        const b = piste.getBoundingClientRect();
        r.pointe = D + SPAN * gsap.utils.clamp(0, 1, (e.clientX - b.left) / b.width);
        r.el.classList.add('is-pointee');
      };
      const out = () => { r.pointe = null; r.el.classList.remove('is-pointee'); };
      r.el.addEventListener('pointermove', move);
      r.el.addEventListener('pointerleave', out);
      offs.push(() => { r.el.removeEventListener('pointermove', move); r.el.removeEventListener('pointerleave', out); });
    }

    return () => { io.disconnect(); offs.forEach((f) => f()); regles = []; };
  });
}
