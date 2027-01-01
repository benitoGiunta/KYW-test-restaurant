// Interaction signature « tirer le casier » (R10) et filtre de la carte (R11). Sans JS : <details> natifs, ancres.
const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rayon = document.querySelector('.index__rayon');
const liens = rayon ? [...rayon.querySelectorAll('a')] : [];
const familles = liens.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1)))).filter(Boolean);

function tirer(famille) {
  famille.open = true;
  if (reduit) return;
  famille.classList.remove('est-tiree');
  void famille.offsetWidth; // relance l'animation si l'on tire deux fois le même casier
  famille.classList.add('est-tiree');
}
function marquer(id) {
  for (const a of liens) {
    const courant = a.hash === `#${id}`;
    a.classList.toggle('est-courant', courant);
    if (courant) rayon.scrollTo({ left: Math.max(0, a.parentElement.offsetLeft - 24), behavior: reduit ? 'auto' : 'smooth' });
  }
}

for (const a of liens) {
  a.addEventListener('click', () => {
    const f = document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if (f) { tirer(f); marquer(f.id); }
  });
}
if (location.hash) {
  const f = familles.find((x) => `#${x.id}` === location.hash);
  if (f) { f.open = true; marquer(f.id); }
}

// L'index suit la lecture : le casier dont le haut passe sous l'index est allumé.
if ('IntersectionObserver' in window && familles.length) {
  const io = new IntersectionObserver((entrees) => {
    const vus = entrees.filter((e) => e.isIntersecting);
    if (vus.length) marquer(vus[0].target.id);
  }, { rootMargin: '-25% 0px -65% 0px' });
  familles.forEach((f) => io.observe(f));
  // Revenu en tête de page, l'index repart de son début.
  const tete = document.querySelector('h1')?.closest('section');
  if (tete) new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    liens.forEach((a) => a.classList.remove('est-courant'));
    rayon.scrollTo({ left: 0 });
  }, { threshold: 0.6 }).observe(tete);
}

// Filtre : ouvre les casiers qui contiennent le plat cherché, masque les autres.
const boite = document.querySelector('[data-filtre]');
if (boite) {
  boite.hidden = false;
  const champ = boite.querySelector('input');
  const etat = boite.querySelector('.filtre__etat');
  const plats = [...document.querySelectorAll('.famille .plat')];
  const ouvertes = new Map([...document.querySelectorAll('.famille')].map((f) => [f, f.open]));
  const norme = (t) => t.normalize('NFD').replace(/\p{M}/gu, '').replace(/’/g, "'").toLowerCase().replace(/œ/g, 'oe').trim();
  // Le nom de la famille est indexé avec chaque plat (« huîtres » n'est que dans le titre).
  const textes = new Map(plats.map((p) => [p, norme(`${p.closest('.famille').querySelector('.famille__titre').textContent} ${p.textContent}`)]));
  champ.addEventListener('input', () => {
    const q = norme(champ.value);
    if (!q) {
      plats.forEach((p) => { p.hidden = false; });
      for (const [f, o] of ouvertes) { f.hidden = false; f.open = o; }
      etat.textContent = '';
      return;
    }
    let total = 0;
    for (const f of ouvertes.keys()) {
      let n = 0;
      for (const p of f.querySelectorAll('.plat')) { const ok = textes.get(p).includes(q); p.hidden = !ok; if (ok) n++; }
      f.hidden = n === 0;
      if (n) f.open = true;
      total += n;
    }
    etat.textContent = total
      ? `${total} ${total > 1 ? 'plats correspondent' : 'plat correspond'} à « ${champ.value.trim()} ».`
      : `Aucun plat ne correspond à « ${champ.value.trim()} ». Essayez « sole » ou « huîtres ».`;
  });
}
