// Module pilote du concept « herd-book » (patterns.md § 1). Une variable : la boucle d'oreille.
// - Poinçon : chaque boucle du registre (accueil, 404, hero) se poinçonne une fois à son entrée :
//   la pastille tombe de 1,15 à 1 en 0,3 s, le trou (`--trou`) se perce, le trait de la ligne se tire.
// - Repos : la boucle du hero pend à son trou et oscille de quelques degrés (horloge gsap.ticker),
//   le pointeur (bureau) ou la vitesse de défilement (toucher) la pousse ; en pause hors écran.
// - Réduit : rien ne bouge, tout est déjà poinçonné (état statique dessiné en CSS).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, ease, prefersReducedMotion } from '../engine';
import { idle } from './idle';

const POINCON = { duration: 0.3, ease: ease.out } as const;

/** Timeline du coup de poinçon d'une boucle (et du trait de sa ligne, s'il existe). */
function poincon(boucle: HTMLElement, trait?: HTMLElement | null) {
  const tl = gsap.timeline({ paused: true });
  tl.fromTo(boucle, { scale: 1.15, rotation: -6, autoAlpha: 0 }, { scale: 1, rotation: 0, autoAlpha: 1, ...POINCON }, 0)
    .fromTo(boucle, { '--trou': 0 }, { '--trou': 1, duration: 0.25, ease: ease.soft }, 0.12);
  if (trait) tl.fromTo(trait, { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: ease.out }, 0.05);
  return tl;
}

export function startRegistre() {
  onPage(({ intro }) => {
    if (prefersReducedMotion()) return;
    const kills: (() => void)[] = [];

    // 1. Lignes du registre : poinçon à l'entrée, stagger 60 ms entre lignes entrées ensemble.
    const coups = new Map<Element, gsap.core.Timeline>();
    gsap.utils.toArray<HTMLElement>('[data-poincon]').forEach((ligne) => {
      const boucle = ligne.querySelector<HTMLElement>('.boucle');
      if (!boucle) return;
      const tl = poincon(boucle, ligne.querySelector<HTMLElement>('[data-trait]'));
      if (ligne.hasAttribute('data-intro')) intro.add(() => tl.play(), 0.35);
      else coups.set(ligne, tl);
    });
    if (coups.size) {
      const lot = ScrollTrigger.batch([...coups.keys()], { start: 'top 88%', once: true, interval: 0.1,
        onEnter: (els) => els.forEach((el, i) => coups.get(el)?.delay(i * 0.06).play()) });
      kills.push(() => lot.forEach((t) => t.kill()));
    }

    // 2. Boucle pendante du hero : repos + pointeur, piloté par l'horloge unique, en pause hors écran.
    const pendant = document.querySelector<HTMLElement>('[data-pendant]');
    if (pendant) {
      let debut = -1;
      const setRot = gsap.quickSetter(pendant, 'rotation', 'deg');
      const tick = () => {
        // Écoulement continu (pas de point mort sur 1,5 s) : deux sinus déphasés + poussée du pointeur.
        if (debut < 0) debut = idle.t;
        // Oscillation de repos amortie en 4,5 s (pas de boucle sans fin) ; le pointeur continue de la pousser.
        const amorti = Math.max(0, 1 - (idle.t - debut) / 4.5);
        const a = (Math.sin(idle.t * 2.1) * 5 + Math.sin(idle.t * 0.7) * 2.5) * amorti;
        setRot(a + idle.x * 10 + idle.y * 6);
      };
      const st = ScrollTrigger.create({
        trigger: pendant, start: 'top bottom', end: 'bottom top',
        onToggle: (s) => (s.isActive ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)),
      });
      if (st.isActive) gsap.ticker.add(tick);
      kills.push(() => { gsap.ticker.remove(tick); st.kill(); });
    }

    return () => kills.forEach((k) => k());
  });
}
