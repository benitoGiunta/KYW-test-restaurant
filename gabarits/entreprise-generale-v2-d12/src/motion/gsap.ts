// Moteur M2/M3, chargé dynamiquement par components/mouvement/M2.astro. Valeurs de data-motion :
//   monte (défaut) · fondu · rideau (clip-path de bas en haut) · parallaxe (dérive verticale liée au défilement)
//   porte (d12 : la fenêtre s'agrandit jusqu'au cadre) · ouverture (d12 : scène de l'accueil, pilote --o de 0 à 1)
//   seuil (d12 : photo d'en-tête des fiches et services, --o de 0 à 1 au défilement, une seule fois)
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
    if (genre === 'ouverture') { ouvrir(el); return; }
    if (genre === 'seuil') { seuil(el); return; }
    const delay = parseFloat(el.dataset.motionDelai || '0');
    const fin = () => el.classList.add('est-visible');
    if (genre === 'porte') {
      const img = el.querySelector('img');
      const tl = gsap.timeline({ delay, onStart: () => el.classList.add('est-visible'), scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
      tl.fromTo(el, { clipPath: 'inset(16% 24% 16% 24%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power3.inOut', clearProps: 'clipPath' });
      if (img) tl.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.1, ease: 'power3.inOut', clearProps: 'transform' }, 0);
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

/** Accueil d12 : la fenêtre de brique s'ouvre jusqu'à la façade. Bureau : scène épinglée sur 100 vh de course ;
 *  mobile : passage de 60 à 100 % de largeur pendant que l'image monte vers l'en-tête, sans épinglage. --o pilote tout en CSS. */
function ouvrir(el: HTMLElement) {
  el.classList.add('est-visible');
  const chapo = el.querySelector<HTMLElement>('.ouv__chapo');
  const etat = { o: 0, scene: false };
  const poser = () => {
    el.style.setProperty('--o', etat.o.toFixed(4));
    // l'accroche a fondu à o = 1/3 : elle sort aussi du focus et de l'arbre d'accessibilité
    if (chapo) chapo.style.visibility = etat.scene && etat.o >= 0.33 ? 'hidden' : '';
  };
  const entete = () => document.querySelector<HTMLElement>('.entete')?.offsetHeight ?? 0;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 768px) and (min-height: 560px)', () => {
    etat.o = 0; etat.scene = true; poser();
    gsap.to(etat, { o: 1, ease: 'none', onUpdate: poser, scrollTrigger: {
      trigger: el, start: () => `top top+=${entete()}`, end: () => `+=${Math.round(innerHeight)}`,
      pin: true, scrub: 0.6, invalidateOnRefresh: true } });
    return () => { el.style.removeProperty('--o'); if (chapo) chapo.style.visibility = ''; };
  });
  mm.add('(max-width: 767px)', () => {
    etat.o = 0; etat.scene = false; poser();
    gsap.to(etat, { o: 1, ease: 'none', onUpdate: poser, scrollTrigger: {
      trigger: el, start: 0, end: () => {
        // pleine largeur atteinte quand le tiers haut de l'image est passé sous l'en-tête : on la voit encore presque entière
        const r = el.querySelector('.ouv__image')?.getBoundingClientRect();
        return `+=${Math.max(120, Math.round(r ? r.top + scrollY - entete() + r.height * 0.33 : innerHeight * 0.3))}`;
      }, scrub: 0.4, invalidateOnRefresh: true } });
    return () => { el.style.removeProperty('--o'); if (chapo) chapo.style.visibility = ''; };
  });
}

/** Pages intérieures d12 : la photo d'en-tête (image LCP, toujours peinte) part en fenêtre décalée à gauche et ancrée
 *  en bas, puis s'ouvre au cadre pendant que son haut monte vers l'en-tête. Ouverte, elle le reste (déclenchée une fois). */
function seuil(el: HTMLElement) {
  el.classList.add('est-visible');
  const cadre = el.querySelector<HTMLElement>('.cadre') ?? el;
  const etat = { o: 0 };
  const poser = () => el.style.setProperty('--o', etat.o.toFixed(4));
  poser();
  const entete = () => document.querySelector<HTMLElement>('.entete')?.offsetHeight ?? 0;
  const tw = gsap.to(etat, { o: 1, ease: 'none', onUpdate: poser, scrollTrigger: {
    trigger: cadre, start: 0, end: () => {
      const r = cadre.getBoundingClientRect();
      return `+=${Math.max(160, Math.round(r.top + scrollY - entete() + r.height * 0.25))}`;
    }, scrub: 0.5, invalidateOnRefresh: true,
    onLeave: (st) => { st.kill(); tw.kill(); etat.o = 1; poser(); } } });
}
