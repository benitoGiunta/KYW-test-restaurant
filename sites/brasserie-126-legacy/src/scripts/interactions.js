// Interactions de la page : menu mobile, section courante, jour courant, non-stop en cours.
// Tout est un plus : sans script, la page reste complète et lisible.
const mq = matchMedia('(min-width: 60.0625rem)');

// Menu (Popover API) : aria-expanded suit l'état, un lien ferme le menu, le passage au bureau le ferme.
const menu = document.getElementById('menu');
const toggle = document.querySelector('.nav__toggle');
if (menu && toggle && menu.showPopover) {
  menu.addEventListener('toggle', (e) => toggle.setAttribute('aria-expanded', String(e.newState === 'open')));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => menu.hidePopover()));
  mq.addEventListener('change', (e) => { if (e.matches && menu.matches(':popover-open')) menu.hidePopover(); });
}

// Section courante dans la nav du bureau.
const liens = [...document.querySelectorAll('.nav__links a')];
const cibles = liens.map((a) => (a.hash && a.pathname === location.pathname ? document.querySelector(a.hash) : null)).filter(Boolean);
if ('IntersectionObserver' in window && cibles.length) {
  const io = new IntersectionObserver((entrees) => {
    for (const en of entrees) {
      if (!en.isIntersecting) continue;
      liens.forEach((a) => (a.getAttribute('href') === `#${en.target.id}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  cibles.forEach((c) => io.observe(c));
}

// Heure de Bruxelles : jour courant (Lundi = 0) et minute du jour.
const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Brussels', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
const get = (t) => parts.find((p) => p.type === t)?.value;
const jour = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(get('weekday'));
const minute = Number(get('hour')) * 60 + Number(get('minute'));

const rows = document.querySelectorAll('.schedule__row');
if (jour >= 0 && rows[jour]) {
  const row = rows[jour];
  row.classList.add('is-today');
  row.setAttribute('aria-current', 'date');
  const tag = document.createElement('span');
  tag.className = 'schedule__tag';
  tag.textContent = 'Aujourd’hui';
  row.querySelector('dt').append(tag);
}

// Non-stop : affiché seulement du mardi au samedi (le dimanche, la maison ferme à 14 h 30 ; hypothèse notée dans ETAT.md).
const live = document.querySelector('[data-nonstop-live]');
if (live && jour >= 1 && jour <= 5 && minute >= 14 * 60 + 30 && minute < 18 * 60) live.hidden = false;
