// Mouvement global, appelé une fois par l'engine (boot). Pas de loader, pas de GL (Concept Card).
import { initMargherita } from './margherita';
import { initMenu } from './menu';

export function setupMotion() {
  initMenu();
  initMargherita();
}
