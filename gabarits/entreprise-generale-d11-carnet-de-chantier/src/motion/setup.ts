// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Pas de chargeur : un relevé ne fait pas attendre (titre et planche de couverture peints au premier rendu, puis annotés).
// Pas de mouvement au repos : un relevé ne bouge pas ; le site répond par ses survols et par le repère qui se pose.
import { gsap } from 'gsap';
import { setTransition } from '../engine';
import './repere';

// Repère de la planche cliquée (lien de planche) : la transition part de ce cadre.
let depart: DOMRect | null = null;
document.addEventListener('click', (ev) => {
  const lien = (ev.target as Element | null)?.closest?.('.planche__lien');
  const cadre = lien?.querySelector('[data-cadre]');
  depart = cadre ? cadre.getBoundingClientRect() : null;
}, true);

export function setupMotion() {
  // Transition entre pages. Depuis une planche : son repère s'agrandit jusqu'à devenir le cadre de la fenêtre
  // (la planche cliquée devient la page suivante). Sinon : un repère se trace autour de la fenêtre.
  // Puis une feuille papier recouvre et se retire sur la nouvelle page. Reduced motion : fondu du moteur.
  setTransition({
    leave: (c) => {
      const cadre = c.querySelector<HTMLElement>('.curtain__cadre');
      const rect = c.querySelector('.curtain__cadre rect');
      const coins = c.querySelectorAll('.curtain__cadre i');
      const tl = gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .set(c.querySelector('.curtain__panel'), { yPercent: 0, autoAlpha: 0 });
      if (depart && cadre) {
        gsap.set(cadre, { clearProps: 'left,top,width,height' });
        const fin = cadre.getBoundingClientRect();
        const d = depart;
        depart = null;
        tl.set(rect, { strokeDashoffset: 0 })
          .set(coins, { scale: 1 })
          .fromTo(cadre, { left: d.left, top: d.top, width: d.width, height: d.height },
            { left: fin.left, top: fin.top, width: fin.width, height: fin.height, duration: 0.55, ease: 'power3.inOut' })
          .to(c.querySelector('.curtain__panel'), { autoAlpha: 1, duration: 0.3, ease: 'power1.inOut' }, 0.3);
        return tl;
      }
      return tl
        .fromTo(rect, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.45, ease: 'power2.inOut' })
        .fromTo(coins, { scale: 0 }, { scale: 1, duration: 0.18, ease: 'back.out(2.5)', stagger: 0.04 }, '-=0.1')
        .to(c.querySelector('.curtain__panel'), { autoAlpha: 1, duration: 0.3, ease: 'power1.inOut' }, 0.2);
    },
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { autoAlpha: 0, duration: 0.4, ease: 'power1.out' })
      .to(c.querySelector('.curtain__cadre'), { autoAlpha: 0, duration: 0.25 }, 0.1)
      .set(c, { autoAlpha: 0 })
      .set(c.querySelector('.curtain__cadre'), { autoAlpha: 1, clearProps: 'left,top,width,height' }),
  });
}
