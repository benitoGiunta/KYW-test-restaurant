// Appelé une fois par start(setup) depuis Base.astro, avant la première page.
import { gsap } from 'gsap';
import { setTransition, onPage, scrollToTarget, ease } from '../engine';
import { site } from '../data/site';
import { startIdle } from './idle';
import { startChiffre } from './chiffre';
import { startRangs } from './rangs';
import { startMenu } from './menu';

// Le rideau bordeaux annonce la destination comme on énonce un numéro.
const destination = (path: string) => {
  if (path.includes('/carte')) return 'De 1 à 53a';
  if (path.includes('/histoire')) return 'Histoire';
  if (path.includes('/reservation')) return site.telephone;
  return 'Ko Lanta';
};

export function setup() {
  document.addEventListener('astro:before-preparation', (e) => {
    const nom = document.querySelector('.curtain__nom');
    if (nom) nom.textContent = destination((e as unknown as { to: URL }).to.pathname);
  });
  // Coupe nette comme un ticket : le panneau monte par clip-path, le nom glisse dans son masque.
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, ease: ease.inOut })
      .fromTo(c.querySelector('.curtain__nom'), { yPercent: 110 }, { yPercent: 0, duration: 0.55, ease: ease.out }, 0.35),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__nom'), { yPercent: -110, duration: 0.35, ease: ease.inOut })
      .to(c.querySelector('.curtain__panel'), { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.75, ease: ease.inOut }, 0.15)
      .set(c, { autoAlpha: 0 }),
  });
  startIdle();
  startChiffre();
  startRangs();
  startMenu();
  // Ancre (#p49 depuis l'accueil) : l'engine remet en haut à chaque entrée, on rejoint le rang visé.
  onPage(() => {
    if (!location.hash || location.hash.length < 2) return;
    const id = decodeURIComponent(location.hash.slice(1));
    const cible = document.getElementById(id);
    if (!cible) return;
    const d = gsap.delayedCall(0.1, () => scrollToTarget(cible.getBoundingClientRect().top + scrollY - 110));
    return () => { d.kill(); };
  });
}
