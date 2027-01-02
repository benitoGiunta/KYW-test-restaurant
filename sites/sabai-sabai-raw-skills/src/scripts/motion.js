// Thaï Café Forest · raw-skills · mouvement et interactions (phase 2).
// Sans JS : rien n'est caché (les états « fermés » n'existent que sous html.motion).
const html = document.documentElement;
const motion = html.classList.contains('motion');

// ---------- Révélations au défilement : les couvercles des petits paniers se lèvent ----------
function revelations() {
  const cibles = document.querySelectorAll('.hublot--petit, .revele, .cerclage:not(.cerclage--texte)');
  if (!motion) return;
  if (!('IntersectionObserver' in window)) {
    cibles.forEach((el) => el.classList.add('est-ouvert', 'est-vu'));
    return;
  }
  // Décalage de 60 ms entre voisins d'une même liste (chorégraphie courte, 240 ms au plus).
  document.querySelectorAll('.etages-chef__liste, .selection__grille, .chiffres__liste').forEach((liste) => {
    [...liste.children].forEach((li, i) => li.style.setProperty('--delai', `${Math.min(i, 4) * 60}ms`));
  });
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (!e.isIntersecting) continue;
      const el = e.target;
      const delai = parseInt(getComputedStyle(el.closest('li') || el).getPropertyValue('--delai')) || 0;
      setTimeout(() => el.classList.add('est-ouvert', 'est-vu'), delai);
      io.unobserve(el);
    }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.2 });
  cibles.forEach((el) => io.observe(el));
}

// ---------- Interaction signature : soulever les couvercles de la carte ----------
function carte() {
  const filtre = document.querySelector('.filtre');
  if (!filtre) return;
  filtre.hidden = false;
  const champ = filtre.querySelector('input');
  const bouton = filtre.querySelector('.filtre__tout');
  const etat = filtre.querySelector('.filtre__etat');
  const etages = [...document.querySelectorAll('details.etage')];
  const groupes = [...document.querySelectorAll('.groupe')];
  const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  // Texte d'origine de chaque nom de plat (le surlignage le réécrit).
  const lignes = etages.flatMap((d) => [...d.querySelectorAll('.etage__plats li')].map((li) => {
    const nom = li.querySelector('.plat__nom');
    return { li, d, nom, texte: nom.textContent, cle: norm(li.textContent + ' ' + d.querySelector('.etage__titre').textContent) };
  }));
  const majBouton = () => {
    const visibles = etages.filter((d) => !d.classList.contains('est-filtre'));
    const tousOuverts = visibles.length && visibles.every((d) => d.open);
    bouton.textContent = tousOuverts ? 'Refermer les paniers' : 'Soulever tous les couvercles';
    bouton.setAttribute('aria-pressed', String(tousOuverts));
  };
  const surligne = (l, q) => {
    if (!q) { l.nom.textContent = l.texte; return; }
    const i = norm(l.texte).indexOf(q);
    if (i < 0) { l.nom.textContent = l.texte; return; }
    l.nom.replaceChildren(l.texte.slice(0, i), Object.assign(document.createElement('mark'), { textContent: l.texte.slice(i, i + q.length) }), l.texte.slice(i + q.length));
  };
  let ouvertsAvant = null;
  const applique = () => {
    const q = norm(champ.value.trim());
    if (q && !ouvertsAvant) ouvertsAvant = etages.filter((d) => d.open);
    let n = 0;
    for (const l of lignes) {
      const ok = !q || l.cle.includes(q);
      l.li.classList.toggle('est-filtre', !ok);
      surligne(l, q);
      if (ok && q) n += 1;
    }
    for (const d of etages) {
      const garde = !q || lignes.some((l) => l.d === d && !l.li.classList.contains('est-filtre'));
      d.classList.toggle('est-filtre', !garde);
      if (q) d.open = garde;
    }
    for (const g of groupes) {
      g.classList.toggle('est-filtre', !!q && !g.querySelector('details.etage:not(.est-filtre)'));
      const lien = document.querySelector(`.index-carte a[href="#${g.id}"]`);
      if (lien) lien.parentElement.hidden = g.classList.contains('est-filtre');
    }
    if (!q && ouvertsAvant) { etages.forEach((d) => { d.open = ouvertsAvant.includes(d); }); ouvertsAvant = null; }
    etat.textContent = q ? (n ? `${n} plat${n > 1 ? 's' : ''} sous les couvercles soulevés.` : 'Aucun plat ne correspond : essayez « scampi », « curry » ou « veggie ».') : '';
    majBouton();
  };
  champ.addEventListener('input', applique);
  bouton.addEventListener('click', () => {
    const visibles = etages.filter((d) => !d.classList.contains('est-filtre'));
    const ouvrir = !visibles.every((d) => d.open);
    visibles.forEach((d) => { d.open = ouvrir; });
    majBouton();
  });
  etages.forEach((d) => d.addEventListener('toggle', majBouton));
  majBouton();

  // Index collant : l'étage lu est marqué.
  const liens = new Map([...document.querySelectorAll('.index-carte a')].map((a) => [a.getAttribute('href').slice(1), a]));
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (!e.isIntersecting) continue;
      liens.forEach((a, id) => {
        const lu = id === e.target.id;
        a.classList.toggle('est-lu', lu);
        if (lu) { a.setAttribute('aria-current', 'true'); const ul = a.closest('ul'); ul.scrollTo({ left: a.offsetLeft - ul.offsetLeft - 16, behavior: motion ? 'smooth' : 'auto' }); }
        else a.removeAttribute('aria-current');
      });
    }
  }, { rootMargin: '-35% 0px -60% 0px' });
  groupes.forEach((g) => io.observe(g));
}

revelations();
carte();
