// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Transition : pas de rideau. Là où le navigateur a les View Transitions, Astro morphe la vignette du registre
// vers la photo d'en-tête de la fiche (transition:name photo-<slug>, type-<slug>) et fond le reste (base.css).
// Ailleurs : fondu papier court par le rideau. Mouvement réduit : la transition réduite du moteur (0,2 s).
import { gsap } from 'gsap';
import { setTransition } from '../engine';
import { u } from '../lib/url';

/** Chemin de la page quittée (navigation interne) : le registre rouvre l'aperçu de la ligne d'où l'on revient. */
export let depuis = '';

// Noms de transition posés à la demande, jamais dans le balisage : seule la ligne cliquée (ou la fiche qu'on quitte
// pour le registre) morphe ; toute autre navigation (Services, Entreprise...) reste un simple fondu de page.
const noms = new Set<string>();
const nommer = (els: Iterable<HTMLElement>) => { for (const el of els) { el.style.viewTransitionName = el.dataset.vt!; noms.add(el.dataset.vt!); } };
const sansBarre = (p: string) => p.replace(/\/+$/, '');

export function setupMotion() {
  const registre = sansBarre(new URL(u('/'), location.href).pathname);
  document.addEventListener('astro:before-preparation', (e) => {
    depuis = e.from.pathname;
    noms.clear();
    document.querySelectorAll<HTMLElement>('[data-vt]').forEach((el) => { el.style.viewTransitionName = ''; });
    // Ligne du registre ou « Réalisation suivante » : seuls les éléments du lien cliqué portent un nom.
    const a = (e.sourceElement as HTMLElement | undefined)?.closest?.('a');
    if (a) nommer(a.querySelectorAll<HTMLElement>('[data-vt]'));
    // Fiche -> registre (lien, logo ou retour arrière) : la photo et le type d'en-tête retournent dans leur ligne.
    if (sansBarre(e.to.pathname) === registre) nommer([...document.querySelectorAll<HTMLElement>('[data-vt]')].filter((el) => !el.closest('a')));
  });
  // Page d'arrivée : on nomme les éléments qui répondent aux noms posés au départ, et eux seuls.
  document.addEventListener('astro:before-swap', (e) => {
    e.newDocument.querySelectorAll<HTMLElement>('[data-vt]').forEach((el) => { if (noms.has(el.dataset.vt!)) el.style.viewTransitionName = el.dataset.vt!; });
  });
  const natif = typeof document.startViewTransition === 'function';
  setTransition({
    leave: (c) => (natif ? Promise.resolve() : gsap.timeline().set(c, { autoAlpha: 1 }).fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'power2.out' })),
    enter: (c) => gsap.to(c, { autoAlpha: 0, duration: natif ? 0 : 0.4, ease: 'power2.out' }),
  });
}
