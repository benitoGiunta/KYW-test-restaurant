// Module pilote du concept « L'esperluette » (patterns.md § 1). Verbe : relier.
// Une variable, --joint (0 : les deux pans écartés de la couture ; 1 : réunis, état statique),
// jouée à l'intro de l'accueil ; puis la progression du duo dans l'écran (scroll), le pointeur et
// l'entrée de repos font pivoter l'esperluette sur la couture. Tout passe par des variables CSS
// posées sur [data-duo] : aucune propriété transform écrite sur un élément.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, ease, prefersReducedMotion } from '../engine';
import { idle } from './idle';

const etat = { p: 0.5, debut: 0 };

function appliquer(duo: HTMLElement) {
  // Pivot : ±9 degrés sur la traversée du duo, ±5 par le pointeur, ±1,5 d'une seule respiration
  // à l'arrivée (terminée avant 5 s : aucun mouvement automatique ensuite, WCAG 2.2.2).
  const age = Math.min((idle.t - etat.debut) / 4.8, 1);
  const rot = (etat.p - 0.5) * 18 + idle.x * 10 + Math.sin(age * Math.PI * 2) * 1.5;
  const dx = idle.x * 14; // px : l'esperluette se penche vers le pointeur, sans quitter la couture
  const dy = idle.y * 10;
  duo.style.setProperty('--rot', rot.toFixed(2));
  duo.style.setProperty('--dx', `${dx.toFixed(1)}px`);
  duo.style.setProperty('--dy', `${dy.toFixed(1)}px`);
}

export function startEsperluette() {
  onPage(({ intro }) => {
    const duo = document.querySelector<HTMLElement>('[data-duo]');
    if (!duo || prefersReducedMotion()) return;
    // Intro : les deux pans se rejoignent sur la couture, l'esperluette s'y pose.
    intro.fromTo(duo, { '--joint': 0 }, { '--joint': 1, duration: 1.3, ease: ease.out }, 0.15);
    etat.debut = gsap.ticker.time;
    const tick = () => appliquer(duo);
    const st = ScrollTrigger.create({
      trigger: duo, start: 'top bottom', end: 'bottom top',
      onUpdate: (s) => { etat.p = s.progress; },
      onToggle: (s) => (s.isActive ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)),
    });
    return () => { gsap.ticker.remove(tick); st.kill(); };
  });
}
