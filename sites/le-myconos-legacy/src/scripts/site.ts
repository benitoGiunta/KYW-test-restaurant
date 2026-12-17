// Deux comportements, rien de décoratif : la barre se rétracte au défilement, le jour courant se repère dans les horaires.
const header = document.querySelector<HTMLElement>('[data-header]');
const menu = document.getElementById('menu-principal');

if (header) {
  let last = window.scrollY;
  let ticking = false;
  const show = () => header.classList.remove('is-retracted');
  const hide = () => header.classList.add('is-retracted');
  const update = () => {
    ticking = false;
    const y = Math.max(0, window.scrollY);
    const delta = y - last;
    const menuOpen = !!menu && menu.matches(':popover-open');
    if (y < 240 || delta < -6 || menuOpen || header.querySelector(':focus-visible')) show();
    else if (delta > 8) hide();
    if (Math.abs(delta) > 6) last = y;
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  header.addEventListener('focusin', show);
  const btn = document.querySelector<HTMLElement>('.menu-btn');
  menu?.addEventListener('toggle', () => { show(); btn?.setAttribute('aria-expanded', String(menu.matches(':popover-open'))); });
  btn?.setAttribute('aria-expanded', 'false');
}

const sched = document.querySelector<HTMLElement>('[data-schedule]');
if (sched) {
  try {
    const iso = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    const dow = (new Date(iso + 'T12:00:00Z').getUTCDay() + 6) % 7; // 0 = lundi
    const row = sched.querySelector<HTMLElement>(`[data-d="${dow}"]`);
    if (row) {
      const exceptional = (sched.dataset.fermetures || '').split(',').includes(iso);
      row.classList.add('is-today');
      row.setAttribute('aria-current', 'date');
      const tag = document.createElement('span');
      tag.className = 'today';
      tag.textContent = exceptional ? 'Aujourd’hui : fermé' : 'Aujourd’hui';
      row.querySelector('dt')?.appendChild(tag);
    }
  } catch { /* la date reste affichée sans repère */ }
}
