// Mouvement du site : une seule entrée, appelée une fois par l'adaptateur Astro.
import { startIdle } from './idle';
import { startFarde } from './farde';
import { startMenu } from './menu';
import { startTransition } from './transition';

export function setupMotion() {
  startIdle();
  startFarde();
  startMenu();
  startTransition();
}
