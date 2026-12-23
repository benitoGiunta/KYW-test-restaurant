// Pilote « enseigne » : UNE variable d'intensité (--allume, 0 à 1) pour tout le néon du site (tube vertical,
// coudes, enseigne en titre, boutons-tubes). Elle dépend de l'heure réelle de Bruxelles (en service : 1 ;
// hors service ou mardi : 0,5, l'enseigne à demi éteinte), s'amorce en deux clignotements à l'entrée de
// page, s'éteint quand on quitte la page, respire au repos. Un courant (--flux) remonte le tube en continu
// et le pointeur réchauffe le tube à sa hauteur (--py). Une seule horloge : gsap.ticker.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, ease, prefersReducedMotion, isTouch } from '../engine';
import { services, jourFerme } from '../data/horaires';

gsap.registerPlugin(ScrollTrigger);

type Statut = { ouvert: boolean; texte: string };
export const etat = { allume: 0, cible: 1, flux: 0, py: -2000 };
const REPOS = 4.8; // secondes
const tubes = new Map<HTMLElement, number>(); // tube visible → hauteur en px
const h = (hh: number, mm: number) => (mm ? `${hh}\u00a0h\u00a0${String(mm).padStart(2, '0')}` : `${hh}\u00a0h`);
const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];

/** État réel du service, à l'heure de Bruxelles. */
export function statut(date = new Date()): Statut {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Brussels', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(date).map((x) => [x.type, x.value]));
  const jour = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday);
  const m = Number(p.hour) * 60 + Number(p.minute);
  const premier = services[0];
  const ouverture = (j: number) => (j === jourFerme ? (j + 1) % 7 : j);
  if (jour === jourFerme) return { ouvert: false, texte: `Fermé le mardi, réouverture ${JOURS[(jour + 1) % 7]} à ${h(...premier.ouvre)}` };
  for (const s of services) {
    const o = s.ouvre[0] * 60 + s.ouvre[1];
    const f = s.ferme[0] * 60 + s.ferme[1];
    if (m >= o && m < f) return { ouvert: true, texte: `Ouvert en ce moment, service du ${s.label.toLowerCase()} jusqu’à ${h(...s.ferme)}` };
    if (m < o) return { ouvert: false, texte: `Fermé pour l’instant, ouverture à ${h(...s.ouvre)}` };
  }
  const demain = ouverture((jour + 1) % 7);
  const quand = demain === (jour + 1) % 7 ? 'demain' : JOURS[demain];
  return { ouvert: false, texte: `Fermé pour ce soir, réouverture ${quand} à ${h(...premier.ouvre)}` };
}

/** Allumage d'enseigne : deux amorces vives puis tenue, jamais de rebond (verbe « s'allumer »). */
export function allumage() {
  return gsap.timeline()
    .set(etat, { allume: 0 })
    .to(etat, { allume: 1, duration: 0.05, ease: 'none' }, 0.1)
    .to(etat, { allume: 0.12, duration: 0.07, ease: 'none' }, 0.2)
    .to(etat, { allume: 0.9, duration: 0.04, ease: 'none' }, 0.34)
    .to(etat, { allume: 0.25, duration: 0.08, ease: 'none' }, 0.42)
    .to(etat, { allume: () => etat.cible, duration: 0.45, ease: ease.out }, 0.56);
}

export const eteindre = () => gsap.to(etat, { allume: 0, duration: 0.25, ease: ease.soft });

function tick(time: number, delta: number) {
  if (!tubes.size) return;
  // Repos borné à 4,8 s par page (WCAG 2.2.2) : ensuite le tube reste allumé, sans courant ni respiration.
  etat.flux += delta / 1000;
  const repos = etat.flux < REPOS;
  const respire = repos ? 0.955 + 0.045 * Math.sin(time * 1.4) : 1;
  const niveau = (etat.allume * respire).toFixed(3);
  for (const [el, hauteur] of tubes) {
    const cycle = (hauteur + 480) / 150; // le courant parcourt le tube à 150 px/s
    const pos = ((etat.flux % cycle) / cycle) * (hauteur + 480) - 240;
    el.style.setProperty('--allume', niveau);
    el.style.setProperty('--flux', repos ? `${(hauteur - pos).toFixed(0)}px` : '-9999px'); // remonte du bas vers le haut
    el.style.setProperty('--py', `${etat.py.toFixed(0)}px`);
  }
}

/** Entrée de repos : appelée une fois depuis setup.ts. */
export function startIdle() {
  if (prefersReducedMotion()) return;
  if (!isTouch()) addEventListener('pointermove', (e) => { etat.py = e.clientY; }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { etat.py = -2000; });
  gsap.ticker.add(tick);
}

/** Câblage par page : statut réel, tracé des tubes au scroll, coudes, allumage d'entrée. */
export function pilote() {
  onPage(({ intro }) => {
    const reduit = prefersReducedMotion();
    etat.flux = 0;
    const s = statut();
    etat.cible = s.ouvert ? 1 : 0.5;
    document.documentElement.dataset.service = s.ouvert ? 'ouvert' : 'ferme';
    document.querySelectorAll<HTMLElement>('[data-statut]').forEach((el) => {
      el.textContent = s.texte;
      el.dataset.etat = s.ouvert ? 'ouvert' : 'ferme';
    });
    const liste = [...document.querySelectorAll<HTMLElement>('.wrap.tube')];
    if (reduit) {
      etat.allume = etat.cible;
      liste.forEach((el) => el.style.setProperty('--allume', String(etat.cible)));
      return;
    }
    const mesurer = () => tubes.forEach((_, el) => tubes.set(el, el.offsetHeight + 200));
    const io = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => {
        const el = e.target as HTMLElement;
        if (e.isIntersecting) tubes.set(el, el.offsetHeight + 200); else tubes.delete(el);
      });
    });
    liste.forEach((el) => {
      io.observe(el);
      const premierEcran = el.getBoundingClientRect().top < innerHeight * 0.8;
      if (premierEcran) intro.fromTo(el, { '--trace': 0 }, { '--trace': 1, duration: 0.9, ease: ease.out }, 0.1);
      else gsap.fromTo(el, { '--trace': 0 }, { '--trace': 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 75%', scrub: 0.6, invalidateOnRefresh: true } });
    });
    document.querySelectorAll<HTMLElement>('.coude').forEach((c) => {
      ScrollTrigger.create({ trigger: c, start: 'top 85%', once: true, onEnter: () => c.classList.add('is-lit') });
    });
    intro.add(allumage(), 0);
    ScrollTrigger.addEventListener('refresh', mesurer);
    return () => {
      io.disconnect();
      tubes.clear();
      ScrollTrigger.removeEventListener('refresh', mesurer);
    };
  });
}
