// Module pilote « La Balade » (patterns.md § 1). Une variable : la longueur de sentier parcourue,
// tirée du défilement (le marcheur se tient à 62 % de la fenêtre), penchée vers le pointeur,
// et un terme de repos (les pas en pointillé avancent devant le marcheur, le point respire).
// Elle trace le trait écarlate, place le marcheur, allume les bornes et, sur l'accueil,
// compte les mètres de « 0 m La porte » à « 200 m La Villa Barabas ».
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, scrollState, prefersReducedMotion, ease } from '../engine';
import { idle } from './idle';

const VISEE = 0.62; // hauteur du marcheur dans la fenêtre
type Borne = { el: HTMLElement; y: number; on: boolean };

let main: HTMLElement | null = null;
let reste: HTMLElement | null = null;
let point: HTMLElement | null = null;
let label: HTMLElement | null = null;
let setTrace: ((v: number) => void) | null = null;
let setPas: ((v: number) => void) | null = null;
let top = 0, H = 0, m0 = -1, m1 = -1, hors = false, lastM = '';
let bornes: Borne[] = [];
// Repos borné à un cycle de respiration (3,7 s, sous 5 s) : pas de boucle sans fin.
let debut: number | null = null;
const repos = () => Math.min(idle.t - (debut ??= idle.t), (2 * Math.PI) / 1.7);
const etat = { trace: 0 }; // 0 → 1 pendant l'intro : le sentier se dessine depuis la porte

function mesurer() {
  if (!main) return;
  top = main.getBoundingClientRect().top + scrollY;
  H = main.offsetHeight;
  bornes = [...main.querySelectorAll<HTMLElement>('.borne')].map((el) => ({ el, y: el.getBoundingClientRect().top + scrollY - top + 6, on: el.classList.contains('is-on') }));
  const a = bornes.find((b) => b.el.dataset.m === '0');
  const z = bornes.find((b) => b.el.dataset.m === '200');
  m0 = a ? a.y : -1; m1 = z ? z.y : -1;
}

function appliquer() {
  if (!main || !setTrace || !setPas) return;
  const y = scrollState().y;
  if (y + innerHeight < top || y > top + H) return; // sentier hors écran : rien à peindre
  const vise = y + innerHeight * VISEE - top + idle.y * 48; // le marcheur penche vers le pointeur
  const len = hors ? 0 : gsap.utils.clamp(0, H, vise) * etat.trace;
  setTrace(len / H);
  setPas(len);
  if (reste) reste.style.backgroundPositionY = `${(repos() * 27) % 12}px`; // les pas avancent, 27 px/s
  if (point) point.style.setProperty('--souffle', (1 + 1.2 * (0.5 + 0.5 * Math.sin(repos() * 1.7))).toFixed(3));
  for (const b of bornes) {
    const on = len >= b.y;
    if (on !== b.on) { b.on = on; b.el.classList.toggle('is-on', on); }
  }
  if (label && m0 >= 0 && m1 > m0) {
    const m = `${Math.round(gsap.utils.clamp(0, 1, (len - m0) / (m1 - m0)) * 200)} m`;
    if (m !== lastM) { label.textContent = m; lastM = m; }
  }
}

export function startSentier() {
  if (prefersReducedMotion()) return; // repli statique : trait fixe, bornes pleines (site.css)
  ScrollTrigger.addEventListener('refresh', mesurer);
  onPage(({ intro }) => {
    main = document.getElementById('main');
    const s = main?.querySelector<HTMLElement>('.sentier');
    if (!main || !s) return;
    const trace = s.querySelector<HTMLElement>('.sentier__trace')!;
    const pas = s.querySelector<HTMLElement>('.sentier__pas')!;
    reste = s.querySelector('.sentier__reste');
    point = s.querySelector('.sentier__point');
    label = document.body.dataset.page === 'accueil' ? s.querySelector('.sentier__m') : null;
    hors = !!main.querySelector('[data-hors]');
    lastM = '';
    setTrace = gsap.quickSetter(trace, 'scaleY') as (v: number) => void;
    setPas = gsap.quickSetter(pas, 'y', 'px') as (v: number) => void;
    etat.trace = 0;
    mesurer();
    intro.to(etat, { trace: 1, duration: 1.6, ease: ease.out }, 0.15);
    debut = null;
    gsap.ticker.add(appliquer);
    return () => { gsap.ticker.remove(appliquer); main = reste = point = label = null; setTrace = setPas = null; bornes = []; };
  });
}
