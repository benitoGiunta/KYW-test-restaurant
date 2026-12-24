// Module pilote du concept « avant / après » : UNE variable, --marge (facteur de la marge « après »,
// 1 = état statique), écrite sur chaque porteur (.seuil, .talon) par une seule horloge (gsap.ticker).
// Sources : arrivée (la ligne recule, « avant » avance), défilement (« avant » gagne encore la marge),
// pointeur (la ligne se penche vers lui), repos (un souffle bref de la ligne, arrêté avant 5 s).
// --marge-s ne porte que le défilement : il règle le corps de « après ! » sans le faire respirer.
// Mouvement réduit : rien n'est écrit, la feuille de style garde la marge de repos.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, isTouch, onPage, onScroll, prefersReducedMotion } from '../engine';

gsap.registerPlugin(ScrollTrigger);

const DEPART = 1.35; // marge « après » à l'arrivée du seuil (même valeur que site.css, html.motion)
const DEPART_TALON = 1.45; // marge du talon avant qu'il n'entre (site.css)
const REPLI = 0.2; // part de la marge que « avant » gagne en défilant le seuil
const POINTEUR = 0.035; // amplitude de la ligne qui suit le pointeur
const SOUFFLE = 0.03; // amplitude du souffle de repos
const ATTENTE = 1.6; // secondes sans interaction avant le souffle
const DUREE = 3.2; // durée du souffle : ATTENTE + DUREE = 4,8 s, sous les 5 s de WCAG 2.2.2

type Porteur = {
  el: HTMLElement;
  talon: boolean;
  intro: { v: number };
  st?: ScrollTrigger;
  visible: boolean;
  m: string;
  s: string;
};

// État partagé par la page : pointeur lissé et horloge de repos.
const etat = { cible: 0, ptr: 0, calme: 0, souffle: 0, idleDebut: -1 };

/** Entrée du repos : démarre le souffle de la ligne s'il n'a pas déjà eu lieu depuis la dernière interaction. */
export function startIdle(t: number) {
  if (etat.idleDebut < 0) etat.idleDebut = t;
}

function souffle(t: number) {
  if (etat.idleDebut < 0) return 0;
  const e = t - etat.idleDebut;
  if (e >= DUREE) return 0; // arrêt net : la ligne est revenue à sa place
  const enveloppe = e < 0.6 ? e / 0.6 : 1 - (e - 0.6) / (DUREE - 0.6);
  return SOUFFLE * Math.sin((e / 1.6) * Math.PI * 2) * enveloppe;
}

export function seuil() {
  onPage(({ intro }) => {
    if (prefersReducedMotion()) return;
    const porteurs: Porteur[] = [...document.querySelectorAll<HTMLElement>('.seuil, .talon')].map((el) => {
      const talon = el.classList.contains('talon');
      return { el, talon, intro: { v: talon ? 1 : DEPART }, visible: true, m: '', s: '' };
    });
    if (!porteurs.length) return;

    porteurs.forEach((p) => {
      if (p.talon) {
        // La ligne du talon arrive avec lui ; « clamp » : sur une page courte, elle finit quand même à 1.
        p.st = ScrollTrigger.create({ trigger: p.el, start: 'top bottom', end: 'clamp(top 35%)' });
      } else {
        intro.to(p.intro, { v: 1, duration: 1.1, ease: ease.out }, 0.05);
        p.st = ScrollTrigger.create({ trigger: p.el, start: 'top top', end: 'bottom top' });
      }
    });

    const io = new IntersectionObserver((entrees) => entrees.forEach((en) => {
      const p = porteurs.find((x) => x.el === en.target);
      if (p) p.visible = en.isIntersecting;
    }));
    porteurs.forEach((p) => io.observe(p.el));

    let horloge = 0;
    const reveil = () => { etat.calme = horloge; etat.idleDebut = -1; };
    const bouge = (e: PointerEvent) => { etat.cible = (e.clientX / innerWidth - 0.5) * 2; reveil(); };
    const fin = onScroll(reveil);
    const evenements = ['keydown', 'wheel', 'touchstart', 'pointerdown'] as const;
    if (!isTouch()) addEventListener('pointermove', bouge, { passive: true });
    evenements.forEach((n) => addEventListener(n, reveil, { passive: true }));

    const tick = (t: number) => {
      horloge = t;
      if (etat.calme === 0) etat.calme = t;
      if (t - etat.calme > ATTENTE) startIdle(t);
      const d = etat.cible - etat.ptr;
      etat.ptr = Math.abs(d) < 0.001 ? etat.cible : etat.ptr + d * 0.07;
      // Le souffle se lisse : une interaction l'éteint en douceur, sans saut de la ligne.
      const vise = souffle(t);
      const ecart = vise - etat.souffle;
      etat.souffle = Math.abs(ecart) < 0.0001 ? vise : etat.souffle + ecart * 0.2;
      const sf = etat.souffle;
      for (const p of porteurs) {
        if (!p.visible) continue;
        const prog = p.st ? p.st.progress : 0;
        const base = p.talon ? 1 + (DEPART_TALON - 1) * (1 - prog) : p.intro.v - REPLI * prog;
        const m = (base - POINTEUR * etat.ptr + sf).toFixed(4);
        const s = (p.talon ? 1 : 1 - REPLI * prog).toFixed(4);
        if (m !== p.m) { p.el.style.setProperty('--marge', m); p.m = m; }
        if (s !== p.s) { p.el.style.setProperty('--marge-s', s); p.s = s; }
      }
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      io.disconnect();
      fin();
      removeEventListener('pointermove', bouge);
      evenements.forEach((n) => removeEventListener(n, reveil));
    };
  });
}
