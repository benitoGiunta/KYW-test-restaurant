// R10 : révélations au défilement (Faîtière, Fenêtre, Tube) et index de carte qui suit la lecture.
// Sans JS ou en reduced motion, tout est déjà peint : ce script n'ajoute que des états.
const racine = document.documentElement;

if (racine.classList.contains('motion') && 'IntersectionObserver' in window) {
  const vus = document.querySelectorAll<HTMLElement>('.faitiere, .fenetre, .tube');
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) if (e.isIntersecting) { e.target.classList.add('est-vue'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.2 });
  vus.forEach((el) => io.observe(el));
} else {
  document.querySelectorAll('.faitiere, .fenetre, .tube').forEach((el) => el.classList.add('est-vue'));
}

// Index collant de la carte : la famille en cours de lecture reste allumée (utile aussi sans mouvement).
const liens = new Map<string, HTMLAnchorElement>();
document.querySelectorAll<HTMLAnchorElement>('.index a[href^="#"]').forEach((a) => liens.set(a.hash.slice(1), a));
if (liens.size && 'IntersectionObserver' in window) {
  const actives = new Set<string>();
  const spy = new IntersectionObserver((entrees) => {
    for (const e of entrees) e.isIntersecting ? actives.add(e.target.id) : actives.delete(e.target.id);
    const premier = [...liens.keys()].find((id) => actives.has(id));
    liens.forEach((a, id) => a.classList.toggle('est-courant', id === premier));
    if (premier && matchMedia('(max-width: 899px)').matches) {
      const a = liens.get(premier)!; const ul = a.closest('ul')!;
      ul.scrollTo({ left: a.offsetLeft - 16, behavior: racine.classList.contains('motion') ? 'smooth' : 'auto' });
    }
  }, { rootMargin: '-30% 0px -60% 0px' });
  liens.forEach((_, id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
}

// En-tête mobile : « Réserver » n'est masqué que tant que l'appel du premier écran est visible.
const appel = document.querySelector('.scene__texte .bouton, .plan__tel');
if (appel && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => document.body.classList.toggle('cta-a-lecran', e.isIntersecting), { rootMargin: '-90px 0px 0px 0px' }).observe(appel);
}
