// R10 · Mouvement de l'assiette. Rien ne tourne ni ne se révèle sous prefers-reduced-motion ;
// sans ce script, tout reste peint (les états de départ dépendent de [data-pose], posé ici).
const calme = matchMedia('(prefers-reduced-motion: reduce)');

function init() {
  if (calme.matches) return;

  // 2 · Révélation au défilement : les assiettes sous le premier écran se posent en tournant.
  const poser = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      // Aussi ce qui est déjà au-dessus de la fenêtre après un saut d'ancre.
      if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('pose'); poser.unobserve(e.target); }
    }
  }, { threshold: 0.2 });
  for (const m of document.querySelectorAll('main .marli')) {
    if (m.closest('main > section:first-child')) continue;
    if (m.getBoundingClientRect().top < innerHeight) continue;
    m.dataset.pose = '';
    poser.observe(m);
  }

  // Le lettrage de bord tourne avec le défilement : une variable par lettrage visible, jamais sur <html>.
  const visibles = new Set();
  const tour = new WeakMap(); // angle ajouté à la main (accueil)
  const vus = new IntersectionObserver((entrees) => {
    for (const e of entrees) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    peindre();
  });
  const lettrages = document.querySelectorAll('.lettrage');
  lettrages.forEach((l) => vus.observe(l));
  function peindre() {
    const y = scrollY * 0.06;
    for (const l of visibles) l.style.setProperty('--rot', `${(y + (tour.get(l) || 0)).toFixed(2)}deg`);
  }
  let prevu = false;
  addEventListener('scroll', () => {
    if (prevu) return;
    prevu = true;
    requestAnimationFrame(() => { prevu = false; peindre(); });
  }, { passive: true });

  // 3 · Signature : on tourne l'assiette d'accueil par son bord, comme au passe ; elle garde son élan puis s'arrête.
  const assiette = document.querySelector('.scene__marli');
  const bord = assiette && assiette.querySelector('.lettrage');
  if (!assiette || !bord) return;
  assiette.dataset.tourne = '';
  let centre = null, angle0 = 0, dernier = 0, vitesse = 0, t0 = 0, elan = 0;
  const angle = (e) => Math.atan2(e.clientY - centre.y, e.clientX - centre.x) * 180 / Math.PI;
  assiette.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch' || e.button !== 0 || e.target.closest('a, button')) return;
    const r = assiette.getBoundingClientRect();
    centre = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    angle0 = dernier = angle(e); vitesse = 0; t0 = performance.now();
    cancelAnimationFrame(elan);
    assiette.setPointerCapture(e.pointerId);
    assiette.classList.add('tient');
  });
  assiette.addEventListener('pointermove', (e) => {
    if (!centre) return;
    const a = angle(e);
    let d = a - dernier;
    if (d > 180) d -= 360; if (d < -180) d += 360;
    const t = performance.now();
    vitesse = d / Math.max(t - t0, 1);
    t0 = t; dernier = a;
    tour.set(bord, (tour.get(bord) || 0) + d);
    visibles.add(bord);
    peindre();
  });
  const lacher = () => {
    if (!centre) return;
    centre = null;
    assiette.classList.remove('tient');
    let v = Math.max(-1.5, Math.min(1.5, vitesse)) * 16; // degrés par image
    const glisse = () => {
      v *= 0.94;
      if (Math.abs(v) < 0.05) return; // l'élan s'éteint : pas de boucle
      tour.set(bord, (tour.get(bord) || 0) + v);
      peindre();
      elan = requestAnimationFrame(glisse);
    };
    elan = requestAnimationFrame(glisse);
  };
  assiette.addEventListener('pointerup', lacher);
  assiette.addEventListener('pointercancel', lacher);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
