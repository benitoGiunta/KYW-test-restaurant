// Drivers du concept « Cahier » : menu mobile, menu du jour tracé + tampon, photos qui se posent, timbres qui
// s'empilent, carte postale qui se retourne, fiches d'équipe, lignes du sommaire. Tout tourne dans onPage()
// (contexte gsap du moteur, reverti à chaque changement de page) et respecte reduced motion.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, ease, prefersReducedMotion } from '../engine';

gsap.registerPlugin(ScrollTrigger);
const q = <T extends HTMLElement = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];
const rotDe = (el: HTMLElement) => parseFloat(getComputedStyle(el).getPropertyValue('--rot')) || 0;
const once = (trigger: Element, start = 'top 85%') => ({ trigger, start, once: true });

export function initCahier() {
  onPage(menuMobile);
  onPage(ancres);
  onPage(couverture);
  onPage(menuDuJour);
  onPage(tampons);
  onPage(poses);
  onPage(timbres);
  onPage(postale);
  onPage(fiches);
  onPage(sommaire);
  onPage(signets);
  onPage(plan);
  onPage(progression);
}

/* Menu mobile : cellules empilées sous l'en-tête, Escape ferme, défilement bloqué. */
function menuMobile() {
  const b = document.querySelector<HTMLButtonElement>('[data-burger]');
  const m = document.querySelector<HTMLElement>('[data-menu]');
  if (!b || !m) return;
  const set = (open: boolean) => {
    b.setAttribute('aria-expanded', String(open));
    b.textContent = open ? 'Fermer' : 'Menu';
    m.classList.toggle('is-open', open);
    document.documentElement.classList.toggle('lenis-stopped', open);
  };
  const toggle = () => set(b.getAttribute('aria-expanded') !== 'true');
  const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') set(false); };
  b.addEventListener('click', toggle);
  document.addEventListener('keydown', esc);
  return () => { b.removeEventListener('click', toggle); document.removeEventListener('keydown', esc); set(false); };
}

/* Couverture : l'étiquette se colle (scale 1.05 → 1) et la photo se pose, avec l'intro de la page. */
function couverture({ intro }: { intro: gsap.core.Timeline }) {
  const et = document.querySelector<HTMLElement>('[data-colle]');
  if (!et || prefersReducedMotion()) return;
  intro.fromTo(et, { scale: 1.05, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.8, ease: ease.out }, 0);
}

/* Signature : les lignes manuscrites se tracent (stroke-dashoffset) puis la date est tamponnée. */
function menuDuJour() {
  const blocs = q('[data-jour]');
  if (!blocs.length) return;
  blocs.forEach((bloc) => {
    const svgs = q<SVGSVGElement & HTMLElement>('[data-manuscrit]', bloc);
    const tampon = bloc.querySelector<HTMLElement>('[data-tampon]');
    if (prefersReducedMotion()) { if (tampon) gsap.set(tampon, { autoAlpha: 1 }); return; }
    const tl = gsap.timeline({ scrollTrigger: once(bloc, 'top 75%') });
    svgs.forEach((svg) => {
      const paths = q<SVGPathElement & HTMLElement>('path', svg);
      const longueurs = paths.map((p) => p.getTotalLength());
      const total = longueurs.reduce((a, b) => a + b, 0) || 1;
      // Positions absolues : le remplissage (0,2 s) chevauche les glyphes suivants au lieu d'allonger la ligne
      // (avant : 77 glyphes × 0,2 s = 15 s d'écriture, revue 1 F3).
      let t = tl.duration();
      paths.forEach((p, i) => {
        const L = longueurs[i];
        const d = Math.max(0.02, (L / total) * 1.1);
        gsap.set(p, { strokeDasharray: L, strokeDashoffset: L, fillOpacity: 0 });
        tl.to(p, { strokeDashoffset: 0, duration: d, ease: 'none' }, t).to(p, { fillOpacity: 1, duration: 0.2 }, t + d * 0.5);
        t += d;
      });
      tl.to({}, { duration: 0.15 }, t);
    });
    if (tampon) tl.add(claque(tampon), '+=0.05');
  });
}

