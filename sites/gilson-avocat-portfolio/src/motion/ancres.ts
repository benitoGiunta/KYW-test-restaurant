// Ancre après une transition (/avocats/#id) : le moteur remonte en haut à chaque changement de page, on recale
// sur la cible et on lui donne le focus. Les ancres #a-0x de l'accueil sont gérées par panneau.ts.
import { onPage, scrollToTarget } from '../engine';

onPage(() => {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id || id.startsWith('a-')) return;
  const cible = document.getElementById(id);
  if (!cible) return;
  let rang = requestAnimationFrame(() => {
    rang = requestAnimationFrame(() => {
      scrollToTarget(cible, { immediate: true });
      cible.setAttribute('tabindex', '-1');
      cible.focus({ preventScroll: true });
    });
  });
  return () => cancelAnimationFrame(rang);
});
