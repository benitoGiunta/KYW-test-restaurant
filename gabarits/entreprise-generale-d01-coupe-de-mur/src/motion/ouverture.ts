// Ouverture de l'accueil : la coupe se tire au trait (semelle d'abord, 0,9 s), le curseur de coupe pulse sur
// la semelle tant que l'ouverture est à l'écran (état au repos), puis le sol bascule de la terre à la chaux
// quand le chapitre entre. --ground et --ink basculent ensemble ; l'encre change au point où le fond franchit
// la luminance d'équilibre (contraste minimal 3,9:1 sur un seul instant, ~4,5:1 et plus partout ailleurs) et
// le texte doux prend l'encre pleine pendant tout le passage (aucun gris sur gris).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, prefersReducedMotion } from '../engine';

gsap.registerPlugin(ScrollTrigger);

const TERRE = [0x1b, 0x16, 0x12];
const CHAUX = [0xec, 0xe8, 0xe0];
const lin = (c: number) => { const s = c / 255; return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
const luminance = (rgb: number[]) => 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
// Luminance où le contraste avec la chaux égale celui avec l'encre (#17130f) : sqrt((Lc+.05)(Le+.05)) - .05.
const EQUILIBRE = Math.sqrt((luminance(CHAUX) + 0.05) * (luminance([0x17, 0x13, 0x0f]) + 0.05)) - 0.05;
const courbe = gsap.parseEase('power3.inOut');

function bascule(cibles: HTMLElement[], p: number) {
  const q = courbe(p);
  const fond = TERRE.map((t, i) => Math.round(t + (CHAUX[i] - t) * q));
  const clair = luminance(fond) >= EQUILIBRE;
  const doux = p <= 0.02 ? 'var(--trait)' : p >= 0.98 ? 'var(--doux)' : 'var(--ink)';
  cibles.forEach((el) => {
    el.style.setProperty('--ground', `rgb(${fond.join(' ')})`);
    el.style.setProperty('--ink', clair ? 'var(--encre)' : 'var(--chaux)');
    el.style.setProperty('--ink-doux', doux);
    el.style.setProperty('--filet', clair ? 'rgb(23 19 15 / 0.2)' : 'rgb(236 232 224 / 0.22)');
  });
}

onPage(({ intro }) => {
  const sol = document.querySelector<HTMLElement>('.ouverture-sol');
  if (!sol || prefersReducedMotion()) return;
  const coupe = sol.querySelector<SVGSVGElement>('.coupe');
  const chapitre = document.querySelector<HTMLElement>('[data-chapitre]');
  const entete = document.querySelector<HTMLElement>('.header');

  // 1. Tracé d'ouverture : sol et semelle en 0,9 s, puis les autres couches au trait, de bas en haut.
  if (coupe) {
    const premier = [...coupe.querySelectorAll<SVGPathElement>('.sol .trait[pathLength], [data-couche="1"] .trait[pathLength]')];
    const suite = [2, 3, 4, 5, 6, 7].flatMap((n) => [...coupe.querySelectorAll<SVGPathElement>(`[data-couche="${n}"] .trait[pathLength]`)]);
    const pointilles = [...coupe.querySelectorAll<SVGPathElement>('.trait:not([pathLength])')];
    const curseur = coupe.querySelector<SVGGElement>('.curseur');
    const onde = coupe.querySelector<SVGCircleElement>('.curseur__onde');
    gsap.set([...premier, ...suite], { strokeDasharray: 1, strokeDashoffset: 1 });
    gsap.set([...pointilles, curseur], { opacity: 0 });
    intro
      .to(premier, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, 0.1)
      .to(suite, { strokeDashoffset: 0, duration: 0.7, ease: 'power2.out', stagger: 0.035 }, 0.75)
      .to(pointilles, { opacity: 0.6, duration: 0.5 }, 1.4)
      .to(curseur, { opacity: 1, duration: 0.4 }, 1.2);

    // 2. Au repos : l'onde du curseur de coupe respire sur la semelle, en pause hors écran.
    if (onde) {
      const pouls = gsap.fromTo(onde, { scale: 1, opacity: 0.7 }, {
        scale: 2.6, opacity: 0, duration: 1.8, ease: 'power2.out', repeat: -1, repeatDelay: 0.6,
        transformOrigin: '50% 50%', paused: true,
      });
      intro.call(() => { pouls.play(); }, undefined, 1.6);
      ScrollTrigger.create({ trigger: sol, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? pouls.play() : pouls.pause()) });
    }
  }

  // 3. Bascule terre → chaux à l'entrée du chapitre (ouverture, chapitre et en-tête ensemble).
  if (chapitre) {
    const cibles = [sol, chapitre, entete].filter(Boolean) as HTMLElement[];
    const st = ScrollTrigger.create({
      trigger: chapitre, start: 'top 92%', end: 'top 30%',
      onUpdate: (s) => bascule(cibles, s.progress),
      onRefresh: (s) => bascule(cibles, s.progress),
    });
    bascule(cibles, st.progress);
    return () => cibles.forEach((el) => ['--ground', '--ink', '--ink-doux', '--filet'].forEach((v) => el.style.removeProperty(v)));
  }
});
