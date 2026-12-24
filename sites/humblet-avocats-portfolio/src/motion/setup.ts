// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Aucun loader (DESIGN.md) ; transition : la feuille suivante se pose en pivotant, titrée et soulignée au stylo (feuille.ts).
import { initAnnotations } from './annot';
import { initFeuille } from './feuille';

export function setupMotion() {
  initAnnotations();
  initFeuille();
}
