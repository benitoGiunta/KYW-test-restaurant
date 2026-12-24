// Moteur M2/M3, chargé dynamiquement par components/mouvement/M2.astro. Valeurs de data-motion :
//   monte (défaut) · fondu · rideau (clip-path de bas en haut) · parallaxe (dérive verticale liée au défilement)
//   ouvre (le cadre s'ouvre depuis un rectangle de 18 % en son centre, le verbe de la direction)
//   emboitement (la signature de l'accueil : voir `emboiter`)
// Option data-motion-delai="0.2". Le héros et l'image LCP ne portent jamais data-motion (LCP, G12).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { OUVERTURE, course, debut, active } from './emboitement-temps';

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
    if (genre === 'emboitement') { el.classList.add('est-visible'); emboiter(el); return; }
    if (genre === 'ouvre') {
      gsap.fromTo(el, { clipPath: 'inset(41%)', autoAlpha: 1 }, { clipPath: 'inset(0%)', duration: 1.3, ease: 'expo.out', delay, onStart: fin,
        onComplete: () => { gsap.set(el, { clearProps: 'clipPath' }); el.classList.add('est-ouverte'); }, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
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

  if (document.readyState === 'complete') ScrollTrigger.refresh();
  else addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}

/** Signature : les photos du chantier s'ouvrent l'une dans l'autre (bureau). La partition est dans emboitement-temps. */
function emboiter(sec: HTMLElement) {
  const mm = gsap.matchMedia();
  mm.add('(min-width: 768px)', () => {
    const scene = sec.querySelector<HTMLElement>('.emboitement__scene');
    const lis = [...sec.querySelectorAll<HTMLElement>('li.phase')];
    const cadres = lis.map((li) => li.querySelector<HTMLElement>('.gigogne'));
    const n = lis.length;
    if (!scene || n < 2 || cadres.some((c) => !c)) return;
    const c = cadres as HTMLElement[];
    const couleurs = lis.map((li) => getComputedStyle(li).getPropertyValue('--aplat').trim());
    // Rectangle de naissance : 18 % de la largeur du cadre précédent, rapporté au cadre qui s'ouvre (même centre).
    const depart = (k: number) => `inset(${Math.max(0, 50 - (9 * c[k - 1].offsetWidth) / c[k].offsetWidth).toFixed(2)}%)`;
    let courante = -1;
    const activer = (t: number) => {
      const a = active(t, n);
      if (a === courante) return;
      courante = a;
      lis.forEach((li, i) => li.classList.toggle('est-active', i === a));
      sec.dispatchEvent(new CustomEvent('emboitement:etape', { detail: a }));
    };
    sec.classList.add('emboitement--anime');
    activer(0);
    gsap.set(scene, { backgroundColor: couleurs[0] });
    gsap.set(c.slice(1), { clipPath: 'inset(50%)' });
    const total = course(n);
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true,
        onUpdate: (st) => activer(st.progress * total) },
    });
    for (let k = 1; k < n; k++) {
      const t = debut(k);
      const img = c[k].querySelector('img');
      // Au repos, la suivante est invisible (aucune vignette posée sur la photo) : elle naît au centre pendant le premier
      // quart de l'ouverture jusqu'au rectangle de 18 %, puis grandit jusqu'à son cadre.
      tl.fromTo(c[k], { clipPath: 'inset(50%)' }, { clipPath: () => depart(k), duration: OUVERTURE * 0.25, ease: 'power2.out', immediateRender: false }, t);
      tl.to(c[k], { clipPath: 'inset(0%)', duration: OUVERTURE * 0.75, ease: 'power1.inOut' }, t + OUVERTURE * 0.25);
      // Contre-zoom léger, seulement si la photo reste sous sa largeur maximale (`--max`) une fois agrandie.
      const max = parseFloat(getComputedStyle(c[k]).getPropertyValue('--max')) || 0;
      if (img && c[k].offsetWidth * 1.18 <= max) tl.fromTo(img, { scale: 1.18 }, { scale: 1, duration: OUVERTURE, ease: 'power1.out', immediateRender: false }, t);
      if (couleurs[k] !== couleurs[k - 1]) tl.to(scene, { backgroundColor: couleurs[k], duration: OUVERTURE * 0.5 }, t + OUVERTURE * 0.25);
    }
    tl.set({}, {}, total);
    return () => { sec.classList.remove('emboitement--anime'); lis.forEach((li) => li.classList.remove('est-active')); };
  });
}
