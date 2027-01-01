// Casa Mia · phase 2 : mouvement (coupé sous reduced motion), filtre de carte, jour courant.
// Tout le contenu est déjà lisible sans ce script : il n'ajoute que des états.

const mouvement = document.documentElement.classList.contains('motion');

// 1. Révélation au défilement : les carreaux se posent, les photos montent dans leur coupole.
if (mouvement) {
  const cibles = document.querySelectorAll<HTMLElement>('.carreaux, .coupole:not(.scene__salle):not(.scene__pizza), .voute-haut');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entrees) => {
      for (const e of entrees) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('vu');
        io.unobserve(e.target);
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.15 });
    cibles.forEach((c) => io.observe(c));
  } else {
    cibles.forEach((c) => c.classList.add('vu'));
  }
}

// 2. Signature : attiser la braise. Le pointeur (ou le doigt) déplace la lueur dans la bouche du four.
if (mouvement) {
  document.querySelectorAll<HTMLElement>('[data-braise]').forEach((el) => {
    let cadre = 0;
    let x = 50;
    let y = 100;
    const peindre = () => {
      cadre = 0;
      el.style.setProperty('--bx', `${x}%`);
      el.style.setProperty('--by', `${y}%`);
    };
    const suivre = (ev: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x = Math.max(0, Math.min(100, ((ev.clientX - r.left) / r.width) * 100));
      y = Math.max(0, Math.min(100, ((ev.clientY - r.top) / r.height) * 100));
      el.classList.add('attise');
      if (!cadre) cadre = requestAnimationFrame(peindre);
    };
    el.addEventListener('pointermove', suivre, { passive: true });
    el.addEventListener('pointerdown', suivre, { passive: true });
    el.addEventListener('pointerleave', () => {
      el.classList.remove('attise');
      x = 50; y = 100;
      if (!cadre) cadre = requestAnimationFrame(peindre);
    });
  });
}

// 3. Carte : filtre des 150 lignes (le champ reste masqué sans JS).
const filtre = document.querySelector<HTMLInputElement>('#filtre');
if (filtre) {
  const bloc = filtre.closest<HTMLElement>('.index__filtre');
  const resultat = bloc?.querySelector<HTMLElement>('.index__resultat');
  const familles = [...document.querySelectorAll<HTMLDetailsElement>('details.famille')];
  const initial = new Map(familles.map((f) => [f, f.open]));
  const norm = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
  const lignes = familles.map((f) => ({
    f,
    plats: [...f.querySelectorAll<HTMLElement>('.plat')].map((p) => ({ p, t: norm(p.textContent ?? '') })),
  }));
  bloc?.removeAttribute('hidden');
  let attente = 0;
  const appliquer = () => {
    const q = norm(filtre.value);
    let total = 0;
    for (const { f, plats } of lignes) {
      let n = 0;
      for (const { p, t } of plats) {
        const garde = !q || t.includes(q);
        p.hidden = !garde;
        if (garde) n++;
      }
      total += n;
      f.hidden = q !== '' && n === 0;
      f.open = q ? n > 0 : initial.get(f) ?? false;
    }
    if (resultat) resultat.textContent = q ? (total ? `${total} plat${total > 1 ? 's' : ''}` : 'Aucun plat ne correspond') : '';
  };
  filtre.addEventListener('input', () => {
    clearTimeout(attente);
    attente = window.setTimeout(appliquer, 120);
  });
}

// 3 bis. Carte : une ancre vers une famille repliée l'ouvre (liens de l'index et de l'accueil).
const ouvrirAncre = () => {
  const id = decodeURIComponent(location.hash.slice(1));
  const cible = id ? document.getElementById(id) : null;
  if (cible instanceof HTMLDetailsElement && !cible.open) { cible.open = true; cible.scrollIntoView(); }
};
if (document.querySelector('details.famille')) { ouvrirAncre(); window.addEventListener('hashchange', ouvrirAncre); }

// 4. Infos : le jour courant (Europe/Brussels) est mis en avant dans le tableau des heures.
const rangs = document.querySelectorAll<HTMLTableRowElement>('tr[data-jour]');
if (rangs.length) {
  const jour = new Intl.DateTimeFormat('fr-BE', { weekday: 'long', timeZone: 'Europe/Brussels' }).format(new Date()).toLowerCase();
  rangs.forEach((r) => {
    if (r.dataset.jour !== jour) return;
    r.classList.add('heures__aujourdhui');
    r.setAttribute('aria-current', 'date');
    const th = r.querySelector('th');
    if (th) {
      const s = document.createElement('span');
      s.className = 'heures__badge';
      s.textContent = 'aujourd’hui';
      th.append(s);
    }
  });
}
