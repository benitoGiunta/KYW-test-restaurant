// Motion « Guinguette » : loader nappe, rideau corail depuis le bas, objets qui tombent et rebondissent puis se saisissent
// (Draggable + inertie maison par quickTo), table de tirages draggables, « Avis » qui sort du flou, marquee d'état.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Draggable } from 'gsap/Draggable';
import { setLoaderFormat, setLoaderExit, setTransition, ease, onPage, prefersReducedMotion, isMobile } from '../engine';

gsap.registerPlugin(ScrollTrigger, Draggable);

export function setupMotion() {
  const svg = document.querySelector<HTMLElement>('#loader .loader__svg');
  setLoaderFormat((p) => {
    svg?.style.setProperty('--p', String(p / 100));
    return String(Math.round(p)).padStart(3, '0');
  });
  setLoaderExit((root) =>
    gsap.timeline()
      .to(root.querySelectorAll('[data-loader-out]'), { y: -30, autoAlpha: 0, duration: 0.25, ease: ease.inOut, stagger: 0.04 })
      .to(root, { yPercent: -110, duration: 0.5, ease: ease.inOut }, '-=0.15'),
  );
  setTransition({
    leave: (c) => gsap.timeline().set(c, { autoAlpha: 1 }).fromTo(c.querySelector('.curtain__panel'), { yPercent: 100 }, { yPercent: 0, duration: 0.7, ease: ease.inOut }),
    enter: (c) => gsap.timeline().to(c.querySelector('.curtain__panel'), { yPercent: -100, duration: 0.8, ease: ease.inOut }).set(c, { autoAlpha: 0 }),
  });

  onPage(({ intro }) => {
    const cleanups = [marquee(), heroObjets(intro), table(), avis(), navActif()];
    return () => cleanups.forEach((c) => c());
  });
}

