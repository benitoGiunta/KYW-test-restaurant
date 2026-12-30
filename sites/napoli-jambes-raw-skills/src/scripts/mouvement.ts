// Mouvement et interactions (R10). Sans JS ou sous prefers-reduced-motion, tout reste visible et statique :
// la classe html.motion n'est posée (script en tête) que si le mouvement est permis.
const html = document.documentElement;

// 1. Révélation au défilement, une seule fois : les ailes de prix s'écartent du nœud, les plis se déplient,
//    les barres horaires se tendent. Décalage non uniforme, plafonné aux six premiers éléments d'un même lot.
if (html.classList.contains('motion')) {
  const pas = [0, 70, 120, 160, 190, 210];
  const io = new IntersectionObserver((entrees) => {
    let n = 0;
    for (const e of entrees) {
      if (!e.isIntersecting) continue;
      const el = e.target as HTMLElement;
      el.style.setProperty('--retard', `${pas[Math.min(n++, pas.length - 1)]}ms`);
      el.classList.add('est-vu');
      io.unobserve(el);
      // Le retard ne sert qu'à l'entrée : il ne doit pas freiner la bascule 30 / 50 cm.
      setTimeout(() => el.style.removeProperty('--retard'), 1000);
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.ailes__ligne, .pli, .horaires__table').forEach((el) => io.observe(el));
  document.querySelectorAll<HTMLElement>('.horaires__table tbody tr').forEach((tr, i) => {
    tr.querySelectorAll<HTMLElement>('.barre').forEach((b) => b.style.setProperty('--retard', `${[0, 60, 110, 150, 180, 200, 215][i] ?? 215}ms`));
  });
}

// 2. Accueil : le CTA d'en-tête devient plein quand le CTA du héros quitte l'écran (une action principale par écran).
const actions = document.querySelector('.scene__actions');
if (actions) {
  new IntersectionObserver(([e]) => html.classList.toggle('scene-passee', !e.isIntersecting), { rootMargin: '-80px 0px 0px 0px' }).observe(actions);
}

// 3. Interaction signature (carte) : la bascule 30 / 50 cm met en avant une aile de prix ; le nœud penche du côté choisi.
const carte = document.querySelector<HTMLElement>('.carte');
const bascule = document.querySelector<HTMLElement>('[data-bascule]');
if (carte && bascule) {
  bascule.hidden = false;
  const boutons = bascule.querySelectorAll<HTMLButtonElement>('button[data-taille]');
  boutons.forEach((bouton) => bouton.addEventListener('click', () => {
    const choix = carte.dataset.taille === bouton.dataset.taille ? '' : bouton.dataset.taille!;
    if (choix) carte.dataset.taille = choix; else delete carte.dataset.taille;
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.taille === choix)));
  }));
}

// 4. Carte : une famille repliée s'ouvre quand on la vise (index, lien « Les autres spéciales » de l'accueil).
const ouvrir = (id: string) => { const d = document.getElementById(id); if (d instanceof HTMLDetailsElement) d.open = true; };
if (carte) {
  if (location.hash) ouvrir(decodeURIComponent(location.hash.slice(1)));
  addEventListener('hashchange', () => ouvrir(decodeURIComponent(location.hash.slice(1))));
  document.querySelectorAll<HTMLAnchorElement>('.index a[href^="#"]').forEach((a) => a.addEventListener('click', () => ouvrir(a.hash.slice(1))));
}
