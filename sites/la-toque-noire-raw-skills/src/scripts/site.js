// La Toque Noire · raw-skills · phase 2 : états et interactions, en amélioration progressive.
// Sans JS, tout reste lisible : familles en <details>, filtre masqué (attribut hidden), barre mobile toujours visible.

// 1. Barre d'action mobile : masquée tant qu'un bouton principal de la page est à l'écran (un seul CTA par écran, R16).
const barre = document.querySelector('[data-barre]');
if (barre && 'IntersectionObserver' in window) {
  const visibles = new Set();
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    barre.classList.toggle('barre--repliee', visibles.size > 0);
  });
  document.querySelectorAll('main .bouton').forEach((b) => io.observe(b));
}

// 2. Carte : ouvrir la famille visée par l'index ou par l'ancre d'arrivée.
const ouvrir = (id) => {
  const cible = id && document.getElementById(decodeURIComponent(id));
  if (cible && cible.tagName === 'DETAILS') cible.open = true;
};
ouvrir(location.hash.slice(1));
document.querySelectorAll('.index__lien').forEach((a) => a.addEventListener('click', () => ouvrir(a.hash.slice(1))));

// 3. Carte : l'index collant suit la lecture (famille en cours soulignée et ramenée dans la bande).
const liens = new Map([...document.querySelectorAll('.index__lien')].map((a) => [a.hash.slice(1), a]));
const bande = document.querySelector('.index__liste');
if (liens.size && 'IntersectionObserver' in window) {
  let actif = null;
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (!e.isIntersecting) continue;
      const a = liens.get(e.target.id);
      if (!a || a === actif) continue;
      actif?.removeAttribute('aria-current');
      a.setAttribute('aria-current', 'location');
      actif = a;
      const li = a.parentElement;
      const gauche = li.offsetLeft - bande.clientWidth / 2 + li.clientWidth / 2;
      bande.scrollTo({ left: Math.max(0, gauche), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  }, { rootMargin: '-30% 0px -60% 0px' });
  document.querySelectorAll('.famille').forEach((f) => io.observe(f));
}

// 4. Interaction signature : la toque se pose sur l'ingrédient choisi, la carte ne garde que ses lignes.
const filtre = document.querySelector('[data-filtre]');
if (filtre) {
  filtre.hidden = false;
  const familles = [...document.querySelectorAll('.famille')];
  const ouvertes = familles.map((f) => f.open);
  const etat = filtre.querySelector('[data-etat]');
  const boutons = [...filtre.querySelectorAll('.filtre__bouton')];
  const appliquer = (bouton) => {
    const mot = bouton.dataset.mot;
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b === bouton)));
    let lignes = 0;
    let nbFamilles = 0;
    familles.forEach((f, i) => {
      let n = 0;
      f.querySelectorAll('.ligne').forEach((l) => {
        const garde = !mot || l.dataset.txt.includes(mot);
        l.hidden = !garde;
        if (garde) n++;
      });
      f.hidden = n === 0;
      const total = f.querySelectorAll('.ligne').length;
      const affiche = mot ? n : total;
      f.querySelector('.famille__nb').textContent = `${affiche} ${affiche > 1 ? f.dataset.des : f.dataset.un}`;
      f.open = mot ? n > 0 : ouvertes[i];
      const lien = liens.get(f.id);
      if (lien) {
        lien.parentElement.hidden = n === 0;
        lien.querySelector('small').textContent = affiche;
      }
      if (n) { lignes += n; nbFamilles++; }
    });
    etat.textContent = mot
      ? `${lignes} ${lignes > 1 ? 'plats' : 'plat'} avec ${bouton.dataset.label}, dans ${nbFamilles} ${nbFamilles > 1 ? 'familles' : 'famille'}.`
      : '';
  };
  boutons.forEach((b) => b.addEventListener('click', () => appliquer(b)));
}
