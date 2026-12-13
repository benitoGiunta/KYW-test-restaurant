// Mouvement global de Gecko : appelé une fois par l'adaptateur, avant la première page.
// Le pilote (retrait.ts) porte l'heure de retrait, le repos, les survols et le rideau à volet.
import { setTransition } from '../engine';
import { startRetrait, transitionVolet } from './retrait';

export function setupMotion() {
  setTransition(transitionVolet);
  startRetrait();
}
