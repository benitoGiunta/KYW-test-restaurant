// Motion du gabarit d02 « Phrase et réponse ». Verbe : répondre.
// - Signature : sur [data-phrase], une seule variable CSS --ouvre (0 → 1) au scrub. Le CSS en tire l'écart des
//   demi-lignes (les mots s'ouvrent pour laisser passer quelqu'un) et la montée de l'arche. Bureau : scène collante
//   (120vh, 60vh sans portrait) ; mobile : pas d'épinglage, la phrase s'ouvre pendant qu'elle quitte l'écran.
// - Entrée : les mots tombent ligne à ligne (--chute, peint dès le premier rendu, jamais masqué).
// - Réponse : l'étiquette de matière part de la pilule de la phrase (FLIP) quand la réponse arrive.
// - Repos : l'arche respire (1 → 1,01). Transition de page : un aplat blé monte en arche et la referme.
// - Pas de préchargeur. Reduced motion : rien de tout ceci (état statique = phrase écartée, CSS).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, setTransition, ease, isMobile, prefersReducedMotion } from '../engine';

gsap.registerPlugin(ScrollTrigger);

const ARCHE = '50% 50% 0% 0% / 34% 34% 0% 0%';
const PLAT = '0% 0% 0% 0% / 0% 0% 0% 0%';

export function setupMotion() {
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'),
        { yPercent: 100, borderRadius: ARCHE },
        { yPercent: 0, borderRadius: PLAT, duration: 0.8, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { yPercent: -100, duration: 0.8, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });

  onPage(({ intro }) => {
    if (prefersReducedMotion()) return;
    const phrase = document.querySelector<HTMLElement>('[data-phrase]');
    if (!phrase) return;
    const mobile = isMobile();

    // Entrée : chaque ligne tombe à sa place, la première d'abord.
    const lignes = phrase.querySelectorAll<HTMLElement>('.ligne');
    intro.fromTo(lignes, { '--chute': '-0.45em' }, { '--chute': '0em', duration: 1.1, stagger: 0.09, ease: ease.out }, 0);

    // Signature : la phrase s'ouvre, l'arche monte entre les mots.
    if (mobile) {
      // Mobile : la phrase s'ouvre pendant qu'elle quitte l'écran (pas d'épinglage).
      gsap.timeline({ scrollTrigger: { trigger: phrase, start: 'top top', end: 'bottom 35%', scrub: 0.4 } })
        .fromTo(phrase, { '--ouvre': 0 }, { '--ouvre': 1, duration: 0.82, ease: 'power2.inOut' })
        .to({}, { duration: 0.18 });
    } else {
      // Bureau : le premier écran est la composition entière (mots de bord à bord, sujet en pleine hauteur, revue de
      // collection F2) ; l'ouverture se joue à l'arrivée, puis le défilement descend le long du sujet.
      intro.fromTo(phrase, { '--ouvre': 0 }, { '--ouvre': 1, duration: 0.9, ease: 'expo.out' }, 0.35);
      gsap.timeline({ scrollTrigger: { trigger: phrase, start: 'top top', end: 'bottom bottom', scrub: 0.6 } })
        .fromTo(phrase, { '--ouvre': 1 }, { '--ouvre': 1.12, ease: 'none', immediateRender: false });
    }

    // Repos : l'arche respire.
    const portrait = phrase.querySelector<HTMLElement>('[data-arche] img');
    if (portrait) gsap.to(portrait, { scale: 1.01, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });

    // Réponse : l'étiquette de matière part de la pilule (First, Last, Invert, Play).
    const pilule = phrase.querySelector<HTMLElement>('.pilule');
    const tag = document.querySelector<HTMLElement>('[data-flip-tag]');
    if (pilule && tag) {
      ScrollTrigger.create({
        trigger: tag.closest('[data-reponse]') ?? tag,
        start: 'top 72%',
        once: true,
        onEnter: () => {
          const a = pilule.getBoundingClientRect();
          const b = tag.getBoundingClientRect();
          if (a.bottom < 0 || b.height === 0) return; // la pilule n'est plus à l'écran : pas de vol
          gsap.from(tag, {
            x: a.left - b.left,
            y: a.top - b.top,
            scale: a.height / b.height,
            color: getComputedStyle(pilule).color,
            duration: 1.1,
            ease: ease.out,
            clearProps: 'transform,color',
          });
        },
      });
    }
  });
}
