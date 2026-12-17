// Mouvement global : appelé une fois par start() (src/engine/astro.ts), avant la première page.
import { startIdle } from './idle';
import { startBroche } from './broche';
import { startMenu } from './menu';

export function setupMotion() {
  startIdle();
  startBroche();
  startMenu();
}
