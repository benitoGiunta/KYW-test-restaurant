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
  const bureau = matchMedia('(min-width: 900px)').matches;
  const m = { x0: 0, y0: 0, x1: 0, y1: 0, s: 1, W: 1, h: 1, Hc: 1, T: 0, C: 0 };
  const titre = scene.querySelector<HTMLElement>('h2');
  const actions = scene.querySelector<HTMLElement>('.actions');
  const mesurer = () => {
    // Cible sur la largeur de la colonne de contenu (marge droite égale à la gauche), bornée par la hauteur laissée
    // au-dessus du titre et des boutons ; jamais plus large que la colonne (révision 2 : le G était coupé à 1024).
    cible.style.fontSize = '';
    const cs = getComputedStyle(scene), rs = scene.getBoundingClientRect();
    const fs = parseFloat(getComputedStyle(cible).fontSize);
    const dispo = rs.right - parseFloat(cs.paddingRight) - cible.getBoundingClientRect().left;
    const bloc = titre && actions ? actions.getBoundingClientRect().bottom - titre.getBoundingClientRect().top + 40 : 0;
    const haut = scene.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - bloc;
    cible.style.fontSize = `${Math.min(fs * (dispo * 0.97) / cible.offsetWidth, haut / 0.9)}px`;
    m.W = mot.offsetWidth; m.h = mot.offsetHeight; m.Hc = colle.clientHeight;
    // Repère : la colle (même haut collant que la scène). Point de pivot = coin bas-gauche du mot (transform-origin).
    // Révision final2 : sous 900 px, le mot part de sa place dans le bandeau horizontal (ancré, sans biais).
    if (bureau) { m.x0 = colle.clientWidth / 2 + m.h / 2; m.y0 = m.Hc / 2 + m.W / 2; }
    else { m.x0 = parseFloat(getComputedStyle(colle).paddingLeft) || 16; m.y0 = m.Hc / 2 + m.h / 2; }
    m.x1 = cible.getBoundingClientRect().left - colle.getBoundingClientRect().left;
    m.y1 = cible.offsetTop + cible.offsetHeight;
    m.s = cible.offsetWidth / m.W;
    m.T = titre ? titre.offsetTop : m.y1;
    m.C = (titre ?? cible).getBoundingClientRect().left - colle.getBoundingClientRect().left;
  };
  ScrollTrigger.addEventListener('refreshInit', mesurer);
  // Révision 2 : le titre, la phrase et les boutons sont là dès le début de la course ; le mot part de la marge à sa
  // taille d'enseigne, tourne et grandit au-dessus d'eux. À chaque position, le pied du mot reste au-dessus du titre
  // dès qu'il passe sur la colonne de contenu (borne U) et son haut sous l'en-tête (borne L) ; si les deux bornes se
  // croisent, l'échelle cède (mesuré à 1440, 1024, 768 et 390).
  // Révision final2 : la bascule finit avec la course (plus de course morte entre 50 et 75 %).
  const R = bureau ? 0.72 : 0.45;
  const io = gsap.parseEase('sine.inOut'), pio = gsap.parseEase('power1.inOut');
  const c01 = (v: number) => Math.min(1, Math.max(0, v));
  // Révision final3 (mobile, sous 900 px) : le mot garde une rotation. Il quitte le bandeau en se levant le long du
  // bord gauche (vertical, à la hauteur libre au-dessus du titre : plus d'écran vide), puis se couche et grandit
  // jusqu'à la cible, comme en bureau.
  const poser = (p: number) => {
    let th: number, s: number, x: number, cible_y: number;
    if (bureau) {
      th = -90 * (1 - io(c01(p / R)));
      const sn0 = Math.sin((-th * Math.PI) / 180);
      s = 1 + (m.s - 1) * pio(c01((p - 0.05) / 0.8));
      // Pendant la rotation, le pivot se tient au bord gauche de la marge (place laissée au mot), puis rejoint la cible.
      const xmin = m.h * s * sn0 + 8;
      const xa = m.x0 + (xmin - m.x0) * c01(p / 0.1);
      x = xa + (m.x1 - xa) * pio(c01((p - R * 0.6) / (1 - R * 0.6)));
      cible_y = m.y0 + (m.y1 - m.y0) * pio(c01(p / 0.9));
    } else {
      const a = io(c01(p / 0.25)), b = io(c01((p - 0.32) / 0.43));
      th = p < 0.32 ? -90 * a : -90 * (1 - b);
      const sV = Math.max(1, Math.min((m.T - 32) / m.W, (innerWidth * 0.42) / m.h));
      s = p < 0.32 ? 1 + (sV - 1) * a : sV + (m.s - sV) * pio(c01((p - 0.32) / 0.55));
      const sn0 = Math.sin((-th * Math.PI) / 180);
      const xv = m.h * s * sn0 + 8;
      x = p < 0.32 ? m.x0 + (xv - m.x0) * a : xv + (m.x1 - xv) * pio(c01((p - 0.45) / 0.4));
      const yV = m.T - 16;
      cible_y = p < 0.32 ? m.y0 + (yV - m.y0) * a : yV + (m.y1 - yV) * pio(c01((p - 0.32) / 0.6));
    }
    const rad = (th * Math.PI) / 180, sn = Math.sin(-rad), co = Math.cos(rad);
    // Borne U : le pied du mot reste au-dessus du titre dès qu'il passe sur la colonne de contenu (au-dessus de la
    // colonne, x ≥ C : U = haut du titre − 16, même mot vertical).
    let U = Infinity;
    if (x + m.W * s * co > m.C - 4) {
      const dx = Math.max(0, m.C - x);
      U = dx === 0 ? m.T - 16 : co > 1e-3 ? m.T - 16 + dx * (sn / co) : Infinity;
    }
    const ep = m.W * sn + m.h * co;
    if (s * ep + 8 > U) s = Math.max(0.2, (U - 8) / ep);
    const y = Math.max(Math.min(cible_y, U), s * ep + 8);
    gsap.set(mot, { x, y: y - m.h, rotation: th, scale: s });
    // Revue de collection : l'arrivée est tenue en pleine couleur. Une fois posé, le mot passe la main à sa copie
    // dans la scène (même place, même taille, même couleur), qui suit la page comme un titre : plus de fondu.
    const pose = p >= 0.995;
    cible.style.visibility = pose ? 'visible' : '';
    mot.style.visibility = pose ? 'hidden' : '';
  };
  const etat = { p: 0 };
  const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: () => `top ${parseFloat(getComputedStyle(scene).top) || 0}px`, end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true } });
  // Arrivée tenue : le mot est posé aux trois quarts de la course (la course s'allonge d'autant, même vitesse), le dernier
  // quart garde la scène composée avant qu'elle ne parte.
  const D = bureau ? 0.88 : 0.8;
  tl.fromTo(etat, { p: 0 }, { p: 1, duration: D, ease: 'none', onUpdate: () => poser(etat.p), immediateRender: false }, 0);
  tl.to({}, { duration: 1 - D }, D);
  // Révision final2 : titre, phrase et boutons sont visibles dès l'entrée de la section (plus d'écran vide avant la course).
  ScrollTrigger.addEventListener('refresh', () => poser(etat.p));
  mesurer();
  poser(0);
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
