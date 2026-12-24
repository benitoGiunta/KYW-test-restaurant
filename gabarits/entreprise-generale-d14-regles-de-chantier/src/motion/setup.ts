// Motion globale du site : direction M0 (immobile). Ni loader, ni rideau, ni révélation : la page est posée.
// On garde le routeur (préchargement) mais la transition est instantanée, y compris en mouvement réduit.
import { setTransition, onPage } from '../engine';
import { ajuste, ecouteRedimension } from './ajuste';

export function setupMotion() {
  const rien = () => Promise.resolve();
  setTransition({ leave: rien, enter: rien }, true);
  ecouteRedimension();
  onPage(() => { ajuste(); });
}
