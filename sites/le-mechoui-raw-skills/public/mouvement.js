// Le Méchoui · mouvement (R10). Sans JS ni en reduced motion, rien n'est caché :
// la classe « a-venir » n'est posée que par ce script, et seulement sous le premier écran.
(function () {
  var h = document.documentElement;
  if (!h.classList.contains('mv')) return;
  var cibles;
  try {
    cibles = document.querySelectorAll('main .enseigne:not(:has(h1)), main .broche:not(.scene__broche), main .registre__jauge, main .plan__dessin, main .etal__liste');
  } catch (e) { return; }
  var attente = [];
  cibles.forEach(function (el) {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return; // déjà visible : aucune révélation
    el.classList.add('a-venir');
    attente.push(el);
  });
  if (!attente.length) return;
  // Une seule fois par élément ; un élément dépassé par un défilement rapide est révélé aussi.
  var prevu = false;
  function verifier() {
    prevu = false;
    var seuil = window.innerHeight * 0.9;
    attente = attente.filter(function (el) {
      if (el.getBoundingClientRect().top < seuil) { el.classList.remove('a-venir'); return false; }
      return true;
    });
    if (!attente.length) { removeEventListener('scroll', planifier); removeEventListener('resize', planifier); }
  }
  function planifier() { if (!prevu) { prevu = true; requestAnimationFrame(verifier); } }
  addEventListener('scroll', planifier, { passive: true });
  addEventListener('resize', planifier, { passive: true });
})();
