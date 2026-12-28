// Mouvement « la plaque et la tôle » (DESIGN.md, R10). Tout le contenu reste visible sans ce script.
const racine = document.documentElement;

// R16 : un seul appel principal par écran. Le « Réserver » de l'en-tête s'efface
// tant qu'un appel principal de la page ([data-cta]) est à l'écran.
const ctaEntete = document.querySelector('.entete__cta');
const principaux = document.querySelectorAll('[data-cta]');
if (ctaEntete && principaux.length && 'IntersectionObserver' in window) {
  const visibles = new Set<Element>();
  const garde = new IntersectionObserver((entrees) => {
    for (const e of entrees) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    racine.classList.toggle('cta-cache', visibles.size > 0);
  }, { rootMargin: '-72px 0px 0px 0px' });
  principaux.forEach((p) => garde.observe(p));
} else {
  racine.classList.remove('cta-cache');
}

const calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!calme && 'IntersectionObserver' in window) {
  const toles = document.querySelectorAll<HTMLElement>('.tole, .pied__tole');

  // Révélation liée à l'objet : à l'entrée d'une tôle, une lumière passe une fois derrière ses trous.
  const veille = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (e.isIntersecting || e.boundingClientRect.top < 0) {
        e.target.classList.add('allumee');
        veille.unobserve(e.target);
      }
    }
  }, { rootMargin: '0px 0px -25% 0px' });
  toles.forEach((t) => veille.observe(t));

  // Interaction signature : la lampe derrière la tôle. Le pointeur allume les trous autour de lui.
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    toles.forEach((t) => {
      if (t.classList.contains('pied__tole')) return;
      let image = 0;
      let x = 0;
      let y = 0;
      t.addEventListener('pointermove', (ev) => {
        const r = t.getBoundingClientRect();
        x = ev.clientX - r.left;
        y = ev.clientY - r.top;
        if (image) return;
        image = requestAnimationFrame(() => {
          image = 0;
          t.style.setProperty('--mx', `${x}px`);
          t.style.setProperty('--my', `${y}px`);
          t.classList.add('lampe');
        });
      });
      t.addEventListener('pointerleave', () => {
        cancelAnimationFrame(image);
        image = 0;
        t.classList.remove('lampe');
      });
    });
  }
}
