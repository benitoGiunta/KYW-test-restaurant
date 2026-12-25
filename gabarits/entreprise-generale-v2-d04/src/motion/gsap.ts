// Moteur M2/M3, chargé dynamiquement par components/mouvement/M2.astro. Valeurs de data-motion :
//   monte (défaut) · fondu · rideau (clip-path de bas en haut) · parallaxe (dérive verticale liée au défilement)
//   orbite (signature d04, motion/orbite.ts) · suivi (cartes : la carte qui passe le milieu de l'écran est active)
//   gravite (fiche d04 : vignettes qui dérivent autour du texte, ±28 px max)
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
    if (genre === 'orbite') {
      el.classList.add('est-visible');
      import('./orbite').then(({ orbite }) => orbite(el, gsap));
      return;
    }
    if (genre === 'suivi') {
      el.classList.add('est-visible');
      gsap.matchMedia().add('(min-width: 1024px)', () => {
        el.classList.add('cartes--suivi');
        const sts = [...el.querySelectorAll<HTMLElement>('.carte')].map((c) =>
          ScrollTrigger.create({ trigger: c, start: 'top 58%', end: 'bottom 58%', toggleClass: 'est-active' }));
        return () => { sts.forEach((s) => s.kill()); el.classList.remove('cartes--suivi'); };
      });
      return;
    }
    if (genre === 'triptyque') {
      // Triptyque d04 : les trois volets montent depuis des hauteurs décalées (graviter) et se dévoilent du bas, l'un
      // après l'autre, au défilement (scrub). Mouvement réduit : rien n'est chargé, triptyque statique.
      el.classList.add('est-visible');
      gsap.matchMedia().add('(min-width: 640px)', () => {
        const vues = [...el.querySelectorAll<HTMLElement>('.triptyque__vue')];
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', end: 'center 55%', scrub: 0.6 } });
        vues.forEach((v, i) => tl.fromTo(v, { clipPath: 'inset(35% 0% 0% 0%)', y: 70 + i * 50, rotate: (i - 1) * 1.6 }, { clipPath: 'inset(0% 0% 0% 0%)', y: 0, rotate: 0, ease: 'none', duration: 1 }, i * 0.3));
        return () => { tl.scrollTrigger?.kill(); tl.kill(); gsap.set(vues, { clearProps: 'all' }); };
      });
      return;
    }
    if (genre === 'parallaxe') {
      el.classList.add('est-visible');
      gsap.fromTo(el, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true } });
      return;
    }
    if (genre === 'gravite') {
      // Fiche d04 : l'orbite de l'accueil réduite aux photos du chantier. Chaque vignette dérive autour du texte,
      // amplitude bornée sous la moitié de l'écart de grille (aucun recouvrement du texte).
      el.classList.add('est-visible');
      gsap.matchMedia().add('(min-width: 1024px)', () => {
        const grille = el.querySelector<HTMLElement>('.collage__photos') ?? el;
        const ecart = parseFloat(getComputedStyle(grille).rowGap) || 40;
        const amp = Math.min(28, ecart * 0.45);
        const tws = [...el.querySelectorAll<HTMLElement>(':scope > .vue, :scope > .collage__photos > .vue')].map((v, i) => {
          const sens = i % 2 ? 1 : -1;
          return gsap.fromTo(v, { y: -sens * amp, rotation: -sens * 0.6 }, {
            y: sens * amp, rotation: sens * 0.6, ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
          });
        });
        return () => tws.forEach((t) => { t.scrollTrigger?.kill(); t.kill(); gsap.set(t.targets(), { clearProps: 'transform' }); });
      });
      return;
    }
    const de: gsap.TweenVars = genre === 'fondu' ? { autoAlpha: 0 } : genre === 'rideau' ? { clipPath: 'inset(100% 0 0 0)', autoAlpha: 1 } : { y: 40, autoAlpha: 0 };
    const vers: gsap.TweenVars = genre === 'rideau' ? { clipPath: 'inset(0% 0 0 0)' } : { y: 0 };
    gsap.fromTo(el, de, { ...vers, autoAlpha: 1, duration: 0.9, ease: sortie, delay, onStart: fin, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
}
