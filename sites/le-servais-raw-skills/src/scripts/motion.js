// Mouvement signé (R10). Rien ne tourne sans html.motion (posée seulement sans prefers-reduced-motion).
const racine = document.documentElement;
const reduit = matchMedia('(prefers-reduced-motion: reduce)');

// 1. Révélation au défilement, une seule fois (IntersectionObserver, pas animation-timeline qui se rejoue).
function reveler() {
  const cibles = document.querySelectorAll('[data-revele], [data-revele-liste]');
  document.querySelectorAll('[data-revele-liste]').forEach((l) => [...l.children].forEach((c, i) => c.style.setProperty('--i', String(i))));
  if (!racine.classList.contains('motion') || !('IntersectionObserver' in window)) {
    cibles.forEach((c) => c.classList.add('vu'));
    return;
  }
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) if (e.isIntersecting) { e.target.classList.add('vu'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.15 });
  cibles.forEach((c) => io.observe(c));
}

// 2. Interaction signature : « tourner l'assiette ». Le lettrage en arc suit le pointeur le long du bord
//    (souris), ou le défilement (tactile). Rotation bornée à ±32° pour rester lisible ; la boucle rAF
//    s'arrête dès que la position est atteinte (pas d'animation infinie).
function tourner() {
  const arcs = [...document.querySelectorAll('[data-tourne]')];
  if (!arcs.length || !racine.classList.contains('motion')) return;
  const etat = arcs.map((el) => ({ el, cible: 0, actuel: 0 }));
  let boucle = 0;
  const borne = (v) => Math.max(-32, Math.min(32, v));
  const pas = () => {
    let bouge = false;
    for (const s of etat) {
      s.actuel += (s.cible - s.actuel) * 0.12;
      if (Math.abs(s.cible - s.actuel) < 0.05) s.actuel = s.cible; else bouge = true;
      s.el.style.transform = `rotate(${s.actuel.toFixed(2)}deg)`;
    }
    boucle = bouge ? requestAnimationFrame(pas) : 0;
  };
  const relance = () => { if (!boucle && !reduit.matches) boucle = requestAnimationFrame(pas); };
  const centre = (el) => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height * 0.882, h: r.height }; };

  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    addEventListener('pointermove', (e) => {
      for (const s of etat) {
        const c = centre(s.el);
        if (Math.abs(e.clientY - c.y) > c.h * 3) { s.cible = 0; continue; }
        // angle du pointeur par rapport au haut de l'assiette (0° = midi), ramené à ±32°
        const a = (Math.atan2(e.clientX - c.x, c.y - e.clientY) * 180) / Math.PI;
        s.cible = borne(a * 0.55);
      }
      relance();
    }, { passive: true });
    document.addEventListener('pointerleave', () => { etat.forEach((s) => (s.cible = 0)); relance(); });
  } else {
    addEventListener('scroll', () => {
      for (const s of etat) s.cible = borne(-scrollY * 0.06);
      relance();
    }, { passive: true });
  }
}

reveler();
tourner();
