// Mouvement (R10) : révélation au défilement liée à l'arche et fenêtre au pointeur.
// Ne fait rien sans html.motion (reduced motion ou script inline absent) : tout reste visible.
const html = document.documentElement;
if (html.classList.contains('motion') && 'IntersectionObserver' in window) {
  const cibles = document.querySelectorAll('.arche:not(.scene__arche, .tete__arche), .pointe, .plaque, .numeros__liste li, .jour');
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) if (e.isIntersecting) { e.target.classList.add('vu'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -10% 0px' });
  html.classList.add('io');
  cibles.forEach((c) => io.observe(c));

  // « Passer sous l'arche » : la photo glisse dans sa fenêtre, le liseré part à l'opposé (souris seulement).
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll<HTMLElement>('.arche').forEach((a) => {
      let raf = 0;
      a.addEventListener('pointerenter', () => a.classList.add('fenetre'));
      a.addEventListener('pointermove', (ev) => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          const r = a.getBoundingClientRect();
          a.style.setProperty('--px', (((ev.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
          a.style.setProperty('--py', (((ev.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
        });
      });
      a.addEventListener('pointerleave', () => { cancelAnimationFrame(raf); a.classList.remove('fenetre'); a.style.removeProperty('--px'); a.style.removeProperty('--py'); });
    });
  }
}
