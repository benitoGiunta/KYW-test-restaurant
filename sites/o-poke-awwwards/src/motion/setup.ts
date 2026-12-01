// Motion globale d'O'Poké, appelée une fois par le layout (start(setupMotion)).
// Pas de loader (Concept Card : on commande en trois secondes), pas de WebGL (aplats de couleur).
import { startIdle } from './idle';
import { startNappage } from './nappage';
import { startMenu } from './menu';

export function setupMotion() {
  startIdle();
  startNappage();
  startMenu();
}
