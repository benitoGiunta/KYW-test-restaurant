// Entrées propres à la coupe. Rien au repos : la coupe ne bouge que quand on la touche (DESIGN.md).
//   Accueil : les pastilles numérotées se posent sur la coupe, une à une, avec l'intro de la page.
//   Vignettes (repère d'un poste) : l'aplat de la couche se tire quand la vignette entre à l'écran.
import { gsap } from 'gsap';
import { onPage, prefersReducedMotion } from '../engine';

onPage(({ intro }) => {
  if (prefersReducedMotion()) return;
  const pastilles = document.querySelectorAll('.outil .marque');
  if (pastilles.length) {
    intro.fromTo(document.querySelectorAll('.outil .bulle'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, stagger: 0.08, ease: 'power2.out' }, 0.15);
    intro.fromTo(pastilles, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out' }, 0.2);
  }
  document.querySelectorAll<SVGPathElement>('.coupe__repere path').forEach((p) => {
    gsap.fromTo(p, { scaleX: 0, transformOrigin: 'left center' }, {
      scaleX: 1, duration: 0.9, ease: 'trait',
      scrollTrigger: { trigger: p.ownerSVGElement, start: 'top 85%', once: true },
    });
  });
});
