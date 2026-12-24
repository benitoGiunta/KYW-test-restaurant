// Motion globale du site. Un seul verbe : basculer (pousser un tirage pour regarder l'autre).
// - La bascule (signature) : sur desktop, chaque .acte qui porte un diptyque est épinglé sous l'en-tête et le défilement
//   fait passer --a / --b de 9/3 à 3/9 (ou l'inverse, 5/2 et 2/5 pour les portraits). Hors .acte (aucun cas aujourd'hui),
//   le diptyque bascule pendant qu'il traverse l'écran, sans épinglage. Mobile et mouvement réduit : rien (CSS 6/6, empilé).
// - Les légendes-états sont des boutons : clic = la photo nommée prend la grande largeur, second clic = retour au scrub.
//   Tant que data-actif vaut 1 ou 2, le scrub n'écrit rien ; les variables inline sont retirées au clic (CSS reprend).
// - Loader : un petit diptyque qui bascule avec le chargement, puis se retire vers la gauche.
// - Transition de page : un tirage pierre poussé de droite à gauche.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, onPage, prefersReducedMotion, setTransition } from '../engine';

gsap.registerPlugin(ScrollTrigger);

// Valeurs [départ, arrivée] de --a (la photo du premier état) ; --b = total - a.
const bornes = (d: HTMLElement, mobile = false) => {
  const portrait = d.dataset.format === 'portrait';
  const [grand, petit] = mobile ? [8, 4] : portrait ? [5, 2] : [9, 3];
  return { a0: d.dataset.sens === 'inverse' ? petit : grand, a1: d.dataset.sens === 'inverse' ? grand : petit, total: grand + petit };
};
// Repos au début et à la fin de la course (les deux états se lisent), bascule au milieu.
const courbe = (p: number) => gsap.parseEase('power2.inOut')(gsap.utils.clamp(0, 1, (p - 0.18) / 0.64));

// mobile : 8/4 vers 4/8, sans épinglage, sur la traversée de l'écran (jury 1, F2).
function bascule(d: HTMLElement, mobile = false) {
  const vues = d.querySelector<HTMLElement>('.diptyque__vues');
  if (!vues) return () => {};
  const { a0, a1, total } = bornes(d, mobile);
  const acte = mobile ? null : d.closest<HTMLElement>('.acte');
  let progression = 0;
  let clic: gsap.core.Tween | null = null;
  const ecrire = (a: number) => {
    vues.style.setProperty('--a', a.toFixed(3));
    vues.style.setProperty('--b', (total - a).toFixed(3));
  };
  const valeur = () => a0 + (a1 - a0) * courbe(progression);
  const st = ScrollTrigger.create({
    trigger: acte ?? d,
    // Téléphone : course centrée (le héros, déjà visible au chargement, part de son premier état).
    start: acte ? () => `top ${document.querySelector('.header')?.getBoundingClientRect().height ?? 0}px` : mobile ? 'center 60%' : 'top 75%',
    end: acte ? () => `+=${Math.round(innerHeight * 1.1)}` : mobile ? 'center 10%' : 'bottom 25%',
    pin: !!acte,
    pinSpacing: true,
    scrub: 0.6,
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      progression = self.progress;
      if (d.dataset.actif === '0' && !clic) ecrire(valeur());
    },
  });
  // Clic sur une légende : tween vers l'état choisi, puis on rend la main au CSS (data-actif) ou au scrub.
  const surClic = () => {
    clic?.kill();
    const cible = d.dataset.actif === '1' ? (a0 > a1 ? a0 : a1) : d.dataset.actif === '2' ? Math.min(a0, a1) : valeur();
    const depart = parseFloat(getComputedStyle(vues).getPropertyValue('--a')) || a0;
    const proxy = { a: depart };
    clic = gsap.to(proxy, {
      a: cible, duration: 0.8, ease: ease.inOut,
      onUpdate: () => ecrire(proxy.a),
      onComplete: () => {
        clic = null;
        if (d.dataset.actif !== '0') { vues.style.removeProperty('--a'); vues.style.removeProperty('--b'); }
      },
    });
  };
  d.addEventListener('diptyque:actif', surClic);
  return () => {
    d.removeEventListener('diptyque:actif', surClic);
    clic?.kill();
    st.kill(true);
    vues.style.removeProperty('--a');
    vues.style.removeProperty('--b');
  };
}

export function setupMotion() {
  // Loader : animation CSS seule (base.css, data-loader="css"), une fois par session à l'accueil.

  // Transition : un tirage pierre entre par la droite, couvre, puis repart vers la gauche.
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { xPercent: 100 }, { xPercent: 0, duration: 0.75, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { xPercent: -100, duration: 0.85, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });

  onPage(() => {
    const choisir = (ev: Event) => {
      const bouton = (ev.target as Element).closest<HTMLButtonElement>('.etat__legende');
      const d = bouton?.closest<HTMLElement>('[data-diptyque]');
      if (!bouton || !d) return;
      const n = d.dataset.actif === bouton.dataset.etat ? '0' : bouton.dataset.etat!;
      d.dataset.actif = n;
      d.querySelectorAll('.etat__legende').forEach((b) => b.setAttribute('aria-pressed', String((b as HTMLElement).dataset.etat === n)));
      d.dispatchEvent(new Event('diptyque:actif'));
    };
    document.addEventListener('click', choisir);

    const mm = gsap.matchMedia();
    if (!prefersReducedMotion()) {
      mm.add('(min-width: 900px)', () => {
        const fins = gsap.utils.toArray<HTMLElement>('[data-diptyque]').map((d) => bascule(d));
        return () => fins.forEach((f) => f());
      });
      mm.add('(max-width: 899.98px)', () => {
        const fins = gsap.utils.toArray<HTMLElement>('[data-diptyque]').map((d) => bascule(d, true));
        return () => fins.forEach((f) => f());
      });
    }
    return () => { document.removeEventListener('click', choisir); mm.revert(); };
  });
}
