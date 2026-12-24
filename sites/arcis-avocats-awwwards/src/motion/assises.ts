// Module pilote « les assises » : une seule idée, poser. Variable distribuée : la pose (0 à 1) de chaque
// assise, déclenchée par le défilement, et la lumière rasante du pointeur sur les pierres.
// Repos : immobile par décision (DESIGN.md, « un mur ne bouge pas ») ; startIdle n'arme donc rien.
// Aucun code DOM au niveau module : tout passe par onPage(), nettoyages rendus.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, isTouch, onPage, prefersReducedMotion, scrollToTarget } from '../engine';

gsap.registerPlugin(ScrollTrigger);

const POSE = { duree: 0.55, decalage: 0.04, montee: 28 } as const; // poser : montée courte, arrêt net

/** Une rangée de pierres se pose par le bas : clip qui s'ouvre vers le haut + montée courte. */
function poser(pierres: Element[], at = 0) {
  return gsap.fromTo(pierres,
    { y: POSE.montee, clipPath: 'inset(100% 0% 0% 0%)' },
    { y: 0, clipPath: 'inset(0% 0% 0% 0%)', duration: POSE.duree, ease: ease.out, stagger: POSE.decalage, delay: at, clearProps: 'transform,clipPath' });
}

/** Le mur : chaque assise se pose à son entrée ; le filtre repose les pierres éclairées. */
function mur(root: HTMLElement) {
  const off: (() => void)[] = [];
  root.querySelectorAll<HTMLElement>('.assise').forEach((assise) => {
    const pierres = [...assise.querySelectorAll('.pierre')];
    gsap.set(pierres, { y: POSE.montee, clipPath: 'inset(100% 0% 0% 0%)' });
    ScrollTrigger.create({ trigger: assise, start: 'top 85%', once: true, onEnter: () => { poser(pierres); } });
  });

  // Filtre « éclairer les matières de » : les pierres concernées se lèvent puis se reposent.
  const filtre = (e: Event) => {
    const v = (e.target as HTMLInputElement).value;
    const cibles = [...root.querySelectorAll<HTMLElement>(v === 'tout' ? '.pierre' : `.est-${v}`)];
    gsap.fromTo(cibles, { y: -8 }, { y: 0, duration: 0.45, ease: ease.out, stagger: POSE.decalage, overwrite: 'auto', clearProps: 'transform' });
  };
  root.addEventListener('change', filtre);
  off.push(() => root.removeEventListener('change', filtre));

  // Lumière rasante : le pointeur éclaire la pierre comme une lampe ; écrite par le ticker, seulement
  // pendant que le pointeur est sur le mur (une horloge, rien hors du mur).
  if (!isTouch()) {
    const pierres = [...root.querySelectorAll<HTMLElement>('.pierre a')];
    const cible = { x: 0, y: 0 }; const lu = { x: 0, y: 0 };
    const tick = () => {
      lu.x += (cible.x - lu.x) * 0.2; lu.y += (cible.y - lu.y) * 0.2;
      pierres.forEach((p) => {
        const r = p.getBoundingClientRect();
        p.style.setProperty('--lx', `${(lu.x - r.left).toFixed(1)}px`);
        p.style.setProperty('--ly', `${(lu.y - r.top).toFixed(1)}px`);
      });
    };
    const move = (e: PointerEvent) => { cible.x = e.clientX; cible.y = e.clientY; };
    const enter = (e: PointerEvent) => { move(e); lu.x = e.clientX; lu.y = e.clientY; root.classList.add('est-eclaire'); gsap.ticker.add(tick); };
    const leave = () => { root.classList.remove('est-eclaire'); gsap.ticker.remove(tick); };
    root.addEventListener('pointermove', move);
    root.addEventListener('pointerenter', enter);
    root.addEventListener('pointerleave', leave);
    off.push(() => { leave(); root.removeEventListener('pointermove', move); root.removeEventListener('pointerenter', enter); root.removeEventListener('pointerleave', leave); });
  }
  return () => off.forEach((f) => f());
}

