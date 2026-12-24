// Module pilote de Gecko : « Prêt dans la demi-heure ».
// Une seule variable, l'heure réelle (maintenant + préparation), distribuée à tout ce qui porte le concept :
// horloge de retrait du hero (palette à volets), horloge « il est », étape 3 de la commande, « 30 min » du pied,
// 404, rideau de transition. Entrée de repos : les secondes basculent et le tableau penche avec le pointeur.
// Une horloge : gsap.ticker. Aucun code DOM au niveau du module ; tout le code de page vit dans onPage().
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, onScroll, ease, prefersReducedMotion, isTouch } from '../engine';
import { creneauxMin } from '../data/site';

gsap.registerPlugin(SplitText, ScrollTrigger);

const pad = (n: number) => String(n).padStart(2, '0');
const hhmm = (d: Date) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;

/** État du pilote, lu par tous les consommateurs. `ouvert` : au moins une adresse sert à l'heure de Bruxelles. */
export const etat = { maintenant: '', secondes: '', retrait: '', ouvert: true, libelle: '' };
/** Entrée de repos : t en secondes, x et y du pointeur (ou de la vitesse au toucher) dans -0,5..0,5, amortis. */
export const idle = { t: 0, x: 0, y: 0 };

const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const FMT = new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Brussels', weekday: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
/** Jour (0 = lundi), minutes depuis minuit et secondes à Bruxelles, quel que soit le fuseau du visiteur. */
function bruxelles(d: Date) {
  const g = Object.fromEntries(FMT.formatToParts(d).map((x) => [x.type, x.value]));
  const dow = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(g.weekday);
  return { dow, min: Number(g.hour) * 60 + Number(g.minute), sec: Number(g.second) };
}
/** Fériés légaux belges (fixes, lundi de Pâques, Ascension, lundi de Pentecôte), au format « M-J ». Namur ferme ces jours-là. */
function feries(y: number) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const paques = Date.UTC(y, Math.floor((h + l - 7 * m + 114) / 31) - 1, ((h + l - 7 * m + 114) % 31) + 1);
  const md = (t: number) => { const x = new Date(t); return `${x.getUTCMonth() + 1}-${x.getUTCDate()}`; };
  return new Set(['1-1', '5-1', '7-21', '8-15', '11-1', '11-11', '12-25', ...[1, 39, 50].map((n) => md(paques + n * 864e5))]);
}
const FMT_JOUR = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels', year: 'numeric', month: 'numeric', day: 'numeric' });
/** Vrai si le jour à k jours d'aujourd'hui (Bruxelles) est férié. */
function ferie(k: number) {
  const g = Object.fromEntries(FMT_JOUR.formatToParts(new Date(Date.now() + k * 864e5)).map((x) => [x.type, x.value]));
  return feries(Number(g.year)).has(`${Number(g.month)}-${Number(g.day)}`);
}
/** Créneaux d'une adresse au jour j, k jours après aujourd'hui (Namur fermé les jours fériés). */
const plages = (nom: string, j: number, k: number) => (nom === 'namur' && ferie(k) ? [] : creneauxMin[nom][j] || []);
const hm = (min: number) => `${pad(Math.floor(min / 60) % 24)}:${pad(min % 60)}`;

function calcul() {
  const prep = Number(document.body.dataset.prep || 30);
  const { dow, min, sec } = bruxelles(new Date());
  etat.maintenant = hm(min);
  etat.secondes = pad(sec);
  const noms = Object.keys(creneauxMin);
  const fin = noms.flatMap((n) => plages(n, dow, 0).filter(([d, f]) => min >= d && min < f).map(([, f]) => f));
  etat.ouvert = fin.length > 0;
  if (etat.ouvert) {
    // Heure de retrait = maintenant + préparation, sans dépasser la fermeture du créneau en cours.
    etat.retrait = hm(Math.min(min + prep, Math.max(...fin)));
    etat.libelle = 'Commandé maintenant, à emporter à';
    return;
  }
  // Fermé : prochaine ouverture parmi les deux adresses, sur les 7 jours à venir.
  let best = Infinity, jourOuv = dow;
  for (let k = 0; k < 8; k++) {
    const j = (dow + k) % 7;
    for (const n of noms) for (const [d] of plages(n, j, k)) {
      const delta = k * 1440 + d - min;
      if (delta > 0 && delta < best) { best = delta; jourOuv = j; }
    }
  }
  etat.retrait = hm((min + best) % 1440);
  etat.libelle = `Fermé, on rouvre ${best < 1440 && jourOuv === dow ? "aujourd'hui" : JOURS[jourOuv]} à`;
}

