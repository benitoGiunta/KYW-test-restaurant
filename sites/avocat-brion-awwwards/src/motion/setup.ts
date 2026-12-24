// Appelé une fois par start(setup) depuis Base.astro : transition du concept, module pilote, menu mobile.
import { setTransition } from '../engine';
import { accord, transitionAccord } from './accord';
import { menuMobile } from './menu';

export function setup() {
  setTransition(transitionAccord);
  accord();
  menuMobile();
}
