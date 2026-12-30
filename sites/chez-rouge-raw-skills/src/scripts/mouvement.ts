// Mouvement Chez Rouge (phase 2) : rien ne tourne sans html.motion (posée en tête, hors reduced-motion).
const html = document.documentElement;

function poser() {
  if (!html.classList.contains('motion') || !('IntersectionObserver' in window)) return;
  const cibles = document.querySelectorAll<HTMLElement>(
    'main :is(.feuille, .assiette, .coupure, .plan, .rubrique, .bar__photo, .boire__photo, .salle__photo, .equipe__photo, .kaas__photo, .fin__trait)'
  );
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      // posée à l'entrée, ou si l'on a déjà sauté au-delà (ancre #presse)
      if (e.isIntersecting || e.boundingClientRect.top < 0) {
        e.target.classList.add('posee');
        io.unobserve(e.target);
      }
    }
  }, { rootMargin: '0px 0px -10% 0px' });
  for (const el of cibles) {
    if (el.getBoundingClientRect().top < innerHeight * 0.9) continue; // déjà à l'écran : l'entrée s'en charge
    el.dataset.pose = '';
    io.observe(el);
  }
}

function prendreLaFeuille() {
  if (!html.classList.contains('motion') || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  for (const f of document.querySelectorAll<HTMLElement>('.feuille--moment, .feuille--horaires, .coupure')) {
    let raf = 0;
    f.addEventListener('pointermove', (ev) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = f.getBoundingClientRect();
        const x = (ev.clientX - r.left) / r.width - 0.5;
        const y = (ev.clientY - r.top) / r.height - 0.5;
        f.style.setProperty('--ry', `${(x * 5).toFixed(2)}deg`);
        f.style.setProperty('--rx', `${(-y * 4).toFixed(2)}deg`);
      });
    });
    f.addEventListener('pointerleave', () => {
      cancelAnimationFrame(raf);
      f.style.removeProperty('--rx');
      f.style.removeProperty('--ry');
    });
  }
}

poser();
prendreLaFeuille();
