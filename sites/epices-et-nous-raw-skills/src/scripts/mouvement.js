// Interactions : tout le contenu reste visible sans ce script.
const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Interaction signature : survoler un plat fait tourner l'anneau jusqu'à son point et l'allume.
const roue = document.querySelector('[data-roue]');
if (roue) {
  const points = [...roue.querySelectorAll('[data-point]')];
  const pas = 360 / 7;
  const angleDe = (k) => [0, 2, 4][k] * pas; // positions des plats sur l'anneau
  const activer = (k) => {
    points.forEach((p) => p.classList.toggle('est-actif', Number(p.dataset.point) === k));
    // le point du plat vient à droite de l'anneau (90°), côté liste
    const rot = k === null ? 0 : 90 - angleDe(k);
    if (!reduit) roue.style.transform = `rotate(${rot}deg)`;
  };
  document.querySelectorAll('[data-plat]').forEach((li) => {
    const k = Number(li.dataset.plat);
    li.addEventListener('pointerenter', () => activer(k));
    li.addEventListener('pointerleave', () => activer(null));
    li.addEventListener('focusin', () => activer(k));
    li.addEventListener('focusout', () => activer(null));
  });
}

// Carte : la rubrique en cours est marquée dans l'index collant.
const ancres = [...document.querySelectorAll('[data-ancre]')];
if (ancres.length) {
  const marquer = (id) => ancres.forEach((a) => a.classList.toggle('est-actif', a.dataset.ancre === id));
  const io = new IntersectionObserver(
    (entrees) => entrees.forEach((e) => e.isIntersecting && marquer(e.target.id)),
    { rootMargin: '-30% 0px -60% 0px' }
  );
  ancres.forEach((a) => { const s = document.getElementById(a.dataset.ancre); if (s) io.observe(s); });
}

// Infos : le jour courant (heure de Bruxelles) est allumé dans la rosace et le tableau.
const jours = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
if (document.querySelector('[data-jour]')) {
  const nom = new Intl.DateTimeFormat('fr-BE', { weekday: 'long', timeZone: 'Europe/Brussels' }).format(new Date()).toLowerCase();
  const jour = jours.includes(nom) ? nom : null;
  if (jour) document.querySelectorAll(`[data-jour="${jour}"]`).forEach((el) => el.classList.add('est-aujourdhui'));
}
