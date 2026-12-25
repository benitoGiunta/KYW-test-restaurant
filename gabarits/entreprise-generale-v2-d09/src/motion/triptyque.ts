// Signature d09 : ouverture des volets liée au défilement (scrub de --a, angle d'ouverture depuis fermé).
// Premier écran (data-hero) : de 45° (volets repliés, revers lisibles) à 180° sur 30 % de la hauteur de fenêtre, sans
// épinglage (jury final 3, F1 : la réserve d'épinglage laissait un grand aplat vide sous le premier écran).
// Les autres : départ aux trois quarts (135°) et fin à plat entre « haut de rangée à 85 % » et « haut à 40 % » (bonus).
// Un clic sur le bouton ou un toucher sur la scène rend la main au visiteur (data-manuel) : le scrub s'arrête.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const MAX = 180;

export function triptyque(trip: HTMLElement) {
  trip.classList.add('est-visible');
  if (trip.dataset.etat !== 'entrouvert') return;
  if (!CSS.supports('transform-style', 'preserve-3d')) return;
  if (trip.hasAttribute('data-survol') && matchMedia('(hover: hover)').matches) return;
  const hero = 'hero' in trip.dataset;
  const rangee = trip.querySelector<HTMLElement>('.trip__rangee');
  // Sous 768 px, hors premier écran, les photos sont empilées à plat (display: contents) : rien à animer.
  if (!rangee || getComputedStyle(rangee).display === 'contents') return;
  // Sous 768 px, hors premier écran : retable à prédelle à plat (Triptyque.astro), rien à animer.
  if (!hero && matchMedia('(max-width: 767px)').matches) return;
  const MIN = hero ? 45 : 135;
  // Triptyque déjà dans le premier écran (accueil, tête de service) : course courte depuis le défilement 0, sinon une
  // course « top 85 % → top 40 % » déjà dépassée au chargement le poserait à plat sans mouvement.
  const premier = rangee.getBoundingClientRect().top + scrollY < innerHeight * 0.85;
  const etat = { a: MIN };
  const bas = () => rangee.getBoundingClientRect().bottom + scrollY;
  const entete = () => document.querySelector<HTMLElement>('.entete')?.offsetHeight ?? 0;
  const titre = trip.closest('section')?.querySelector<HTMLElement>('h1');
  const titreHaut = () => (titre ? titre.getBoundingClientRect().top + scrollY : 0);
  trip.classList.add('trip--scrub');
  let tween: gsap.core.Tween | null = null;

  const appliquer = () => {
    if ('manuel' in trip.dataset) {
      tween?.scrollTrigger?.kill();
      tween?.kill();
      trip.classList.remove('trip--scrub');
      trip.style.removeProperty('--a');
      trip.style.removeProperty('--p');
      return;
    }
    trip.style.setProperty('--a', `${etat.a.toFixed(2)}deg`);
    trip.style.setProperty('--p', ((etat.a - MIN) / (MAX - MIN)).toFixed(3));
    const ouvert = etat.a >= MAX - 0.5;
    // Passé la moitié de la course, le bouton « Ouvrir les volets » n'a plus d'objet (jury final 3, F1).
    trip.classList.toggle('trip--avance', etat.a >= (MIN + MAX) / 2);
    if (ouvert !== trip.classList.contains('est-ouvert')) trip.dispatchEvent(new CustomEvent('trip:etat', { detail: ouvert }));
  };

  tween = gsap.to(etat, {
    a: MAX,
    ease: 'none',
    onUpdate: appliquer,
    // Premier écran : course de 30 % de la hauteur de fenêtre (160 à 280 px) depuis le défilement 0, sans épinglage.
    // Autre triptyque du premier écran (tête de service, fiche) : course courte depuis le défilement 0.
    scrollTrigger: premier && hero
      ? { trigger: document.documentElement, start: 0, end: () => Math.round(Math.min(280, Math.max(160, innerHeight * 0.3))), scrub: 0.4 }
      : premier
      ? { trigger: document.documentElement, start: 0, end: () => Math.min(160, Math.max(48, titreHaut() - entete(), bas() - innerHeight + 24)), scrub: 0.4 }
      : { trigger: rangee, start: 'top 85%', end: 'top 40%', scrub: 0.4 },
  });
  appliquer();
  ScrollTrigger.refresh();
}
