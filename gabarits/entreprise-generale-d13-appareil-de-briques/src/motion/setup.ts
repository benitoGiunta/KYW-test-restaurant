// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Pas de loader : le premier moment est le mur qui se monte (motion/mur.ts), peint sous son mortier dès le
// premier rendu. Transition de page et Flip brique vers fiche : motion/transition.ts.
import { setupMur } from './mur';
import { setupSections } from './sections';
import { setupTransition } from './transition';

export function setupMotion() {
  setupTransition();
  setupMur();
  setupSections();
}
