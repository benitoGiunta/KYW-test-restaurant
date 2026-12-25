// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Transition : l'aplat de la page quittée tourne sur un centre à gauche (comme un cran de la roue) et couvre
// l'écran, puis repart en tournant vers le haut sur la nouvelle page.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setLoaderFormat, setTransition, onPage, scrollToTarget, prefersReducedMotion, ease } from '../engine';

const tonCourant = () => {
  const el = document.querySelector<HTMLElement>('main [data-ton]') ?? document.querySelector<HTMLElement>('.entete');
  const c = el ? getComputedStyle(el).backgroundColor : '';
  return c && c !== 'rgba(0, 0, 0, 0)' ? c : getComputedStyle(document.documentElement).getPropertyValue('--perle').trim();
};

// Sections sous le premier écran : chaque bloc arrive comme un cran, une seule fois. Opacité seule
// (jamais visibility) : liens et champs restent au clavier, et le focus joue l'entrée tout de suite.
function crans() {
  if (prefersReducedMotion()) return;
  const blocs = [...document.querySelectorAll<HTMLElement>('main .section :is(.section__title, .carte, .lignes > li, .prose > p, .form, .table dt, .table dd)')]
    .filter((el) => !el.parentElement!.closest('.carte') && el.getBoundingClientRect().top > innerHeight * 0.92);
  if (!blocs.length) return;
  const tweens = new Map(blocs.map((el) => [el, gsap.fromTo(el,
    { opacity: 0, rotation: 3, y: 18, transformOrigin: '-40% 50%' },
    { opacity: 1, rotation: 0, y: 0, duration: 0.7, ease: ease.out, paused: true, clearProps: 'transform,opacity' })]));
  ScrollTrigger.batch(blocs, { start: 'top 94%', once: true, onEnter: (lot) => lot.forEach((el, i) => gsap.delayedCall(i * 0.08, () => tweens.get(el as HTMLElement)!.play())) });
  // Bloc déjà dépassé par un saut (ancre, retour) : visible d'office.
  tweens.forEach((t, el) => el.addEventListener('focusin', () => t.progress(1), { once: true }));
}

// Lien vers /page/#ancre : le moteur remonte en haut à chaque page, on redescend à l'ancre après la transition.
function ancre(intro: gsap.core.Timeline) {
  const cible = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
  if (!cible) return;
  intro.call(() => {
    const marge = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    scrollToTarget(Math.max(0, cible.getBoundingClientRect().top + scrollY - marge));
  }, [], 0.05);
}

export function setupMotion() {
  setLoaderFormat((p) => String(Math.round(p)).padStart(3, '0'));
  let retour = false;
  document.addEventListener('astro:before-preparation', (e) => { retour = e.navigationType === 'traverse'; });
  onPage(({ intro }) => {
    crans();
    if (!retour) ancre(intro);
  });
  setTransition({
    leave: (c) => {
      const panel = c.querySelector<HTMLElement>('.curtain__panel')!;
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .set(panel, { backgroundColor: tonCourant(), borderTop: '2px solid #231830', transformOrigin: '-40% 100%' })
        .fromTo(panel, { rotation: 70, yPercent: 0 }, { rotation: 0, duration: 0.8, ease: ease.inOut });
    },
    enter: (c) => {
      const panel = c.querySelector<HTMLElement>('.curtain__panel')!;
      return gsap.timeline()
        .to(panel, { rotation: -70, duration: 0.85, ease: ease.inOut })
        .set(c, { autoAlpha: 0 })
        .set(panel, { clearProps: 'transform,backgroundColor,borderTop' });
    },
  });
}