// ---------- Palette à volets : un chiffre = un volet masqué qui bascule (yPercent) ----------
type Palette = { el: HTMLElement; slots: HTMLElement[]; texte: HTMLElement; valeur: string; vu: boolean };
let palettes: Palette[] = [];

function creer(el: HTMLElement, depart: string, lu: string): Palette {
  el.textContent = '';
  const texte = document.createElement('span');
  texte.className = 'sr-only';
  texte.textContent = lu;
  const vis = document.createElement('span');
  vis.className = 'palette';
  vis.setAttribute('aria-hidden', 'true');
  const slots = [...depart].map((c) => {
    const s = document.createElement('span');
    s.className = /\d/.test(c) ? 'palette__c' : 'palette__sep';
    const i = document.createElement('span');
    i.textContent = c;
    s.append(i);
    vis.append(s);
    return s;
  });
  el.append(texte, vis);
  el.classList.add('is-palette');
  const p = { el, slots, texte, valeur: depart, vu: true };
  palettes.push(p);
  return p;
}

function basculer(slot: HTMLElement, c: string, d = 0.5, delay = 0) {
  const old = slot.lastElementChild as HTMLElement | null;
  if (old && old.textContent === c) return;
  [...slot.children].slice(0, -1).forEach((n) => n.remove()); // volet précédent déjà tombé
  const neu = document.createElement('span');
  neu.textContent = c;
  slot.append(neu);
  if (prefersReducedMotion() || d === 0) { old?.remove(); return; }
  gsap.fromTo(neu, { yPercent: 105 }, { yPercent: 0, duration: d, delay, ease: ease.out });
  if (old) {
    gsap.killTweensOf(old);
    gsap.to(old, { yPercent: -105, duration: d, delay, ease: ease.out, onComplete: () => old.remove() });
  }
}

function poser(p: Palette, v: string, lu = v) {
  p.texte.textContent = lu;
  if (v === p.valeur) return;
  p.valeur = v;
  [...v].forEach((c, i) => p.slots[i] && basculer(p.slots[i], c, p.vu ? 0.5 : 0, i * 0.05));
}

/** Intro : chaque chiffre défile de quelques crans et s'arrête sur la valeur, de gauche à droite. */
const crans = (i: number) => 3 + i;
const depart = (cible: string) => [...cible].map((c, i) => (/\d/.test(c) ? String((+c - crans(i) + 20) % 10) : c)).join('');
function rouler(p: Palette, cible: string, tl: gsap.core.Timeline, at = 0) {
  [...cible].forEach((c, i) => {
    if (!/\d/.test(c)) return;
    const n = crans(i);
    for (let k = 1; k <= n; k++) {
      const chiffre = String((+c - n + k + 20) % 10);
      tl.call(() => basculer(p.slots[i], chiffre, k === n ? 0.6 : 0.13), [], at + i * 0.06 + (k - 1) * 0.085);
    }
  });
  p.valeur = cible; // le ticker ne recoupe pas le roulement
}

/** Construit une palette : roulée à l'intro (ou au défilement), posée telle quelle en mouvement réduit. */
function monter(el: HTMLElement, cible: string, lu: string, tl?: gsap.core.Timeline, at = 0) {
  if (prefersReducedMotion() || !tl) return creer(el, cible, lu);
  const p = creer(el, depart(cible), lu);
  rouler(p, cible, tl, at);
  return p;
}

