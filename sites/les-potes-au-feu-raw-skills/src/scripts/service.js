// Mouvement (R10) : révélation « servie » au défilement + interaction « tourner l'assiette ».
// Ne fait rien sans la classe .motion (posée dans <head> seulement si prefers-reduced-motion: no-preference).
const html = document.documentElement;

if (html.classList.contains('motion')) {
  const sel = [
    '.rangee__item', '.signatures__liste li', '.temps', '.frise__dates li', '.formule',
    'main .trait:not(.scene__trait)', 'main .marli', '.valeurs__pate', '.fin__assiette',
    '.equipe img', '.passe__photo', '.horaires tbody tr', '.recit__texte p',
  ].join(',');
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (!e.isIntersecting) continue;
      const el = e.target;
      io.unobserve(el);
      el.classList.add('servi');
      // Une fois servi, on rend la main aux survols (sans délai de révélation).
      setTimeout(() => el.classList.remove('a-servir', 'servi'), 1600);
    }
  }, { rootMargin: '0px 0px -10% 0px' });
  for (const el of document.querySelectorAll(sel)) {
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight * 0.9 && r.bottom > 0) continue; // déjà à l'écran : jamais caché
    const freres = [...el.parentElement.children].filter((c) => c.matches(sel));
    el.style.setProperty('--rang', String(Math.max(0, freres.indexOf(el))));
    el.classList.add('a-servir');
    io.observe(el);
  }

  // Tourner l'assiette de tête avec le pointeur (souris seulement), lissé par rAF.
  const scene = document.querySelector('.scene');
  const plat = scene && scene.querySelector('.scene__assiette .assiette');
  if (plat && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let cible = 0, actuel = 0, raf = 0;
    const pas = () => {
      actuel += (cible - actuel) * 0.08;
      plat.style.setProperty('--tour', `${actuel.toFixed(2)}deg`);
      raf = Math.abs(cible - actuel) > 0.02 ? requestAnimationFrame(pas) : 0;
    };
    const lancer = () => { if (!raf) raf = requestAnimationFrame(pas); };
    scene.addEventListener('pointermove', (e) => {
      const r = scene.getBoundingClientRect();
      cible = ((e.clientX - r.left) / r.width - 0.5) * 18;
      lancer();
    });
    scene.addEventListener('pointerleave', () => { cible = 0; lancer(); });
  }
}

// États d'en-tête (avec ou sans préférence de mouvement) :
// - un seul bouton plein par écran (R16) : quand un bouton « Réserver » de la page est visible,
//   celui de l'en-tête passe en contour ; il redevient plein dès qu'aucun autre n'est à l'écran ;
// - ombre portée de l'en-tête collant dès que la page défile.
const ctas = document.querySelectorAll('main .btn-reserver, .pied__cta');
if (ctas.length) {
  const visibles = new Set();
  const obs = new IntersectionObserver((entrees) => {
    for (const e of entrees) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    html.classList.toggle('cta-visible', visibles.size > 0);
  }, { rootMargin: '-80px 0px 0px 0px' });
  ctas.forEach((c) => obs.observe(c));
}
const entete = document.querySelector('.entete');
if (entete) {
  // hystérésis : l'en-tête compacté (mobile) ne doit pas osciller autour du seuil
  const maj = () => entete.classList.toggle('entete--defile', scrollY > (entete.classList.contains('entete--defile') ? 8 : 80));
  addEventListener('scroll', maj, { passive: true });
  maj();
}
