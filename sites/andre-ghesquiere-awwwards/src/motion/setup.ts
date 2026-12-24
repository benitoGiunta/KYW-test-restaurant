// Appelé une fois par l'adaptateur (engine/astro.ts) avant la première page.
import { startSeuil } from './seuil';

export function setupMotion() {
  startSeuil();
}
