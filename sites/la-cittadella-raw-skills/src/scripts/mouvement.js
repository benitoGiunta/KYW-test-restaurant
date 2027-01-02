// La Cittadella · mouvement (R10). Tout le contenu reste visible sans ce script.
const d = document.documentElement;
const mouvement = d.classList.contains('motion');

// 1. Révélation liée à l'objet : les étiquettes se collent sur le couvercle quand elles entrent dans l'écran.
const etiquettes = [...document.querySelectorAll('.etiquette')];
if (mouvement && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entrees) => {
    const visibles = entrees.filter((e) => e.isIntersecting);
    visibles.forEach((e, i) => {
      io.unobserve(e.target);
      setTimeout(() => e.target.classList.add('colle'), i * 80);
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  etiquettes.forEach((el) => io.observe(el));
} else {
  etiquettes.forEach((el) => el.classList.add('colle'));
}

// 2. Interaction signature : décoller le ticket du code promo (copie dans le presse-papiers).
for (const bouton of document.querySelectorAll('[data-copier]')) {
  const ticket = bouton.closest('.ticket-code');
  const statut = ticket?.querySelector('.ticket-code__statut');
  const code = ticket?.querySelector('.ticket-code__code');
  let minuterie;
  bouton.hidden = false;
  bouton.addEventListener('click', async () => {
    clearTimeout(minuterie);
    ticket.classList.remove('est-decolle', 'est-echec');
    try {
      await navigator.clipboard.writeText(bouton.dataset.copier);
      ticket.classList.add('est-decolle');
      bouton.textContent = 'Code copié';
      if (statut) statut.textContent = `Le code ${bouton.dataset.copier} est copié : collez-le dans votre commande en ligne.`;
    } catch {
      // Repli : le code est sélectionné pour une copie manuelle.
      const plage = document.createRange();
      plage.selectNodeContents(code);
      const sel = getSelection();
      sel.removeAllRanges();
      sel.addRange(plage);
      ticket.classList.add('est-echec');
      if (statut) statut.textContent = 'Code sélectionné : copiez-le avec Ctrl+C ou un appui long.';
    }
    minuterie = setTimeout(() => {
      ticket.classList.remove('est-decolle');
      bouton.textContent = 'Copier le code';
    }, 2600);
  });
}

// 3. Index de la carte : ouvrir la rubrique visée (clic et arrivée avec ancre).
const ouvrir = (hash) => {
  const cible = hash.length > 1 && document.getElementById(hash.slice(1));
  if (!cible || !cible.matches('details.rubrique')) return;
  cible.open = true;
  requestAnimationFrame(() => cible.scrollIntoView());
};
for (const a of document.querySelectorAll('.index-carte a')) a.addEventListener('click', () => ouvrir(a.hash));
addEventListener('hashchange', () => ouvrir(location.hash));
ouvrir(location.hash);
