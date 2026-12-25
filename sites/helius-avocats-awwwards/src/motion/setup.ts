// Appelé une fois par engine/astro.ts. Tout code de page passe par onPage() et rend son nettoyage.
import { gsap } from 'gsap';
import { onPage, isSmooth, scrollToTarget, stopScroll, startScroll, setTransition, ease, prefersReducedMotion } from '../engine';
import { initOmbre } from './ombre';

// Transition : l'ombre passe sur la page. Une bande anthracite inclinée balaie de gauche à droite
// (le soleil se couche sur la page quittée), puis se retire vers la droite sur la nouvelle (≤ 0,8 s par sens).
const NUIT = 'polygon(0% 0%, 0% 0%, -25% 100%, -25% 100%)';
const PLEIN = 'polygon(0% 0%, 125% 0%, 100% 100%, -25% 100%)';
const AUBE = 'polygon(125% 0%, 125% 0%, 100% 100%, 100% 100%)';
function transitionOmbre() {
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { clipPath: NUIT }, { clipPath: PLEIN, duration: 0.7, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { clipPath: AUBE, duration: 0.75, ease: ease.inOut })
      .set(c, { autoAlpha: 0 })
      .set(c.querySelector('.curtain__panel'), { clearProps: 'clipPath' }),
  });
}

export function setupMotion() {
  transitionOmbre();
  initOmbre();

  // Au focus d'une zone de texte, le navigateur ne ramène que le curseur : son haut resterait sous l'en-tête.
  document.addEventListener('focusin', (e) => {
    const el = e.target as HTMLElement;
    if (el.matches('textarea')) requestAnimationFrame(() => el.scrollIntoView({ block: 'nearest' }));
  });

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
  const ouvrir = () => {
    dialogue.showModal();
    bouton.setAttribute('aria-expanded', 'true');
    stopScroll();
    // Ouverture : la nuit tombe depuis le bouton (coin haut droit), comme l'ombre de la transition.
    if (!prefersReducedMotion()) gsap.fromTo(dialogue, { clipPath: 'circle(0% at 100% 0%)' }, { clipPath: 'circle(150% at 100% 0%)', duration: 0.6, ease: ease.out, clearProps: 'clipPath' });
  };
  const fermer = () => { gsap.killTweensOf(dialogue); gsap.set(dialogue, { clearProps: 'clipPath' }); bouton.setAttribute('aria-expanded', 'false'); startScroll(); bouton.focus(); };
  const clic = (e: MouseEvent) => {
    if ((e.target as Element).closest('[data-menu-fermer], a')) dialogue.close();
  };
  // Focus piégé : Tab boucle du dernier au premier élément (le dialog modal laisse parfois sortir vers le navigateur).
  const tab = (e: KeyboardEvent) => {
    if (e.key !== 'Tab') return;
    const f = [...dialogue.querySelectorAll<HTMLElement>('a[href], button')];
    const premier = f[0], dernier = f[f.length - 1];
    if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
    else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
  };
  dialogue.addEventListener('keydown', tab);
  const bureau = matchMedia('(min-width: 60rem)');
  const auBureau = () => { if (bureau.matches && dialogue.open) dialogue.close(); };
  bouton.addEventListener('click', ouvrir);
  dialogue.addEventListener('close', fermer);
  dialogue.addEventListener('click', clic);
  bureau.addEventListener('change', auBureau);
  return () => {
    if (dialogue.open) dialogue.close();
    bouton.removeEventListener('click', ouvrir);
    dialogue.removeEventListener('close', fermer);
    dialogue.removeEventListener('click', clic);
    dialogue.removeEventListener('keydown', tab);
    bureau.removeEventListener('change', auBureau);
  };
}

// Formulaire : compose un e-mail dans la messagerie du visiteur, aucun envoi.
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
