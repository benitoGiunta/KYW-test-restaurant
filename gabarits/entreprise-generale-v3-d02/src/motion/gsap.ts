// Moteur M2/M3, chargé dynamiquement par components/mouvement/M2.astro. Valeurs de data-motion :
//   monte (défaut) · fondu · rideau (clip-path de bas en haut) · parallaxe (dérive verticale liée au défilement)
//   (l'ancienne scène épinglée « emboitement » est retirée par la révision 1 : signature jouée en CSS à l'arrivée)
//   ecartement (d02, fiches) : deux cadres emboîtés de la galerie qui s'écartent une fois, voir motion/ecartement.ts
// Option data-motion-delai="0.2". Le héros et l'image LCP ne portent jamais data-motion (LCP, G12).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ecartement } from './ecartement';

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
    if (genre === 'ecartement') {
      ecartement(el);
      return;
    }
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
