// Pastille Rendez-vous : noire sur un aplat chartreuse, chartreuse sur le noir. L'aplat est lu sous la pastille
// (elementsFromPoint ignore les calques sans pointeur : lamelles, affiches inactives).
import { onPage, onScroll } from '../engine';

onPage(() => {
  const pastille = document.querySelector<HTMLElement>('.pastille');
  if (!pastille) return;
  let rang = 0;
  const lire = () => {
    rang = 0;
    const r = pastille.getBoundingClientRect();
    // Pendant une bascule, l'aplat visible est celui des lamelles : on attend la fin (événement kyw:aplat).
    const lam = document.querySelector('.lamelles.est-visible')?.getBoundingClientRect();
    if (lam && r.bottom > lam.top && r.top < lam.bottom) return;
    const sous = document
      .elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2)
      .find((el) => el !== pastille && !pastille.contains(el));
    const aplat = sous?.closest('.ton-char, .ton-noir, .kyw-footer');
    pastille.dataset.sur = aplat && !aplat.classList.contains('ton-noir') ? 'clair' : 'noir';
  };
  const demander = () => {
    if (!rang) rang = requestAnimationFrame(lire);
  };
  const off = onScroll(demander);
  addEventListener('scroll', demander, { passive: true });
  addEventListener('resize', demander);
  addEventListener('kyw:aplat', demander);
  lire();
  return () => {
    off();
    cancelAnimationFrame(rang);
    removeEventListener('scroll', demander);
    removeEventListener('resize', demander);
    removeEventListener('kyw:aplat', demander);
  };
});
