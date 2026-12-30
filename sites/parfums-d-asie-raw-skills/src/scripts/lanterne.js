// Parfums d'Asie · raw-skills · phase 2 : mouvement et interactions (R10, R11, R16).
// Sans JS, tout le contenu reste visible : ce script n'ajoute que du mouvement, le filtre de la carte et le bouton d'en-tête de l'accueil.
const calme = matchMedia('(prefers-reduced-motion: reduce)');

// 1. Révélation au défilement : la lanterne se balance une fois sur son cordon quand elle entre dans l'écran.
if (!calme.matches && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('est-vu');
      io.unobserve(e.target);
    }
  }, { threshold: 0.2 });
  document.querySelectorAll('[data-balance], .cordon--titre').forEach((el) => io.observe(el));
}

// 2. Interaction signature : la lanterne de la scène suit le passage du pointeur (ressort amorti, arrêté au repos).
const scene = document.querySelector('.scene');
const lanterne = scene?.querySelector('.scene__lanterne');
const halo = scene?.querySelector('.halo');
if (scene && lanterne && !calme.matches && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let cible = 0, angle = 0, vitesse = 0, boucle = 0;
  const pas = () => {
    vitesse = (vitesse + (cible - angle) * 0.06) * 0.86; // raideur 0,06, amortissement 0,86 : 2 à 3 oscillations visibles
    angle += vitesse;
    lanterne.style.rotate = `${angle.toFixed(3)}deg`;
    if (halo) halo.style.setProperty('--hx', `${(-angle * 14).toFixed(1)}px`);
    if (Math.abs(cible - angle) < 0.01 && Math.abs(vitesse) < 0.01) { boucle = 0; return; }
    boucle = requestAnimationFrame(pas);
  };
  const relance = () => { if (!boucle) boucle = requestAnimationFrame(pas); };
  scene.addEventListener('pointermove', (e) => {
    const r = scene.getBoundingClientRect();
    cible = ((e.clientX - r.left) / r.width - 0.5) * -3.2; // au plus 1,6° de chaque côté
    relance();
  });
  scene.addEventListener('pointerleave', () => { cible = 0; relance(); });
}

// 3. Accueil : le bouton Réserver de l'en-tête apparaît une fois la scène quittée (le héros porte déjà l'appel principal).
const entete = document.querySelector('.entete');
if (scene && entete && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => entete.classList.toggle('entete--cta', !e.isIntersecting), { rootMargin: '-80px 0px 0px 0px' }).observe(scene.querySelector('.scene__actions') || scene);
}

// 4. Carte (R11) : filtre texte par nom ou par numéro ; ouvre les familles qui contiennent un résultat.
const filtre = document.querySelector('[data-filtre]');
if (filtre) {
  filtre.hidden = false;
  const champ = filtre.querySelector('input');
  const etat = filtre.querySelector('.filtre__etat');
  const familles = [...document.querySelectorAll('.famille')];
  familles.forEach((f) => { f.dataset.ouvert = f.open ? '1' : ''; });
  const norme = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/[’']/g, ' ').trim();
  const plats = [...document.querySelectorAll('.plat')].map((li) => ({ li, texte: norme(li.textContent), num: li.querySelector('.medaillon span')?.textContent.trim() || '' }));
  champ.addEventListener('input', () => {
    const q = norme(champ.value);
    let n = 0;
    for (const p of plats) {
      const ok = !q || (/^\d+$/.test(q) ? p.num === q || p.num.startsWith(q) : p.texte.includes(q));
      p.li.hidden = !ok;
      if (ok && q) n++;
    }
    for (const f of familles) {
      const visibles = f.querySelectorAll('.plat:not([hidden])').length;
      f.hidden = Boolean(q) && visibles === 0;
      f.open = q ? visibles > 0 : Boolean(f.dataset.ouvert);
    }
    etat.textContent = !q ? '' : n === 0 ? 'Aucun plat ne correspond. Essayez un autre mot ou un numéro.' : `${n} plat${n > 1 ? 's' : ''} trouvé${n > 1 ? 's' : ''}.`;
  });
}

// 5. Carte : un lien de famille (ou une ancre dans l'adresse) ouvre le volet visé et le place sous les barres collantes.
const barre = document.querySelector('.index-carte');
if (barre) {
  const aller = () => {
    const cible = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!cible?.matches('.famille, .menus')) return;
    if (cible.matches('details')) {
      cible.hidden = false;
      cible.open = true;
      cible.dataset.ouvert = '1';
    }
    const bas = (parseFloat(getComputedStyle(barre).top) || 0) + barre.offsetHeight;
    scrollTo({ top: cible.getBoundingClientRect().top + scrollY - bas - 8, behavior: 'instant' });
  };
  barre.addEventListener('click', (e) => {
    const lien = e.target.closest('a[href^="#"]');
    if (!lien || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    if (location.hash !== lien.hash) history.pushState(null, '', lien.hash);
    aller();
  });
  addEventListener('hashchange', aller);
  addEventListener('popstate', aller);
  if (location.hash) addEventListener('load', () => requestAnimationFrame(aller));
}