// ---------- Repos et pointeur ----------
function startIdle() {
  if (prefersReducedMotion()) return; // le tableau reste immobile ; les minutes changent sans animation
  const touch = isTouch();
  const aim = { x: 0, y: 0 };
  if (touch) onScroll(({ velocity }) => { aim.y = gsap.utils.clamp(-0.5, 0.5, velocity / 40); });
  else addEventListener('pointermove', (e) => { aim.x = e.clientX / innerWidth - 0.5; aim.y = e.clientY / innerHeight - 0.5; }, { passive: true });
  gsap.ticker.add((t) => {
    const r = gsap.ticker.deltaRatio();
    if (touch) aim.y *= Math.pow(0.9, r);
    const k = 1 - Math.pow(0.94, r);
    idle.t = t;
    idle.x += (aim.x - idle.x) * k;
    idle.y += (aim.y - idle.y) * k;
  });
}

// ---------- Rideau : un volet noir tombe et porte le numéro de la page d'arrivée ----------
const PAGES: [RegExp, string, string][] = [
  [/\/carte\/?$/, '02', 'La carte'],
  [/\/a-propos\/?$/, '03', 'Histoire'],
  [/\/reservation\/?$/, '04', 'Commander'],
  [/\/awwwards\/?$/, '01', 'Accueil'],
];
let dest = { n: '00', t: 'Gecko' };

export const transitionVolet = {
  leave: (c: HTMLElement) => {
    const panel = c.querySelector('.curtain__panel');
    const n = c.querySelector<HTMLElement>('.curtain__n');
    const t = c.querySelector<HTMLElement>('.curtain__t');
    if (n) n.textContent = dest.n;
    if (t) t.textContent = dest.t;
    return gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(panel, { scaleY: 0, transformOrigin: '50% 0%' }, { scaleY: 1, duration: 0.7, ease: ease.inOut })
      .fromTo(c.querySelector('.curtain__num'), { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.45, ease: ease.out }, 0.4);
  },
  enter: (c: HTMLElement) => gsap.timeline()
    .to(c.querySelector('.curtain__num'), { yPercent: -60, autoAlpha: 0, duration: 0.3, ease: ease.soft })
    .to(c.querySelector('.curtain__panel'), { scaleY: 0, transformOrigin: '50% 100%', duration: 0.75, ease: ease.inOut }, 0.12)
    .set(c, { autoAlpha: 0 }),
};

// ---------- Survols : libellés qui basculent (copie décorative aria-hidden) ----------
function rouleaux() {
  document.querySelectorAll<HTMLElement>('.btn, .plat-carte__n').forEach((el) => {
    if (el.children.length || el.querySelector('.roll')) return;
    const txt = (el.textContent || '').trim();
    if (!txt) return;
    el.textContent = '';
    const r = document.createElement('span');
    r.className = 'roll';
    const a = document.createElement('span');
    a.textContent = txt;
    const b = document.createElement('span');
    b.textContent = txt;
    b.setAttribute('aria-hidden', 'true');
    r.append(a, b);
    el.append(r);
  });
}

function majLibelles() {
  document.querySelectorAll<HTMLElement>('[data-retrait-label]').forEach((el) => {
    const base = el.dataset.libelleOuvert ?? (el.dataset.libelleOuvert = el.textContent || '');
    const t = etat.ouvert ? base : etat.libelle;
    if (el.textContent !== t) el.textContent = t;
  });
}

