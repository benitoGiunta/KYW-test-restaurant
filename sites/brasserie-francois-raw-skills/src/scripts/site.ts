// Brasserie François · phase 2 : révélations, interaction « cran », carte (filtre, index qui suit la lecture).
// Amélioration progressive : sans ce script, tout le contenu est visible et lisible.
const html = document.documentElement;
const motion = html.classList.contains('motion');
const norm = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/\s+/g, ' ');

// 1. Révélation liée à l'objet : anneaux d'or (hors héros) et sceaux BF des sous-mains.
const revelables = document.querySelectorAll<HTMLElement>('.anneau:not(.scene__anneau), .sous-main');
if (motion && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('est-vu');
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -12% 0px' });
  revelables.forEach((el) => {
    const r = el.getBoundingClientRect();
    // Déjà à l'écran au chargement : pas de masquage (aucun clignotement).
    if (r.top < innerHeight * 0.88 && r.bottom > 0) return;
    el.classList.add('revele');
    io.observe(el);
  });
}

// 2. Interaction signature : l'anneau avance d'un cran à chaque plat survolé ou touché.
document.querySelectorAll<HTMLElement>('[data-cran]').forEach((zone) => {
  zone.querySelectorAll<HTMLElement>('.plat, .tarif').forEach((item, i) => {
    item.addEventListener('pointerenter', () => zone.style.setProperty('--cran', String(i + 1)));
  });
});

// 3. Carte : ouvrir la famille visée par l'index ou par l'adresse.
const ouvrir = (id: string) => {
  const cible = document.getElementById(decodeURIComponent(id));
  if (cible instanceof HTMLDetailsElement) cible.open = true;
};
const index = document.querySelector<HTMLElement>('.index-carte__liste');
if (index) {
  if (location.hash) ouvrir(location.hash.slice(1));
  const liens = [...index.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
  liens.forEach((a) => a.addEventListener('click', () => ouvrir(a.hash.slice(1))));
  // Index qui suit la lecture : la famille lue est marquée et ramenée dans la bande.
  const parId = new Map(liens.map((a) => [decodeURIComponent(a.hash.slice(1)), a]));
  const premiere = document.getElementById([...parId.keys()][0]);
  const suivi = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (!e.isIntersecting) continue;
      const a = parId.get(e.target.id);
      if (!a) continue;
      liens.forEach((l) => l.classList.toggle('est-actif', l === a));
      const li = a.parentElement as HTMLElement;
      index.scrollTo({ left: li.offsetLeft - 16, behavior: motion ? 'smooth' : 'auto' });
    }
  }, { rootMargin: '-30% 0px -60% 0px' });
  // Revenu au-dessus de la première famille : aucune n'est lue, la bande repart du début.
  // Au défilement, car un saut vers le haut ne réveille pas toujours l'observateur.
  addEventListener('scroll', () => {
    if (!premiere || premiere.getBoundingClientRect().top <= innerHeight * 0.4) return;
    if (!index.querySelector('.est-actif')) return;
    liens.forEach((l) => l.classList.remove('est-actif'));
    index.scrollTo({ left: 0, behavior: motion ? 'smooth' : 'auto' });
  }, { passive: true });
  parId.forEach((_, id) => { const s = document.getElementById(id); if (s) suivi.observe(s); });
}

// 4. Carte : filtre des plats (plus de 60 lignes, R11).
const filtre = document.querySelector<HTMLElement>('[data-filtre]');
const carte = document.querySelector<HTMLElement>('.carte');
if (filtre && carte) {
  filtre.hidden = false;
  const champ = filtre.querySelector('input') as HTMLInputElement;
  const etat = filtre.querySelector('.filtre__etat') as HTMLElement;
  const blocs = [...carte.querySelectorAll<HTMLElement>('.vedette, .signature, .famille')];
  // Le titre de la famille compte dans la recherche (« moules » trouve « Marinières »).
  const plats = blocs.flatMap((b) => {
    const titre = b.querySelector('h2, .famille__titre')?.textContent || '';
    return [...b.querySelectorAll<HTMLElement>('.plat')].map((el) => ({ el, t: norm(`${titre} ${el.textContent || ''}`) }));
  });
  const annexe = carte.querySelector<HTMLElement>('.fait-maison');
  let avant: Map<HTMLDetailsElement, boolean> | null = null;
  champ.addEventListener('input', () => {
    const brut = champ.value.trim();
    const q = norm(brut);
    if (q && !avant) avant = new Map(blocs.filter((b): b is HTMLDetailsElement => b instanceof HTMLDetailsElement).map((d) => [d, d.open]));
    let n = 0;
    for (const p of plats) { const ok = !q || p.t.includes(q); p.el.hidden = !ok; if (ok) n++; }
    for (const b of blocs) {
      const visible = !q || !!b.querySelector('.plat:not([hidden])');
      b.hidden = !visible;
      if (b instanceof HTMLDetailsElement) b.open = q ? visible : (avant?.get(b) ?? false);
    }
    if (!q) avant = null;
    if (annexe) annexe.hidden = !!q;
    etat.textContent = !q ? '' : n
      ? `${n} plat${n > 1 ? 's' : ''} pour «\u00a0${brut}\u00a0».`
      : `Aucun plat pour «\u00a0${brut}\u00a0». Essayez «\u00a0moules\u00a0» ou «\u00a0biche\u00a0».`;
  });
}
