// Appelé une fois par engine/astro.ts. Tout code de page passe par onPage() et rend son nettoyage.
import { gsap } from 'gsap';
import { onPage, setTransition, ease, isSmooth, scrollToTarget, stopScroll, startScroll } from '../engine';
import { startEquilibre } from './equilibre';

export function setupMotion() {
  // Transition du concept : le carré brun arrive penché, se pose sur la page, puis repart en penchant.
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { yPercent: 100, rotate: 6, scale: 1.3 },
        { yPercent: 0, rotate: 0, duration: 0.75, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { yPercent: -100, rotate: -4, duration: 0.8, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });

  startEquilibre();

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

// Menu mobile : <dialog> modal (focus piégé, Échap natif), focus rendu au bouton.
function menu() {
  const bouton = document.querySelector<HTMLButtonElement>('[data-menu-ouvrir]');
  const dialogue = document.querySelector<HTMLDialogElement>('#menu');
  if (!bouton || !dialogue) return;
  const ouvrir = () => {
    dialogue.showModal();
    bouton.setAttribute('aria-expanded', 'true');
    stopScroll();
  };
  const fermer = () => {
    bouton.setAttribute('aria-expanded', 'false');
    startScroll();
    bouton.focus();
  };
  const clic = (e: MouseEvent) => {
    const t = e.target as Element;
    if (t.closest('[data-menu-fermer]') || t.closest('a')) dialogue.close();
  };
  const bureau = matchMedia('(min-width: 40.01rem)');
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
    bureau.removeEventListener('change', auBureau);
  };
}

// Formulaire de rendez-vous : prépare un e-mail (mailto composé en script), aucun envoi.
function formulaire() {
  const form = document.querySelector<HTMLFormElement>('[data-mail]');
  if (!form) return;
  const bouton = form.querySelector<HTMLButtonElement>('button')!;
  bouton.disabled = false;
  const envoyer = (e: Event) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const f = new FormData(form);
    const corps = [`Nom : ${f.get('nom')}`, `Téléphone : ${f.get('tel')}`, `E-mail : ${f.get('email')}`,
      `Réponse souhaitée : ${f.get('reponse')}`, '', String(f.get('objet'))].join('\n');
    location.href = `${form.getAttribute('action')}?subject=${encodeURIComponent('Demande de rendez-vous')}&body=${encodeURIComponent(corps)}`;
  };
  form.addEventListener('submit', envoyer);
  return () => form.removeEventListener('submit', envoyer);
}
