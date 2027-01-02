// Sanga · raw-skills · mouvement et interactions (R10, R11, R16).
// Tout le contenu est visible sans ce script : il n'ajoute que des états et des révélations.
const racine = document.documentElement;
const mouvement = racine.classList.contains('motion');

// 1. Révélation au défilement liée à l'objet : les bandes de damier se posent case par case,
//    l'anneau des bols tourne jusqu'à sa place. Une seule fois (pas de rejeu à l'envers).
const aReveler = document.querySelectorAll('.damier, .bol:not(.vu)');
if (mouvement && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('vu');
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.15 });
  aReveler.forEach((el) => io.observe(el));
} else {
  aReveler.forEach((el) => el.classList.add('vu'));
}

// 2. Interaction signature : les trois bouillons. Choisir une case la change en bol (cercle)
//    et rappelle que ce bouillon vaut pour chacun des ramen listés dessous.
const choix = document.querySelector('[data-bouillon-choix]');
const boutons = [...document.querySelectorAll('[data-bouillon]')];
if (choix && boutons.length) {
  const texteInitial = choix.textContent;
  boutons.forEach((b) => b.addEventListener('click', () => {
    const actif = b.getAttribute('aria-pressed') === 'true';
    boutons.forEach((x) => x.setAttribute('aria-pressed', 'false'));
    if (actif) { choix.textContent = texteInitial; return; }
    b.setAttribute('aria-pressed', 'true');
    const nom = b.dataset.bouillon;
    choix.textContent = `Bouillon ${nom}, au choix pour les cinq ramen.`;
  }));
}

// 3. Une seule action principale par écran (R16) : le « Commander » de l'en-tête s'efface
//    tant qu'un bouton principal de la page est visible.
const entete = document.querySelector('.entete');
const principaux = document.querySelectorAll('main .bouton:not(.bouton--ligne)');
if (entete && principaux.length && 'IntersectionObserver' in window) {
  const visibles = new Set();
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    entete.classList.toggle('entete--cta-cache', visibles.size > 0);
  }, { rootMargin: '-72px 0px 0px 0px' });
  principaux.forEach((el) => io.observe(el));
}

// 4. Carte : la navigation collante suit la lecture (R11).
const liensRubriques = [...document.querySelectorAll('.rubriques-nav a[href^="#"]')];
if (liensRubriques.length && 'IntersectionObserver' in window) {
  const parId = new Map(liensRubriques.map((a) => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (!e.isIntersecting) continue;
      const lien = parId.get(e.target.id);
      if (!lien) continue;
      liensRubriques.forEach((a) => a.removeAttribute('aria-current'));
      lien.setAttribute('aria-current', 'true');
      const ul = lien.closest('ul');
      if (ul && ul.scrollWidth > ul.clientWidth) {
        ul.scrollTo({ left: lien.offsetLeft - 16, behavior: mouvement ? 'smooth' : 'auto' });
      }
    }
  }, { rootMargin: '-35% 0px -55% 0px' });
  parId.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  // De retour au-dessus de la première rubrique, aucune n'est « en cours ».
  const premiere = document.getElementById(parId.keys().next().value);
  if (premiere) addEventListener('scroll', () => {
    if (premiere.getBoundingClientRect().top > innerHeight * 0.45) {
      liensRubriques.forEach((a) => a.removeAttribute('aria-current'));
      const ul = liensRubriques[0].closest('ul');
      if (ul && ul.scrollLeft) ul.scrollTo({ left: 0 });
    }
  }, { passive: true });
}
