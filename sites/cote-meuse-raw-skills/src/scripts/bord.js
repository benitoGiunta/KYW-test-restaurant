// Mouvement du bord (R10) : révélation des hublots au défilement et interaction « regarder par le hublot ».
// Rien n'est caché sans ce script : il ne pilote que des échelles, rotations et décalages.
const calme = matchMedia('(prefers-reduced-motion: reduce)');

function revele() {
  const cibles = document.querySelectorAll('.hublot, .service, .flottaison');
  if (calme.matches || !('IntersectionObserver' in window)) { cibles.forEach((c) => c.classList.add('vu')); return; }
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) if (e.isIntersecting) { e.target.classList.add('vu'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.2 });
  cibles.forEach((c) => io.observe(c));
}

function regarde() {
  if (calme.matches || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll('.hublot').forEach((h) => {
    let image = 0;
    h.addEventListener('pointerenter', () => h.classList.add('regarde', 'vu'));
    h.addEventListener('pointermove', (ev) => {
      if (image) return;
      image = requestAnimationFrame(() => {
        image = 0;
        const r = h.getBoundingClientRect();
        h.style.setProperty('--px', (((ev.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        h.style.setProperty('--py', (((ev.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
      });
    });
    h.addEventListener('pointerleave', () => {
      h.classList.remove('regarde');
      h.style.removeProperty('--px');
      h.style.removeProperty('--py');
    });
  });
}

revele();
regarde();
