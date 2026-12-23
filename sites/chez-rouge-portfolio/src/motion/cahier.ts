// Drivers du concept « Cahier » : menu mobile, menu du jour tracé + tampon, photos qui se posent, carte postale qui se retourne,
// lignes du sommaire, marque-page de lecture. Tout tourne dans onPage()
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
  onPage(marquePage);
  onPage(couverture);
  onPage(menuDuJour);
  onPage(tampons);
  onPage(poses);
  onPage(postale);
  onPage(sommaire);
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
  const ouvert = () => b.getAttribute('aria-expanded') === 'true';
  // Escape ferme et rend le focus au bouton ; un clic sur une cellule du menu ou un élargissement de fenêtre le ferme aussi.
  const esc = (e: KeyboardEvent) => { if (e.key === 'Escape' && ouvert()) { set(false); b.focus(); } };
  const lien = (e: Event) => { if ((e.target as HTMLElement).closest('a')) set(false); };
  const large = matchMedia('(min-width: 901px)');
  const resize = () => { if (large.matches && ouvert()) set(false); };
  b.addEventListener('click', toggle);
  m.addEventListener('click', lien);
  large.addEventListener('change', resize);
  document.addEventListener('keydown', esc);
  return () => { b.removeEventListener('click', toggle); m.removeEventListener('click', lien); large.removeEventListener('change', resize); document.removeEventListener('keydown', esc); set(false); };
}

/* Marque-page : un filet bille sous l'en-tête suit la lecture de la page (--lu, 0 → 1). Pas de mouvement en reduced motion. */
function marquePage() {
  const h = document.querySelector<HTMLElement>('[data-header]');
  if (!h || prefersReducedMotion()) return;
  const st = ScrollTrigger.create({
    trigger: document.body, start: 'top top', end: 'bottom bottom',
    onUpdate: (self) => h.style.setProperty('--lu', self.progress.toFixed(3)),
  });
  return () => { st.kill(); h.style.removeProperty('--lu'); };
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
    if (tampon) { const d = prochainMidi(bloc.dataset.joursMidi); if (d) tampon.textContent = d; }
    if (prefersReducedMotion()) { if (tampon) gsap.set(tampon, { autoAlpha: 1 }); return; }
    const tl = gsap.timeline({ scrollTrigger: once(bloc, 'top 75%') });
    svgs.forEach((svg) => {
      const ligne = svg.closest<HTMLElement>('.jour__ligne');
      const t0 = tl.duration();
      if (ligne) tl.fromTo(ligne, { '--filet': 0 }, { '--filet': 1, duration: 0.6, ease: 'power2.out' }, t0);
      const paths = q<SVGPathElement & HTMLElement>('path', svg);
      const longueurs = paths.map((p) => p.getTotalLength());
      const total = longueurs.reduce((a, b) => a + b, 0) || 1;
      // Positions absolues : le remplissage (0,2 s) chevauche les glyphes suivants au lieu d'allonger la ligne
      // (avant : 77 glyphes × 0,2 s = 15 s d'écriture, revue 1 F3).
      let t = t0;
      paths.forEach((p, i) => {
        const L = longueurs[i];
        const d = Math.max(0.02, (L / total) * 1.1);
        gsap.set(p, { strokeDasharray: L, strokeDashoffset: L, fillOpacity: 0 });
        tl.to(p, { strokeDashoffset: 0, duration: d, ease: 'none' }, t).to(p, { fillOpacity: 1, duration: 0.2 }, t + d * 0.5);
        t += d;
      });
      tl.to({}, { duration: 0.15 }, t);
    });
    if (tampon) {
      tl.add(claque(tampon), '+=0.05');
      // la feuille encaisse le coup de tampon
      tl.to(bloc, { y: 3, duration: 0.06, ease: 'power1.out' }, '>-0.08').to(bloc, { y: 0, duration: 0.3, ease: 'elastic.out(1, 0.5)', clearProps: 'transform' });
    }
  });
}

/* Prochain midi de service (jours getDay() du client, ex. '3,5') : aujourd'hui si le service n'est pas fini (14 h 30),
   sinon le suivant. Rien de daté en dur dans le HTML : le texte par défaut reste « mercredi ou vendredi midi ». */
function prochainMidi(jours?: string) {
  const js = (jours || '').split(',').map(Number).filter((n) => n >= 0 && n <= 6);
  if (!js.length) return '';
  const d = new Date();
  for (let k = 0; k < 8; k++) {
    const c = new Date(d.getFullYear(), d.getMonth(), d.getDate() + k);
    if (js.includes(c.getDay()) && (k > 0 || d.getHours() * 60 + d.getMinutes() < 14 * 60 + 30)) {
      return c.toLocaleDateString('fr-BE', { weekday: 'long', day: 'numeric', month: 'long' }) + ', midi';
    }
  }
  return '';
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

/* Carte postale du chef : se retourne (rotateY 90 → 0). */
function postale() {
  const cartes = q('[data-postale]');
  if (!cartes.length) return;
  if (prefersReducedMotion()) { gsap.set(cartes, { autoAlpha: 1 }); return; }
  cartes.forEach((c) => gsap.fromTo(c, { autoAlpha: 0, rotateY: 90, transformOrigin: 'left center' }, { autoAlpha: 1, rotateY: 0, duration: 1, ease: ease.out, scrollTrigger: once(c, 'top 80%') }));
}

/* Lignes du sommaire : fondu-montée 6 px, stagger 0,05. */
function sommaire() {
  const listes = q('[data-sommaire]');
  if (!listes.length || prefersReducedMotion()) return;
  listes.forEach((l) => gsap.from(q('[data-ligne]', l), { autoAlpha: 0, y: 6, duration: 0.5, stagger: 0.05, ease: ease.out, scrollTrigger: once(l, 'top 88%') }));
}
