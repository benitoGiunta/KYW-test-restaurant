// Mouvement et états (R10, R11, R15). Tout le contenu reste visible sans ce script.
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. Révélation : la lueur de chaque vague s'allume quand elle entre à l'écran.
const lueurs = document.querySelectorAll('.vague');
if (!calme && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('lueur-attente');
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) if (e.isIntersecting) { e.target.classList.add('est-allumee'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -12% 0px' });
  lueurs.forEach((v) => io.observe(v));
}

// 2. Interaction signature : la crête du héros glisse sous le pointeur (déphasage de la vague).
const heros = document.querySelector('[data-crete]');
if (heros && !calme && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const svg = heros.querySelector('.vague svg');
  let cible = 0, actuel = 0, rafId = 0;
  const pas = () => {
    actuel += (cible - actuel) * 0.08;
    svg.style.transform = `translate3d(${actuel.toFixed(2)}px,0,0)`;
    rafId = Math.abs(cible - actuel) > 0.1 ? requestAnimationFrame(pas) : 0;
  };
  heros.addEventListener('pointermove', (e) => {
    const r = heros.getBoundingClientRect();
    cible = -90 * ((e.clientX - r.left) / r.width); // un quart de période au plus
    if (!rafId) rafId = requestAnimationFrame(pas);
  });
}

// 3. Jour courant dans la grille de service (le contenu est lisible sans JS).
const jours = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
const aujourdhui = jours[new Date().getDay()];
document.querySelectorAll('[data-jour]').forEach((el) => {
  if (el.dataset.jour === aujourdhui) {
    el.classList.add('est-aujourdhui');
    const marque = el.querySelector('.jour__auj');
    if (marque) marque.hidden = false;
  }
});

// 4. Navigation de carte qui suit la lecture.
const nav = document.querySelector('.rubriques');
if (nav && 'IntersectionObserver' in window) {
  const liens = [...nav.querySelectorAll('a')];
  const sections = liens.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const actif = (id) => liens.forEach((a) => {
    const oui = a.getAttribute('href') === `#${id}`;
    a.classList.toggle('est-actif', oui);
    if (oui) { a.setAttribute('aria-current', 'true'); const p = a.closest('.rubriques__piste'); if (p) p.scrollTo({ left: a.offsetLeft - 16, behavior: calme ? 'auto' : 'smooth' }); }
    else a.removeAttribute('aria-current');
  });
  // La rubrique active est la dernière dont le haut a passé le bas de la barre collante.
  let courant = '';
  const suivre = () => {
    const seuil = nav.getBoundingClientRect().bottom + 60;
    let id = '';
    for (const s of sections) if (s.getBoundingClientRect().top <= seuil) id = s.id;
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) id = sections[sections.length - 1].id;
    if (id !== courant) { courant = id; actif(id); }
  };
  addEventListener('scroll', () => requestAnimationFrame(suivre), { passive: true });
  suivre();
}

// 5. Indice de défilement de la barre de rubriques (R17).
const piste = document.querySelector('.rubriques__piste');
if (piste) {
  const maj = () => piste.parentElement.classList.toggle('a-suite', piste.scrollLeft + piste.clientWidth < piste.scrollWidth - 4);
  piste.addEventListener('scroll', maj, { passive: true });
  addEventListener('resize', maj);
  maj();
}
