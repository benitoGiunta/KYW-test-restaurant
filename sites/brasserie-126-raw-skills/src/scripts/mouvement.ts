// Mouvement du 126 (R10). Sans JS ni sous prefers-reduced-motion, la classe html.motion n'est jamais posée :
// tout reste peint à l'état final (rayons tracés, pièces en place, pièce courante allumée).
const racine = document.documentElement;
const cibles = document.querySelectorAll<HTMLElement>('.imposte, .corniche, .coupe__pieces, .enfilade');

if (!racine.classList.contains('motion') || !('IntersectionObserver' in window)) {
  cibles.forEach((el) => el.classList.add('est-vue'));
} else {
  // Révélation « une fois » : l'imposte se trace, la corniche se pose, les pièces se bâtissent, la pièce s'allume.
  const io = new IntersectionObserver(
    (entrees) => {
      for (const e of entrees) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('est-vue');
        io.unobserve(e.target);
      }
    },
    { threshold: 0.25, rootMargin: '0px 0px -8% 0px' },
  );
  cibles.forEach((el) => io.observe(el));
  // Filet : rien ne reste caché si l'observateur ne se déclenche pas (impression, onglet en arrière-plan).
  window.addEventListener('beforeprint', () => cibles.forEach((el) => el.classList.add('est-vue')));
}
