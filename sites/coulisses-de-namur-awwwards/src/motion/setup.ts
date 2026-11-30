// Appelé une fois par l'adaptateur (start(setupMotion)) : transition de rideau, entrée de repos,
// module pilote de la conduite, menu mobile. Aucun code DOM au niveau module.
import { startIdle } from './idle';
import { startConduite } from './conduite';
import { startMenu } from './menu';

export function setupMotion() {
  startIdle();
  startConduite();
  startMenu();
}