/** Ancres de la page courante (lien d'évitement compris) : interceptées en capture, défilées par Lenis. */
function ancres() {
  const clic = (e: MouseEvent) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element).closest?.('a[href*="#"]') as HTMLAnchorElement | null;
    if (!a || a.origin !== location.origin || a.pathname !== location.pathname || !a.hash) return;
    const cible = document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if (!cible) return;
    e.preventDefault();
    e.stopPropagation();
    history.pushState({ ...history.state, scrollX: 0, scrollY: 0 }, '', a.hash); // le retour arrière rend la position (état mis à jour par Astro à scrollend)
    if (prefersReducedMotion()) cible.scrollIntoView(); else scrollToTarget(cible);
    if (!cible.matches('a, button, input, select, textarea, [tabindex]')) cible.setAttribute('tabindex', '-1');
    cible.focus({ preventScroll: true });
  };
  document.addEventListener('click', clic, true);
  return () => document.removeEventListener('click', clic, true);
}

/** Menu au téléphone : dialog modal plein écran, Échap ferme, focus bouclé et rendu au bouton. */
function menu() {
  const btn = document.querySelector<HTMLButtonElement>('[data-menu-ouvrir]');
  const dlg = document.getElementById('menu') as HTMLDialogElement | null;
  if (!btn || !dlg) return;
  const fermer = () => { if (dlg.open) dlg.close(); };
  const ouvrir = () => {
    dlg.showModal();
    btn.setAttribute('aria-expanded', 'true');
    if (!prefersReducedMotion()) {
      gsap.fromTo(dlg, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: ease.out, clearProps: 'clipPath' });
      gsap.fromTo(dlg.querySelectorAll('.menu__liens li, .menu__tels li'), { y: POSE.montee, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: POSE.duree, ease: ease.out, stagger: POSE.decalage, delay: 0.12, clearProps: 'transform,opacity,visibility' });
    }
  };
  const ferme = () => { btn.setAttribute('aria-expanded', 'false'); btn.focus(); };
  const touche = (e: KeyboardEvent) => {
    if (e.key !== 'Tab') return;
    const f = [...dlg.querySelectorAll<HTMLElement>('a[href], button')];
    const premier = f[0]; const dernier = f[f.length - 1];
    if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
    else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
  };
  const clicDlg = (e: MouseEvent) => { if ((e.target as Element).closest('a, [data-menu-fermer]')) fermer(); };
  const large = matchMedia('(min-width: 36.01rem)');
  const auBureau = () => { if (large.matches) fermer(); };
  btn.addEventListener('click', ouvrir);
  dlg.addEventListener('close', ferme);
  dlg.addEventListener('keydown', touche);
  dlg.addEventListener('click', clicDlg);
  large.addEventListener('change', auBureau);
  return () => {
    btn.removeEventListener('click', ouvrir); dlg.removeEventListener('close', ferme);
    dlg.removeEventListener('keydown', touche); dlg.removeEventListener('click', clicDlg);
    large.removeEventListener('change', auBureau);
  };
}

/** Intro du hero : les lignes directes se posent sous le titre (le titre est en data-intro). */
function hero(intro: gsap.core.Timeline) {
  const lignes = document.querySelectorAll('.hero__tels li');
  if (!lignes.length || prefersReducedMotion()) return;
  gsap.set(lignes, { y: 16, clipPath: 'inset(100% 0% 0% 0%)' });
  intro.add(() => { poser([...lignes]); }, 0.35);
}

/** Pas d'objet de repos : le mur est immobile par décision (DESIGN.md § Repos). */
export const startIdle = () => () => {};

export function assises() {
  onPage(({ intro }) => {
    const off: (() => void)[] = [ancres()];
    const m = menu(); if (m) off.push(m);
    if (!prefersReducedMotion()) {
      hero(intro);
      const el = document.querySelector<HTMLElement>('.mur');
      if (el) off.push(mur(el));
    }
    off.push(startIdle());
    return () => off.forEach((f) => f());
  });
}
