// Bayti · mouvement (R10) : révélation du calepinage et lumière sur l'émail.
// Rien ne tourne sans html.motion (posé en tête seulement si prefers-reduced-motion: no-preference).
const html = document.documentElement;
const motion = html.classList.contains('motion');

// Révélation au défilement : chaque carreau se pose dans le joint, par vagues de la ligne visible.
if (motion && 'IntersectionObserver' in window) {
  const grilles = [...document.querySelectorAll('main .calepinage')];
  const io = new IntersectionObserver((entrees) => {
    let n = 0;
    for (const e of entrees) {
      if (!e.isIntersecting) continue;
      e.target.style.setProperty('--d', `${Math.min(n++, 7) * 60}ms`);
      e.target.classList.add('est-pose');
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.15 });
  for (const g of grilles) {
    // Une grille déjà à l'écran à l'ouverture reste posée : jamais de joint vide au premier écran.
    if (g.getBoundingClientRect().top < innerHeight) continue;
    g.dataset.pose = '';
    for (const c of g.children) io.observe(c);
  }
  const toutPoser = () => grilles.forEach((g) => [...g.children].forEach((c) => c.classList.add('est-pose')));
  addEventListener('beforeprint', toutPoser);
}

// Signature : sous le pointeur, le carreau s'incline à peine et son reflet d'émail suit la main.
if (motion && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let actif = null;
  const lacher = () => {
    if (!actif) return;
    actif.classList.remove('est-lumiere');
    actif.style.removeProperty('--rx');
    actif.style.removeProperty('--ry');
    actif = null;
  };
  document.addEventListener('pointermove', (e) => {
    const c = e.target instanceof Element ? e.target.closest('.calepinage > .carreau') : null;
    if (c !== actif) lacher();
    if (!c) return;
    actif = c;
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    c.style.setProperty('--lx', `${(x * 100).toFixed(1)}%`);
    c.style.setProperty('--ly', `${(y * 100).toFixed(1)}%`);
    c.style.setProperty('--ry', `${((x - 0.5) * 5).toFixed(2)}deg`);
    c.style.setProperty('--rx', `${((0.5 - y) * 5).toFixed(2)}deg`);
    c.classList.add('est-lumiere');
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', lacher);
}
