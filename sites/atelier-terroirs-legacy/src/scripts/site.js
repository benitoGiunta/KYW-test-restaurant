// L'Atelier Terroirs, variante legacy : états seulement (menu, formulaires, jour courant, rubrique choisie).
// Rien n'est caché au repos : sans script, tout le contenu et le menu natif (popover) restent utilisables.

// 1. Menu mobile : aria-expanded suit l'état du popover ; un clic sur un lien le referme.
const menu = document.getElementById('menu');
const burger = document.querySelector('[popovertarget="menu"]');
if (menu && burger) {
  menu.addEventListener('toggle', (e) => burger.setAttribute('aria-expanded', String(e.newState === 'open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) menu.hidePopover?.(); });
  matchMedia('(min-width: 70.01rem)').addEventListener('change', (m) => { if (m.matches) menu.hidePopover?.(); });
}

// 2. Jour courant dans les horaires (fuseau de Namur), sans état ouvert/fermé : les coupures entre services ne sont pas connues.
const schedule = document.querySelector('[data-schedule]');
if (schedule) {
  const jours = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 };
  const w = new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Brussels', weekday: 'short' }).format(new Date());
  const row = schedule.querySelector(`[data-dow="${jours[w]}"]`);
  if (row) {
    row.setAttribute('aria-current', 'date');
    const dt = row.querySelector('dt');
    const now = document.createElement('span');
    now.className = 'schedule__now';
    now.textContent = 'Aujourd’hui';
    dt.append(now);
  }
}

// 3. Rubrique choisie dans la carte : aria-current sur la pastille du clic, ou du hash à l'arrivée.
const chips = [...document.querySelectorAll('.chips a[href^="#"]')];
if (chips.length) {
  const choose = (hash) => chips.forEach((a) => (a.getAttribute('href') === hash ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  chips.forEach((a) => a.addEventListener('click', () => choose(a.getAttribute('href'))));
  if (location.hash) choose(location.hash);
}

// 4. Formulaires qui ne postent nulle part : validation au blur puis à l'input, jamais de faux envoi.
const pad = (n) => String(n).padStart(2, '0');
const today = new Date();
document.querySelectorAll('[data-date-min]').forEach((i) => { i.min = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`; });

const message = (el) => {
  const v = el.validity, nom = el.dataset.nom || 'ce champ';
  if (v.valueMissing) return el.tagName === 'SELECT' ? `Choisissez ${nom}.` : `Renseignez ${nom}.`;
  if (v.typeMismatch && el.type === 'email') return 'Écrivez l’adresse sous la forme nom@exemple.be.';
  if (v.patternMismatch && el.type === 'tel') return 'Écrivez un numéro valide, par exemple 0470 12 34 56.';
  if (v.rangeUnderflow || v.badInput) return 'Choisissez une date à partir d’aujourd’hui.';
  return 'Vérifiez ce champ.';
};

document.querySelectorAll('form[data-endpoint]').forEach((form) => {
  const fields = [...form.querySelectorAll('input[name], select[name], textarea[name]')];
  const status = form.querySelector('.form__status');
  const help = (el) => document.getElementById(el.getAttribute('aria-describedby'));
  fields.forEach((el) => { const h = help(el); if (h) h.dataset.rest = h.textContent; });

  const check = (el) => {
    const h = help(el), ok = el.checkValidity();
    if (ok) el.removeAttribute('aria-invalid'); else el.setAttribute('aria-invalid', 'true');
    if (h) { h.textContent = ok ? h.dataset.rest : message(el); if (ok) delete h.dataset.tone; else h.dataset.tone = 'error'; }
    return ok;
  };

  fields.forEach((el) => {
    el.addEventListener('blur', () => { el.dataset.touched = 'true'; check(el); });
    el.addEventListener('input', () => { if (el.dataset.touched) check(el); });
    el.addEventListener('change', () => { if (el.dataset.touched) check(el); });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (status) status.textContent = '';
    const bad = fields.filter((el) => { el.dataset.touched = 'true'; return !check(el); });
    if (bad.length) { bad[0].focus(); return; }
    if (!form.dataset.endpoint) {
      if (status) status.textContent = 'Rien n’a été envoyé\u00a0: ce formulaire n’est pas encore relié.';
      return;
    }
    const btn = form.querySelector('button[type="submit"]');
    btn?.setAttribute('aria-busy', 'true');
    fetch(form.dataset.endpoint, { method: 'POST', body: new FormData(form) })
      .then((r) => { status.textContent = r.ok ? 'Votre demande est partie.' : 'L’envoi n’a pas abouti. Réessayez dans une minute ou appelez-nous.'; })
      .catch(() => { status.textContent = 'L’envoi n’a pas abouti. Réessayez dans une minute ou appelez-nous.'; })
      .finally(() => btn?.removeAttribute('aria-busy'));
  });
});
