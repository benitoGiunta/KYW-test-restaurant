// Mouvement signé (R10) · Chez Guillaume, le mur aux arcs.
// Tout part de la classe `motion` posée sur <html> par le script en ligne de Base.astro
// (absente sans JS et sous prefers-reduced-motion : le contenu reste alors peint, statique).
const racine = document.documentElement;

if (racine.classList.contains('motion')) {
  // 1. Révélation au défilement liée à l'objet : les arcs s'allument et la rampe s'éclaire
  //    une seule fois, quand le composant entre dans l'écran.
  const cibles = document.querySelectorAll('[data-revele]:not(.scene__arcs)');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entrees) => {
      for (const e of entrees) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('est-vu');
        io.unobserve(e.target);
      }
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.2 });
    cibles.forEach((c) => io.observe(c));
  } else {
    cibles.forEach((c) => c.classList.add('est-vu'));
  }

  // 2. Interaction signature : la poursuite. Sur le mur de scène de l'accueil, le halo de lumière
  //    suit le pointeur comme le projecteur suit l'humoriste ; il revient au centre à la sortie.
  const mur = document.querySelector('.scene__mur');
  if (mur && matchMedia('(hover: hover)').matches) {
    let cadre = 0;
    let x = 50;
    let y = 70;
    const poser = () => {
      cadre = 0;
      mur.style.setProperty('--px', `${x}%`);
      mur.style.setProperty('--py', `${y}%`);
    };
    mur.addEventListener('pointermove', (ev) => {
      const r = mur.getBoundingClientRect();
      x = Math.round(((ev.clientX - r.left) / r.width) * 100);
      y = Math.round(((ev.clientY - r.top) / r.height) * 100);
      mur.classList.add('est-suivi');
      if (!cadre) cadre = requestAnimationFrame(poser);
    });
    mur.addEventListener('pointerleave', () => {
      x = 50;
      y = 70;
      mur.classList.remove('est-suivi');
      if (!cadre) cadre = requestAnimationFrame(poser);
    });
  }

  // 3. Semainier : survoler ou viser un jour braque son projecteur sur la rampe.
  const rampe = document.querySelector('.semaine__rampe');
  if (rampe) {
    const spots = rampe.querySelectorAll('.rampe__spot');
    rampe.querySelectorAll('.jour').forEach((jour, i) => {
      const spot = spots[i];
      if (!spot) return;
      const on = () => spot.classList.add('est-vise');
      const off = () => spot.classList.remove('est-vise');
      jour.addEventListener('pointerenter', on);
      jour.addEventListener('pointerleave', off);
      jour.addEventListener('focusin', on);
      jour.addEventListener('focusout', off);
    });
  }
}
