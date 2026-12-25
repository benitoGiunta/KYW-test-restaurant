// Signature « espacer » : sur l'accueil, l'interligne s'ouvre sous le verbe atteint et se referme sous le précédent.
// Le HTML statique est l'état ouvert (mobile, sans JS, mouvement réduit). Sous `html.motion` et sur grand écran,
// le CSS peint l'état de départ dès le premier rendu (aucun saut) ; ce module épingle la section (120 %) et fait avancer
// la hauteur des vides par états francs. Seul l'interligne bouge ; l'interlettrage est fixe.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, onPage, prefersReducedMotion } from '../engine';

gsap.registerPlugin(ScrollTrigger);

/** Même requête que le bloc « état fermé » de base.css : les deux doivent rester identiques. */
export const ECRAN_SCRUB = '(min-width: 1024px) and (min-height: 660px)';

function scrub(s: HTMLElement) {
  const vides = [...s.querySelectorAll<HTMLElement>('[data-vide]')];
  const finale = s.querySelector<HTMLElement>('.empile__suite > .empile__phrase');
  if (!vides.length || !finale) return;
  const entete = () => document.querySelector<HTMLElement>('.header')?.offsetHeight ?? 0;
  const ouvert = () => vides[0].offsetHeight || 112; // hauteur posée par le CSS sur le premier vide
  const haut = ouvert();

  // Un seul interligne ouvert à la fois : il se referme pendant que le suivant s'écarte, la pile garde sa hauteur.
  // Quatre états francs : le défilement choisit l'état, la bascule se joue seule. À tout arrêt, une phrase est lisible.
  const places = [...vides, finale];
  const phrase = (e: HTMLElement) => e.querySelector<HTMLElement>('.empile__phrase') ?? e;
  const d = 0.5;
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.inOut' } }).addLabel('e0', 0);
  places.slice(1).forEach((suivant, i) => {
    const courant = places[i];
    const t = i * d;
    tl.fromTo(courant, { height: haut }, { height: 0, duration: d, immediateRender: false }, t)
      .fromTo(phrase(courant), { opacity: 1 }, { opacity: 0, duration: d * 0.4, immediateRender: false }, t)
      .fromTo(suivant, { height: 0, ...(suivant === finale && { paddingBlock: 0 }) }, { height: haut, ...(suivant === finale && { paddingBlock: '0.75rem' }), duration: d }, t)
      .fromTo(phrase(suivant), { opacity: 0 }, { opacity: 1, duration: d * 0.5 }, t + d * 0.5)
      .addLabel(`e${i + 1}`, t + d);
  });
  let etat = 0;
  const viser = (progress: number) => Math.min(places.length - 1, Math.floor(progress * places.length));
  ScrollTrigger.create({
    trigger: s,
    start: () => `top ${entete()}px`,
    end: '+=120%',
    pin: true,
    onUpdate: (st) => {
      const i = viser(st.progress);
      if (i === etat) return;
      etat = i;
      tl.tweenTo(`e${i}`, { duration: d, ease: 'none', overwrite: true });
    },
    onRefresh: (st) => {
      etat = viser(st.progress);
      tl.seek(`e${etat}`);
    },
  });
}

/** Sans épinglage (téléphone, écran bas) : chaque phrase sous le premier écran entre quand on l'atteint. */
function entrer(s: HTMLElement) {
  s.querySelectorAll<HTMLElement>('.empile__phrase').forEach((p) => {
    if (p.getBoundingClientRect().top < innerHeight) return;
    gsap.from(p, { autoAlpha: 0, y: 24, duration: 0.8, ease: ease.out, scrollTrigger: { trigger: p, start: 'top 92%', once: true } });
  });
}

export function initEmpile() {
  onPage(({ intro }) => {
    if (prefersReducedMotion()) return;
    // Entrée : les lignes montent de 24 px en décalé. Le CSS les peint déjà décalées (--monte) : aucune opacité,
    // le titre reste peint au premier rendu.
    const mots = gsap.utils.toArray<HTMLElement>('[data-empile] [data-mot]');
    if (mots.length) intro.fromTo(mots, { '--monte': '24px' }, { '--monte': '0px', duration: 0.8, ease: ease.out, stagger: 0.08 }, 0);

    const s = document.querySelector<HTMLElement>('.empile--accueil[data-empile]');
    if (!s) return;
    const mm = gsap.matchMedia();
    mm.add(ECRAN_SCRUB, () => scrub(s));
    mm.add(`not all and ${ECRAN_SCRUB}`, () => entrer(s));
    return () => mm.revert();
  });
}
