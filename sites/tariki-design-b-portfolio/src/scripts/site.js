// Comportements du site B. JS natif, aucune dépendance.

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Modalité d'entrée : les actions clavier ne s'animent pas (emil-design-eng :
// « Never animate keyboard-initiated actions »).
let lastInput = 'pointer';
function trackModality() {
  window.addEventListener('keydown', () => { lastInput = 'keyboard'; }, true);
  window.addEventListener('pointerdown', () => { lastInput = 'pointer'; }, true);
}

function header() {
  const h = document.querySelector('[data-header]');
  if (!h) return;
  const set = () => (window.scrollY > 8 ? h.setAttribute('data-scrolled', '') : h.removeAttribute('data-scrolled'));
  set();
  window.addEventListener('scroll', set, { passive: true });
}

function menu() {
  const btn = document.querySelector('[data-menu-toggle]');
  const panel = document.querySelector('[data-menu-panel]');
  if (!btn || !panel) return;
  const open = () => {
    // Ouvert au clavier : pas d'animation, état instantané.
    panel.style.transitionDuration = lastInput === 'keyboard' ? '0ms' : '';
    panel.setAttribute('data-open', '');
    btn.setAttribute('aria-expanded', 'true');
    if (lastInput === 'keyboard') panel.querySelector('a')?.focus();
  };
  const close = (focusBtn) => {
    panel.style.transitionDuration = lastInput === 'keyboard' ? '0ms' : '';
    panel.removeAttribute('data-open');
    btn.setAttribute('aria-expanded', 'false');
    if (focusBtn) btn.focus();
  };
  btn.addEventListener('click', () => (panel.hasAttribute('data-open') ? close(false) : open()));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.hasAttribute('data-open')) close(true);
  });
  document.addEventListener('pointerdown', (e) => {
    if (!panel.hasAttribute('data-open')) return;
    if (panel.contains(e.target) || btn.contains(e.target)) return;
    close(false);
  });
  panel.addEventListener('focusout', (e) => {
    if (panel.hasAttribute('data-open') && !panel.contains(e.relatedTarget) && e.relatedTarget !== btn) close(false);
  });
  window.matchMedia('(min-width: 861px)').addEventListener('change', () => close(false));
}

// Révélations au défilement : une seule fois, jamais rejouées.
function reveal() {
  const els = document.querySelectorAll('[data-reveal], [data-clip], [data-draw]');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.setAttribute('data-visible', ''));
    return;
  }
  // Un élément découpé par clip-path n'a aucune surface visible pour l'observateur :
  // on observe son parent et on révèle l'élément.
  const targets = new Map();
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        (targets.get(e.target) || []).forEach((t) => t.setAttribute('data-visible', ''));
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.01 },
  );
  els.forEach((el) => {
    const watch = el.hasAttribute('data-clip') ? el.parentElement : el;
    if (!targets.has(watch)) targets.set(watch, []);
    targets.get(watch).push(el);
    io.observe(watch);
  });
}

// Statut d'ouverture, heure de Bruxelles.
function status() {
  const nodes = document.querySelectorAll('[data-status]');
  const todayRows = document.querySelectorAll('[data-day]');
  const raw = document.getElementById('horaires-data');
  if (!raw) return;
  const semaine = JSON.parse(raw.textContent || '[]'); // index 0 = lundi
  const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
  const parts = new Intl.DateTimeFormat('fr-BE', {
    timeZone: 'Europe/Brussels', weekday: 'long', hour: '2-digit', minute: '2-digit', hour12: false,
  }).formatToParts(new Date());
  const wd = parts.find((p) => p.type === 'weekday')?.value?.toLowerCase();
  const hh = Number(parts.find((p) => p.type === 'hour')?.value) % 24;
  const mm = Number(parts.find((p) => p.type === 'minute')?.value);
  const idx = jours.indexOf(wd);
  if (idx < 0) return;
  const now = hh * 60 + mm;
  const toMin = (s) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };

  todayRows.forEach((r) => {
    if (Number(r.getAttribute('data-day')) === idx) {
      r.setAttribute('data-today', '');
      const tag = r.querySelector('[data-today-tag]');
      if (tag) tag.hidden = false;
    }
  });

  let state = 'closed';
  let text = '';
  const services = semaine[idx] || [];
  const current = services.find(([a, b]) => now >= toMin(a) && now < toMin(b));
  const next = services.find(([a]) => now < toMin(a));
  if (current) {
    state = 'open';
    text = `Ouvert maintenant · jusqu’à ${current[1]}`;
  } else if (next) {
    const diff = toMin(next[0]) - now;
    state = diff <= 60 ? 'soon' : 'closed';
    text = `Fermé · ouvre aujourd’hui à ${next[0]}`;
  } else {
    for (let k = 1; k <= 7; k++) {
      const j = (idx + k) % 7;
      if (semaine[j]?.length) {
        text = `Fermé · ouvre ${k === 1 ? 'demain' : jours[j]} à ${semaine[j][0][0]}`;
        break;
      }
    }
  }
  nodes.forEach((n) => {
    n.setAttribute('data-state', state);
    const t = n.querySelector('[data-status-text]');
    if (t) t.textContent = text;
  });
}