/* Tampon posé avec un claquement : scale 1.4 → 1, rotation -14° → -6°, back.out, 0,25 s. */
function claque(el: HTMLElement) {
  return gsap.fromTo(el, { scale: 1.4, rotate: -14, autoAlpha: 0 }, { scale: 1, rotate: -6, autoAlpha: 1, duration: 0.25, ease: 'back.out(2.5)' });
}
function tampons() {
  const libres = q('[data-tampon]').filter((t) => !t.closest('[data-jour]'));
  if (!libres.length) return;
  if (prefersReducedMotion()) { gsap.set(libres, { autoAlpha: 1 }); return; }
  libres.forEach((t) => gsap.fromTo(t, { scale: 1.4, rotate: -14, autoAlpha: 0 }, { scale: 1, rotate: -6, autoAlpha: 1, duration: 0.25, ease: 'back.out(2.5)', scrollTrigger: once(t) }));
}

/* Photos collées : se posent avec une légère rotation vers leur angle final. */
function poses() {
  const els = q('[data-pose]');
  if (!els.length || prefersReducedMotion()) return;
  els.forEach((el) => {
    const rot = rotDe(el);
    const dansIntro = !!el.closest('[data-couverture]');
    gsap.fromTo(el, { autoAlpha: 0, scale: 1.04, rotate: rot - 4, y: 16 }, {
      autoAlpha: 1, scale: 1, rotate: rot, y: 0, duration: 0.9, ease: ease.out, delay: dansIntro ? 0.35 : 0,
      scrollTrigger: dansIntro ? undefined : once(el),
      onComplete: () => gsap.set(el, { clearProps: 'transform,opacity' }),
    });
  });
}

/* Timbres : s'empilent (y + rotation) en stagger dans chaque mur ; puis le CSS reprend la main pour le survol. */
function timbres() {
  const murs = q('[data-mur]');
  if (!murs.length || prefersReducedMotion()) return;
  murs.forEach((mur) => {
    const ts = q('[data-timbre]', mur);
    ts.forEach((t, i) => {
      const rot = rotDe(t);
      gsap.fromTo(t, { autoAlpha: 0, y: 56, rotate: rot + (i % 2 ? 6 : -6), scale: 1.06 }, {
        autoAlpha: 1, y: 0, rotate: rot, scale: 1, duration: 0.8, ease: ease.out, delay: i * 0.09,
        scrollTrigger: once(mur, 'top 80%'),
        onComplete: () => gsap.set(t, { clearProps: 'transform,opacity' }),
      });
    });
  });
}

/* Carte postale du chef : se retourne (rotateY 90 → 0). */
function postale() {
  const cartes = q('[data-postale]');
  if (!cartes.length) return;
  if (prefersReducedMotion()) { gsap.set(cartes, { autoAlpha: 1 }); return; }
  cartes.forEach((c) => gsap.fromTo(c, { autoAlpha: 0, rotateY: 90, transformOrigin: 'left center' }, { autoAlpha: 1, rotateY: 0, duration: 1, ease: ease.out, scrollTrigger: once(c, 'top 80%') }));
}

/* Fiches d'équipe : posées en stagger avec rotation vers l'angle final. */
function fiches() {
  const grilles = q('[data-equipe]');
  if (!grilles.length) return;
  grilles.forEach((g) => {
    const cartes = q('[data-fiche]', g);
    if (prefersReducedMotion()) { gsap.set(cartes, { autoAlpha: 1 }); return; }
    cartes.forEach((c, i) => {
      const rot = rotDe(c);
      gsap.fromTo(c, { autoAlpha: 0, y: 40, rotate: 0 }, {
        autoAlpha: 1, y: 0, rotate: rot, duration: 0.7, ease: ease.out, delay: i * 0.1, scrollTrigger: once(g, 'top 80%'),
        onComplete: () => gsap.set(c, { clearProps: 'transform,opacity' }),
      });
    });
  });
}

/* Lignes du sommaire : fondu-montée 6 px, stagger 0,05. */
function sommaire() {
  const listes = q('[data-sommaire]');
  if (!listes.length || prefersReducedMotion()) return;
  listes.forEach((l) => gsap.from(q('[data-ligne]', l), { autoAlpha: 0, y: 6, duration: 0.5, stagger: 0.05, ease: ease.out, scrollTrigger: once(l, 'top 88%') }));
}

/* Signets de la carte : onglets du cahier ; l'onglet de la rubrique à l'écran est marqué (aria-current), et reste visible
   dans la bande défilante en mobile. Sans IntersectionObserver ou sous reduced motion, la bande reste un simple index. */
