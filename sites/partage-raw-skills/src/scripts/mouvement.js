// Partage · raw-skills · mouvement (R10) et filtre de carte (R11).
// Tout le contenu est visible sans ce script : il n'ajoute que des états de départ (html.io) et des écouteurs.
const racine = document.documentElement;
const reduit = matchMedia('(prefers-reduced-motion: reduce)');

// 1. Révélation au défilement liée à l'objet : les lames glissent dans le mur, les demi-lunes s'emboîtent.
//    Une seule fois par élément (IntersectionObserver, jamais rejoué à l'envers).
if (!reduit.matches && 'IntersectionObserver' in window) {
  const cibles = document.querySelectorAll('.revele');
  const obs = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (e.isIntersecting) { e.target.classList.add('vu'); obs.unobserve(e.target); }
    }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
  // Ce qui est déjà à l'écran au chargement reste tel quel (pas de clignotement).
  const h = innerHeight;
  cibles.forEach((el) => {
    if (el.getBoundingClientRect().top < h * 0.9) el.classList.add('vu');
    else obs.observe(el);
  });
  racine.classList.add('io');
}

// 2. Interaction signature : « on partage ». Sur la scène d'accueil, les deux pièces du signe
//    (lame convexe, lame concave) s'écartent quand le pointeur approche de leur jointure, puis se réemboîtent.
const scene = document.querySelector('.scene');
const lameHaut = document.querySelector('.scene__lame--2');
const lameBas = document.querySelector('.scene__lame--3');
if (scene && lameHaut && lameBas && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let cadre = 0;
  let y = null;
  const peindre = () => {
    cadre = 0;
    if (reduit.matches || y === null) { lameHaut.style.transform = ''; lameBas.style.transform = ''; return; }
    const a = lameHaut.getBoundingClientRect();
    const b = lameBas.getBoundingClientRect();
    const jointure = (a.bottom + b.top) / 2;
    const d = Math.abs(y - jointure);
    const ecart = Math.max(0, 1 - d / 220); // 0 loin, 1 sur la jointure
    const px = Math.round(ecart * 14 * 10) / 10;
    lameHaut.style.transform = `translateY(${-px}px) rotate(${-ecart * 0.6}deg)`;
    lameBas.style.transform = `translateY(${px}px) rotate(${ecart * 0.6}deg)`;
  };
  scene.addEventListener('pointermove', (e) => { y = e.clientY; if (!cadre) cadre = requestAnimationFrame(peindre); });
  scene.addEventListener('pointerleave', () => { y = null; if (!cadre) cadre = requestAnimationFrame(peindre); });
}

// 3. Filtre de la carte (R11, plus de 60 lignes) : amélioration progressive, le formulaire est caché sans JS.
const filtre = document.querySelector('[data-filtre]');
if (filtre) {
  filtre.hidden = false;
  const champ = filtre.querySelector('input');
  const statut = filtre.querySelector('[role="status"]');
  const familles = [...document.querySelectorAll('.famille')];
  const ouvertes = new Map(familles.filter((f) => f.tagName === 'DETAILS').map((f) => [f, f.open]));
  const norme = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae');
  // Le nom de la famille est indexé avec chacune de ses lignes (« gin » rend toute la famille Gins).
  const nomFamille = (f) => [...(f.querySelector('summary, h3')?.childNodes || [])].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(' ');
  const index = familles.map((f) => ({ f, lignes: [...f.querySelectorAll('li')].map((li) => ({ li, t: norme(`${nomFamille(f)} ${li.textContent}`) })) }));
  champ.addEventListener('input', () => {
    const q = norme(champ.value.trim());
    let total = 0;
    for (const { f, lignes } of index) {
      let n = 0;
      for (const { li, t } of lignes) {
        const garde = q.length < 2 || t.includes(q);
        li.hidden = !garde;
        if (garde) n++;
      }
      f.hidden = q.length >= 2 && n === 0;
      if (f.tagName === 'DETAILS') f.open = q.length >= 2 ? n > 0 : ouvertes.get(f);
      total += q.length >= 2 ? n : 0;
    }
    statut.textContent = q.length < 2 ? '' : total === 0 ? 'Rien à ce nom sur la carte.' : `${total} ligne${total > 1 ? 's' : ''} sur la carte.`;
  });
}

// 4. Ancre vers une famille du bar (F1-04) : ouvrir le <details> visé, au clic et à l'arrivée.
const ouvrirAncre = (hash) => {
  const cible = hash.length > 1 && document.getElementById(decodeURIComponent(hash.slice(1)));
  if (cible && cible.tagName === 'DETAILS' && !cible.open) { cible.open = true; cible.scrollIntoView(); }
};
document.addEventListener('click', (e) => {
  const lien = e.target.closest('a[href^="#"]');
  if (lien) ouvrirAncre(lien.getAttribute('href'));
});
addEventListener('hashchange', () => ouvrirAncre(location.hash));
ouvrirAncre(location.hash);

// 5. En-tête mobile réduit au défilement : la rangée de navigation se replie en descendant, revient en remontant.
//    Une marge compense la hauteur retirée (aucun saut de contenu). La barre de la carte suit via --h-entete.
const entete = document.querySelector('.entete');
if (entete) {
  const etroit = matchMedia('(max-width: 760px)');
  const nav = entete.querySelector('.entete__nav');
  let avant = scrollY;
  const mesurer = () => racine.style.setProperty('--h-entete', `${entete.offsetHeight}px`);
  const replier = (oui) => {
    if (oui === entete.classList.contains('est-reduite')) return;
    const h = entete.offsetHeight;
    entete.classList.toggle('est-reduite', oui);
    entete.style.marginBottom = oui ? `${h - entete.offsetHeight}px` : '';
    mesurer();
  };
  addEventListener('scroll', () => {
    const y = scrollY;
    if (!etroit.matches || y < 60 || y < avant - 8) replier(false);
    else if (y > 160 && y > avant && !nav.contains(document.activeElement)) replier(true);
    avant = y;
  }, { passive: true });
  addEventListener('resize', () => { replier(false); mesurer(); });
  mesurer();
}
