// Mouvement (R10) : révélation des lés au défilement et signature « le raccord ».
// Sans JS ou en prefers-reduced-motion: reduce, rien n'est caché ni animé.
const html = document.documentElement;
const calme = matchMedia('(prefers-reduced-motion: reduce)');

if (!calme.matches && 'IntersectionObserver' in window) {
  html.classList.add('motion');

  // Révélation une seule fois (pas de rejeu à l'envers). On observe le parent : Chromium tient compte
  // du clip-path de la cible, un lé encore « roulé » (inset 100 %) n'intersecterait jamais.
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (!e.isIntersecting) continue;
      for (const el of e.target.querySelectorAll(':scope > .revele')) el.classList.add('est-pose');
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
  const parents = new Set();
  for (const el of document.querySelectorAll('.le:not(.mur__le), .etiquette, .frise__le')) {
    el.classList.add('revele');
    parents.add(el.parentElement);
  }
  for (const p of parents) io.observe(p);

  // Le raccord : une seule variable (--defile) posée au plus une fois par image.
  let prevu = false;
  const pose = () => { prevu = false; html.style.setProperty('--defile', String(Math.round(scrollY))); };
  addEventListener('scroll', () => { if (!prevu) { prevu = true; requestAnimationFrame(pose); } }, { passive: true });
  pose();

  // Sur la scène d'accueil, le pointeur tire le lé de gauche (pointeur fin seulement).
  const mur = document.querySelector('.mur');
  if (mur && matchMedia('(pointer: fine)').matches) {
    mur.addEventListener('pointermove', (e) => {
      const r = mur.getBoundingClientRect();
      mur.style.setProperty('--tire', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    mur.addEventListener('pointerleave', () => mur.style.setProperty('--tire', '0'));
  }

  // Si l'utilisateur active la réduction en cours de visite : tout redevient statique.
  calme.addEventListener?.('change', (e) => { if (e.matches) html.classList.remove('motion'); });
}