/** Barre de navigation mobile défilante : recentre le lien de la page courante pour que la barre ne montre pas un lien coupé au hasard. */
function navActif() {
  const nav = document.querySelector<HTMLElement>('.nav');
  const a = nav?.querySelector<HTMLElement>('a[aria-current="page"]');
  if (!nav) return () => {};
  if (a && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2;
  const fin = () => nav.classList.toggle('is-fin', nav.scrollLeft + nav.clientWidth >= nav.scrollWidth - 2);
  fin();
  nav.addEventListener('scroll', fin, { passive: true });
  return () => nav.removeEventListener('scroll', fin);
}

/** État « ouvert / fermé » calculé depuis site.horaires (data-horaires), jamais une date en dur. */
function marquee() {
  const root = document.querySelector<HTMLElement>('[data-marquee]');
  if (!root) return () => {};
  const jours = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  const horaires = JSON.parse(root.dataset.horaires || '[]') as { j: string; c: { ouverture: string; fermeture: string }[] }[];
  const parJour = (j: string) => horaires.find((h) => h.j === j);
  const peindre = () => {
    // Heure de Namur, quel que soit le fuseau du visiteur.
    const parts = new Intl.DateTimeFormat('fr-BE', { timeZone: 'Europe/Brussels', weekday: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    const get = (t: string) => parts.find((x) => x.type === t)?.value ?? '';
    const hhmm = `${get('hour')}:${get('minute')}`;
    const idx = jours.indexOf(get('weekday'));
    const d = { getDay: () => (idx < 0 ? new Date().getDay() : idx) };
    const auj = parJour(jours[d.getDay()]);
    let texte = 'Horaires du jour';
    let etat = '';
    const ouvert = auj?.c.find((c) => c.ouverture <= hhmm && hhmm < c.fermeture);
    const suivant = auj?.c.find((c) => c.ouverture > hhmm);
    if (ouvert) { texte = `Ouvert, arrivée jusqu'à ${ouvert.fermeture}`; etat = 'is-ouvert'; }
    else if (suivant) { texte = `Fermé en ce moment, ouverture à ${suivant.ouverture}`; etat = 'is-ferme'; }
    else {
      for (let k = 1; k <= 7; k++) {
        const h = parJour(jours[(d.getDay() + k) % 7]);
        if (h && h.c.length) { texte = `${auj && auj.c.length ? 'Fermé en ce moment' : "Fermé aujourd'hui"}, prochain service ${h.j} à ${h.c[0].ouverture}`; etat = 'is-ferme'; break; }
      }
    }
    root.querySelectorAll<HTMLElement>('[data-marquee-etat]').forEach((e) => { e.textContent = texte; e.className = `marquee__etat ${etat}`; });
  };
  peindre();
  const id = window.setInterval(peindre, 60_000);
  return () => window.clearInterval(id);
}

/** Rend un élément saisissable : Draggable x,y borné au parent, zIndex au drag, inertie maison, flèches au clavier. */
function saisissable(el: HTMLElement, bounds: HTMLElement, opts: { exclure?: HTMLElement | null; rebond?: boolean; onMove?: () => void } = {}) {
  let z = 10;
  let vx = 0, vy = 0, lastX = 0, lastY = 0, lastT = 0;
  const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
  const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });
  const [drag] = Draggable.create(el, {
    type: 'x,y',
    bounds,
    zIndexBoost: false,
    onPress() { el.classList.add('is-drag'); el.classList.remove('is-flottant'); el.style.zIndex = String(++z + 20); lastX = this.x; lastY = this.y; lastT = performance.now(); vx = vy = 0; },
    onDrag() { const t = performance.now(); const dt = Math.max(1, t - lastT); vx = (this.x - lastX) / dt; vy = (this.y - lastY) / dt; lastX = this.x; lastY = this.y; lastT = t; },
    onClick() { cri(el); },
    onDragEnd() { opts.onMove?.(); },
    onRelease() {
      el.classList.remove('is-drag');
      const d = this as Draggable;
      const cibleX = gsap.utils.clamp(d.minX, d.maxX, d.x + vx * 140);
      const cibleY = gsap.utils.clamp(d.minY, d.maxY, d.y + vy * 140);
      if (opts.exclure && chevauche(el, opts.exclure)) {
        gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: opts.rebond ? 'bounce.out' : 'power3.out', onComplete: () => { d.update(); el.classList.add('is-flottant'); } });
        return;
      }
      xTo(cibleX); yTo(cibleY);
      gsap.delayedCall(0.6, () => { d.update(); if (opts.rebond) el.classList.add('is-flottant'); });
    },
  });
  const clavier = (e: KeyboardEvent) => {
    if ((e.key === 'Enter' || e.key === ' ') && el.dataset.cri) { e.preventDefault(); cri(el); return; }
    const pas = e.shiftKey ? 48 : 16;
    const dx = e.key === 'ArrowRight' ? pas : e.key === 'ArrowLeft' ? -pas : 0;
    const dy = e.key === 'ArrowDown' ? pas : e.key === 'ArrowUp' ? -pas : 0;
    if (!dx && !dy) return;
    e.preventDefault();
    el.style.zIndex = String(++z + 20);
    opts.onMove?.();
    gsap.to(el, { x: `+=${dx}`, y: `+=${dy}`, duration: 0.25, ease: 'power2.out', onComplete: () => drag.applyBounds(bounds) });
  };
  el.addEventListener('keydown', clavier);
  return () => { el.removeEventListener('keydown', clavier); drag.kill(); };
}

/** Cri de table : une bulle sort de l'objet touché (Yamas, Opa) ; annoncée aux lecteurs d'écran par une zone vive unique. */
let criLive: HTMLElement | null = null;
function cri(el: HTMLElement) {
  const texte = el.dataset.cri;
  if (!texte) return;
  el.querySelector('.cri')?.remove();
  const b = document.createElement('span');
  b.className = 'cri';
  b.setAttribute('aria-hidden', 'true');
  b.textContent = texte;
  if (el.getBoundingClientRect().top < 140) b.classList.add('cri--bas');
  el.appendChild(b);
  if (!criLive || !criLive.isConnected) {
    criLive = document.createElement('p');
    criLive.className = 'sr-only';
    criLive.setAttribute('role', 'status');
    document.body.appendChild(criLive);
  }
  criLive.textContent = '';
  window.setTimeout(() => { if (criLive) criLive.textContent = texte; }, 30);
  if (prefersReducedMotion()) {
    window.setTimeout(() => b.remove(), 1800);
    return;
  }
  gsap.timeline({ onComplete: () => b.remove() })
    .fromTo(b, { scale: 0.4, autoAlpha: 0, y: 10 }, { scale: 1, autoAlpha: 1, y: 0, duration: 0.45, ease: 'back.out(2.4)' })
    .to(el.querySelector('.obj__svg'), { keyframes: [{ rotation: 10 }, { rotation: -8 }, { rotation: 5 }, { rotation: 0 }], duration: 0.5, ease: 'power1.inOut' }, 0)
    .to(b, { autoAlpha: 0, y: -8, duration: 0.3, ease: 'power1.in' }, 1.5);
}

