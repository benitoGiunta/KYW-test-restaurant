// Module pilote du concept « Deux services » (patterns.md § 1). Une variable : l'HEURE de la journée (11 h à 23 h).
// Sources : la progression du défilement (la page se lit comme une journée), une dérive de repos (startIdle : la
// journée continue quand le visiteur ne fait rien) et le pointeur sur la frise du hero (il « montre » une heure).
// Distribution : marqueurs des frises (variable --p), libellé de l'heure, service courant sur <html data-service>,
// et le relais par clip-path des bandes de midi qui se retirent sur la nuit. Une seule horloge : gsap.ticker.
import { gsap } from 'gsap';
import { onPage, scrollState, prefersReducedMotion, ease } from '../engine';

const A = 11, B = 23; // bornes de toutes les frises
const VITESSE = 0.25; // heures par seconde au repos (la journée en 48 s)
const REPOS = 1.2; // secondes sans geste avant la dérive
const DUREE = 4.5; // la dérive s'arrête d'elle-même (pas de boucle sans fin)

let plage: [number, number] = [A, B];
let derive = 0;
let affiche = 16.5;
let dernierY = 0;
let calme = 0; // secondes depuis le dernier geste
let pointe: number | null = null; // heure montrée par le pointeur
let visible = false; // une frise vivante est à l'écran
let marques: HTMLElement[] = [];
let textes: HTMLElement[] = [];
let dernierService = '';
let dernierTexte = '';

export const formatHeure = (h: number) => {
  const t = Math.round(h * 12) / 12; // pas de 5 minutes
  const hh = Math.floor(t);
  const mm = Math.round((t - hh) * 60);
  return mm ? `${hh} h ${String(mm).padStart(2, '0')}` : `${hh} h`;
};
const serviceDe = (h: number) => (h >= 12 && h < 14.5 ? 'midi' : h >= 18.5 && h < 22 ? 'soir' : h >= 14.5 && h < 18.5 ? 'entre' : 'ferme');

function ecrire(h: number) {
  const p = ((h - A) / (B - A)).toFixed(4);
  for (const m of marques) m.style.setProperty('--p', p);
  const t = formatHeure(h);
  if (t !== dernierTexte) { dernierTexte = t; for (const x of textes) x.textContent = t; }
  const s = serviceDe(h);
  if (s !== dernierService) { dernierService = s; document.documentElement.dataset.service = s; }
}

function tick(_time: number, deltaMs: number) {
  const dt = Math.min(deltaMs, 100) / 1000;
  const { y, progress } = scrollState();
  if (Math.abs(y - dernierY) > 0.5) calme = 0; else calme += dt;
  dernierY = y;
  if (visible && calme > REPOS && calme < REPOS + DUREE && pointe === null) derive += dt * VITESSE; // startIdle : seulement à l'écran, 4,5 s au plus
  const [p0, p1] = plage;
  const cible = pointe ?? p0 + gsap.utils.wrap(0, p1 - p0, progress * (p1 - p0) + derive);
  const ecart = cible - affiche;
  affiche = Math.abs(ecart) > 4 ? cible : affiche + ecart * Math.min(1, dt * 8); // un retour de bouclage saute
  ecrire(affiche);
}

/** Entrée de repos : la dérive démarre après REPOS secondes sans geste, en pause hors écran. */
function startIdle(frises: HTMLElement[]) {
  if (!frises.length) { visible = false; return () => {}; }
  const io = new IntersectionObserver((e) => { visible = e.some((x) => x.isIntersecting); });
  frises.forEach((f) => io.observe(f));
  return () => io.disconnect();
}

function pointeur(frise: HTMLElement) {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {};
  const barre = frise.querySelector<HTMLElement>('.journee__frise')!;
  const move = (e: PointerEvent) => {
    const r = barre.getBoundingClientRect();
    pointe = A + gsap.utils.clamp(0, 1, (e.clientX - r.left) / r.width) * (B - A);
    calme = 0;
  };
  const sortie = () => { pointe = null; derive = affiche - plage[0] - scrollState().progress * (plage[1] - plage[0]); };
  frise.addEventListener('pointermove', move);
  frise.addEventListener('pointerleave', sortie);
  return () => { frise.removeEventListener('pointermove', move); frise.removeEventListener('pointerleave', sortie); };
}

export function setupService() {
  if (prefersReducedMotion()) return; // repli statique : marqueur à 16 h 30, aucun relais
  gsap.ticker.add(tick);
  onPage(({ intro }) => {
    marques = [...document.querySelectorAll<HTMLElement>('[data-heure-marque]')];
    textes = [...document.querySelectorAll<HTMLElement>('[data-heure-texte]')];
    const p404 = document.body.dataset.page === '404';
    plage = p404 ? [14.5, 18.5] : [A, B]; // la 404 erre entre les deux services
    derive = p404 ? 1 : 0;
    affiche = plage[0] + derive;
    pointe = null; calme = 0; dernierService = ''; dernierTexte = '';
    ecrire(affiche);
    const frises = [...document.querySelectorAll<HTMLElement>('[data-journee]')];
    const finIdle = startIdle(frises);
    const finPointeurs = frises.map(pointeur);
    // Intro : la journée se trace de gauche à droite (le temps passe), puis le marqueur se pose.
    frises.forEach((f) => {
      intro.fromTo(f.querySelector('.journee__frise'), { clipPath: 'inset(-3rem 100% -1rem -4rem)' }, { clipPath: 'inset(-3rem -4rem -1rem -4rem)', duration: 1.1, ease: ease.inOut }, 0.35);
      intro.fromTo(f.querySelectorAll('.journee__leg'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: ease.out, stagger: 0.08 }, 0.9);
    });
    // Signature : la bande de midi se retire vers la droite, dans le sens de la frise, et laisse la nuit du soir.
    document.querySelectorAll<HTMLElement>('[data-relais]').forEach((el) => {
      gsap.fromTo(el, { clipPath: 'inset(0% 0% 0% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 100%)', ease: 'none',
        scrollTrigger: { trigger: el, start: 'bottom 55%', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
      });
    });
    return () => { finIdle(); finPointeurs.forEach((f) => f()); marques = []; textes = []; visible = false; };
  });
}
