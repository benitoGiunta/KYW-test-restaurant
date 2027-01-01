// Le Royal · raw-skills · mouvement (R10) et barre d'action mobile (R16).
// Sans JS : rien n'est caché (la classe .mv n'est posée que par le script inline du <head>).
const mv = document.documentElement.classList.contains('mv');

// 1. Révélation « une fois » : dents du crénelage, MasqueCouronne, grille du vin du patron.
const cibles = document.querySelectorAll('.crenelage, .photo-cadre:has(.masque-couronne), .vins');
if (mv && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('vu'); io.unobserve(e.target); }
    }
  }, { rootMargin: '0px 0px -12% 0px' });
  cibles.forEach((c) => io.observe(c));
} else cibles.forEach((c) => c.classList.add('vu'));

// 2. Signature : la couronne de l'index suit la famille lue (et le survol), d'un saut.
const index = document.querySelector('.index');
const liste = index?.querySelector('ul');
if (index && liste) {
  const liens = [...liste.querySelectorAll('a[href^="#"]')];
  const sections = liens.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1)))).filter(Boolean);
  const glisseur = document.createElement('span');
  glisseur.className = 'index__couronne';
  glisseur.setAttribute('aria-hidden', 'true');
  glisseur.innerHTML = '<svg viewBox="0 0 40 30" fill="currentColor"><path d="M0 30V0l10 11L20 0l10 11L40 0v30z"/></svg>';
  liste.append(glisseur);
  index.classList.add('glisse');
  let actif = null;
  const poser = (a, saut = true) => {
    if (!a || a.closest('[hidden]')) return;
    const ico = a.querySelector('.couronne') || a;
    const r = ico.getBoundingClientRect(); const l = liste.getBoundingClientRect();
    glisseur.style.setProperty('--x', `${r.left - l.left + liste.scrollLeft}px`);
    glisseur.style.setProperty('--y', `${r.top - l.top + liste.scrollTop}px`);
    glisseur.style.width = `${r.width}px`;
    glisseur.classList.add('pret');
    if (saut && mv) { glisseur.classList.remove('saute'); void glisseur.offsetWidth; glisseur.classList.add('saute'); }
  };
  const activer = (a) => {
    if (a === actif) return;
    actif?.removeAttribute('aria-current');
    actif = a; a.setAttribute('aria-current', 'location');
    poser(a);
    // Index horizontal (mobile) : garder le lien actif visible, sans faire défiler la page.
    if (liste.scrollWidth > liste.clientWidth + 4) liste.scrollTo({ left: Math.max(0, a.offsetLeft - 16), behavior: mv ? 'smooth' : 'auto' });
  };
  const vues = new Map();
  // Famille choisie (clic, ancre) : l'accordéon s'ouvre et le repère reste dessus jusqu'au prochain geste.
  let choisi = null;
  const viser = (hash) => {
    const a = liens.find((l) => l.hash === hash) || null;
    const cible = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    // Famille masquée par la recherche : on vide le filtre avant d'ouvrir et de défiler.
    const champ = document.querySelector('[data-filtre] input');
    if (cible?.closest('[hidden]') && champ?.value) { champ.value = ''; champ.dispatchEvent(new Event('input')); }
    if (cible instanceof HTMLDetailsElement) cible.open = true;
    if (a && cible) { choisi = a; activer(a); }
    return cible;
  };
  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach((t) => addEventListener(t, () => { choisi = null; }, { passive: true, capture: true }));
  // Phase de capture : le détail est ouvert avant que le navigateur ne défile jusqu'à l'ancre.
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href^="#"]');
    if (a) viser(a.hash);
  }, true);
  addEventListener('hashchange', () => viser(location.hash)?.scrollIntoView());
  if (location.hash) requestAnimationFrame(() => viser(location.hash)?.scrollIntoView());
  const spy = new IntersectionObserver((entrees) => {
    for (const e of entrees) vues.set(e.target, e.isIntersecting);
    const vue = sections.find((s) => vues.get(s) && !s.hidden);
    if (vue && !choisi) activer(liens[sections.indexOf(vue)]);
  }, { rootMargin: '-25% 0px -65% 0px' });
  sections.forEach((s) => spy.observe(s));
  // Revenu au-dessus de la première famille (saut direct compris) : l'index repart du début.
  addEventListener('scroll', () => {
    if (!choisi && actif && actif !== liens[0] && sections[0].getBoundingClientRect().top > innerHeight * 0.35) { activer(liens[0]); liste.scrollTo({ left: 0 }); }
  }, { passive: true });
  liens.forEach((a) => {
    a.addEventListener('pointerenter', () => poser(a));
    a.addEventListener('focus', () => poser(a));
    a.addEventListener('pointerleave', () => poser(actif || liens[0], false));
  });
  liste.addEventListener('scroll', () => poser(actif || liens[0], false), { passive: true });
  new ResizeObserver(() => poser(actif || liens[0], false)).observe(liste);
  requestAnimationFrame(() => poser(liens[0], false));
  document.addEventListener('carte:filtre', () => poser(actif && !actif.closest('[hidden]') ? actif : liens.find((a) => !a.closest('[hidden]')), false));
}

// 3. Une action principale par écran (R16) : la barre mobile et le bouton d'en-tête s'effacent
//    tant qu'une autre action principale de la page est à l'écran. Sans JS, les deux restent visibles.
if ('IntersectionObserver' in window) {
  const barre = document.querySelector('.barre-mobile');
  const racine = document.documentElement;
  const autres = [...document.querySelectorAll('main .bouton, .pied .bouton')];
  const visibles = new Set();
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    barre?.classList.toggle('cache', visibles.size > 0);
    racine.classList.toggle('autre-action', visibles.size > 0);
  }, { rootMargin: '-64px 0px 0px 0px' });
  autres.forEach((b) => io.observe(b));
}
