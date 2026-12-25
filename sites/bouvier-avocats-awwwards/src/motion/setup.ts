// Appelé une fois par engine/astro.ts. Tout code de page passe par onPage() et rend son nettoyage.
import { gsap } from 'gsap';
import { onPage, isSmooth, scrollToTarget, stopScroll, startScroll, setTransition, ease } from '../engine';
import { setupPlaques } from './plaques';

export function setupMotion() {
  // Transition : une plaque d'émail descend et se pose sur tout l'écran (0,6 s), porte le nom de la
  // page d'arrivée, puis se relève (0,7 s). Mouvement réduit : fondu court de l'engine.
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { yPercent: -100 }, { yPercent: 0, duration: 0.6, ease: ease.inOut })
      .fromTo(c.querySelector('.curtain__nom'), { opacity: 0, y: -24 }, { opacity: 1, y: 0, duration: 0.35, ease: ease.out }, 0.3),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__nom'), { opacity: 0, duration: 0.2 })
      .to(c.querySelector('.curtain__panel'), { yPercent: -100, duration: 0.7, ease: ease.inOut }, 0.05)
      .set(c, { autoAlpha: 0 }),
  });
  setupPlaques();

  // Liens # de la page courante (lien d'évitement compris) : défilement par Lenis, focus sur la cible.
  document.addEventListener('click', (e) => {
    if (!isSmooth() || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href*="#"]');
    if (!a) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
    const cible = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!cible) return;
    e.preventDefault();
    e.stopPropagation();
    history.replaceState(history.state, '', url.hash);
    scrollToTarget(cible);
    if (!cible.hasAttribute('tabindex') && !cible.matches('a, button, input, textarea, select')) cible.setAttribute('tabindex', '-1');
    cible.focus({ preventScroll: true });
  }, true);

  onPage(() => {
    const nettoyages = [menu(), formulaire()];
    return () => nettoyages.forEach((n) => n?.());
  });
}

// Menu : <dialog> modal (focus piégé, Échap natif), focus rendu au bouton.
function menu() {
  const bouton = document.querySelector<HTMLButtonElement>('[data-menu-ouvrir]');
  const dialogue = document.querySelector<HTMLDialogElement>('#menu');
  if (!bouton || !dialogue) return;
  const ouvrir = () => { dialogue.showModal(); bouton.setAttribute('aria-expanded', 'true'); stopScroll(); };
  const fermer = () => { bouton.setAttribute('aria-expanded', 'false'); startScroll(); bouton.focus(); };
  const clic = (e: MouseEvent) => {
    if ((e.target as Element).closest('[data-menu-fermer], a')) dialogue.close();
  };
  // Tab boucle dans le menu (sans quoi il sort parfois vers l'interface du navigateur).
  const boucle = (e: KeyboardEvent) => {
    if (e.key !== 'Tab') return;
    const f = [...dialogue.querySelectorAll<HTMLElement>('a[href], button')];
    const premier = f[0], dernier = f[f.length - 1];
    if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
    else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
  };
  const bureau = matchMedia('(min-width: 40.01rem)');
  const auBureau = () => { if (bureau.matches && dialogue.open) dialogue.close(); };
  bouton.addEventListener('click', ouvrir);
  dialogue.addEventListener('close', fermer);
  dialogue.addEventListener('click', clic);
  dialogue.addEventListener('keydown', boucle);
  bureau.addEventListener('change', auBureau);
  return () => {
    if (dialogue.open) dialogue.close();
    bouton.removeEventListener('click', ouvrir);
    dialogue.removeEventListener('close', fermer);
    dialogue.removeEventListener('click', clic);
    dialogue.removeEventListener('keydown', boucle);
    bureau.removeEventListener('change', auBureau);
  };
}

// Formulaire : prépare un e-mail (mailto composé en script), aucun envoi.
function formulaire() {
  const form = document.querySelector<HTMLFormElement>('[data-mail]');
  if (!form) return;
  form.querySelector<HTMLButtonElement>('button')!.disabled = false;
  const envoyer = (e: Event) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const f = new FormData(form);
    const corps = [`Nom : ${f.get('nom')}`, `Téléphone : ${f.get('tel')}`, '', String(f.get('objet'))].join('\n');
    location.href = `${form.getAttribute('action')}?subject=${encodeURIComponent('Demande de rendez-vous')}&body=${encodeURIComponent(corps)}`;
  };
  form.addEventListener('submit', envoyer);
  return () => form.removeEventListener('submit', envoyer);
}
