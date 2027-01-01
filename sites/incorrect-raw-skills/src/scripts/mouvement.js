// INCORЯECT raw-skills : révélations « une fois » (IntersectionObserver) et index collant de la carte.
// Sans JS, rien n'est caché : les états « avant » n'existent que sous html.motion.
const racine = document.documentElement;

function reveler() {
  const cibles = [...document.querySelectorAll(':is(h2, .plaque) .retourne, .photo--jambe[data-revele]')];
  if (!racine.classList.contains('motion') || !('IntersectionObserver' in window)) {
    cibles.forEach((c) => c.classList.add('vu'));
    return;
  }
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (!e.isIntersecting) continue;
      const c = cibleDe.get(e.target) || e.target;
      // La lettre se retourne un instant après l'arrivée du titre : on la voit d'abord à l'endroit.
      if (c.classList.contains('retourne')) setTimeout(() => c.classList.add('vu'), 220);
      else c.classList.add('vu');
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -18% 0px', threshold: 0.2 });
  // Une photo coupée (clip-path) s'observe par son cadre : sa propre coupe fausserait l'intersection.
  const cibleDe = new Map();
  cibles.forEach((c) => {
    const o = c.classList.contains('retourne') ? c : c.closest('figure') || c.parentElement;
    cibleDe.set(o, c);
    io.observe(o);
  });
}

function indexCarte() {
  const liens = [...document.querySelectorAll('.index a[href^="#"]')];
  if (!liens.length || !('IntersectionObserver' in window)) return;
  const parId = new Map(liens.map((a) => [a.getAttribute('href').slice(1), a]));
  const visibles = new Set();
  const marquer = () => {
    const premiere = [...parId.keys()].find((id) => visibles.has(id));
    if (!premiere) return;
    for (const [id, a] of parId) {
      if (id === premiere) {
        a.setAttribute('aria-current', 'true');
        // En mobile, la barre défile : garder l'entrée active visible, sans bouger la page.
        const ol = a.closest('ol');
        if (ol && ol.scrollWidth > ol.clientWidth) ol.scrollTo({ left: a.offsetLeft - 16, behavior: racine.classList.contains('motion') ? 'smooth' : 'auto' });
      } else a.removeAttribute('aria-current');
    }
  };
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) e.isIntersecting ? visibles.add(e.target.id) : visibles.delete(e.target.id);
    marquer();
  }, { rootMargin: '-30% 0px -55% 0px' });
  parId.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}

reveler();
indexCarte();