function signets() {
  const nav = document.querySelector<HTMLElement>('[data-signets]');
  if (!nav || !('IntersectionObserver' in window)) return;
  const liens = q<HTMLAnchorElement>('[data-signet]', nav);
  const cibles = liens.map((a) => document.getElementById(a.getAttribute('href')!.slice(1))).filter((c): c is HTMLElement => !!c);
  const vus = new Set<Element>();
  const marque = () => {
    const premier = cibles.find((c) => vus.has(c));
    liens.forEach((a, i) => {
      const actif = !!premier && cibles[i] === premier;
      if (actif) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      if (actif && nav.scrollWidth > nav.clientWidth) {
        const cible = a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2;
        nav.scrollTo({ left: cible, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      }
    });
  };
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? vus.add(e.target) : vus.delete(e.target)));
    marque();
  }, { rootMargin: '-130px 0px -55% 0px' });
  cibles.forEach((c) => io.observe(c));
  return () => io.disconnect();
}

/* Plan au trait : la rue se trace, le point « ici » se pose avec un claquement, puis le repère s'écrit. */
function plan() {
  const figs = q('[data-plan]');
  if (!figs.length || prefersReducedMotion()) return;
  figs.forEach((f) => {
    const traits = q<SVGPathElement & HTMLElement>('.plan__rue', f);
    const ici = f.querySelector<HTMLElement>('.plan__ici');
    const texte = q('.plan__texte, .plan__main', f);
    const tl = gsap.timeline({ scrollTrigger: once(f, 'top 85%') });
    traits.forEach((p, i) => {
      const L = p.getTotalLength();
      gsap.set(p, { strokeDasharray: L, strokeDashoffset: L });
      tl.to(p, { strokeDashoffset: 0, duration: i === 0 ? 1 : 0.5, ease: 'power1.inOut', onComplete: () => { p.style.strokeDasharray = ''; p.style.strokeDashoffset = ''; } }, i === 0 ? 0 : 0.5 + i * 0.1);
    });
    gsap.set(texte, { autoAlpha: 0 });
    if (ici) {
      gsap.set(ici, { scale: 0, transformOrigin: '50% 50%', transformBox: 'fill-box' });
      tl.to(ici, { scale: 1, duration: 0.3, ease: 'back.out(3)' }, 1.0);
    }
    tl.to(texte, { autoAlpha: 1, duration: 0.5, stagger: 0.1 }, 1.1);
  });
}

/* Progression : un filet bille sous l'en-tête, la hauteur du cahier lue. Statique sous reduced motion (masqué). */
function progression() {
  const barre = document.querySelector<HTMLElement>('[data-progression]');
  if (!barre || prefersReducedMotion()) return;
  const st = ScrollTrigger.create({
    trigger: document.body, start: 'top top', end: 'bottom bottom',
    onUpdate: (self) => { barre.style.transform = `scaleX(${self.progress})`; },
  });
  return () => { st.kill(); barre.style.transform = 'scaleX(0)'; };
}

/* Ancres de la page (signets de la carte, numéros de plats) : l'option `anchors` de Lenis ne défile pas ici (mesuré : scrollY
   reste à 0), donc le clic est pris en charge par une interpolation GSAP du défilement natif, avec la marge haute (en-tête + signets) lue dans `scroll-margin-top` de la cible. */
function ancres() {
  const clic = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.getAttribute('href') === '#') return;
    const cible = document.getElementById(decodeURIComponent(a.getAttribute('href')!.slice(1)));
    if (!cible) return;
    e.preventDefault();
    const marge = parseFloat(getComputedStyle(cible).scrollMarginTop) || 0;
    const y = Math.max(0, Math.round(cible.getBoundingClientRect().top + scrollY - marge));
    if (prefersReducedMotion()) scrollTo(0, y);
    else { const p = { y: scrollY }; gsap.to(p, { y, duration: 1.1, ease: ease.out, overwrite: true, onUpdate: () => scrollTo(0, p.y) }); }
    history.replaceState(null, '', a.getAttribute('href'));
    if (!cible.hasAttribute('tabindex') && !/^(A|BUTTON|INPUT)$/.test(cible.tagName)) cible.setAttribute('tabindex', '-1');
    cible.focus({ preventScroll: true });
  };
  document.addEventListener('click', clic);
  return () => document.removeEventListener('click', clic);
}
