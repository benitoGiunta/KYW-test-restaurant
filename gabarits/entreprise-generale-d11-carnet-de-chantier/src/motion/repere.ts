// Signature « le repère qui se pose » (verbe : annoter).
// Chaque [data-pose] contient un [data-cadre] (rectangle SVG pathLength=1 + 4 coins) et, pour une planche,
// une légende [data-legende] et une ligne .planche__repere. Ordre : le cadre se trace (0,5 s), les coins se
// posent, la légende s'écrit en mono (SplitText chars), la ligne « Repère » apparaît.
// data-pose="intro" : joué avec l'entrée de page (couverture, première planche d'album) ; sinon au défilement.
// L'état « avant tracé » est en CSS sous html.motion (base.css) : sans JS ou en reduced motion, tout est peint.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { onPage, prefersReducedMotion } from '../engine';

gsap.registerPlugin(ScrollTrigger, SplitText);
const petitEcran = typeof matchMedia !== 'undefined' && matchMedia('(max-width: 860px)').matches;

function poser(el: HTMLElement): gsap.core.Timeline {
  const tl = gsap.timeline({ paused: true });
  const rect = el.querySelector<SVGRectElement>('[data-cadre] rect');
  const coins = el.querySelectorAll<HTMLElement>('[data-cadre] i');
  const etiquette = el.querySelector<HTMLElement>('.cadre__etiquette');
  const legende = el.querySelector<HTMLElement>('[data-legende]');
  const repere = el.querySelector<HTMLElement>('.planche__repere');
  if (rect) tl.fromTo(rect, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5, ease: 'power2.inOut' });
  // Révision 2 : le voile se pose avec le tracé (classe est-pose), les 8 poignées (angles puis milieux) ensuite.
  tl.call(() => el.classList.add('est-pose'), undefined, 0.2);
  if (coins.length) tl.fromTo(coins, { scale: 0 }, { scale: 1, duration: 0.2, ease: 'back.out(2.5)', stagger: 0.03 }, '-=0.12');
  if (etiquette) tl.fromTo(etiquette, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.3, ease: 'power2.out' }, '-=0.15');
  if (legende) {
    gsap.set(legende, { visibility: 'visible' });
    if (petitEcran) {
      // Téléphone : légende entière dès l'entrée (lisible pendant le défilement), simple fondu court.
      tl.fromTo(legende, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, ease: 'power1.out' }, 0.15);
    } else {
      // Révision 2 : écriture en mono plafonnée à 0,3 s par légende, commencée pendant le tracé du cadre.
      const split = SplitText.create(legende, { type: 'words,chars' });
      gsap.set(split.chars, { autoAlpha: 0 });
      tl.to(split.chars, { autoAlpha: 1, duration: 0.01, stagger: Math.min(0.015, 0.3 / split.chars.length) }, 0.2);
    }
  }
  if (repere) tl.fromTo(repere, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: 'power1.out' }, 0.35);
  return tl;
}

onPage(({ intro }) => {
  // Accueil : l'index de la marge suit l'album en cours de lecture (classe, pas aria-current : on reste sur la page).
  // Actif aussi en reduced motion : c'est un état, pas un mouvement.
  const liens = new Map<string, HTMLElement>();
  document.querySelectorAll<HTMLAnchorElement>('.marge [data-index] a').forEach((a) => {
    const slug = a.getAttribute('href')?.match(/albums\/([^/]+)\//)?.[1];
    if (slug) liens.set(slug, a);
  });
  document.querySelectorAll<HTMLElement>('[data-album]').forEach((s) => {
    const a = liens.get(s.dataset.album!);
    if (!a) return;
    ScrollTrigger.create({ trigger: s, start: 'top 45%', end: 'bottom 45%', onToggle: (self) => a.classList.toggle('is-actif', self.isActive) });
  });

  if (prefersReducedMotion()) return;
  const poses = [...document.querySelectorAll<HTMLElement>('[data-pose]')];
  const enIntro = poses.filter((el) => el.dataset.pose === 'intro');
  // Couverture : le titre d'abord, puis la planche ; légèrement décalés pour se lire comme deux annotations.
  enIntro.forEach((el, i) => { const tl = poser(el); intro.add(() => { tl.play(); }, 0.15 + i * 0.45); });

  const auDefilement = poses.filter((el) => el.dataset.pose !== 'intro');
  const lignes = new Map(auDefilement.map((el) => [el, poser(el)]));
  ScrollTrigger.batch(auDefilement, {
    start: 'top 72%',
    once: true,
    // Plusieurs planches visibles d'un coup (grille des albums) : annotées l'une après l'autre.
    onEnter: (els) => els.forEach((el, i) => gsap.delayedCall(i * 0.18, () => { lignes.get(el as HTMLElement)?.play(); })),
  });

});
