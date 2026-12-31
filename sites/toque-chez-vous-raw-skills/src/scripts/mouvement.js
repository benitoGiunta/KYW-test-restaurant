// Mouvement (R10) : le liseré se coud au défilement, les pressions s'enclenchent à la lecture des menus.
// Sans JS ou en reduced motion, html n'a pas la classe .motion : tout est déjà cousu et visible.
const html = document.documentElement;
const anime = html.classList.contains('motion') && 'IntersectionObserver' in window;

// 1. Révélation au défilement : chaque [data-coud] reçoit .cousu une seule fois.
const coutures = document.querySelectorAll('[data-coud]');
if (anime) {
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('cousu');
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -12% 0px' });
  coutures.forEach((el) => io.observe(el));
} else {
  coutures.forEach((el) => el.classList.add('cousu'));
}

// 2. Interaction signature : l'index des menus suit la lecture ; la pression de la famille lue s'enclenche.
const liens = [...document.querySelectorAll('.index-menus a[href^="#"]')];
if (liens.length && 'IntersectionObserver' in window) {
  const parId = new Map(liens.map((a) => [decodeURIComponent(a.hash.slice(1)), a]));
  const marque = (id) => {
    for (const [cle, a] of parId) {
      if (cle === id) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
  };
  const suivi = new IntersectionObserver((entrees) => {
    for (const e of entrees) if (e.isIntersecting) marque(e.target.id);
  }, { rootMargin: '-35% 0px -60% 0px' });
  for (const id of parId.keys()) {
    const s = document.getElementById(id);
    if (s) suivi.observe(s);
  }
  // Clic : la pression s'enclenche tout de suite, sans attendre le défilement.
  liens.forEach((a) => a.addEventListener('click', () => marque(decodeURIComponent(a.hash.slice(1)))));
}

// 3. Carte : au téléphone toutes les fiches se replient, au bureau seule la première de chaque famille reste ouverte (ouvertes sans JS).
const mobile = matchMedia('(max-width: 760px)').matches;
document.querySelectorAll('.famille .grille').forEach((g) => {
  g.querySelectorAll('details.fiche').forEach((d, i) => { d.open = !mobile && i === 0; });
});
