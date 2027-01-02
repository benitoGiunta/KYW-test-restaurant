// Mouvement signé (R10) · phase 2. Tout le contenu reste visible sans ce script :
// les états « avant » ne sont posés en CSS que sous html.motion (ajoutée dans <head>
// seulement hors prefers-reduced-motion).
const html = document.documentElement;
const motion = html.classList.contains('motion');

// 1. Révélation au défilement liée à l'objet : le liseré de l'assiette se trace une fois.
const cibles = document.querySelectorAll('.marli, .lisere, .rdv__rail');
if (motion && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) if (e.isIntersecting) { e.target.classList.add('vu'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -10% 0px' });
  cibles.forEach((c) => io.observe(c));
} else {
  cibles.forEach((c) => c.classList.add('vu'));
}

// 2. Signature de l'accueil : la table ronde tourne sous le pointeur, comme un plateau partagé.
const assiette = document.querySelector('.scene__assiette');
if (motion && assiette && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  assiette.addEventListener('pointermove', (e) => {
    const r = assiette.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    assiette.style.setProperty('--tour', `${(x * 30).toFixed(2)}deg`);
  });
  assiette.addEventListener('pointerleave', () => assiette.style.setProperty('--tour', '0deg'));
}

// 3. Carte : l'arc marque le moment lu,
// et l'index collant marque la rubrique en cours de lecture (R11).
const journee = document.querySelector('.journee');
if (journee) {
  const arrets = [...journee.querySelectorAll('.journee__arret')];
  const liens = [...document.querySelectorAll('.index a')];
  const rail = document.querySelector('.index ul');
  const marquer = (i) => arrets.forEach((a, j) => a.classList.toggle('courant', j === i));
  const sections = arrets.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));
  // Rubriques côte à côte : la première de la rangée l’emporte, sauf si une voisine a été cliquée.
  let choisi = -1;
  let courant = -1;
  const afficher = (i) => {
    if (i === courant) return;
    courant = i;
    marquer(i);
    liens.forEach((l, j) => (j === i ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current')));
    if (!rail) return;
    if (liens[i]) rail.scrollTo({ left: liens[i].offsetLeft - 24, behavior: motion ? 'smooth' : 'auto' });
    else rail.scrollLeft = 0;
  };
  const suivre = () => {
    const hauts = sections.map((s) => (s ? s.getBoundingClientRect().top : Infinity));
    const ligne = innerHeight * 0.4;
    let i = -1;
    hauts.forEach((h, j) => { if (h <= ligne && (i < 0 || h > hauts[i] + 2)) i = j; });
    // Au-dessus de la première rubrique : plus de rubrique courante.
    if (i >= 0 && choisi >= 0 && Math.abs(hauts[choisi] - hauts[i]) <= 2) i = choisi;
    afficher(i);
  };
  [...liens, ...arrets].forEach((l) => l.addEventListener('click', () => {
    choisi = sections.findIndex((s) => s && `#${s.id}` === l.getAttribute('href'));
    afficher(choisi);
  }));
  // Dès que le visiteur reprend le défilement, la règle de la première de rangée revient.
  ['wheel', 'touchmove'].forEach((t) => addEventListener(t, () => { choisi = -1; }, { passive: true }));
  choisi = sections.findIndex((s) => s && `#${s.id}` === location.hash);
  addEventListener('scroll', suivre, { passive: true });
  addEventListener('resize', suivre, { passive: true });
  suivre();
}

// En-tête compact sur la carte (mobile) : l'index collant garde la place.
if (journee) {
  const compacter = () => {
    if (scrollY > 160) html.classList.add('compact');
    else if (scrollY < 80) html.classList.remove('compact');
  };
  addEventListener('scroll', compacter, { passive: true });
  compacter();
}

// 4. Transition de page : un titre hors écran ne traverse pas la page (pas de survol illisible).
addEventListener('pageswap', (e) => {
  if (!e.viewTransition) return;
  const h = document.querySelector('h1');
  if (!h) return;
  const r = h.getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight) h.style.viewTransitionName = 'none';
});
