// Mouvement global, appelé une fois par start() avant le premier boot.
import { menu } from './menu';
import { startDeuxTemps } from './deuxtemps';
import { transitionDeuxTemps } from './transition';
import { apercu } from './apercu';
export function setupMotion() {
  transitionDeuxTemps();
  startDeuxTemps();
  menu();
  apercu();
}
