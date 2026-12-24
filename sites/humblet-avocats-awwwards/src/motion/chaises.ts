// Module pilote « La quatrième chaise ». Une variable : la place choisie (0 = aucune, 1 à 3 = une
// personne de la photo), donnée par le pointeur sur la photo ou par le survol / focus d'un nom.
// Elle est distribuée à la photo (voiles des autres places), aux noms et au clic sur la photo.
// Le verbe « prendre place » : les éléments descendent et se posent (data-pose), les chaises au
// trait d'or se dessinent puis se posent. Repos : immobilité décidée (DESIGN.md § Mouvement).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ease, isTouch, onPage, prefersReducedMotion } from '../engine';

gsap.registerPlugin(ScrollTrigger, SplitText);

// Bandes horizontales des trois personnes sur la photo d'équipe (fractions de largeur).
const BANDES = [0.35, 0.62];
const placeDe = (fx: number) => (fx < BANDES[0] ? 1 : fx < BANDES[1] ? 2 : 3);

/** Place choisie : écrite sur la figure, lue par le CSS (voiles et noms). */
function poserPlace(fig: HTMLElement, place: number) {
  if (place) fig.dataset.place = String(place);
  else delete fig.dataset.place;
}

function pilotePlaces(fig: HTMLElement) {
  const photo = fig.querySelector<HTMLElement>('.chaises__large');
  const liens = [...fig.querySelectorAll<HTMLAnchorElement>('.chaises__noms a')];
  const off: (() => void)[] = [];
  const on = (el: EventTarget, type: string, fn: EventListener) => {
    el.addEventListener(type, fn);
    off.push(() => el.removeEventListener(type, fn));
  };
  liens.forEach((a, i) => {
    on(a, 'pointerenter', () => poserPlace(fig, i + 1));
    on(a, 'pointerleave', () => poserPlace(fig, 0));
    on(a, 'focus', () => poserPlace(fig, i + 1));
    on(a, 'blur', () => poserPlace(fig, 0));
  });
  const img = photo?.querySelector<HTMLElement>('.chaises__photo');
  if (photo && img && !isTouch()) {
    // Pointeur sur la photo : la place sous le pointeur reste claire, un clic ouvre sa fiche.
    on(img, 'pointermove', (e) => {
      const r = img.getBoundingClientRect();
      poserPlace(fig, placeDe(((e as PointerEvent).clientX - r.left) / r.width));
    });
    on(img, 'pointerleave', () => poserPlace(fig, 0));
    on(img, 'click', () => liens[Number(fig.dataset.place || 0) - 1]?.click());
    img.classList.add('est-cliquable');
  }
  return () => off.forEach((f) => f());
}

/** Chaise au trait : se dessine (pathLength = 1), puis se pose. */
export function dessinerChaise(svg: SVGElement, duree = 1.1) {
  const traits = svg.querySelectorAll('[data-trait]');
  return gsap.timeline()
    .fromTo(traits, { strokeDashoffset: 1.05 }, { strokeDashoffset: 0, duration: duree, ease: ease.inOut, stagger: duree * 0.18 })
    .fromTo(svg, { y: -12 }, { y: 0, duration: 0.6, ease: ease.out }, duree * 0.9);
}

/** Joue une fois à l'entrée dans l'écran, ou tout de suite si un saut d'ancre l'a déjà dépassé. */
function quandVu(el: Element, seuil: string, jouer: () => void) {
  ScrollTrigger.create({ trigger: el, start: `top ${seuil}`, once: true, onEnter: jouer, onLeave: jouer, onEnterBack: jouer });
}

/** data-pose : un titre (mots) ou un bloc descend et se pose. Jamais sur un bloc qui contient un lien. */
function poser(el: HTMLElement, intro: gsap.core.Timeline) {
  const auChargement = el.hasAttribute('data-intro');
  let anim: gsap.core.Animation;
  if (el.dataset.pose === 'mots') {
    const split = SplitText.create(el, { type: 'words', mask: 'words', wordsClass: 'mot' });
    gsap.set(el, { visibility: 'visible' });
    anim = gsap.fromTo(split.words, { yPercent: -135 }, { yPercent: 0, duration: 1, ease: ease.out, stagger: 0.06, paused: true });
  } else {
    gsap.set(el, { visibility: 'visible' });
    anim = gsap.fromTo(el, { y: -28, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: ease.out, paused: true });
  }
  if (auChargement) intro.add(() => { anim.play(); }, 0);
  else quandVu(el, '88%', () => anim.play());
}

/** Entrée de repos : immobilité décidée (public sous stress, site sobre ; la vie vient des places au survol). */
export function startIdle() {
  return () => {};
}

export function initChaises() {
  onPage(({ intro }) => {
    const nettoyages: (() => void)[] = [];
    const fig = document.querySelector<HTMLElement>('.chaises');
    if (fig) nettoyages.push(pilotePlaces(fig));
    if (prefersReducedMotion()) return () => nettoyages.forEach((f) => f());

    document.querySelectorAll<HTMLElement>('[data-pose]').forEach((el) => poser(el, intro));

    // Accueil : les trois noms se posent sous leur chaise, l'un après l'autre.
    const noms = document.querySelectorAll('.chaises__noms a');
    if (noms.length) {
      gsap.set(noms, { opacity: 0 });
      intro.fromTo(noms, { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: ease.out, stagger: 0.08 }, 0.35);
    }

    // Chaises au trait d'or (hors rideau) : dessin à l'entrée dans l'écran ou avec l'intro.
    document.querySelectorAll<SVGElement>('main .chaise').forEach((svg) => {
      const tl = dessinerChaise(svg).pause();
      const bande = svg.closest<HTMLElement>('.chaises__bande');
      if (svg.closest('[data-intro]')) intro.add(() => { tl.play(); }, 0.3);
      else if (bande) {
        // Téléphone : la quatrième carte est au bout de la bande horizontale.
        const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { tl.play(); io.disconnect(); } }, { root: bande, threshold: 0.6 });
        io.observe(svg);
        nettoyages.push(() => io.disconnect());
      } else quandVu(svg, '85%', () => tl.play());
    });

    nettoyages.push(startIdle());
    return () => nettoyages.forEach((f) => f());
  });
}
