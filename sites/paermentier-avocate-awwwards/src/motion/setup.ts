// Mouvement global du site : appelé une fois côté client, avant l'initialisation de la première page.
import { setTransition } from '../engine';
import { couture } from './couture';
import { startIdle } from './idle';
import { startEsperluette } from './esperluette';
import { startRemplir } from './remplir';
import { startMenu } from './menu';

export function setupMotion() {
  setTransition(couture);
  startIdle();
  startEsperluette();
  startRemplir();
  startMenu();
}
