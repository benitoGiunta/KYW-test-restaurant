// Appelé une fois par l'adaptateur (start(setup)) : transition, ancres, menu, formulaire, pilote du bornage.
import { initMenu } from './menu';
import { initFormulaire } from './formulaire';
import { initRideau } from './rideau';
import { initAncres } from './ancres';
import { initBornage } from './bornage';

export function setup() {
  initRideau();
  initAncres();
  initMenu();
  initFormulaire();
  initBornage();
}
