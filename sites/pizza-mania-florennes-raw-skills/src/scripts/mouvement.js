// Mouvement et interactions (phase 2). Amélioration progressive : sans ce script, tout le contenu reste visible.
const normaliser = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').trim();

// Interaction signature : la toque se pose sur le plat visé (souris fine, mouvement autorisé).
function toqueSuiveuse() {
  const affiche = document.querySelector('.affiche');
  const suiveur = affiche?.querySelector('.affiche__suiveur');
  if (!suiveur || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const plats = [...affiche.querySelectorAll('.affiche__plat')];
  let sortie;
  const viser = (li, i) => {
    clearTimeout(sortie);
    const pli = li.querySelector('.affiche__pli');
    // Un SVG n'a pas d'offsetTop : position du pli mesurée par rapport à son plat.
    const rl = li.getBoundingClientRect();
    const rp = pli ? pli.getBoundingClientRect() : null;
    const y = li.offsetTop + (rp ? rp.top - rl.top + rp.height / 2 : rl.height / 2);
    // Première visée : la toque apparaît sur place (fondu) au lieu de traverser la section.
    const premiere = !affiche.classList.contains('vise');
    if (premiere) suiveur.style.transition = 'opacity 200ms';
    suiveur.style.setProperty('--y', `${y}px`);
    if (premiere) { suiveur.getBoundingClientRect(); requestAnimationFrame(() => { suiveur.style.transition = ''; }); }
    suiveur.style.setProperty('--r', `${i % 2 ? 8 : -8}deg`);
    plats.forEach((p) => p.classList.toggle('est-vise', p === li));
    affiche.classList.add('vise');
  };
  const quitter = () => { sortie = setTimeout(() => { affiche.classList.remove('vise'); plats.forEach((p) => p.classList.remove('est-vise')); }, 120); };
  plats.forEach((li, i) => {
    li.addEventListener('pointerenter', () => viser(li, i));
    li.addEventListener('focusin', () => viser(li, i));
  });
  affiche.querySelector('.affiche__liste').addEventListener('pointerleave', quitter);
  affiche.addEventListener('focusout', (e) => { if (!affiche.contains(e.relatedTarget)) quitter(); });
}

// Filtre de la carte (R11) : par nom ou ingrédient, ouvre les familles qui répondent.
function filtreCarte() {
  const boite = document.querySelector('.filtre');
  if (!boite) return;
  const champ = boite.querySelector('input');
  const compte = boite.querySelector('.filtre__compte');
  const vide = document.querySelector('.filtre__vide');
  const rubriques = [...document.querySelectorAll('.rubrique')].map((d) => ({
    d, ouvert: d.open,
    lignes: [...d.querySelectorAll('.ligne')].map((li) => ({ li, texte: normaliser(li.textContent) })),
  }));
  boite.hidden = false;
  champ.addEventListener('input', () => {
    const q = normaliser(champ.value);
    let total = 0;
    for (const r of rubriques) {
      let n = 0;
      for (const l of r.lignes) { const ok = !q || l.texte.includes(q); l.li.hidden = !ok; if (ok) n++; }
      total += q ? n : 0;
      r.d.hidden = q !== '' && n === 0;
      r.d.open = q ? n > 0 : r.ouvert;
    }
    compte.textContent = q ? (total ? `${total} plat${total > 1 ? 's' : ''} trouvé${total > 1 ? 's' : ''}` : '') : '';
    vide.hidden = !q || total > 0;
  });
}

// Une action principale par écran : sur l'accueil, l'en-tête et la barre mobile cèdent la place aux boutons de la scène.
function ctaScene() {
  // R16 : tant qu'un bouton principal de la page est visible, l'en-tête et la barre mobile retirent le leur.
  const boutons = [...document.querySelectorAll('.bouton--tomate')].filter((b) => !b.closest('header, .entete, .cta-mobile'));
  if (!boutons.length) return;
  const h = document.documentElement;
  const visibles = new Set();
  const obs = new IntersectionObserver((entrees) => {
    for (const e of entrees) visibles[e.isIntersecting ? 'add' : 'delete'](e.target);
    h.classList.toggle('cta-scene', visibles.size > 0);
  }, { threshold: 0.2 });
  boutons.forEach((b) => obs.observe(b));
}

// Un lien vers une famille (index, accueil, URL directe) ouvre sa rubrique.
function ouvrirCible() {
  const ouvrir = (hash) => {
    const d = hash.length > 1 && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!d || !d.matches('details.rubrique')) return;
    d.hidden = false;
    d.open = true;
    d.scrollIntoView();
  };
  addEventListener('hashchange', () => ouvrir(location.hash));
  // Clic répété sur la même ancre : pas de hashchange.
  document.querySelectorAll('.index a').forEach((a) => a.addEventListener('click', () => { if (a.hash === location.hash) ouvrir(a.hash); }));
  ouvrir(location.hash);
}

export function demarrer() {
  ouvrirCible();
  toqueSuiveuse();
  filtreCarte();
  ctaScene();
}
