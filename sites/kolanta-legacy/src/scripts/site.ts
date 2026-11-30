// Un reveal, le menu replié et le jour courant ; chaque effet est un ajout : sans script, tout le contenu est lisible.
const root = document.documentElement;
const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. Reveal : `rv` n'est posé qu'ici, une fois l'observateur en place (le contenu ne dépend jamais d'un script raté).
const cibles = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (cibles.length && 'IntersectionObserver' in window && !reduit) {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  root.classList.add('rv');
  cibles.forEach((c) => io.observe(c));
}

// 2. Menu replié sous 60rem : le Popover natif gère Échap, le clic dehors et la pile ; on synchronise le bouton.
const menu = document.getElementById('site-nav');
const bouton = document.querySelector<HTMLButtonElement>('.menu-btn');
const libelle = bouton?.querySelector('[data-menu-label]');
if (menu && bouton && libelle && typeof menu.hidePopover === 'function') {
  menu.addEventListener('toggle', (e) => {
    const ouvert = (e as ToggleEvent).newState === 'open';
    bouton.setAttribute('aria-expanded', String(ouvert));
    libelle.textContent = ouvert ? 'Fermer' : 'Menu';
  });
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => menu.hidePopover()));
  matchMedia('(min-width: 60rem)').addEventListener('change', (m) => { if (m.matches && menu.matches(':popover-open')) menu.hidePopover(); });
}

// 3. Jour courant et statut d'ouverture, à l'heure de Bruxelles.
const sched = document.querySelector<HTMLElement>('[data-schedule]');
const statut = document.querySelector<HTMLElement>('[data-now]');
if (sched && statut) {
  const creneaux = (sched.dataset.slots || '').split(',').map((s) => s.split('-').map(Number));
  const lignes = [...sched.querySelectorAll<HTMLElement>('[data-day]')];
  const fermes = new Set(lignes.filter((l) => l.dataset.closed === 'true').map((l) => Number(l.dataset.day)));
  const noms = lignes.map((l) => (l.querySelector('dt')?.textContent || '').trim().toLowerCase());
  const f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Brussels', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const get = (t: string) => f.find((p) => p.type === t)?.value || '';
  const jour = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(get('weekday'));
  const min = Number(get('hour')) * 60 + Number(get('minute'));
  const hm = (m: number) => `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`;
  if (jour >= 0) {
    lignes[jour]?.setAttribute('aria-current', 'date');
    const courant = fermes.has(jour) ? undefined : creneaux.find(([a, b]) => min >= a && min < b);
    let texte = '';
    if (courant) texte = `Ouvert en ce moment, jusqu’à ${hm(courant[1])}.`;
    else {
      let quand = '';
      for (let d = 0; d < 8 && !quand; d++) {
        const j = (jour + d) % 7;
        if (fermes.has(j)) continue;
        const prochain = creneaux.find(([a]) => d > 0 || a > min);
        if (prochain) quand = `${d === 0 ? 'aujourd’hui' : d === 1 ? 'demain' : noms[j]} à ${hm(prochain[0])}`;
      }
      texte = `${fermes.has(jour) ? 'Fermé aujourd’hui' : 'Fermé en ce moment'}. Ouverture ${quand}.`;
    }
    statut.textContent = texte;
  }
}

// 4. Carte : la rubrique en cours est marquée dans l'index collant (repère de lecture, pas de navigation cachée).
const index = document.querySelector<HTMLElement>('.index');
if (index) {
  const liens = [...index.querySelectorAll<HTMLAnchorElement>('a')];
  const blocs = liens.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));
  let courant = -1; let attente = false;
  const maj = () => {
    attente = false;
    const seuil = (document.querySelector('.nav')?.getBoundingClientRect().height || 0) + index.offsetHeight + 32;
    let n = -1;
    blocs.forEach((b, i) => { if (b && b.getBoundingClientRect().top <= seuil) n = i; });
    if (n === courant) return;
    courant = n;
    liens.forEach((a, i) => (i === n ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    if (n >= 0) index.scrollLeft = Math.max(0, liens[n].offsetLeft - 24);
  };
  addEventListener('scroll', () => { if (!attente) { attente = true; requestAnimationFrame(maj); } }, { passive: true });
  maj();
}
