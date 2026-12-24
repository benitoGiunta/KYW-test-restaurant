// Motion « Velours » : tout se dévoile comme un rideau. Loader = rideau baissé qui se lève ; transition de page = même
// rideau ; chaque chapitre = pan vert sapin levé une fois ; chiffre cuivre qui compte ; citation dont les mots s'allument
// au scrub ; onglets à barre (rotation 6 s, pause au survol, désactivée en reduced motion). Une horloge : GSAP.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setLoaderFormat, setLoaderExit, setTransition, ease, onPage, prefersReducedMotion, isMobile } from '../engine';

gsap.registerPlugin(ScrollTrigger);

export function setupMotion() {
  setLoaderFormat((p) => String(Math.round(p)).padStart(3, '0'));
  // Sortie : les textes s'effacent, puis le rideau se lève (clip-path depuis le bas), 1,1 s expo.inOut.
  setLoaderExit((root) =>
    gsap.timeline()
      .to(root.querySelector('[data-loader-bar]'), { scaleX: 0, transformOrigin: 'right', duration: 0.4, ease: ease.inOut })
      .to(root.querySelectorAll('[data-loader-out]'), { yPercent: -110, duration: 0.6, ease: ease.inOut, stagger: 0.05 }, '<')
      .to(root, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: ease.inOut }, '-=0.3'),
  );
  // Transition : le rideau monte du bas pour couvrir, puis se lève sur la nouvelle page.
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });

  onPage(({ intro }) => {
    const cleanups = [heroIntro(intro), rideaux(), compteurs(), citation(), onglets(), signature()];
    return () => cleanups.forEach((c) => c());
  });
}

/** Hero : les mots du nom montent dans leur masque en stagger, à la fin du loader (desktop). En mobile et en reduced
 *  motion le nom est peint au premier rendu : rien ne dépend du JS pour le lire. */
function heroIntro(intro: gsap.core.Timeline) {
  const mots = document.querySelectorAll<HTMLElement>('[data-hero-mot]');
  if (!mots.length || prefersReducedMotion() || isMobile()) return () => {};
  gsap.set(mots, { yPercent: 110 });
  const tl = gsap.timeline({ paused: true }).to(mots, { yPercent: 0, duration: 1.1, ease: ease.out, stagger: 0.08 });
  intro.add(() => tl.play(), 0.1);
  return () => { tl.kill(); gsap.set(mots, { clearProps: 'transform' }); };
}

/** Rideau : un pan vert sapin par section [data-rideau], levé une fois quand la section arrive au tiers de l'écran.
 *  Reduced motion : le pan est `display: none` par le CSS (html:not(.motion)). */
function rideaux() {
  if (prefersReducedMotion()) return () => {};
  document.querySelectorAll<HTMLElement>('[data-rideau]').forEach((section) => {
    const pan = section.querySelector<HTMLElement>('.rideau');
    if (!pan) return;
    gsap.fromTo(pan, { clipPath: 'inset(0% 0% 0% 0%)' }, {
      clipPath: 'inset(0% 0% 100% 0%)',
      duration: isMobile() ? 0.8 : 1.1,
      ease: ease.inOut,
      scrollTrigger: { trigger: section, start: 'top 66%', once: true },
      onComplete: () => { pan.style.visibility = 'hidden'; },
    });
  });
  return () => {};
}

/** Chiffre monumental : compte de 0 (ou valeur - 120 pour une année) à sa valeur en 0,9 s, tabular. Le HTML porte déjà la
 *  valeur finale (reduced motion, sans JS, crawlers). */
