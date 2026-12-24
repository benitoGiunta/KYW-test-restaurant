// Module pilote « De chaque côté de la ligne ».
// Une variable : la distance parcourue sur la chaussée (px), nourrie par le défilement (lecture)
// et, au repos, par un écoulement lent à vitesse constante. Elle est distribuée à tout ce qui
// porte un marquage en tirets ([data-avance] : ligne médiane, trait de la marque, menu, rideau, 404).
// Le pointeur, lui, « place » le visiteur : la voie de son côté de la ligne s'allume.
// Une seule horloge (gsap.ticker) ; aucun listener de scroll ni rAF maison.
import { gsap } from 'gsap';
import { onPage, onScroll, prefersReducedMotion } from '../engine';

const LECTURE = 0.45; // px de marquage par px lu
const REPOS = 14; // px/s, écoulement de repos (assez lent pour un public sous tension)

let lu = 0; // part du défilement
let derive = 0; // part du repos
let cibles: HTMLElement[] = [];
const visibles = new Set<HTMLElement>();
let io: IntersectionObserver | null = null;
let idleOn = false;

function apply() {
  const v = `${(lu + derive).toFixed(1)}px`;
  for (const el of visibles) el.style.setProperty('--avance', v);
}

function tick(_t: number, dt: number) {
  if (!visibles.size) return; // en pause hors écran
  if (idleOn) derive += (REPOS * dt) / 1000;
  apply();
}

/** Entrée de repos : l'écoulement lent du marquage, à zéro en mouvement réduit. */
export function startIdle() {
  idleOn = !prefersReducedMotion();
}

export function setupLigne() {
  if (prefersReducedMotion()) return; // marquage immobile, dessiné
  startIdle();
  onScroll(({ y }) => { lu = y * LECTURE; });
  gsap.ticker.add(tick);

  onPage(() => {
    cibles = [...document.querySelectorAll<HTMLElement>('[data-avance]')];
    visibles.clear();
    io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const el = e.target as HTMLElement;
        if (e.isIntersecting) visibles.add(el); else visibles.delete(el);
      }
    });
    cibles.forEach((el) => io!.observe(el));

    // Pointeur : la voie du côté où se trouve le visiteur s'allume (se placer).
    const voies = document.querySelector<HTMLElement>('.voies');
    const ligne = voies?.querySelector<HTMLElement>('.ligne');
    const placer = (e: PointerEvent) => {
      if (!voies || !ligne || e.pointerType !== 'mouse') return;
      const r = ligne.getBoundingClientRect();
      const horizontale = r.width > r.height;
      const cote = horizontale ? (e.clientY < r.top ? 'avant' : 'apres') : (e.clientX < r.left ? 'avant' : 'apres');
      if (voies.dataset.cote !== cote) voies.dataset.cote = cote;
    };
    const sortir = () => { if (voies) delete voies.dataset.cote; };
    voies?.addEventListener('pointermove', placer);
    voies?.addEventListener('pointerleave', sortir);

    return () => {
      io?.disconnect();
      io = null;
      visibles.clear();
      voies?.removeEventListener('pointermove', placer);
      voies?.removeEventListener('pointerleave', sortir);
    };
  });
}
