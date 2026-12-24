// Appelé une fois par l'adaptateur (start(setup)) : pilote du concept et menu mobile.
import { initRive } from './rive';
import { initMenu } from './menu';

export function setup() {
  initRive();
  initMenu();
}
