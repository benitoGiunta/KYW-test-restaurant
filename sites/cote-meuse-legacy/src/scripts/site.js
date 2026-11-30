/* Côté Meuse legacy · phase 2 : bandeau qui se rétracte, un reveal (le filet doré), formulaires qui ne postent nulle part. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Bandeau : la ligne de situation s'efface après 24 px de défilement, un filet doré apparaît dessous.
  const nav = document.querySelector('[data-nav]');
  if (nav) {
    let ticking = false;
    const sync = () => { nav.classList.toggle('is-scrolled', window.scrollY > 24); ticking = false; };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(sync); } }, { passive: true });
    sync();
    // Le menu mobile se ferme quand on le quitte au clavier ou qu'on repasse au bureau.
    const menu = document.getElementById('menu');
    if (menu && menu.hidePopover) {
      matchMedia('(min-width: 70.01rem)').addEventListener('change', (e) => { if (e.matches && menu.matches(':popover-open')) menu.hidePopover(); });
    }
  }

  // 2. Reveal unique : le filet doré sous chaque question se trace une fois. Le texte n'est jamais caché.
  const targets = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window) || reduce) targets.forEach((t) => t.classList.add('is-in'));
  else {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
    targets.forEach((t) => io.observe(t));
  }

  // 3. Formulaires : validation au blur puis à l'input, aucun faux envoi (data-endpoint vide).
  const message = (f) => {
    const v = f.validity;
    if (v.valueMissing) return f.dataset.missing || 'Ce champ est à remplir.';
    if (v.typeMismatch || v.patternMismatch) return f.dataset.format || 'Vérifiez ce que vous avez écrit.';
    return '';
  };
  document.querySelectorAll('form[data-endpoint]').forEach((form) => {
    const fields = [...form.querySelectorAll('input, select, textarea')];
    const unsent = form.querySelector('[data-unsent]');
    const check = (f) => {
      const help = document.getElementById(f.getAttribute('aria-describedby'));
      const msg = message(f);
      if (msg) { f.setAttribute('aria-invalid', 'true'); if (help) help.textContent = msg; }
      else { f.removeAttribute('aria-invalid'); if (help) help.textContent = help.dataset.help || ''; }
      return !msg;
    };
    fields.forEach((f) => {
      f.addEventListener('blur', () => { f.dataset.touched = '1'; check(f); });
      const live = () => { if (f.dataset.touched) check(f); if (unsent) unsent.hidden = true; };
      f.addEventListener('input', live); f.addEventListener('change', live);
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let first = null;
      fields.forEach((f) => { f.dataset.touched = '1'; if (!check(f) && !first) first = f; });
      if (first) { if (unsent) unsent.hidden = true; first.focus(); return; }
      if (!form.dataset.endpoint) { if (unsent) unsent.hidden = false; return; }
    });
  });
})();
