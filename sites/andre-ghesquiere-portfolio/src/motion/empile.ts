// Signature « espacer » : la phrase empilée de l'accueil ouvre son interligne au défilement.
// Le HTML statique est l'état ouvert (mobile, sans JS, mouvement réduit). Sous `html.motion` et sur grand écran,
// le CSS peint l'état fermé dès le premier rendu (aucun saut au démarrage) ; ce module épingle la section 160vh
// et scrube la hauteur des vides. Seuls l'interligne et la position de la pile bougent ; l'interlettrage est fixe.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, onPage, prefersReducedMotion } from '../engine';

gsap.registerPlugin(ScrollTrigger);

/** Même requête que le bloc « état fermé » de base.css : les deux doivent rester identiques. */
export const ECRAN_SCRUB = '(min-width: 1024px) and (min-height: 600px)';

function scrub(s: HTMLElement) {
  const mots = [...s.querySelectorAll<HTMLElement>('[data-mot]')];
  const vides = [...s.querySelectorAll<HTMLElement>('[data-vide]')];
  const fin = s.querySelector<HTMLElement>('.empile__fin');
  const finale = s.querySelector<HTMLElement>('.empile__suite > .empile__phrase');
  if (!mots.length || !vides.length || !fin) return;
  const entete = () => document.querySelector<HTMLElement>('.header')?.offsetHeight ?? 0;
  const appel = s.querySelector<HTMLElement>('.empile__appel');
  // Ouverture maximale qui laisse les trois mots, la dernière phrase et les boutons dans le même écran.
  const ouvert = () => {
    const cs = getComputedStyle(s);
    const fixes = mots.reduce((t, m) => t + m.offsetHeight, 0) + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    const suite = (appel?.offsetHeight ?? 44) + (finale ? finale.scrollHeight + 24 + 12 : 0) + 8;
    return Math.round(Math.max(48, Math.min(innerHeight * 0.27, (s.clientHeight - fixes - suite) / vides.length)));
  };

  // Tant que la pile tient, elle reste centrée ; au-delà, son pied reste au bas de l'écran et la tête sort par le haut.
  const recaler = () => {
    const cs = getComputedStyle(s);
    const haut = s.querySelector<HTMLElement>('.empile__tete') ?? mots[0];
    const h = fin.offsetTop + fin.offsetHeight - haut.offsetTop + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    const scene = s.clientHeight;
    // Jamais au-delà du premier mot : le cadre final garde les trois mots du cabinet.
    const plafond = parseFloat(cs.paddingTop) - mots[0].offsetTop;
    s.style.setProperty('--decal', `${Math.round(Math.max(plafond, h < scene ? (scene - h) / 2 : scene - h))}px`);
  };

  s.classList.add('is-scrub');
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    onUpdate: recaler,
    scrollTrigger: {
      trigger: s,
      start: () => `top ${entete()}px`,
      end: '+=160%',
      pin: true,
      scrub: 0.6,
      invalidateOnRefresh: true,
      onRefresh: recaler,
    },
  });
  const d = 0.45;
  const pas = vides.length > 1 ? (0.75 - d) / (vides.length - 1) : 0;
  vides.forEach((v, i) => {
    const p = v.querySelector<HTMLElement>('.empile__phrase');
    // Le premier vide est entrouvert (la première phrase reste lisible au chargement) ; les suivants partent de zéro.
    const depart = i === 0 ? () => Math.max(v.offsetHeight, p?.offsetHeight ?? 0) : 0;
    tl.fromTo(v, { height: depart }, { height: ouvert, duration: d }, i * pas);
    if (p && i > 0) tl.fromTo(p, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: d * 0.55 }, i * pas + d * 0.25);
  });
  // La dernière phrase n'occupe aucune place à l'état fermé (la pile tient alors dans l'écran) ; elle s'ouvre à son tour.
  if (finale) tl.fromTo(finale, { autoAlpha: 0, y: 24, maxHeight: 0, paddingBlock: 0 }, { autoAlpha: 1, y: 0, maxHeight: '12rem', paddingBlock: '0.75rem', duration: 0.15 }, 0.78);
  tl.to({}, { duration: 0.07 }); // tenue : l'interligne ouvert reste un instant avant de libérer la page
  recaler();
  return () => { s.classList.remove('is-scrub'); s.style.removeProperty('--decal'); };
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
    return () => mm.revert();
  });
}
