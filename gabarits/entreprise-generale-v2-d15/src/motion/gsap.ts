// Moteur M2/M3, chargé dynamiquement par components/mouvement/M2.astro. Valeurs de data-motion :
//   monte (défaut) · fondu · rideau (clip-path de bas en haut) · parallaxe (dérive verticale liée au défilement)
//   d15 : descend (texte qui se pose d'en haut) · lampe (photo éclairée de haut en bas, clip-path)
//         trait (trait de sol tiré de gauche à droite) · jauge (sonde de profondeur au scrub, repère courant)
// Option data-motion-delai="0.2". Le héros et l'image LCP ne portent jamais data-motion (LCP, G12).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { proportionner } from '../components/jauge-proportion';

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
    if (genre === 'jauge') { jauge(el); return; }
    if (genre === 'trait') {
      fin();
      gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, transformOrigin: '0% 50%', duration: 0.9, ease: 'power2.inOut', delay, clearProps: 'transform', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
      return;
    }
    if (genre === 'lampe') {
      gsap.fromTo(el, { clipPath: 'inset(0% 0% 100% 0%)', autoAlpha: 1 }, { clipPath: 'inset(0% 0% 0% 0%)', autoAlpha: 1, duration: 1.1, ease: 'power2.inOut', delay, onStart: fin, clearProps: 'clipPath', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
      return;
    }
    if (genre === 'descend') {
      gsap.fromTo(el, { y: -24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, ease: sortie, delay, onStart: fin, clearProps: 'transform', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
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

// Jauge de profondeur (d15) : un seul déclencheur au scrub mène une sonde (trait bleu) et son plomb du repère courant
// au suivant. Le repère i s'allume quand le haut de sa cible passe 70 % de l'écran ; la course finit quand le bas de la
// dernière cible touche le bas de l'écran (la sonde atteint alors le fond de la jauge). En barre (< 1024 px), le repère
// courant se remplit de gauche à droite (--av) et les repères franchis restent bleus.
function jauge(nav: HTMLElement) {
  const liens = [...nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
  const cibles = liens.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));
  if (!liens.length || cibles.some((c) => !c)) return;
  nav.dataset.pilote = 'gsap';
  nav.classList.add('est-visible');
  const sonde = nav.querySelector<HTMLElement>('.jauge__sonde');
  const plomb = nav.querySelector<HTMLElement>('.jauge__plomb');
  const N = liens.length;
  let A: number[] = [];
  let E = 1;
  let ys: number[] = [];
  let n0 = -1;
  const haut = (el: Element) => el.getBoundingClientRect().top + scrollY;
  const mesurer = () => {
    proportionner(nav);
    const L = innerHeight * 0.7;
    const max = document.documentElement.scrollHeight - innerHeight;
    A = cibles.map((c) => Math.max(0, Math.min(max, haut(c!) - L)));
    for (let i = 1; i < N; i++) A[i] = Math.max(A[i], A[i - 1] + 1);
    const der = cibles[N - 1]!;
    E = Math.max(A[N - 1] + 1, Math.min(max, haut(der) + der.offsetHeight - innerHeight));
    const r0 = nav.getBoundingClientRect();
    ys = liens.map((a) => a.getBoundingClientRect().top - r0.top);
    const der2 = liens[N - 1].getBoundingClientRect();
    ys.push(der2.bottom - r0.top);
    n0 = -1;
  };
  const etat = { t: 0 };
  const rendre = () => {
    const s = A[0] + etat.t * (E - A[0]);
    let n = 0;
    for (let i = 0; i < N; i++) if (s >= A[i]) n = i;
    const suivant = n < N - 1 ? A[n + 1] : E;
    const f = Math.min(1, Math.max(0, (s - A[n]) / (suivant - A[n] || 1)));
    if (n !== n0) {
      liens.forEach((a, i) => {
        if (i === n) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        a.classList.toggle('est-franchi', i < n);
        if (i !== n) a.style.removeProperty('--av');
      });
      n0 = n;
    }
    liens[n].style.setProperty('--av', f.toFixed(3));
    if (sonde && plomb && ys.length) {
      const y = ys[n] + f * (ys[n + 1] - ys[n]);
      sonde.style.transform = `scaleY(${(y / (nav.clientHeight || 1)).toFixed(4)})`;
      plomb.style.transform = `translateY(${y.toFixed(1)}px)`;
    }
  };
  gsap.to(etat, {
    t: 1, ease: 'none', onUpdate: rendre,
    scrollTrigger: { trigger: document.documentElement, start: () => (mesurer(), A[0]), end: () => E, scrub: 0.4, invalidateOnRefresh: true, onRefresh: rendre },
  });
  mesurer();
  rendre();
}
