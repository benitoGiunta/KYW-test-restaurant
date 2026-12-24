// Module pilote « l'alignement » : un seul verbe, s'aligner. Variable distribuée : le tracé du trait
// (--trace, 0 à 1) de chaque bande, déclenché par le défilement ; puis la borne qui se pose (--b) et les
// blocs qui viennent se caler contre le trait (ceux de droite depuis la droite, ceux de gauche depuis la
// gauche). Titres de page : les lignes sortent du trait. Pointeur : au-dessus du premier écran, la borne
// glisse le long du trait et la « visée » (filet perpendiculaire) suit le pointeur.
// Repos (startIdle) : un relevé, la borne descend le trait puis revient ; il s'arrête en moins de 5 s et
// ne repart qu'après une interaction. Aucun code DOM au niveau module : tout passe par onPage().
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ease, isTouch, onPage, onScroll, prefersReducedMotion, scrollToTarget } from '../engine';

gsap.registerPlugin(ScrollTrigger, SplitText);

const T = { trace: 0.8, cale: 0.75, ecart: 40, stagger: 0.05, ligne: 0.9 } as const;
const mobile = () => matchMedia('(max-width: 60rem)').matches;

/** Blocs d'un côté du trait : enfants directs ; une liste se cale ligne par ligne. */
const blocs = (col: Element | null) =>
  col ? [...col.children].flatMap((c) => (c.tagName === 'UL' ? [...c.children] : c.tagName === 'BR' ? [] : [c])) : [];

/** Une bande s'aligne : le trait se trace, la borne se pose, les blocs se calent. */
function caler(bande: HTMLElement, sauf: Element[] = []) {
  const cote = bande.querySelector(':scope > .cote');
  const fond = bande.querySelector(':scope > .fond');
  const m = mobile();
  const gauche = blocs(cote).filter((b) => !sauf.includes(b));
  const droite = blocs(fond).filter((b) => !sauf.includes(b));
  const tl = gsap.timeline();
  const traits = ([m ? cote : null, fond].filter(Boolean) as Element[])
    .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top); // ordre visuel (premier écran mobile inversé)
  tl.fromTo(traits, { '--trace': 0 }, { '--trace': 1, duration: T.trace, ease: ease.inOut, stagger: 0.25 }, 0);
  if (fond?.classList.contains('borne')) tl.fromTo(fond, { '--b': 0 }, { '--b': 1, duration: 0.6, ease: ease.out }, T.trace * 0.45);
  const medias = droite.filter((b) => b.tagName === 'PICTURE');
  const textes = droite.filter((b) => b.tagName !== 'PICTURE');
  // Au téléphone tout est à droite du trait : tout vient de la droite.
  if (gauche.length) tl.fromTo(gauche, { x: m ? T.ecart : -T.ecart, opacity: 0 }, { x: 0, opacity: 1, duration: T.cale, ease: ease.out, stagger: T.stagger, clearProps: 'transform' }, 0.15);
  if (textes.length) tl.fromTo(textes, { x: T.ecart, opacity: 0 }, { x: 0, opacity: 1, duration: T.cale, ease: ease.out, stagger: T.stagger, clearProps: 'transform' }, 0.25);
  // Une photo se découvre depuis le trait.
  if (medias.length) tl.fromTo(medias, { clipPath: 'inset(0% 100% 0% 0%)', opacity: 1 }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: ease.inOut, clearProps: 'clipPath' }, 0.2);
  return tl;
}

/** Titre de page : chaque ligne sort du trait (masque élargi jusqu'au trait). */
function aligner(ctx: gsap.Context, el: HTMLElement, at = 0) {
  return document.fonts.ready.then(() => ctx.add(() => {
    if (!el.isConnected) return;
    const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line', aria: 'auto' });
    gsap.set(el, { opacity: 1 });
    gsap.from(split.lines, {
      xPercent: -101, duration: T.ligne, ease: ease.out, stagger: 0.08, delay: at,
      onComplete: () => split.revert(),
    });
  }));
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
    history.pushState({ ...history.state, scrollX: 0, scrollY: 0 }, '', a.hash);
    if (prefersReducedMotion()) cible.scrollIntoView(); else scrollToTarget(cible);
    if (!cible.matches('a, button, input, select, textarea, [tabindex]')) cible.setAttribute('tabindex', '-1');
    cible.focus({ preventScroll: true });
  };
  document.addEventListener('click', clic, true);
  return () => document.removeEventListener('click', clic, true);
}

