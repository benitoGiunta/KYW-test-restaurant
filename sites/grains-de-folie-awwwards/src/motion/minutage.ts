// Module pilote « Le minutage » (patterns.md § 1). Une variable : l'heure de la soirée, en minutes depuis 16:00.
// - Le défilement fait avancer l'horloge de l'en-tête de 16:00 à 00:00 (compteur scrubbé, la signature).
// - À l'arrivée, l'aiguille de la feuille de route du hero avance une fois jusqu'au cocktail (4,5 s)
//   puis s'arrête ; le pointeur la pousse de quelques minutes.
// - Chaque rail horaire (.tc) tire son filet orange à son arrivée, à l'heure dite.
// Une page peut épingler l'heure : data-state="--:--" (404, hors minutage).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, onScroll, ease, prefersReducedMotion } from '../engine';
import { idle } from './idle';

const DEBUT = 16 * 60;
const SOIREE = 8 * 60;
const PASSE = 4.5; // secondes : l'aiguille va jusqu'au cocktail puis s'arrête
const deux = (n: number) => String(n).padStart(2, '0');
export const hhmm = (m: number) => { const t = ((Math.floor(m) % 1440) + 1440) % 1440; return `${deux(Math.floor(t / 60))}:${deux(t % 60)}`; };
const enMinutes = (s: string) => { const [h, m] = s.split(':').map(Number); const v = h * 60 + m; return v < DEBUT ? v + 1440 : v; };

let horloge: HTMLElement | null = null;
let tete: HTMLElement | null = null; // l'en-tête : marque et liens s'écartent en descendant, l'horloge reste
let current = 0; // dernière progression de défilement (0..1)
const epingle = () => document.querySelector<HTMLElement>('[data-state]')?.dataset.state ?? null;

function apply(p: number) {
  if (!horloge) return;
  const txt = epingle() ?? hhmm(DEBUT + p * SOIREE);
  if (horloge.textContent !== txt) horloge.textContent = txt;
}

// La feuille de route du hero : cinq cellules, une aiguille, l'heure qu'elle lit.
function feuille() {
  const zone = document.querySelector<HTMLElement>('[data-feuille]');
  const ol = zone?.querySelector('ol');
  const aiguille = zone?.querySelector<HTMLElement>('.aiguille');
  const lab = aiguille?.querySelector<HTMLElement>('.aiguille__h');
  if (!zone || !ol || !aiguille || !lab) return;
  const cells = [...ol.querySelectorAll<HTMLElement>('li')];
  const bornes = cells.map((li) => enMinutes(li.querySelector('b')!.textContent!.trim()));
  bornes.push(DEBUT + SOIREE);
  let large = ol.clientWidth;
  let actif = -1;
  const poser = (x: number) => {
    const f = gsap.utils.wrap(0, 1, x);
    const i = Math.min(cells.length - 1, Math.floor(f * cells.length));
    const dans = f * cells.length - i;
    lab.textContent = hhmm(bornes[i] + (bornes[i + 1] - bornes[i]) * dans);
    aiguille.style.translate = `${(f * large).toFixed(1)}px 0`;
    if (i !== actif) { cells[actif]?.classList.remove('is-now'); cells[i].classList.add('is-now'); actif = i; }
  };
  const mesure = () => { large = ol.clientWidth; };
  addEventListener('resize', mesure);
  if (!idle.on) { poser(0.3); return () => removeEventListener('resize', mesure); } // réduit : l'aiguille posée sur le cocktail
  // Une seule passe de 16:00 vers le cocktail (4,5 s), puis l'aiguille s'arrête ; seul le pointeur la pousse ensuite.
  let ecoule = 0;
  let avant = idle.t;
  const lire = () => 0.02 + 0.28 * gsap.parseEase('power2.out')(Math.min(1, ecoule / PASSE));
  const tick = () => {
    ecoule += Math.min(0.1, idle.t - avant); avant = idle.t; // pas de saut au retour à l'écran
    poser(lire() + idle.x * 0.04);
  };
  let tourne = false;
  const marche = (on: boolean) => {
    if (on === tourne) return;
    tourne = on; avant = idle.t;
    on ? gsap.ticker.add(tick) : gsap.ticker.remove(tick);
  };
  poser(lire());
  gsap.from(aiguille.querySelector('.aiguille__trait'), { scaleY: 0, transformOrigin: '50% 0%', duration: 1.1, ease: ease.out, delay: 0.5 });
  const st = ScrollTrigger.create({ trigger: zone, start: 'top bottom', end: 'bottom top', onToggle: (s) => marche(s.isActive) });
  marche(st.isActive);
  return () => { marche(false); st.kill(); removeEventListener('resize', mesure); };
}

// Les rails horaires tirent leur filet orange en arrivant (scrub court, ease none).
function rails() {
  if (prefersReducedMotion()) return;
  document.querySelectorAll<HTMLElement>('.tc').forEach((tc) => {
    gsap.fromTo(tc, { '--b': 0 }, { '--b': 1, ease: 'none', scrollTrigger: { trigger: tc, start: 'top 92%', end: 'top 62%', scrub: 0.6, invalidateOnRefresh: true } });
  });
}

export function startMinutage() {
  onScroll(({ progress, y, velocity }) => {
    apply((current = progress));
    if (!tete) return;
    if (y < 120 || velocity < -0.5) tete.classList.remove('is-ecarte');
    else if (velocity > 0.5) tete.classList.add('is-ecarte');
  });
  onPage(() => {
    horloge = document.querySelector<HTMLElement>('[data-horloge]');
    tete = document.querySelector<HTMLElement>('.site-header');
    apply((current = 0));
    rails();
    const off = feuille();
    return () => { off?.(); horloge = null; tete = null; };
  });
}
