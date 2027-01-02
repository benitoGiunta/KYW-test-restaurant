// Mouvement du site (R10). Tout le contenu est déjà visible sans ce script ; html.mv (posé dans <head> seulement
// sans prefers-reduced-motion) active les états de départ des révélations.
const racine = document.documentElement;
const anime = racine.classList.contains('mv');

// 2. Révélation au défilement : le Plateau entre en tournant, le tour de table se dresse, les avis se posent.
if (anime && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (!e.isIntersecting) continue;
      for (const el of groupes.get(e.target) || [e.target]) el.classList.add('vu');
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.15 });
  // Un plateau rangé dans un rail horizontal n'entre jamais dans la fenêtre par le côté : on observe le rail.
  const rail = (el) => { for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) { const o = getComputedStyle(a).overflowX; if (o === 'auto' || o === 'scroll') return a; } return null; };
  const groupes = new Map();
  document.querySelectorAll('.plateau:not(.plateau--tete), .tour__table, .avis__arc').forEach((el) => {
    if (el.closest('.scene')) return;
    const cible = rail(el) || el;
    if (!groupes.has(cible)) { groupes.set(cible, []); io.observe(cible); }
    groupes.get(cible).push(el);
  });
} else {
  document.querySelectorAll('.plateau, .tour__table, .avis__arc').forEach((el) => el.classList.add('vu'));
}

// L'Anneau de noms de plats tourne avec le défilement (une rotation liée à la lecture, jamais en boucle).
if (anime) {
  const anneaux = [...document.querySelectorAll('.anneau')];
  let image = 0;
  const tourner = () => {
    image = 0;
    const angle = window.scrollY * 0.06;
    for (const a of anneaux) a.style.transform = `rotate(${angle.toFixed(2)}deg)`;
  };
  if (anneaux.length) window.addEventListener('scroll', () => { if (!image) image = requestAnimationFrame(tourner); }, { passive: true });
}

// 3. Interaction signature : au survol d'un service, le plateau central tourne et son pion désigne le plat.
const table = document.querySelector('.tour__table');
const pion = table?.querySelector('.tour__pion');
if (table && pion) {
  const services = [...table.querySelectorAll('.tour__services li')];
  let angle = 0;
  pion.addEventListener('transitionend', () => table.classList.add('pret'), { once: true });
  const servir = (i) => {
    // chemin le plus court vers le service visé (le plateau ne fait jamais un tour complet pour un voisin)
    const cible = i * 72;
    const courant = ((angle % 360) + 360) % 360;
    let ecart = cible - courant;
    if (ecart > 180) ecart -= 360;
    if (ecart < -180) ecart += 360;
    angle += ecart;
    pion.style.rotate = `${angle}deg`;
    services.forEach((s, j) => s.classList.toggle('est-servi', j === i));
  };
  services.forEach((li, i) => li.addEventListener('pointerenter', () => servir(i)));
}
