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

// 3. Carte : la pastille suit le bord de l'assiette jusqu'au moment survolé ou lu,
// et l'index collant marque la rubrique en cours de lecture (R11).
const journee = document.querySelector('.journee');
if (journee) {
  const arrets = [...journee.querySelectorAll('.journee__arret')];
  const curseur = journee.querySelector('.journee__curseur');
  const liens = [...document.querySelectorAll('.index a')];
  const rail = document.querySelector('.index ul');
  const n = arrets.length;
  let courant = 0;
  const poser = (i) => curseur && curseur.style.setProperty('--a', `${180 - (180 * (i + 0.5)) / n}deg`);
  arrets.forEach((a, i) => {
    a.addEventListener('pointerenter', () => poser(i));
    a.addEventListener('focus', () => poser(i));
    a.addEventListener('pointerleave', () => poser(courant));
    a.addEventListener('blur', () => poser(courant));
  });
  const sections = arrets.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entrees) => {
      for (const e of entrees) {
        if (!e.isIntersecting) continue;
        const i = sections.indexOf(e.target);
        if (i < 0) continue;
        courant = i;
        poser(i);
        liens.forEach((l, j) => (j === i ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current')));
        if (rail && liens[i]) rail.scrollTo({ left: liens[i].offsetLeft - 24, behavior: motion ? 'smooth' : 'auto' });
      }
    }, { rootMargin: '-35% 0px -60% 0px' });
    sections.forEach((s) => s && io.observe(s));
  }
}

// 4. Transition de page : un titre hors écran ne traverse pas la page (pas de survol illisible).
addEventListener('pageswap', (e) => {
  if (!e.viewTransition) return;
  const h = document.querySelector('h1');
  if (!h) return;
  const r = h.getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight) h.style.viewTransitionName = 'none';
});
