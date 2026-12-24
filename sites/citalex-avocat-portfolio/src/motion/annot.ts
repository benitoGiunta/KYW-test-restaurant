// Signature « annoter » : à l'entrée de chaque section dans la vue, son annotation se trace au stylo
// (trait SVG, voir trait.ts), puis la note de marge s'écrit de gauche à droite.
// Premier écran : le taux entouré en 0,9 s dans l'intro de la page. Reduced motion : tout est déjà tracé
// (les états cachés de base.css n'existent que sous `.motion`). L'alignement des notes vaut dans tous les cas.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, prefersReducedMotion } from '../engine';
import { tracer } from './trait';

const ECRIRE_DE = 'inset(-20% 100% -20% -2rem)';
const ECRIRE_A = 'inset(-20% -2% -20% -2rem)';

/** Note de marge `[data-note]` alignée sur le mot annoté de sa section (desktop, grille à trois colonnes). */
function alignerNotes(): () => void {
  const notes = [...document.querySelectorAll<HTMLElement>('main [data-note]')];
  if (!notes.length) return () => {};
  const placer = () => notes.forEach((note) => {
    const section = note.closest('section');
    const mot = section?.querySelector<HTMLElement>('[data-annot]');
    note.style.marginTop = '';
    if (!mot || innerWidth <= 900) return;
    const ecart = mot.getBoundingClientRect().top - note.getBoundingClientRect().top;
    note.style.marginTop = `${Math.max(0, Math.round(ecart))}px`;
  });
  placer();
  const ro = new ResizeObserver(() => placer());
  notes.forEach((n) => { const s = n.closest('section'); if (s) ro.observe(s); });
  document.fonts?.ready.then(placer);
  return () => ro.disconnect();
}

export function initAnnotations() {
  onPage(({ intro }) => {
    const finAlignement = alignerNotes();
    if (prefersReducedMotion()) return finAlignement;

    // Lignes des registres : elles montent à l'entrée. Opacité seule (jamais `visibility`) pour que le clavier
    // puisse les atteindre avant qu'elles soient à l'écran.
    document.querySelectorAll<HTMLElement>('main [data-entree]').forEach((ligne) => {
      gsap.fromTo(ligne, { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: ligne, start: 'top 92%', once: true } });
    });

    // Une timeline par section : son trait (le premier, une annotation par §) puis ses notes de marge.
    const sections = new Map<Element, { trait?: SVGPathElement; type?: string; notes: HTMLElement[] }>();
    const groupe = (el: Element) => {
      const s = el.closest('section') ?? document.getElementById('main')!;
      if (!sections.has(s)) sections.set(s, { notes: [] });
      return sections.get(s)!;
    };
    document.querySelectorAll<HTMLElement>('main [data-annot]').forEach((ann) => {
      const g = groupe(ann);
      const p = ann.querySelector('path');
      if (p && !g.trait) { g.trait = p; g.type = ann.dataset.annot; }
      else if (p) gsap.set(p, { opacity: 1 }); // garde-fou : jamais deux traits animés par §
    });
    document.querySelectorAll<HTMLElement>('main .note').forEach((n) => groupe(n).notes.push(n));

    sections.forEach((g, section) => {
      const tl = gsap.timeline({ paused: true });
      if (g.trait) {
        tl.add(tracer(g.trait, g.type === 'entoure' ? 0.9 : 0.6), 0);
      }
      if (g.notes.length) {
        tl.fromTo(g.notes, { clipPath: ECRIRE_DE },
          { clipPath: ECRIRE_A, duration: 0.7, ease: 'power2.out', stagger: 0.15 },
          g.trait ? '-=0.25' : 0);
      }
      const r = section.getBoundingClientRect();
      if (r.top < innerHeight * 0.85 && r.bottom > 0) {
        // Premier écran : le geste fait partie de l'intro (le texte, lui, est déjà peint).
        intro.add(() => { tl.play(); }, 0.35);
      } else {
        ScrollTrigger.create({ trigger: g.trait?.closest('[data-annot]') ?? section, start: 'top 78%', once: true, onEnter: () => tl.play() });
      }
    });
    return finAlignement;
  });
}
