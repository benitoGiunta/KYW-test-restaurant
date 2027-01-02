// Mouvement R10 (phase 2). Rien ne se cache sans ce script : l'état « à révéler » exige la classe `io`, posée ici.
const racine = document.documentElement;

if (racine.classList.contains('motion')) {
  // 1. Révélation au défilement liée à l'objet : le cordon se noue, les poches se cousent, les cartons se posent.
  const cibles = document.querySelectorAll('.cordon, .poches__liste .poche, .carton, .formule, .espace');
  if ('IntersectionObserver' in window && cibles.length) {
    racine.classList.add('io');
    const io = new IntersectionObserver((entrees) => {
      for (const e of entrees) {
        // Un bloc déjà dépassé (saut d'ancre) se révèle aussi.
        if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('vu'); io.unobserve(e.target); }
      }
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.15 });
    cibles.forEach((el, i) => {
      // Décalage en cascade dans un même groupe (poches, cartons).
      const freres = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
      el.style.setProperty('--rang', String(Math.min(freres, 8)));
      io.observe(el);
    });
  }

  // 2. Interaction signature : le tablier suit le pas du serveur. Au pointeur, la bavette se balance autour des bretelles.
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.scene, .ouverture').forEach((zone) => {
      const bavette = zone.querySelector('.bavette');
      if (!bavette) return;
      let cadre = 0;
      zone.addEventListener('pointermove', (ev) => {
        if (cadre) return;
        cadre = requestAnimationFrame(() => {
          cadre = 0;
          const r = bavette.getBoundingClientRect();
          const x = (ev.clientX - (r.left + r.width / 2)) / Math.max(r.width, 1);
          bavette.style.setProperty('--bal', Math.max(-1, Math.min(1, x)).toFixed(3));
        });
      });
      zone.addEventListener('pointerleave', () => bavette.style.setProperty('--bal', '0'));
    });
  }
}
