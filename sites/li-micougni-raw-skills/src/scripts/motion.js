// Li Micougni · raw-skills · phase 2 : révélations au défilement, index de carte qui suit la lecture,
// élément partagé de la transition de page. Sans JS : tout reste visible (les états « non gravés » sont sous html.motion).
const html = document.documentElement;
const motion = html.classList.contains('motion') && 'IntersectionObserver' in window;

// 1. Index de carte : marqueur « trois traits » sur la rubrique lue (aussi en reduced motion : ce n'est pas un mouvement).
const index = document.querySelector('.index__liste');
if (index && 'IntersectionObserver' in window) {
  const liens = new Map([...index.querySelectorAll('a[href^="#"]')].map((a) => [a.getAttribute('href').slice(1), a]));
  let courant = null;
  const marquer = (id) => {
    const a = liens.get(id);
    if (!a || a === courant) return;
    courant?.classList.remove('est-lue');
    courant?.removeAttribute('aria-current');
    a.classList.add('est-lue');
    a.setAttribute('aria-current', 'true');
    courant = a;
    // Garde l'onglet lu visible dans la barre défilante (mobile), sans faire défiler la page.
    const g = a.offsetLeft - (index.clientWidth - a.offsetWidth) / 2;
    index.scrollTo({ left: Math.max(0, g), behavior: motion ? 'smooth' : 'auto' });
  };
  const espion = new IntersectionObserver((entrees) => {
    for (const e of entrees) if (e.isIntersecting) marquer(e.target.id);
  }, { rootMargin: '-35% 0px -60% 0px' });
  for (const id of liens.keys()) { const s = document.getElementById(id); if (s) espion.observe(s); }
  // Revenu au-dessus de la première rubrique : plus rien n'est lu, la barre repart du début.
  const premiere = document.getElementById(liens.keys().next().value);
  if (premiere) addEventListener('scroll', () => {
    if (!courant || premiere.getBoundingClientRect().top <= innerHeight * 0.4) return;
    courant.classList.remove('est-lue');
    courant.removeAttribute('aria-current');
    courant = null;
    index.scrollTo({ left: 0 });
  }, { passive: true });
}

if (motion) {
  // 2. Révélations : seulement pour ce qui est sous le pli au chargement (aucun clignotement au premier écran).
  const pli = innerHeight;
  const blocs = document.querySelectorAll(
    '.gravee, .vedette__plat, .valeur, .braises__texte, .braises__photo, .assiettes__bande li, .appel__ardoise, .nom__cadre, .salle__grille > *, .cour__grille > *, .reserver__grille > *, .suivre__ligne, .menus__ardoise'
  );
  const vu = new IntersectionObserver((entrees, obs) => {
    for (const e of entrees) if (e.isIntersecting) { e.target.classList.add('vu'); obs.unobserve(e.target); }
  }, { rootMargin: '0px 0px -12% 0px' });
  blocs.forEach((el) => {
    if (el.getBoundingClientRect().top < pli) return;
    const freres = el.parentElement ? [...el.parentElement.children].filter((c) => c.matches(el.tagName)) : [];
    el.style.setProperty('--i', String(Math.min(freres.indexOf(el), 4)));
    el.classList.add('revele');
    vu.observe(el);
  });
  // L'objet : les arcs se tracent, les trois traits des en-têtes s'incisent, les conduites de la carte se gravent.
  document.querySelectorAll('.rubrique').forEach((r) => r.querySelectorAll('.ligne').forEach((l, n) => l.style.setProperty('--n', String(Math.min(n, 12)))));
  document.querySelectorAll('.arc, .tete, .pied, .rubrique').forEach((el) => vu.observe(el));
}

// 3. Transition de page : le titre ne vole que s'il est visible au départ (sinon il arriverait du haut de l'écran).
addEventListener('pageswap', (e) => {
  if (!e.viewTransition) return;
  const h = document.querySelector('h1');
  if (h && h.getBoundingClientRect().bottom < 0) h.style.viewTransitionName = 'none';
});
addEventListener('pageshow', () => { const h = document.querySelector('h1'); if (h) h.style.viewTransitionName = ''; });

// 4. Une action principale par écran : l'en-tête s'efface au trait quand un bouton plein de la page est visible.
if ('IntersectionObserver' in window) {
  const visibles = new Set();
  const cta = new IntersectionObserver((entrees) => {
    for (const e of entrees) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    html.classList.toggle('cta-visible', visibles.size > 0);
  });
  document.querySelectorAll('main .lien--plein').forEach((b) => cta.observe(b));
}
