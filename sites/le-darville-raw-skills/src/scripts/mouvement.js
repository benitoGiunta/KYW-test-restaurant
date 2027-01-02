// Mouvement du D'Arville (phase 2). Rien d'indispensable ici : sans JS, tout reste lisible et statique.
const calme = matchMedia('(prefers-reduced-motion: reduce)');

// 1. Interaction signature : la vague de la scène d'accueil suit la main.
// Les crêtes du tracé relevé sur le mur de la salle glissent avec le pointeur et se creusent à mesure
// qu'il s'approche de l'eau ; au départ du pointeur, la vague reprend son dessin d'origine puis s'arrête
// (aucune boucle continue : l'animation ne tourne que tant que la vague n'a pas rejoint sa cible).
const scene = document.querySelector('.scene');
const chemin = document.querySelector('.vague--scene path');
const finPointeur = matchMedia('(hover: hover) and (pointer: fine)');
if (scene && chemin && finPointeur.matches) {
  // Points du tracé « salle » (Vague.astro) : [x, y] ; les extrémités x = 0 et x = 1440 restent fixes.
  const depart = [[120, 70], [170, 22], [300, 22], [470, 88], [620, 88], [800, 30], [940, 30], [1130, 92], [1270, 80], [1400, 52]];
  const milieu = 56;
  const dessine = (dx, a) => {
    const p = depart.map(([x, y]) => [Math.round((x + dx * (x / 1440) * (1 - x / 1440) * 4) * 10) / 10, Math.round((milieu + (y - milieu) * a) * 10) / 10]);
    const y0 = Math.round((milieu + (70 - milieu) * a) * 10) / 10;
    const y1 = Math.round((milieu + (52 - milieu) * a) * 10) / 10;
    return `M0 ${y0} C${p[0]} ${p[1]} ${p[2]} S${p[3]} ${p[4]} S${p[5]} ${p[6]} S${p[7]} ${p[8]} S${p[9]} 1440 ${y1} V140 H0Z`.replace(/,/g, ' ');
  };
  let dx = 0, a = 1, cibleDx = 0, cibleA = 1, tour = 0;
  const pas = () => {
    dx += (cibleDx - dx) * 0.12;
    a += (cibleA - a) * 0.12;
    const fini = Math.abs(cibleDx - dx) < 0.3 && Math.abs(cibleA - a) < 0.002;
    if (fini) { dx = cibleDx; a = cibleA; }
    chemin.setAttribute('d', dessine(dx, a));
    tour = fini ? 0 : requestAnimationFrame(pas);
  };
  const lance = () => { if (!tour) tour = requestAnimationFrame(pas); };
  scene.addEventListener('pointermove', (e) => {
    if (calme.matches || e.pointerType !== 'mouse') return;
    const r = scene.getBoundingClientRect();
    cibleDx = ((e.clientX - r.left) / r.width - 0.5) * 220;
    cibleA = 0.8 + 0.55 * Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    lance();
  });
  scene.addEventListener('pointerleave', () => { cibleDx = 0; cibleA = 1; lance(); });
}

// 2. Carte : la navigation des rubriques suit la lecture (aria-current sur la rubrique lue).
const nav = document.querySelector('.carte-nav');
if (nav && 'IntersectionObserver' in window) {
  const liens = [...nav.querySelectorAll('a[href^="#"]')];
  const parId = new Map(liens.map((l) => [l.getAttribute('href').slice(1), l]));
  const visibles = new Set();
  const marque = () => {
    const id = [...parId.keys()].find((k) => visibles.has(k));
    liens.forEach((l) => l.removeAttribute('aria-current'));
    const actif = id && parId.get(id);
    if (!actif) { nav.querySelector('ul')?.scrollTo({ left: 0 }); return; }
    actif.setAttribute('aria-current', 'location');
    const ul = actif.closest('ul');
    const gauche = actif.offsetLeft - ul.clientWidth / 2 + actif.offsetWidth / 2;
    ul.scrollTo({ left: gauche, behavior: calme.matches ? 'auto' : 'smooth' });
  };
  const obs = new IntersectionObserver((entrees) => {
    entrees.forEach((e) => (e.isIntersecting ? visibles.add(e.target.id) : visibles.delete(e.target.id)));
    marque();
  }, { rootMargin: '-30% 0px -60% 0px' });
  parId.forEach((_, id) => { const s = document.getElementById(id); if (s) obs.observe(s); });
}
