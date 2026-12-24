// Signature d09 : ouverture des volets liée au défilement (scrub de --a, angle d'ouverture depuis fermé).
// Triptyque du premier écran : de 60° à 180° sur les 30 premiers vh de défilement au plus (moins si la rangée passerait sous l'en-tête).
// Les suivants : de 60° à 180° entre l'entrée de la rangée (haut à 80 % de la fenêtre) et son centrage.
// Un clic sur « Ouvrir / Refermer » ou un toucher sur la scène rend la main au visiteur (data-manuel) : le scrub s'arrête.
// Sur l'index (data-survol) en pointeur fin, le survol suffit : pas de scrub.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const MIN = 60;
const MAX = 180;

export function triptyque(trip: HTMLElement) {
  trip.classList.add('est-visible');
  if (trip.dataset.etat !== 'entrouvert') return;
  if (!CSS.supports('transform-style', 'preserve-3d')) return;
  if (trip.hasAttribute('data-survol') && matchMedia('(hover: hover)').matches) return;
  const rangee = trip.querySelector<HTMLElement>('.trip__rangee');
  if (!rangee) return;

  const r = rangee.getBoundingClientRect();
  const premier = r.bottom + scrollY <= innerHeight;
  const etat = { a: MIN };
  // Fin de course bornée : une fois à plat, les trois photos restent entières sous l'en-tête collant.
  const haut = () => rangee.getBoundingClientRect().top + scrollY;
  const entete = () => document.querySelector<HTMLElement>('.entete')?.offsetHeight ?? 0;
  trip.classList.add('trip--scrub');
  let tween: gsap.core.Tween | null = null;

  const appliquer = () => {
    if ('manuel' in trip.dataset) {
      tween?.scrollTrigger?.kill();
      tween?.kill();
      trip.classList.remove('trip--scrub');
      trip.style.removeProperty('--a');
      return;
    }
    trip.style.setProperty('--a', `${etat.a.toFixed(2)}deg`);
    const ouvert = etat.a >= MAX - 0.5;
    if (ouvert !== trip.classList.contains('est-ouvert')) trip.dispatchEvent(new CustomEvent('trip:etat', { detail: ouvert }));
  };

  tween = gsap.to(etat, {
    a: MAX,
    ease: 'none',
    onUpdate: appliquer,
    scrollTrigger: premier
      ? { trigger: document.documentElement, start: 0, end: () => Math.max(60, Math.min(innerHeight * 0.3, haut() - entete() - 16)), scrub: 0.4 }
      : { trigger: rangee, start: 'top 80%', end: 'center center', scrub: 0.4 },
  });
  appliquer();
  ScrollTrigger.refresh();
}
