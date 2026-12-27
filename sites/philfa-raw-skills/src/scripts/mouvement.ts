// PhilFa · raw-skills · mouvement progressif. Sans ce script, tout le contenu est visible et posé.
const racine = document.documentElement;
const mouvement = racine.classList.contains('motion');

// 1. Révélation au défilement : les plaques se posent, les sceaux de l'affiche frappent (une seule fois).
const aPoser = document.querySelectorAll<HTMLElement>('[data-pose], [data-tampons]');
if (mouvement && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('pose');
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.15 });
  aPoser.forEach((el) => io.observe(el));
} else {
  aPoser.forEach((el) => el.classList.add('pose'));
}

// 2. Coup de tampon au toucher (au survol, le CSS s'en charge).
if (mouvement) {
  document.addEventListener('pointerdown', (ev) => {
    if (ev.pointerType === 'mouse') return;
    const ligne = (ev.target as Element).closest('.affiche__liste li, .plat--signature');
    if (!ligne) return;
    ligne.classList.remove('tamponne');
    void (ligne as HTMLElement).offsetWidth;
    ligne.classList.add('tamponne');
    ligne.addEventListener('animationend', () => ligne.classList.remove('tamponne'), { once: true });
  });
}

// 3. Indice de défilement des barres d'onglets : le fondu disparaît au bout (ou s'il n'y a rien à faire défiler).
for (const ul of document.querySelectorAll<HTMLElement>('.entete__nav ul, .carte__index ul')) {
  const maj = () => ul.classList.toggle('au-bout', ul.scrollLeft + ul.clientWidth >= ul.scrollWidth - 2);
  ul.addEventListener('scroll', maj, { passive: true });
  addEventListener('resize', maj, { passive: true });
  maj();
}

// 4. Carte : la rubrique lue est marquée dans l'index.
const liens = [...document.querySelectorAll<HTMLAnchorElement>('.carte__index a')];
if (liens.length && 'IntersectionObserver' in window) {
  const liste = liens[0].closest('ul') as HTMLElement;
  const suivi = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (!e.isIntersecting) continue;
      for (const a of liens) {
        const actif = a.hash === `#${e.target.id}`;
        if (actif) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        if (actif && liste.scrollWidth > liste.clientWidth) liste.scrollTo({ left: a.offsetLeft - 16, behavior: mouvement ? 'smooth' : 'auto' });
      }
    }
  }, { rootMargin: '-35% 0px -60% 0px' });
  document.querySelectorAll('.rubrique').forEach((r) => suivi.observe(r));
}
