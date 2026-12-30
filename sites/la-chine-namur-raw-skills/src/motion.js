// La Chine · phase 2 : comportements (amélioration progressive ; tout le contenu est lisible sans ce script).
const calme = matchMedia('(prefers-reduced-motion: reduce)');

// 1. Signature de l'accueil : survoler ou parcourir un plat signature fait tourner le plateau
//    (assiette et Couronne ensemble) jusqu'à amener son numéro devant la liste, comme on tourne la table ronde.
const scene = document.querySelector('.scene__plateau');
if (scene) {
  const jetons = [...scene.querySelectorAll('.scene__couronne li[data-a]')];
  const lignes = [...document.querySelectorAll('.signature[data-tour]')];
  const mobile = matchMedia('(max-width: 60rem)');
  let tour = 0;
  const tourner = (i) => {
    lignes.forEach((l, k) => l.classList.toggle('est-active', k === i));
    jetons.forEach((j, k) => j.classList.toggle('est-active', k === i));
    if (calme.matches) return;
    const cible = mobile.matches ? 90 : 180; // vers la liste : en bas au téléphone, à gauche au bureau
    const voulu = cible - Number(jetons[i].dataset.a);
    tour += ((((voulu - tour) % 360) + 540) % 360) - 180; // plus court chemin
    scene.style.setProperty('--tour', `${tour}deg`);
  };
  lignes.forEach((l, i) => {
    l.addEventListener('pointerenter', () => tourner(i));
    l.addEventListener('focus', () => tourner(i));
  });
}

// 2. Carte : ouvrir la famille visée, index qui suit la lecture, filtre texte.
const familles = [...document.querySelectorAll('.famille-carte')];
if (familles.length) {
  const ouvrir = (id) => {
    const d = id && document.getElementById(decodeURIComponent(id));
    if (d && d.tagName === 'DETAILS') d.open = true;
  };
  ouvrir(location.hash.slice(1));
  addEventListener('hashchange', () => ouvrir(location.hash.slice(1)));
  const liens = new Map([...document.querySelectorAll('.cadran a')].map((a) => [a.hash.slice(1), a]));
  liens.forEach((a, id) => a.addEventListener('click', () => ouvrir(id)));

  const rangee = document.querySelector('.cadran ol');
  const marquer = (id) => {
    liens.forEach((a, k) => a.classList.toggle('est-lu', k === id));
    const a = liens.get(id);
    if (a && rangee && rangee.scrollWidth > rangee.clientWidth) {
      const x = a.offsetLeft - (rangee.clientWidth - a.offsetWidth) / 2;
      rangee.scrollTo({ left: x, behavior: calme.matches ? 'auto' : 'smooth' });
    }
  };
  const io = new IntersectionObserver((entrees) => {
    const vues = entrees.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (vues[0]) marquer(vues[0].target.id);
  }, { rootMargin: '-30% 0px -60% 0px' });
  familles.forEach((f) => io.observe(f));

  const boite = document.querySelector('.filtre');
  const champ = boite?.querySelector('input');
  const etat = boite?.querySelector('.filtre__etat');
  if (boite && champ) {
    boite.hidden = false;
    const norme = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').trim();
    const ouvertes = new Map(familles.map((f) => [f, f.open]));
    const lignes = familles.map((f) => [f, [...f.querySelectorAll('.plats li')].map((li) => [li, norme(li.textContent), li.dataset.n])]);
    let minuterie;
    const appliquer = () => {
        const q = norme(champ.value).replace(/crevettes?/g, 'scampi');
        const numero = /^\d+$/.test(q) ? String(Number(q)) : null;
        let total = 0;
        for (const [f, ls] of lignes) {
          let n = 0;
          for (const [li, t, num] of ls) { const ok = !q || (numero ? num === numero : t.includes(q)); li.hidden = !ok; if (ok) n++; }
          f.hidden = Boolean(q) && n === 0;
          f.open = q ? n > 0 : ouvertes.get(f);
          total += n;
        }
        etat.textContent = !q ? '' : total === 0 ? 'Aucun plat ne correspond.' : `${total} plat${total > 1 ? 's' : ''} trouvé${total > 1 ? 's' : ''}.`;
    };
    champ.addEventListener('input', () => {
      clearTimeout(minuterie);
      minuterie = setTimeout(appliquer, 120);
    });
    // Un clic sur l'index vide le filtre, sinon la famille visée peut être masquée.
    liens.forEach((a, id) => a.addEventListener('click', () => {
      if (!champ.value) return;
      clearTimeout(minuterie);
      champ.value = '';
      appliquer();
      ouvrir(id);
    }));
  }
}

// 3. Infos : le jour courant (heure de Bruxelles) est marqué dans le tableau et sur le cadran. Aucun statut ouvert/fermé.
const tableau = document.querySelector('.tableau tr[data-jour]');
if (tableau) {
  const court = new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Brussels', weekday: 'short' }).format(new Date());
  const n = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(court);
  document.querySelectorAll(`[data-jour="${n}"]`).forEach((el) => el.classList.add('aujourdhui'));
}
