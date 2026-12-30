// R10 · mouvement « pierres numérotées ». Sans JS ou en reduced motion, rien ne bouge et tout reste visible.
const h = document.documentElement;
const motion = h.classList.contains('motion');

// 1. Révélation au défilement : chaque assise de pierres se pose une à une, de gauche à droite,
//    avec un léger dévers qui se redresse (la pierre trouve son lit de mortier).
const GROUPES = '.mur__appareil, .appareil, .pose__assises, .chantier__appareil, .pied__appareil';
if (motion && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entrees) => {
      for (const e of entrees) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('pose-faite');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.05 },
  );
  document.querySelectorAll<HTMLElement>(GROUPES).forEach((g) => {
    Array.from(g.children).forEach((c, i) => {
      const el = c as HTMLElement;
      el.style.setProperty('--i', String(Math.min(i, 9)));
      el.style.setProperty('--r', `${i % 2 ? 0.9 : -0.7}deg`);
    });
    g.classList.add('a-poser');
    io.observe(g);
  });
}

// 2. Interaction signature : démonter le mur. Les pierres s'écartent, prennent du jeu et montrent
//    leur marque de pose, comme avant le transport de la ferme ; « Reposer » les remet en place.
const bouton = document.querySelector<HTMLButtonElement>('.demonter');
const mur = document.getElementById('mur-appareil');
if (bouton && mur) {
  const pierres = Array.from(mur.children) as HTMLElement[];
  pierres.forEach((p, i) => {
    p.dataset.n = `N° ${String(i + 1).padStart(2, '0')}`;
    // Jeu propre à chaque pierre : petit, déterministe, jamais plus de 1,6° ni 10 px.
    p.style.setProperty('--dx', `${((i * 37) % 7) - 3}px`);
    p.style.setProperty('--dy', `${((i * 53) % 9) - 4}px`);
    p.style.setProperty('--rot', `${(((i * 29) % 7) - 3) * 0.5}deg`);
  });
  bouton.hidden = false;
  bouton.addEventListener('click', () => {
    const demonte = bouton.getAttribute('aria-pressed') !== 'true';
    bouton.setAttribute('aria-pressed', String(demonte));
    bouton.textContent = demonte ? 'Reposer les pierres' : 'Démonter le mur';
    mur.classList.toggle('mur--demonte', demonte);
  });
}
