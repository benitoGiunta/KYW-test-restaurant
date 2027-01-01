// Mouvement signé (R10) et comportements d'interface. Tout le contenu reste visible sans ce script.
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. Révélations au défilement liées à l'objet (bols qui se posent, quarts qui se remplissent, boulettes qui tombent).
if (!calme && 'IntersectionObserver' in window) {
  const cibles = document.querySelectorAll<HTMLElement>(
    '.quatre__bol, .rangee, .bol:not(.scene__bol):not(.carte-tete__bol):not(.maison-tete__bol)'
  );
  const obs = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (!e.isIntersecting) continue;
      const el = e.target as HTMLElement;
      el.classList.add('vu');
      obs.unobserve(el);
      // Une fois rempli, le bol des quatre étapes répond sans délai à l'interaction signature.
      if (el.classList.contains('quatre__bol')) setTimeout(() => el.classList.add('fini'), 1200);
    }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.2 });
  cibles.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight * 0.88) return; // déjà à l'écran au chargement : rien à révéler
    el.setAttribute('data-rev', '');
    obs.observe(el);
  });
}

// 2. Interaction signature : composer son bol. Survoler ou toucher une étape allume son quart de bol.
const corps = document.querySelector<HTMLElement>('.quatre__corps');
if (corps) {
  const choisir = (n?: string) => { if (n) corps.dataset.actif = n; else delete corps.dataset.actif; };
  corps.querySelectorAll<HTMLElement>('.quatre__choix').forEach((li) => {
    const n = li.className.match(/quatre__choix--(\d)/)?.[1];
    li.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') choisir(n); });
    li.addEventListener('click', () => choisir(corps.dataset.actif === n ? undefined : n));
  });
  corps.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') choisir(); });
}

// 3. Accueil : le bouton de l'en-tête s'efface tant que l'appel principal du héros est à l'écran (un seul CTA par écran).
const ctaHeros = document.querySelector('.scene__actions .bouton--plein, .appel__actions .bouton');
if (ctaHeros && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => document.body.classList.toggle('cta-cache', e.isIntersecting)).observe(ctaHeros);
}

// 4. Indice de défilement des barres d'onglets (nav mobile, rubriques de la carte).
document.querySelectorAll<HTMLElement>('.entete__nav, .rubriques ul').forEach((barre) => {
  const maj = () => {
    barre.classList.toggle('deborde', barre.scrollWidth > barre.clientWidth + 2);
    barre.classList.toggle('au-bout', barre.scrollLeft + barre.clientWidth >= barre.scrollWidth - 4);
  };
  maj();
  barre.addEventListener('scroll', maj, { passive: true });
  new ResizeObserver(maj).observe(barre);
});
