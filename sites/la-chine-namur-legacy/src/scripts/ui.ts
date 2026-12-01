// Interactions de La Chine (legacy) : menu, reveal, section courante, jour courant, recherche de plat.
const all = <T extends Element>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

/* Menu mobile (Popover natif : focus, Échap, clic extérieur) */
const panel = document.getElementById('menu') as (HTMLElement & { hidePopover?: () => void }) | null;
const toggle = document.querySelector<HTMLButtonElement>('.nav__menu');
if (panel && toggle) {
  panel.addEventListener('toggle', (e) => toggle.setAttribute('aria-expanded', String((e as any).newState === 'open')));
  panel.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) panel.hidePopover?.(); });
  matchMedia('(min-width: 60.0625rem)').addEventListener('change', (m) => { if (m.matches) panel.hidePopover?.(); });
}

/* Jour courant dans les horaires (Europe/Brussels) */
const jour = new Intl.DateTimeFormat('fr-BE', { weekday: 'long', timeZone: 'Europe/Brussels' }).format(new Date()).toLowerCase();
all<HTMLElement>('.infos__hours > div').forEach((row) => {
  if (row.dataset.jour !== jour) return;
  row.classList.add('is-today');
  row.setAttribute('aria-current', 'date');
  row.querySelector('dt')?.insertAdjacentHTML('beforeend', '<span class="today">Aujourd’hui</span>');
});

/* Reveal : posé par le script sur les blocs sous le premier écran, un seul style, jamais sur un bloc à liens */
if (!reduce && 'IntersectionObserver' in window) {
  const sel = '.maison .fig, .maison__text, .menus h2, .menu-row, .takeaway, .carte-index h2, .infos h2, .infos__hours, .jardin h2, .jardin p';
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting || en.boundingClientRect.top < 0) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  all<HTMLElement>(sel).forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.setAttribute('data-reveal', '');
    io.observe(el);
  });
  addEventListener('beforeprint', () => all('[data-reveal]').forEach((el) => el.classList.add('is-in')));
}

/* Section courante : nav (accueil) et rail des catégories (carte) */
const here = location.pathname.replace(/\/$/, '');
const navLinks = all<HTMLAnchorElement>('.nav__links a, .menu-panel a').filter((a) => a.hash && new URL(a.href).pathname.replace(/\/$/, '') === here);
if (navLinks.length && 'IntersectionObserver' in window) {
  const secs = ['maison', 'menus', 'carte', 'infos'].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => (a.hash === `#${en.target.id}` ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current')));
    });
  }, { rootMargin: '-35% 0px -60% 0px' });
  secs.forEach((s) => spy.observe(s));
}
const rail = document.querySelector<HTMLElement>('[data-rail]');
if (rail && 'IntersectionObserver' in window) {
  const rl = all<HTMLAnchorElement>('a', rail);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      rl.forEach((a) => {
        const on = a.hash === `#${en.target.id}`;
        if (on) { a.setAttribute('aria-current', 'location'); rail.scrollTo({ left: a.offsetLeft - rail.clientWidth / 2 + a.offsetWidth / 2, behavior: reduce ? 'auto' : 'smooth' }); }
        else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-30% 0px -65% 0px' });
  all('.cat-block').forEach((b) => spy.observe(b));
}

/* Recherche d'un plat par nom ou par numéro */
const fin = document.querySelector<HTMLElement>('[data-finder]');
if (fin) {
  fin.hidden = false;
  const input = fin.querySelector<HTMLInputElement>('input')!;
  const status = fin.querySelector<HTMLElement>('[data-status]')!;
  const empty = document.querySelector<HTMLElement>('[data-empty]')!;
  const clears = all<HTMLButtonElement>('[data-clear]');
  const rows = all<HTMLElement>('li.dish').map((li) => ({ li, n: li.querySelector('.dish__n')!.textContent!.trim(), t: norm(li.querySelector('.dish__name')!.textContent!) }));
  const blocks = all<HTMLElement>('.cat-block');
  const run = () => {
    const q = norm(input.value);
    const words = q.split(/\s+/).filter(Boolean);
    const num = /^\d+$/.test(q);
    let shown = 0;
    rows.forEach((r) => {
      const ok = !q || (num ? r.n.startsWith(q) : words.every((w) => r.t.includes(w)));
      r.li.hidden = !ok;
      r.li.classList.toggle('is-match', !!q && num && r.n === q);
      if (ok) shown++;
    });
    blocks.forEach((b) => { b.hidden = !!q && !b.querySelector('li.dish:not([hidden])'); });
    status.textContent = q ? `${shown} plat${shown > 1 ? 's' : ''} sur ${rows.length}` : '';
    empty.hidden = !(q && shown === 0);
    clears[0].hidden = !q;
  };
  input.addEventListener('input', run);
  input.addEventListener('keydown', (e) => { if (e.key === 'Escape' && input.value) { input.value = ''; run(); } });
  clears.forEach((b) => b.addEventListener('click', () => { input.value = ''; run(); input.focus(); }));
}