export function startRetrait() {
  startIdle();
  document.addEventListener('astro:before-preparation', (e) => {
    const p = (e as unknown as { to: URL }).to.pathname;
    const hit = PAGES.find(([re]) => re.test(p));
    dest = hit ? { n: hit[1], t: hit[2] } : { n: '00', t: 'Gecko' };
  });

  // Une horloge : le ticker compare la seconde courante et ne touche le DOM qu'au changement.
  let derniere = -1;
  let debut = 0; // les deux-points ne clignotent que les 5 premières secondes
  gsap.ticker.add(() => {
    const s = Math.floor(Date.now() / 1000);
    if (s === derniere || !palettes.length) return;
    derniere = s;
    debut ||= s;
    calcul();
    majLibelles();
    const tic = s - debut < 5 && s % 2 === 0 && !prefersReducedMotion();
    for (const p of palettes) {
      if (p.el.dataset.role) p.el.classList.toggle('is-tic', tic && p.vu);
      const role = p.el.dataset.role;
      if (role === 'retrait') poser(p, etat.retrait);
      else if (role === 'horloge') poser(p, etat.maintenant);
      else if (role === 'secondes') poser(p, etat.secondes);
    }
  });

  onPage(({ intro }) => {
    calcul();
    majLibelles();
    rouleaux();
    const reduit = prefersReducedMotion();
    const cleans: (() => void)[] = [];

    // Pilote → horloges vivantes
    document.querySelectorAll<HTMLElement>('[data-retrait]').forEach((el, i) => {
      el.dataset.role = 'retrait';
      el.setAttribute('datetime', etat.retrait);
      const dansHero = !!el.closest('.hero');
      monter(el, etat.retrait, etat.retrait, dansHero ? intro : undefined, 0.15 + i * 0.1);
    });
    document.querySelectorAll<HTMLElement>('[data-horloge]').forEach((el) => { el.dataset.role = 'horloge'; monter(el, etat.maintenant, etat.maintenant); });
    document.querySelectorAll<HTMLElement>('[data-secondes]').forEach((el) => { el.dataset.role = 'secondes'; monter(el, etat.secondes, etat.secondes); });

    // Valeurs fixes du concept (404, « 30 min » du pied) : roulées à l'intro ou à l'entrée dans l'écran
    document.querySelectorAll<HTMLElement>('[data-palette]').forEach((el) => {
      const v = (el.textContent || '').trim();
      if (reduit) return void creer(el, v, v);
      if (el.closest('.page-404')) return void monter(el, v, v, intro, 0.1);
      const tl = gsap.timeline({ paused: true });
      monter(el, v, v, tl);
      const st = ScrollTrigger.create({ trigger: el, start: 'top 88%', onEnter: () => tl.play() });
      cleans.push(() => st.kill());
    });

    // Volets en vue seulement : hors écran, les chiffres changent sans animation
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const p = palettes.find((x) => x.el === e.target);
      if (p) p.vu = e.isIntersecting;
    }));
    palettes.forEach((p) => io.observe(p.el));
    cleans.push(() => io.disconnect());

    // Titres de page : les lignes basculent comme des volets (texte peint dès le premier rendu)
    document.querySelectorAll<HTMLElement>('[data-bascule]').forEach((el) => {
      if (reduit) return;
      const split = SplitText.create(el, { type: 'lines', linesClass: 'bascule-l' });
      intro.fromTo(split.lines, { rotationX: -70, yPercent: 18, transformOrigin: '50% 0%' }, { rotationX: 0, yPercent: 0, duration: 1.1, stagger: 0.07, ease: ease.out }, 0.05);
      cleans.push(() => split.revert());
    });

    // Photo du hero : peinte au premier rendu, elle se pose (échelle seulement)
    const img = document.querySelector<HTMLElement>('.hero__media img');
    if (img && !reduit) intro.fromTo(img, { scale: 1.12 }, { scale: 1, duration: 1.5, ease: ease.out }, 0);

    // Tableau du hero : penche vers le pointeur et respire au repos, en pause hors écran
    const tableau = document.querySelector<HTMLElement>('.hero .retrait__heure .palette');
    if (tableau && !reduit) {
      const rx = gsap.quickSetter(tableau, 'rotationX', 'deg');
      const ry = gsap.quickSetter(tableau, 'rotationY', 'deg');
      const t0 = idle.t;
      const tick = () => {
        const d = Math.max(0, 1 - (idle.t - t0) / 4.5); // dérive de repos bornée à 4,5 s
        rx(-idle.y * 14 + Math.sin(idle.t * 0.9) * 3 * d);
        ry(idle.x * 10 + Math.cos(idle.t * 0.6) * 2 * d);
      };
      const vue = new IntersectionObserver(([e]) => (e.isIntersecting ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)));
      vue.observe(tableau);
      cleans.push(() => { vue.disconnect(); gsap.ticker.remove(tick); });
    }

    return () => { cleans.forEach((c) => c()); palettes = []; };
  });
}