/** Borne du premier écran : suit le pointeur le long du trait, relevé au repos. Une horloge (ticker). */
function visee(fond: HTMLElement) {
  const ligne = document.createElement('span');
  ligne.className = 'visee';
  ligne.setAttribute('aria-hidden', 'true');
  fond.append(ligne);
  const s = { by: 0, v: 0, tby: 0, tv: 0 };
  let actif = false;
  let visible = true;
  let releve: gsap.core.Timeline | null = null;
  let enReleve = false;
  const max = () => Math.max(0, fond.clientHeight - parseFloat(getComputedStyle(fond).paddingTop) - 40);
  const tick = () => {
    s.by += (s.tby - s.by) * 0.14;
    s.v += (s.tv - s.v) * 0.14;
    if (Math.abs(s.tby - s.by) < 0.2 && Math.abs(s.tv - s.v) < 0.005 && !enReleve) {
      s.by = s.tby; s.v = s.tv; gsap.ticker.remove(tick); actif = false; // vitesse nulle : arrêt complet
    }
    fond.style.setProperty('--by', `${s.by.toFixed(1)}px`);
    fond.style.setProperty('--v', s.v.toFixed(3));
  };
  const reveiller = () => { if (!actif) { actif = true; gsap.ticker.add(tick); } };
  // Relevé : la borne descend le trait et revient (2,6 s), puis tout s'arrête.
  const relever = () => {
    if (!visible) return;
    releve?.kill();
    enReleve = true;
    releve = gsap.timeline({ onComplete: () => { enReleve = false; }, onInterrupt: () => { enReleve = false; } })
      .to(s, { tby: max(), tv: 0.5, duration: 1.4, ease: ease.inOut })
      .to(s, { tby: 0, tv: 0, duration: 1.2, ease: ease.inOut });
    reveiller();
  };
  const attente = gsap.delayedCall(2.4, relever); // premier relevé après l'intro
  const interaction = () => { attente.restart(true); };
  const off: (() => void)[] = [];
  if (!isTouch()) {
    const move = (e: PointerEvent) => {
      const r = fond.getBoundingClientRect();
      releve?.kill();
      s.tby = gsap.utils.clamp(0, max(), e.clientY - r.top - parseFloat(getComputedStyle(fond).paddingTop));
      s.tv = 0.45;
      reveiller();
    };
    const sortie = () => { s.tby = 0; s.tv = 0; reveiller(); };
    fond.addEventListener('pointermove', move);
    fond.addEventListener('pointerleave', sortie);
    off.push(() => { fond.removeEventListener('pointermove', move); fond.removeEventListener('pointerleave', sortie); });
  }
  const evts = ['pointermove', 'keydown', 'touchstart', 'wheel'] as const;
  evts.forEach((t) => addEventListener(t, interaction, { passive: true }));
  off.push(() => evts.forEach((t) => removeEventListener(t, interaction)));
  off.push(onScroll(interaction) as unknown as () => void);
  // Hors écran : rien ne bouge.
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (!visible) { releve?.kill(); attente.pause(); s.tby = 0; s.tv = 0; reveiller(); }
  });
  io.observe(fond);
  return () => {
    off.forEach((f) => f()); io.disconnect(); attente.kill(); releve?.kill();
    gsap.ticker.remove(tick); ligne.remove();
  };
}

/** Entrée de repos du concept (appelée une fois par page). */
export function startIdle(fond: HTMLElement | null) {
  if (!fond || prefersReducedMotion()) return () => {};
  return visee(fond);
}

export function alignement() {
  onPage(({ intro }) => {
    const off: (() => void)[] = [ancres()];
    if (prefersReducedMotion()) return () => off.forEach((f) => f());
    const ctx = gsap.context(() => {}); // les rappels de l'intro tournent hors du contexte de la page
    off.push(() => ctx.revert());
    const entete = document.querySelector<HTMLElement>('.entete');
    const premiere = document.querySelector<HTMLElement>('#main > .bande');
    const titres = [...document.querySelectorAll<HTMLElement>('#main h1.titre')];
    const h1 = premiere?.querySelector('h1');
    // Intro : trait de l'en-tête, puis premier écran (titre qui sort du trait), puis le reste au défilement.
    const bandes = new Map<Element, () => gsap.core.Timeline>();
    intro.add(() => ctx.add(() => {
      if (entete) gsap.fromTo(entete.querySelectorAll(':scope > .cote, :scope > .fond'), { '--trace': 0 }, { '--trace': 1, duration: 0.5, ease: ease.inOut });
      if (premiere) {
        const tl = caler(premiere, h1 ? [h1] : []).delay(0.2);
        bandes.set(premiere, () => tl);
        if (premiere.contains(document.activeElement)) tl.progress(1);
      }
      titres.forEach((t, i) => aligner(ctx, t, 0.35 + i * 0.2));
    }), 0);
    // Clavier : la bande qui reçoit le focus est alignée d'un coup, le contour de focus est visible.
    const focus = (e: Event) => {
      const b = (e.target as Element).closest?.('.bande');
      if (b) ctx.add(() => { bandes.get(b)?.().progress(1); });
    };
    document.addEventListener('focusin', focus);
    off.push(() => document.removeEventListener('focusin', focus));
    intro.add(() => ctx.add(() => {
      document.querySelectorAll<HTMLElement>('.bande').forEach((b) => {
        if (b === entete || b === premiere) return;
        let tl: gsap.core.Timeline | null = null;
        const jouer = () => (tl ??= caler(b));
        bandes.set(b, jouer);
        if (b.contains(document.activeElement)) jouer().progress(1);
        const st = ScrollTrigger.create({ trigger: b, start: 'top 85%', once: true, onEnter: jouer });
        if (st.start > ScrollTrigger.maxScroll(window)) jouer(); // bande que le défilement n'atteint pas
      });
    }), 0.4);
    if (premiere) off.push(startIdle(premiere.querySelector<HTMLElement>(':scope > .fond.borne')));
    return () => off.forEach((f) => f());
  });
}