function chevauche(a: HTMLElement, b: HTMLElement) {
  const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
  return ra.left < rb.right && ra.right > rb.left && ra.top < rb.bottom && ra.bottom > rb.top;
}

/** Hero : les objets tombent et rebondissent (bounce.out) avec l'intro, puis deviennent saisissables ; au repos ils flottent. */
function heroObjets(intro: gsap.core.Timeline) {
  const zone = document.querySelector<HTMLElement>('[data-hero-zone]');
  if (!zone) return () => {};
  const texte = document.querySelector<HTMLElement>('[data-hero-texte]');
  const objets = [...zone.querySelectorAll<HTMLElement>('[data-obj]')].filter((o) => getComputedStyle(o).display !== 'none');
  const cleanups: (() => void)[] = [];
  if (prefersReducedMotion()) {
    objets.forEach((o) => cleanups.push(saisissable(o, zone, { exclure: texte })));
  } else {
    gsap.set(objets, { y: -window.innerHeight * 0.8, autoAlpha: 0 });
    const tl = gsap.timeline({ paused: true });
    tl.to(objets, { y: 0, autoAlpha: 1, duration: 1.3, ease: 'bounce.out', stagger: 0.09, onComplete: () => objets.forEach((o) => { o.classList.add('is-flottant'); cleanups.push(saisissable(o, zone, { exclure: texte, rebond: true })); }) });
    intro.add(() => tl.play(), 0.1);
    cleanups.push(() => tl.kill());
  }
  return () => cleanups.forEach((c) => c());
}

/** La table : tirages posés en stagger avec rotation, puis saisissables (desktop) ; rail en mobile. */
function table() {
  const scene = document.querySelector<HTMLElement>('[data-table-scene]');
  if (!scene || isMobile() || getComputedStyle(scene).display === 'none') return () => {};
  const items = [...scene.querySelectorAll<HTMLElement>('[data-tirage], [data-obj]')];
  const cleanups: (() => void)[] = [];
  const reset = document.querySelector<HTMLButtonElement>('[data-table-reset]');
  const reduit = prefersReducedMotion();
  // « Remettre la table » : visible dès qu'un tirage a bougé, ramène tout à sa place (utile au clavier comme à la souris).
  const bouge = () => { if (reset) reset.hidden = false; };
  const ranger = () => {
    if (!reset) return;
    reset.hidden = true;
    gsap.to(items, { x: 0, y: 0, duration: reduit ? 0 : 0.9, ease: 'back.out(1.4)', stagger: reduit ? 0 : 0.03, overwrite: true, onComplete: () => items.forEach((t) => Draggable.get(t)?.update()) });
  };
  reset?.addEventListener('click', ranger);
  cleanups.push(() => reset?.removeEventListener('click', ranger));
  if (reduit) {
    scene.querySelectorAll<HTMLElement>('[data-tirage]').forEach((t) => cleanups.push(saisissable(t, scene, { onMove: bouge })));
    return () => cleanups.forEach((c) => c());
  }
  const tl = gsap.timeline({
    scrollTrigger: { trigger: scene, start: 'top 70%', once: true },
    onComplete: () => items.forEach((t) => cleanups.push(saisissable(t, scene, { onMove: bouge }))),
  });
  tl.from(items, { y: 90, autoAlpha: 0, rotation: () => gsap.utils.random(-14, 14), duration: 0.9, ease: 'back.out(1.6)', stagger: { each: 0.06, from: 'random' } });
  cleanups.push(() => tl.kill());
  return () => cleanups.forEach((c) => c());
}

/** Avis : le mot géant sort du flou au scrub ; les cartes glissent par-dessus en tournant. */
function avis() {
  const root = document.querySelector<HTMLElement>('[data-avis]');
  if (!root || prefersReducedMotion()) return () => {};
  const mot = root.querySelector<HTMLElement>('[data-avis-mot]');
  const cartes = root.querySelectorAll<HTMLElement>('[data-carte-avis]');
  const vars = { flou: 14 };
  const st = gsap.to(vars, { flou: 0, ease: 'none', onUpdate: () => mot?.style.setProperty('--flou', `${vars.flou.toFixed(1)}px`), scrollTrigger: { trigger: root, start: 'top 85%', end: 'center center', scrub: 0.6 } });
  const tw = gsap.from(cartes, { y: 120, rotation: (i) => (i % 2 ? 10 : -10), autoAlpha: 0, duration: 1, ease: ease.out, stagger: 0.1, scrollTrigger: { trigger: root, start: 'top 70%', once: true } });
  return () => { st.kill(); tw.kill(); };
}
