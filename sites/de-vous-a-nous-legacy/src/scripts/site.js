/* Hallmark · phase 2 · un seul script : nav rétractable et ancre courante, menu mobile, barre de réservation,
   reveal unique, switcher de carte, jour courant. Rien de ce qui est lisible ne dépend de lui (tout est visible sans script). */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calme = matchMedia('(prefers-reduced-motion: reduce)');

/* Reveal : une entrée, une fois ; les éléments déjà dans l'écran sont posés tout de suite (pas de flash) */
const cibles = $$('[data-reveal]');
if (cibles.length && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  cibles.forEach((el) => io.observe(el));
  document.documentElement.classList.add('reveal-on');
}

/* Nav : se retire en descendant, revient en remontant ; ancre courante (aria-current) */
const nav = $('[data-nav]');
const pop = $('#menu-mobile');
const btnMenu = $('.nav__menu');
const hero = $('.hero');
const contact = $('#contact');
const bar = $('[data-bookbar]');
let dernier = scrollY, rafId = 0;
const maj = () => {
  rafId = 0;
  const y = scrollY, d = y - dernier;
  if (nav) {
    const ouvert = pop && pop.matches(':popover-open');
    if (y < 120 || d < -6 || ouvert) nav.classList.remove('is-away');
    else if (d > 6) nav.classList.add('is-away');
  }
  if (Math.abs(d) > 6) dernier = y;
  if (bar && hero && contact) {
    const apresHero = hero.getBoundingClientRect().bottom < 0;
    const dansContact = contact.getBoundingClientRect().top < innerHeight - 40;
    bar.classList.toggle('is-on', apresHero && !dansContact);
    bar.toggleAttribute('inert', !(apresHero && !dansContact));
  }
};
addEventListener('scroll', () => { if (!rafId) rafId = requestAnimationFrame(maj); }, { passive: true });
maj();

const liens = $$('.nav__links a, .nav__pop nav a:not(.btn)');
const sections = $$('main section[id]');
if (sections.length && 'IntersectionObserver' in window) {
  const io2 = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      liens.forEach((a) => a.hash === `#${e.target.id}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => io2.observe(s));
  new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) liens.forEach((a) => a.removeAttribute('aria-current')); }), { rootMargin: '0px 0px -85% 0px' }).observe(hero || document.body);
}

/* Menu mobile : popover natif (Échap et clic dehors gratuits) ; se ferme sur un lien */
if (pop && btnMenu) {
  pop.addEventListener('toggle', (e) => btnMenu.setAttribute('aria-expanded', e.newState === 'open'));
  $$('a', pop).forEach((a) => a.addEventListener('click', () => pop.hidePopover()));
  matchMedia('(min-width: 60rem)').addEventListener('change', (m) => { if (m.matches && pop.matches(':popover-open')) pop.hidePopover(); });
}

/* Switcher de carte : tablist à flèches, Début et Fin ; sans script les deux panneaux restent lisibles */
const tabs = $$('[role="tab"]');
if (tabs.length) {
  const montre = (t, focus) => tabs.forEach((x) => {
    const on = x === t;
    x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1;
    const p = document.getElementById(x.getAttribute('aria-controls'));
    if (p) { p.hidden = !on; if (on && focus !== false) { p.classList.remove('fade'); void p.offsetWidth; p.classList.add('fade'); } }
  });
  montre(tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0], false);
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => montre(t));
    t.addEventListener('keydown', (e) => {
      const k = e.key;
      const n = k === 'ArrowRight' ? tabs[(i + 1) % tabs.length] : k === 'ArrowLeft' ? tabs[(i - 1 + tabs.length) % tabs.length] : k === 'Home' ? tabs[0] : k === 'End' ? tabs[tabs.length - 1] : null;
      if (!n) return; e.preventDefault(); n.focus(); montre(n);
    });
  });
}

/* Jour courant dans les horaires (fuseau de Bruxelles) */
const jour = new Intl.DateTimeFormat('fr-BE', { weekday: 'long', timeZone: 'Europe/Brussels' }).format(new Date()).toLowerCase();
const ligne = $(`.sched__row[data-jour="${jour}"]`);
if (ligne) ligne.setAttribute('aria-current', 'date');
