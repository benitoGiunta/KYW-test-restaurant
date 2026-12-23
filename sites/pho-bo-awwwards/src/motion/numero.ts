// Module pilote « Dites le numéro » (patterns.md § 1). Une variable : le numéro de famille annoncé (0..6, S M R N P T E).
// Elle commande tout ce qui porte le concept sur l'accueil : le plat posé dans le bol, la légende (code, famille, prix),
// la lettre allumée de la rangée. Le tableau annonce seul une famille toutes les 3,6 s tant que personne ne choisit
// (état de repos), pour un seul tour, puis revient au S ; bouton pause, et survol ou focus d'une lettre
// arrêtent l'annonce (WCAG 2.2.2). Le pointeur incline le bol de quelques degrés. Hors écran : en pause.
import { gsap } from 'gsap';
import { onPage, ease, prefersReducedMotion } from '../engine';
import { idle } from './idle';

const PAS = 3.6; // secondes entre deux annonces

export function startNumero() {
  onPage(() => {
    const root = document.querySelector<HTMLElement>('[data-annonce]');
    if (!root) return;
    const plats = [...root.querySelectorAll<HTMLElement>('[data-plat]')];
    const legendes = [...root.querySelectorAll<HTMLElement>('[data-legende]')];
    const lettres = [...document.querySelectorAll<HTMLAnchorElement>('[data-lettre]')];
    const scene = root.querySelector<HTMLElement>('.annonce__plats');
    const disque = root.querySelector<HTMLElement>('.hero__disque');
    const reduit = prefersReducedMotion();
    let n = 0, choisi = false, survol = false, visible = true, dernier = 0;

    function apply(i: number, anime = true) {
      if (i === n) return;
      const avant = plats[n], apres = plats[i];
      const sens = i > n ? 1 : -1;
      n = i;
      legendes.forEach((l, k) => { l.hidden = k !== i; });
      lettres.forEach((a, k) => a.classList.toggle('is-on', k === i));
      plats.forEach((p) => p.classList.remove('is-on'));
      apres.classList.add('is-on');
      gsap.killTweensOf([avant, apres]);
      if (!anime || reduit) { gsap.set(avant, { opacity: 0 }); gsap.set(apres, { opacity: 1, xPercent: 0, rotate: 0 }); return; }
      // Le plat annoncé glisse dans le bol depuis le côté de la lettre ; le précédent sort de l'autre côté.
      gsap.to(avant, { xPercent: -14 * sens, rotate: -10 * sens, opacity: 0, duration: 0.55, ease: ease.soft });
      gsap.fromTo(apres, { xPercent: 16 * sens, rotate: 12 * sens, opacity: 0 }, { xPercent: 0, rotate: 0, opacity: 1, duration: 0.9, ease: ease.out });
      if (disque) gsap.fromTo(disque, { scale: 0.94 }, { scale: 1, duration: 0.9, ease: ease.out });
    }

    const pause = document.querySelector<HTMLButtonElement>('[data-pause]');
    let enPause = false;
    const finir = () => { choisi = true; if (pause) pause.hidden = true; };
    const choisir = (i: number) => { finir(); apply(i); };
    const offs: (() => void)[] = [];
    if (pause) {
      const f = () => { enPause = !enPause; pause.textContent = enPause ? 'Reprendre' : 'Mettre en pause'; };
      pause.addEventListener('click', f);
      offs.push(() => pause.removeEventListener('click', f));
    }
    lettres.forEach((a, k) => {
      const f = () => choisir(k);
      a.addEventListener('pointerenter', f); a.addEventListener('focus', f);
      offs.push(() => { a.removeEventListener('pointerenter', f); a.removeEventListener('focus', f); });
    });
    const enter = () => { survol = true; }, quitte = () => { survol = false; };
    root.addEventListener('pointerenter', enter); root.addEventListener('pointerleave', quitte);
    offs.push(() => { root.removeEventListener('pointerenter', enter); root.removeEventListener('pointerleave', quitte); });

    if (reduit || !idle.actif) return () => offs.forEach((o) => o());

    if (pause) pause.hidden = false;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(root);
    const tilt = scene ? { r: gsap.quickSetter(scene, 'rotate', 'deg'), x: gsap.quickSetter(scene, 'x', 'px'), y: gsap.quickSetter(scene, 'y', 'px') } : null;
    const dx = disque ? gsap.quickSetter(disque, 'x', 'px') : null;
    dernier = idle.t + 2; // la première annonce attend la fin de l'intro
    const tick = () => {
      if (!visible) { dernier = idle.t; return; }
      // Le bol se penche vers le pointeur.
      if (tilt) { tilt.r(idle.x * 6); tilt.x(idle.x * 18); tilt.y(idle.y * 12); }
      if (dx) dx(idle.x * -8);
      if (choisi || survol || enPause) { dernier = idle.t; return; }
      if (idle.t - dernier > PAS) { dernier = idle.t; const i = (n + 1) % plats.length; apply(i); if (i === 0) finir(); }
    };
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); io.disconnect(); offs.forEach((o) => o()); };
  });
}
