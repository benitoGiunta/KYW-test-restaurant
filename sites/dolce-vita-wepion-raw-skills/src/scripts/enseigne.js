// Phase 2 · mouvement de l'enseigne (DESIGN.md, R10). Ne fait rien sous prefers-reduced-motion :
// la classe html.motion n'est posée par le script inline de Base.astro que sans réduction demandée.
const racine = document.documentElement;

if (racine.classList.contains('motion')) {
  // 1. Révélation au défilement : les plaques pendent, les assiettes se posent, les potences se tracent.
  //    Seuls les éléments sous le premier écran sont préparés ; tout reste visible sans JS.
  const cibles = [...document.querySelectorAll('main .plaque, main .assiette, main .potence, .pied .plaque, .pied .potence')]
    .filter((el) => !el.closest('.scene') && el.getBoundingClientRect().top > innerHeight * 0.92);
  if ('IntersectionObserver' in window && cibles.length) {
    cibles.forEach((el) => el.setAttribute('data-pend', ''));
    const io = new IntersectionObserver((entrees) => {
      let rang = 0;
      for (const e of entrees) {
        // révéler aussi ce qui a été dépassé par un saut d'ancre
        if (!e.isIntersecting && e.boundingClientRect.top > 0) continue;
        const el = e.target;
        el.style.setProperty('--delai', `${Math.min(rang, 5) * 70}ms`);
        el.classList.add('pendu');
        io.unobserve(el);
        rang += 1;
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    cibles.forEach((el) => io.observe(el));
  }

  // 2. Signature : une plaque suspendue se balance quand on la frôle, dans le sens du geste,
  //    amortie comme une tôle au bout de sa potence. Une seule oscillation à la fois.
  const suspendues = document.querySelectorAll('.scene__titre, .ouverture__plaque, .duo__plaque, .horaires__jour.plaque, .perdu__plaque, .devise .plaque');
  let dernierX = 0;
  let vitesse = 0;
  addEventListener('pointermove', (e) => {
    vitesse = vitesse * 0.6 + (e.clientX - dernierX) * 0.4;
    dernierX = e.clientX;
  }, { passive: true });

  const balancer = (el, force) => {
    if (el.dataset.oscille || !el.animate) return;
    // plus la plaque est large, moins elle s'incline
    const angle = Math.max(-6, Math.min(6, force)) * Math.min(1, 380 / el.offsetWidth);
    if (Math.abs(angle) < 0.6) return;
    el.dataset.oscille = '1';
    const a = angle.toFixed(2);
    const anim = el.animate(
      { rotate: ['0deg', `${a}deg`, `${(-angle * 0.55).toFixed(2)}deg`, `${(angle * 0.28).toFixed(2)}deg`, `${(-angle * 0.1).toFixed(2)}deg`, '0deg'] },
      { duration: 1500, easing: 'cubic-bezier(0.77, 0, 0.175, 1)', composite: 'add' },
    );
    anim.finished.then(() => delete el.dataset.oscille, () => delete el.dataset.oscille);
  };

  suspendues.forEach((el) => {
    el.setAttribute('data-balance', '');
    el.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch') return;
      const sens = vitesse === 0 ? 1 : Math.sign(vitesse);
      balancer(el, sens * Math.max(2.5, Math.abs(vitesse) * 0.35));
    });
    // au doigt : une pichenette au toucher
    el.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') balancer(el, 3); });
  });
}