// Onglets de la carte : copie active découpée par clip-path (recette « Tab indicator »).
function tabs() {
  document.querySelectorAll('[data-tabs]').forEach((root) => {
    const list = root.querySelector('[role="tablist"]');
    const tabsEls = [...root.querySelectorAll('[role="tab"]')];
    const copy = root.querySelector('[data-tabs-copy]');
    const panels = tabsEls.map((t) => document.getElementById(t.getAttribute('aria-controls')));
    if (!list || !copy) return;
    root.setAttribute('data-ready', '');

    const clipTo = (tab, animate) => {
      const w = list.offsetWidth;
      const left = tab.offsetLeft;
      const right = w - (left + tab.offsetWidth);
      copy.style.transition = animate && !reduceMotion() ? '' : 'none';
      const r = getComputedStyle(tab).borderTopLeftRadius || '999px';
      copy.style.clipPath = `inset(0 ${right}px 0 ${left}px round ${r})`;
    };

    const select = (i, { focus = false, animate = true } = {}) => {
      tabsEls.forEach((t, k) => {
        const on = k === i;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        if (panels[k]) panels[k].hidden = !on;
      });
      clipTo(tabsEls[i], animate && lastInput !== 'keyboard');
      if (focus) tabsEls[i].focus();
      const id = tabsEls[i].getAttribute('aria-controls');
      if (history.replaceState) history.replaceState(null, '', `#${id}`);
    };

    tabsEls.forEach((t, i) => {
      t.addEventListener('click', () => select(i));
      t.addEventListener('keydown', (e) => {
        let j = null;
        if (e.key === 'ArrowRight') j = (i + 1) % tabsEls.length;
        if (e.key === 'ArrowLeft') j = (i - 1 + tabsEls.length) % tabsEls.length;
        if (e.key === 'Home') j = 0;
        if (e.key === 'End') j = tabsEls.length - 1;
        if (j !== null) { e.preventDefault(); select(j, { focus: true, animate: false }); }
      });
    });

    const fromHash = tabsEls.findIndex((t) => `#${t.getAttribute('aria-controls')}` === location.hash);
    const initial = fromHash >= 0 ? fromHash : 0;
    tabsEls.forEach((t, k) => { t.tabIndex = k === initial ? 0 : -1; t.setAttribute('aria-selected', String(k === initial)); if (panels[k]) panels[k].hidden = k !== initial; });
    clipTo(tabsEls[initial], false);
    new ResizeObserver(() => clipTo(tabsEls.find((t) => t.getAttribute('aria-selected') === 'true'), false)).observe(list);
  });
}

// Copier le numéro : retour d'état par fondu flouté (emil-design-eng, « blur to mask »).
function copy() {
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    let timer;
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.getAttribute('data-copy'));
      } catch {
        return;
      }
      btn.setAttribute('data-done', '');
      const live = btn.querySelector('[data-copy-live]');
      if (live) live.textContent = 'Numéro copié';
      clearTimeout(timer);
      timer = setTimeout(() => { btn.removeAttribute('data-done'); if (live) live.textContent = ''; }, 1800);
    });
  });
}

export function initSite() {
  trackModality();
  header();
  menu();
  status();
  tabs();
  copy();
  reveal();
}
