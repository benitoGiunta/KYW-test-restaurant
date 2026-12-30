// Loco · mouvement et interactions (R10, R16). Tout le contenu reste visible sans ce script.
const racine = document.documentElement;
const io = (cb, opts) => ('IntersectionObserver' in window ? new IntersectionObserver(cb, opts) : null);

// 1. Révélation au défilement : les carreaux « se posent » (rangées, formules, lexique, frise).
const poses = document.querySelectorAll('.rangee, [data-pose]');
const obsPose = io((entrees) => {
  for (const e of entrees) if (e.isIntersecting) { e.target.classList.add('vu'); obsPose.unobserve(e.target); }
}, { rootMargin: '0px 0px -12% 0px' });
if (obsPose && racine.classList.contains('motion')) poses.forEach((el) => obsPose.observe(el));
else poses.forEach((el) => el.classList.add('vu'));
addEventListener('beforeprint', () => poses.forEach((el) => el.classList.add('vu')));

// 2. Appel collant en mobile (R16) : visible seulement quand aucun autre appel n'est à l'écran.
const collant = document.querySelector('.collant');
const appels = document.querySelectorAll('main .bouton, .numero__geant, .pied');
if (collant && appels.length) {
  const vus = new Set();
  const obsAppel = io((entrees) => {
    for (const e of entrees) e.isIntersecting ? vus.add(e.target) : vus.delete(e.target);
    collant.classList.toggle('montre', vus.size === 0);
  });
  if (obsAppel) appels.forEach((el) => obsAppel.observe(el));
  else collant.classList.add('montre');
}

// 3. Carte : l'index collant suit la lecture (aria-current sur la formule en cours).
const liens = [...document.querySelectorAll('.index nav a[href^="#"]')];
if (liens.length) {
  const cibles = liens.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean);
  const obsIndex = io((entrees) => {
    for (const e of entrees) {
      if (!e.isIntersecting) continue;
      liens.forEach((a) => (a.hash === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    }
  }, { rootMargin: '-40% 0px -55% 0px' });
  if (obsIndex) cibles.forEach((c) => obsIndex.observe(c));
}

// 4. Signature : « Je le prends en… ». Le carreau du format choisi se retourne dans chaque formule
// et le prix correspondant ressort sur chaque ligne. Les trois prix restent écrits (R12).
const forme = document.querySelector('.forme');
const grille = document.querySelector('.grille-carte');
if (forme && grille) {
  forme.hidden = false;
  const boutons = [...forme.querySelectorAll('button')];
  boutons.forEach((btn) => btn.addEventListener('click', () => {
    const deja = btn.getAttribute('aria-pressed') === 'true';
    boutons.forEach((b) => b.setAttribute('aria-pressed', 'false'));
    if (deja) { delete grille.dataset.format; return; }
    btn.setAttribute('aria-pressed', 'true');
    grille.dataset.format = btn.dataset.f;
  }));
}

// Hauteur réelle de l'index collant : les ancres se calent sous lui.
const index = document.querySelector('.index');
if (index && 'ResizeObserver' in window) new ResizeObserver(() => racine.style.setProperty('--index-h', index.offsetHeight + 'px')).observe(index);
