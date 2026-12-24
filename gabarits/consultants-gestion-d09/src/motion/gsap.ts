// Moteur M2/M3, chargé dynamiquement par components/mouvement/M2.astro. Valeurs de data-motion :
//   monte (défaut) · fondu · rideau (clip-path de bas en haut) · parallaxe (dérive verticale liée au défilement)
//   pivot (d09 : le nom collant de la marge pivote à l'horizontale sur la scène de l'entretien)
// Option data-motion-delai="0.2". Le héros et l'image LCP ne portent jamais data-motion (LCP, G12).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const sortie = 'power3.out';

export async function demarrer(els: NodeListOf<HTMLElement>, o: { lenis: boolean }) {
  if (o.lenis) {
    const { default: Lenis } = await import('lenis');
    const l = new Lenis({ lerp: 0.12 });
    l.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => l.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  els.forEach((el) => {
    const genre = el.dataset.motion || 'monte';
    const delay = parseFloat(el.dataset.motionDelai || '0');
    const fin = () => el.classList.add('est-visible');
    if (genre === 'pivot') { pivot(el); return; }
    if (genre === 'parallaxe') {
      el.classList.add('est-visible');
      gsap.fromTo(el, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true } });
      return;
    }
    const de: gsap.TweenVars = genre === 'fondu' ? { autoAlpha: 0 } : genre === 'rideau' ? { clipPath: 'inset(100% 0 0 0)', autoAlpha: 1 } : { y: 40, autoAlpha: 0 };
    const vers: gsap.TweenVars = genre === 'rideau' ? { clipPath: 'inset(0% 0 0 0)' } : { y: 0 };
    gsap.fromTo(el, de, { ...vers, autoAlpha: 1, duration: 0.9, ease: sortie, delay, onStart: fin, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
}

// Signature d09 : la section .entretien (dernière de la marge) colle 100 vh ; pendant cette course, le mot de la marge
// tourne autour de sa première lettre (de -90° à 0° en bureau ; en mobile il quitte le bandeau et grandit) et se pose
// exactement sur la copie invisible .entretien__nom, au-dessus du bouton. La colle et la scène ont le même haut collant.
function pivot(el: HTMLElement) {
  el.classList.add('est-visible');
  const marge = el.closest<HTMLElement>('[data-marge]');
  const colle = marge?.querySelector<HTMLElement>('.marge__colle');
  const mot = marge?.querySelector<HTMLElement>('.marge__mot');
  const scene = el.querySelector<HTMLElement>('.entretien__scene');
  const cible = el.querySelector<HTMLElement>('.entretien__nom');
  if (!marge || !colle || !mot || !scene || !cible) return;
  marge.classList.add('est-pivot');
  const m = { x0: 0, y0: 0, r0: 0, x1: 0, y1: 0, s: 1 };
  const titre = scene.querySelector<HTMLElement>('h2');
  const actions = scene.querySelector<HTMLElement>('.actions');
  const mesurer = () => {
    // Cible à toute la largeur de la scène, bornée par la hauteur laissée au-dessus du titre et des boutons.
    cible.style.fontSize = '';
    const cs = getComputedStyle(scene), rs = scene.getBoundingClientRect();
    const fs = parseFloat(getComputedStyle(cible).fontSize);
    const dispo = rs.right - parseFloat(cs.paddingRight) - cible.getBoundingClientRect().left;
    const bloc = titre && actions ? actions.getBoundingClientRect().bottom - titre.getBoundingClientRect().top + 40 : 0;
    const haut = scene.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - bloc;
    cible.style.fontSize = `${Math.max(fs, Math.min(fs * dispo / cible.offsetWidth, haut / 0.9))}px`;
    const W = mot.offsetWidth, h = mot.offsetHeight, Wc = colle.clientWidth, Hc = colle.clientHeight;
    if (matchMedia('(min-width: 900px)').matches) { m.r0 = -90; m.x0 = Wc / 2 + h / 2; m.y0 = Hc / 2 + W / 2 - h; }
    else { m.r0 = 0; m.x0 = (Wc - W) / 2; m.y0 = (Hc - h) / 2; }
    m.x1 = cible.getBoundingClientRect().left - colle.getBoundingClientRect().left;
    m.y1 = cible.offsetTop + cible.offsetHeight - h;
    m.s = cible.offsetWidth / W;
  };
  mesurer();
  ScrollTrigger.addEventListener('refreshInit', mesurer);
  // Horaire : sur les trois premiers quarts, le mot tourne à taille constante et monte (sine.in : il reste bas tant
  // qu'il est presque vertical, son haut ne passe pas sous l'en-tête) ; au dernier quart, horizontal, il grandit et se
  // pose. Le pied du mot reste au-dessus du titre et des boutons à toute position (mesuré à 1440 et 390).
  const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: () => `top ${parseFloat(getComputedStyle(scene).top) || 0}px`, end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true } });
  tl.fromTo(mot, { rotation: () => m.r0 }, { rotation: 0, duration: 0.75, ease: 'none' }, 0)
    .fromTo(mot, { x: () => m.x0 }, { x: () => m.x1, duration: 1, ease: 'power1.inOut' }, 0)
    .fromTo(mot, { y: () => m.y0 }, { y: () => m.y0 - 0.92 * (m.y0 - m.y1), duration: 0.75, ease: 'sine.in' }, 0)
    .to(mot, { y: () => m.y1, duration: 0.25, ease: 'power2.out' }, 0.75)
    .fromTo(mot, { scale: 1 }, { scale: () => m.s, duration: 0.25, ease: 'power2.inOut', immediateRender: false }, 0.75);
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
