// Module pilote « À l'équerre ». Une variable porte le concept : l'aplomb (1 = incliné, 0 = d'aplomb).
// Chaque équerre se trace depuis son coin (filet vertical puis horizontal) ; celle du premier écran le fait
// avec l'intro de page, les autres à l'entrée dans l'écran. Le texte d'une équerre [data-aplomb] se redresse.
// Pointeur fin : il penche légèrement le texte de la première équerre (au plus 0,6 degré), qui revient
// d'aplomb moins de 2 s après le dernier mouvement. Repos : immobile, décidé (DESIGN.md) ; startIdle() ramène
// à l'aplomb. Mouvement réduit : rien (les bordures CSS dessinent l'équerre). Une seule horloge : gsap.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, isTouch, onPage, prefersReducedMotion } from '../engine';

gsap.registerPlugin(ScrollTrigger);

const PENCHE_MAX = 0.6; // degrés
let ramener: (() => void) | null = null;

/** Entrée de repos : l'équerre courante revient d'aplomb, puis rien ne bouge. */
export function startIdle() { ramener?.(); }

function poser(el: HTMLElement) {
  el.classList.add('est-posee');
  ['--v', '--h', '--aplomb'].forEach((p) => el.style.removeProperty(p));
}

function tracer(el: HTMLElement, grand: boolean, delai = 0) {
  const tl = gsap.timeline({ paused: true, delay: delai, onComplete: () => poser(el) });
  tl.fromTo(el, { '--v': 0 }, { '--v': 1, duration: grand ? 0.9 : 0.6, ease: ease.out }, 0);
  tl.fromTo(el, { '--h': 0 }, { '--h': 1, duration: grand ? 0.9 : 0.6, ease: ease.out }, grand ? 0.3 : 0.18);
  if (el.hasAttribute('data-aplomb')) {
    tl.fromTo(el, { '--aplomb': 1 }, { '--aplomb': 0, duration: 0.6, ease: ease.inOut }, grand ? 0.6 : 0.35);
  }
  return tl;
}

export function initAplomb() {
  onPage(({ intro }) => {
    const equerres = Array.from(document.querySelectorAll<HTMLElement>('main .equerre'));
    if (prefersReducedMotion()) { equerres.forEach(poser); return; }

    const premiere = document.querySelector<HTMLElement>('main .hero__equerre, main .tete-page__equerre, main .perdu__equerre');
    const lignes: ScrollTrigger[] = [];
    equerres.forEach((el) => {
      if (el === premiere) {
        const tl = tracer(el, true);
        intro.add(() => { tl.play(); }, 0);
        return;
      }
      // Frères (secteurs, contacts) : décalage de 60 ms dans leur rangée.
      const freres = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.classList.contains('equerre')) : [];
      const tl = tracer(el, false, Math.max(0, freres.indexOf(el)) * 0.06);
      lignes.push(ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => { tl.play(); } }));
      // Focus clavier sur un descendant (contacts) : l'équerre est posée d'emblée.
      el.addEventListener('focusin', () => tl.progress(1), { once: true });
    });

    // Pointeur : seulement sur l'équerre du premier écran qui porte du texte à redresser.
    const cible = premiere?.hasAttribute('data-aplomb') ? premiere : null;
    if (!cible || isTouch()) return () => lignes.forEach((l) => l.kill());
    const etat = { penche: 0 };
    const ecrire = () => cible.style.setProperty('--penche', etat.penche.toFixed(3));
    const vers = gsap.quickTo(etat, 'penche', { duration: 0.8, ease: ease.soft, onUpdate: ecrire });
    let retour: gsap.core.Tween | null = null;
    ramener = () => { retour?.kill(); vers(0); };
    const bouger = (e: PointerEvent) => {
      if (!cible.classList.contains('est-posee')) return; // l'intro d'abord
      vers(((e.clientX / innerWidth) * 2 - 1) * PENCHE_MAX);
      retour?.kill();
      retour = gsap.delayedCall(0.9, () => vers(0));
    };
    addEventListener('pointermove', bouger, { passive: true });
    startIdle();
    return () => {
      removeEventListener('pointermove', bouger);
      retour?.kill();
      ramener = null;
      lignes.forEach((l) => l.kill());
    };
  });
}