function compteurs() {
  if (prefersReducedMotion()) return () => {};
  document.querySelectorAll<HTMLElement>('[data-compteur]').forEach((el) => {
    const fin = parseInt(el.dataset.compteur || el.textContent || '0', 10);
    if (!Number.isFinite(fin)) return;
    const o = { v: fin > 100 ? fin - 120 : 0 };
    el.textContent = String(o.v);
    gsap.to(o, {
      v: fin,
      duration: 0.9,
      ease: ease.out,
      onUpdate: () => { el.textContent = String(Math.round(o.v)); },
      onComplete: () => { el.textContent = String(fin); },
      scrollTrigger: { trigger: el.closest('[data-rideau]') || el, start: 'top 66%', once: true },
    });
  });
  return () => {};
}

/** Citation : les mots (spans posés au build) passent de 0,22 à 1 d'opacité au scrub, dans l'ordre. */
function citation() {
  // Mobile : texte plein, pas de scrub (révision 1 : la moitié de la citation restait à 2:1 tant qu'on ne défilait pas).
  // Desktop : départ à 0,5 (≥ 4,5:1 sur profond) et allumage complet quand le bloc atteint le milieu de l'écran.
  if (prefersReducedMotion() || isMobile()) return () => {};
  document.querySelectorAll<HTMLElement>('[data-allume]').forEach((bloc) => {
    const mots = bloc.querySelectorAll<HTMLElement>('.mot');
    if (!mots.length) return;
    gsap.fromTo(mots, { opacity: 0.5 }, {
      opacity: 1,
      stagger: 0.06,
      ease: 'none',
      scrollTrigger: { trigger: bloc, start: 'top 85%', end: 'center 55%', scrub: 0.6 },
    });
  });
  return () => {};
}

/** Onglets à barre : la barre cuivre marque l'onglet actif ; choix au clic ou aux flèches, sans rotation automatique. */
function onglets() {
  const root = document.querySelector<HTMLElement>('[data-onglets]');
  if (!root) return () => {};
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panels = [...root.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
  const photos = [...root.querySelectorAll<HTMLElement>('[data-onglet-photo]')];
  let i = 0;
  const applique = () => {
    tabs.forEach((t, k) => {
      const on = k === i;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      t.style.setProperty('--prog', on ? '1' : '0');
    });
    panels.forEach((p, k) => { p.hidden = k !== i; });
    photos.forEach((p, k) => p.classList.toggle('is-active', k === i));
  };
  const choisis = (k: number, focus = false) => { i = (k + tabs.length) % tabs.length; applique(); if (focus) tabs[i].focus(); };
  const handlers: [EventTarget, string, EventListener][] = [];
  const on = (t: EventTarget, ev: string, fn: EventListener) => { t.addEventListener(ev, fn); handlers.push([t, ev, fn]); };
  tabs.forEach((t, k) => {
    on(t, 'click', () => choisis(k));
    on(t, 'keydown', ((e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); choisis(k + 1, true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); choisis(k - 1, true); }
    }) as EventListener);
  });
  applique();
  return () => { handlers.forEach(([t, ev, fn]) => t.removeEventListener(ev, fn)); };
}

/** Signature : un filet orange sous l'en-tête suit l'avancement de la lecture (--progres, écrit au scroll) et le monogramme
 *  se remplit d'orange quand le hero est passé. Une horloge (ScrollTrigger). Reduced motion : pas de filet (CSS), le
 *  monogramme change d'état sans transition. */
function signature() {
  const header = document.querySelector<HTMLElement>('.header');
  if (!header) return () => {};
  const hero = document.querySelector<HTMLElement>('[data-hero], .hero-page');
  const cree = [
    ScrollTrigger.create({
      trigger: document.documentElement, start: 'top top', end: 'max',
      onUpdate: (st) => header.style.setProperty('--progres', st.progress.toFixed(3)),
    }),
  ];
  if (hero) cree.push(ScrollTrigger.create({
    trigger: hero, start: 'bottom 80px',
    onEnter: () => header.classList.add('is-rempli'),
    onLeaveBack: () => header.classList.remove('is-rempli'),
  }));
  return () => { cree.forEach((st) => st.kill()); header.style.removeProperty('--progres'); header.classList.remove('is-rempli'); };
}
