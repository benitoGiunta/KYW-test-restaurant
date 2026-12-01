// Mouvement global de Roma « La tournée » : appelé une fois par start(setupMotion) dans Base.astro.
// Verbe : rayonner. Transition = un disque qui part du point de clic et couvre l'écran, puis se resserre sur le « 23 » de l'en-tête
// (on part du point touché, on revient au point de départ). Boutons = aplat qui rayonne depuis le pointeur. Menu mobile = même disque.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, onPage, setTransition, stopScroll, startScroll, prefersReducedMotion } from '../engine';
import { startTournee } from './tournee';

const clic = { x: -1, y: -1 };
const rayon = (x: number, y: number) => Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)));
const disque = (r: number, x: number, y: number) => `circle(${r}px at ${Math.round(x)}px ${Math.round(y)}px)`;

function transition() {
  // Point de départ : le clic (souris, toucher) ; au clavier (detail 0), le centre de l'écran.
  addEventListener('click', (e) => { if (e.detail) { clic.x = e.clientX; clic.y = e.clientY; } else { clic.x = -1; } }, { capture: true });
  setTransition({
    leave: (c) => {
      const panneau = c.querySelector('.curtain__panel');
      const x = clic.x < 0 ? innerWidth / 2 : clic.x, y = clic.x < 0 ? innerHeight / 2 : clic.y;
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(panneau, { clipPath: disque(0, x, y) }, { clipPath: disque(rayon(x, y), x, y), duration: 0.8, ease: ease.inOut }, 0)
        .fromTo(c.querySelector('.curtain__nom'), { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: ease.out }, 0.3);
    },
    enter: (c) => {
      const panneau = c.querySelector('.curtain__panel');
      const n = document.querySelector('.site-header__n')?.getBoundingClientRect();
      const x = n ? n.left + n.width / 2 : 40, y = n ? n.top + n.height / 2 : 40;
      return gsap.timeline()
        .to(c.querySelector('.curtain__nom'), { autoAlpha: 0, duration: 0.25, ease: ease.soft }, 0)
        .fromTo(panneau, { clipPath: disque(rayon(x, y), x, y) }, { clipPath: disque(0, x, y), duration: 0.8, ease: ease.inOut }, 0.05)
        .set(c, { autoAlpha: 0 })
        .set(panneau, { clearProps: 'clipPath' });
    },
  });
}

// Boutons et puces : l'aplat rayonne depuis le point d'entrée du pointeur (CSS --px/--py, voir site.css).
function boutons() {
  const pose = (e: PointerEvent) => {
    const b = (e.target as Element).closest?.<HTMLElement>('.btn, .chip');
    if (!b || (e.relatedTarget && b.contains(e.relatedTarget as Node))) return;
    const r = b.getBoundingClientRect();
    b.style.setProperty('--px', `${Math.round(e.clientX - r.left)}px`);
    b.style.setProperty('--py', `${Math.round(e.clientY - r.top)}px`);
  };
  addEventListener('pointerover', pose, { passive: true });
  addEventListener('pointerout', pose, { passive: true });
}

// Compteurs des chiffres vrais hors cadran (16 quartiers, 45 pizzas).
function compteurs() {
  onPage(() => {
    if (prefersReducedMotion()) return;
    document.querySelectorAll<HTMLElement>('[data-compte]:not(.tournee__n)').forEach((el) => {
      const n = Number(el.dataset.compte); const o = { v: 0 };
      gsap.to(o, { v: n, duration: 1.6, ease: ease.out, scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        onStart: () => { el.textContent = '0'; }, onUpdate: () => { el.textContent = String(Math.round(o.v)); } });
    });
  });
}

// Menu mobile (moins de 641 px) : <dialog> plein écran, ouvert en disque depuis le bouton, focus piégé, Échap ferme.
function menu() {
  onPage(() => {
    const btn = document.querySelector<HTMLButtonElement>('[data-menu-ouvrir]');
    const dlg = document.querySelector<HTMLDialogElement>('#menu-plein');
    if (!btn || !dlg) return;
    const focusables = () => [...dlg.querySelectorAll<HTMLElement>('a, button')];
    const ouvrir = () => {
      dlg.showModal(); btn.setAttribute('aria-expanded', 'true'); stopScroll();
      if (prefersReducedMotion()) return;
      const r = btn.getBoundingClientRect(); const x = r.left + r.width / 2, y = r.top + r.height / 2;
      gsap.fromTo(dlg, { clipPath: disque(0, x, y) }, { clipPath: disque(rayon(x, y), x, y), duration: 0.7, ease: ease.inOut, clearProps: 'clipPath' });
      gsap.from(dlg.querySelectorAll('.menu-plein__lien > span'), { yPercent: 110, duration: 0.9, stagger: 0.06, ease: ease.out, delay: 0.2 });
    };
    const fermer = () => { if (dlg.open) dlg.close(); };
    const ferme = () => { btn.setAttribute('aria-expanded', 'false'); startScroll(); btn.focus(); };
    const touche = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const f = focusables(); const premier = f[0], dernier = f[f.length - 1];
      if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
      else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
    };
    const lien = (e: Event) => { if ((e.target as Element).closest('a')) fermer(); };
    btn.addEventListener('click', ouvrir);
    dlg.querySelector('[data-menu-fermer]')?.addEventListener('click', fermer);
    dlg.addEventListener('close', ferme);
    dlg.addEventListener('keydown', touche);
    dlg.addEventListener('click', lien);
    return () => { fermer(); btn.removeEventListener('click', ouvrir); dlg.removeEventListener('close', ferme); dlg.removeEventListener('keydown', touche); dlg.removeEventListener('click', lien); };
  });
}

export function setupMotion() {
  gsap.registerPlugin(ScrollTrigger);
  transition();
  boutons();
  compteurs();
  menu();
  startTournee();
}
