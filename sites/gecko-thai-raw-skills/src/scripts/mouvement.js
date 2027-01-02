// Mouvement et interactions (R10, R16). Tout le contenu reste visible sans ce script :
// il n'ajoute que des états de départ transitoires et des comportements.
const doc = document.documentElement;
const calme = matchMedia('(prefers-reduced-motion: reduce)');

// 1. Révélation au défilement : le carré se « tamponne » (ombre d'encre + blason).
//    Les éléments déjà dans la fenêtre sont marqués vus avant la pose de l'état de départ (aucun flash).
const revele = [...document.querySelectorAll('[data-tampon]')];
if (revele.length && 'IntersectionObserver' in window && !calme.matches) {
  const h = innerHeight;
  revele.forEach((el) => { const r = el.getBoundingClientRect(); if (r.top < h * 0.92 && r.bottom > 0) el.classList.add('vu'); });
  doc.classList.add('tampon-pret');
  const io = new IntersectionObserver((entrees) => {
    entrees.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vu'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -12% 0px' });
  revele.filter((el) => !el.classList.contains('vu')).forEach((el) => io.observe(el));
}

// 2. Interaction signature : « dites le numéro ». On tape 11 à 82, le plat s'allume sur la carte.
const form = document.querySelector('[data-appel-numero]');
if (form) {
  const champ = form.querySelector('input');
  const retour = form.querySelector('[aria-live]');
  form.hidden = false;
  let dernier = null;
  const appeler = (defiler) => {
    const n = champ.value.replace(/\D/g, '').slice(0, 2);
    champ.value = n;
    if (n.length < 2) { retour.textContent = ''; return; }
    const plat = document.getElementById(`n-${n}`);
    if (!plat) { retour.textContent = `Le n° ${n} n'est pas à la carte de Grez-Doiceau : elle va du 11 au 82.`; return; }
    const nom = plat.querySelector('.plat__nom')?.firstChild?.textContent?.trim() || '';
    const prix = plat.querySelector('.plat__prix')?.textContent?.trim();
    retour.textContent = `N° ${n} : ${nom}${prix ? `, ${prix}` : ''}.`;
    if (dernier && dernier !== plat) dernier.classList.remove('appele');
    plat.classList.remove('appele');
    void plat.offsetWidth; // relance l'animation du tampon
    plat.classList.add('appele');
    dernier = plat;
    if (defiler) plat.scrollIntoView({ behavior: calme.matches ? 'auto' : 'smooth', block: 'center' });
  };
  champ.addEventListener('input', () => appeler(champ.value.replace(/\D/g, '').length === 2));
  form.addEventListener('submit', (e) => { e.preventDefault(); appeler(true); });
}

// 3. CTA collant mobile (R16) : masqué quand un bouton plein de la page ou le pied est visible,
//    pour garder un seul appel principal par écran.
const barre = document.querySelector('.cta-mobile');
if (barre && 'IntersectionObserver' in window) {
  const cibles = [...document.querySelectorAll('main .bouton:not(.bouton--creux), .pied')];
  const visibles = new Set();
  const io = new IntersectionObserver((entrees) => {
    entrees.forEach((e) => (e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target)));
    barre.classList.toggle('cta-mobile--cache', visibles.size > 0);
    doc.classList.toggle('cta-relais', visibles.size === 0);
  });
  cibles.forEach((c) => io.observe(c));
}

// 4. Carte de Namur : les liens et l'ancre ouvrent le volet ; à l'écran, la barre mobile ne propose que Namur.
const namur = document.getElementById('namur');
if (namur) {
  const ouvrir = () => { if (location.hash === '#carte-namur' || location.hash === '#namur') { namur.open = true; document.getElementById('carte-namur')?.scrollIntoView(); } };
  addEventListener('hashchange', ouvrir);
  document.querySelectorAll('a[href="#carte-namur"]').forEach((a) => a.addEventListener('click', () => { namur.open = true; }));
  ouvrir();
  if (barre && 'IntersectionObserver' in window) {
    let visible = false;
    const maj = () => barre.classList.toggle('cta-mobile--namur', visible && namur.open);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; maj(); }, { rootMargin: '0px 0px -45% 0px' }).observe(namur);
    namur.addEventListener('toggle', maj);
  }
}
