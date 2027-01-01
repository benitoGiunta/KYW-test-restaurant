// Mouvement signé (R10) et action principale (R16). Amélioration progressive : sans ce script, tout reste visible.
const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
const racine = document.documentElement;
const aIO = 'IntersectionObserver' in window;

// R16 : quand le bouton plein de la page est à l'écran, celui de l'en-tête passe en contour.
const appels = [...document.querySelectorAll('main .bouton:not(.bouton--contour)')];
if (appels.length && aIO) {
  const vus = new Set();
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) e.isIntersecting ? vus.add(e.target) : vus.delete(e.target);
    document.body.classList.toggle('cta-visible', vus.size > 0);
  });
  appels.forEach((a) => io.observe(a));
}

// Révélation au défilement : les casiers s'éclairent, les planches se posent. Rien n'est caché dans le premier écran.
if (!reduit && aIO) {
  const cibles = [...document.querySelectorAll('main .casier, main .etagere__planche, main .rayonnage:not(.scene):not(.index__rayon) > *, .tablette')]
    .filter((el) => !el.closest('.scene') && el.getBoundingClientRect().top > innerHeight);
  if (cibles.length) {
    racine.classList.add('mvt');
    const io = new IntersectionObserver((entrees) => {
      for (const e of entrees) {
        if (!e.isIntersecting) continue;
        const el = e.target;
        el.classList.add('revele');
        io.unobserve(el);
        // une fois posé, l'élément rend la main aux survols
        setTimeout(() => { el.removeAttribute('data-revele'); el.style.removeProperty('--retard'); }, 1400);
      }
    }, { rootMargin: '0px 0px -10% 0px' });
    for (const el of cibles) {
      const freres = [...el.parentElement.children].filter((x) => cibles.includes(x));
      el.style.setProperty('--retard', `${Math.min(freres.indexOf(el), 5) * 70}ms`);
      el.setAttribute('data-revele', '');
      io.observe(el);
    }
  }
}
