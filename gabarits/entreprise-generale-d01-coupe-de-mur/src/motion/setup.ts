// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Signature : motion/coupe.ts (pose des couches au scrub) et motion/ouverture.ts (tracé, curseur, bascule).
// Transition de page : celle du moteur (un panneau de terre monte du bas puis se lève), gardée telle quelle
// parce qu'elle est déjà le verbe du site, une couche posée de bas en haut. Sortie du loader : idem (clip
// qui découvre la page du bas vers le haut).
import { setLoaderFormat } from '../engine';
import './coupe';
import './ouverture';
import './devis';
import './entete';

export function setupMotion() {
  // Le compteur compte les couches (0/7 → 7/7) ; masqué en mobile (aucun loader à compteur en mobile).
  setLoaderFormat((p) => `${Math.round((p / 100) * 7)}/7`);
}
