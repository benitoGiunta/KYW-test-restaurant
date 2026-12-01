// Mouvement global de La Toque Noire, appelé une fois par l'adaptateur (start(setupMotion)).
// Menu mobile accessible, signature du rideau qui se lève, module pilote « Sous la toque ».
import { initMenu } from './menu';
import { startRideau } from './rideau';
import { startToque } from './toque';

export function setupMotion() {
  initMenu();
  startRideau();
  startToque();
}
