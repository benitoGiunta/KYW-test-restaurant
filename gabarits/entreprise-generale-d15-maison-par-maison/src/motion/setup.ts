// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// La page tournée (signature de d15) est une View Transition native du navigateur (styles/tournee.css) :
// le rideau du moteur est neutralisé (timelines vides), le navigateur fige l'ancienne page puis anime la nouvelle.
// Feuilleter : quand on ouvre un numéro depuis sa couverture (sommaire, rangée, « Lire le numéro », « Tourner la
// page »), la photo cliquée et son titre sont nommés `feuille-photo` / `feuille-titre` sur l'ancienne page, puis
// la couverture et le titre d'ouverture de l'article sur la nouvelle : la photo s'agrandit jusqu'à l'ouverture,
// le titre la suit. Un seul élément par nom et par page, posé au clic et retiré à l'arrivée.
import { setTransition } from '../engine';

const rien = { leave: () => Promise.resolve(), enter: () => Promise.resolve() };

// Sens de la transition, posé sur <html> : « tournee » (numéro suivant, depuis le bord droit), « feuillete »
// (couverture -> article) ou « fondu ». Astro remplace les attributs de <html> au swap : on le repose en after-swap.
let sens: 'tournee' | 'feuillete' | 'fondu' = 'fondu';
let suivre = { photo: false, titre: false };
const poser = () => { document.documentElement.dataset.sens = sens; };
const nommer = (el: Element | null | undefined, nom: string) => {
  if (!el) return false;
  (el as HTMLElement).style.viewTransitionName = nom;
  el.setAttribute('data-feuille', '');
  return true;
};
const effacer = () => {
  document.querySelectorAll<HTMLElement>('[data-feuille]').forEach((el) => {
    el.style.viewTransitionName = '';
    el.removeAttribute('data-feuille');
  });
};
const versUnNumero = (to?: URL) => !!to && /\/numeros\/[^/]+\/?$/.test(to.pathname);
let minuterie = 0;
const calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function setupMotion() {
  setTransition(rien, rien);
  document.addEventListener('astro:before-preparation', (e) => {
    const ev = e as Event & { sourceElement?: Element; direction?: string; to?: URL };
    const source = ev.sourceElement;
    clearTimeout(minuterie);
    effacer();
    suivre = { photo: false, titre: false };
    sens = 'fondu';
    if (ev.direction !== 'back' && source && versUnNumero(ev.to) && !calme()) {
      // La couverture cliquée, ou celle de la zone qui porte le lien (« Lire le numéro », « Tourner la page »).
      const zone = source.closest('[data-page-tournee], [data-feuilleter]') ?? source.closest('a.couverture');
      if (zone) {
        suivre.photo = nommer(zone.querySelector('.couverture__cadre'), 'feuille-photo');
        suivre.titre = nommer(zone.querySelector('.couverture__titre, .suivant__titre, .une__titre'), 'feuille-titre');
        sens = source.closest('[data-page-tournee]') ? 'tournee' : 'feuillete';
      }
    }
    poser();
  });
  document.addEventListener('astro:after-swap', () => {
    poser();
    const arrivee = document.querySelector('[data-arrivee]');
    if (arrivee && suivre.photo) nommer(arrivee.querySelector('.couverture__cadre'), 'feuille-photo');
    if (arrivee && suivre.titre) nommer(arrivee.querySelector('.une__titre'), 'feuille-titre');
  });
  // Les noms ne servent qu'à une transition : on les retire une fois la nouvelle page affichée.
  document.addEventListener('astro:page-load', () => { minuterie = window.setTimeout(effacer, 1200); });
}
