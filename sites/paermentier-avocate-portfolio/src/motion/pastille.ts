// Pastille Rendez-vous : noire sur un aplat turquoise, turquoise sur le noir. L'aplat est lu sous la pastille
// (elementsFromPoint ignore les calques sans pointeur : lamelles, affiches inactives).
// Bureau : elle s'efface tant qu'un autre lien d'appel est déjà à l'écran. Téléphone : la barre reste.
import { onPage, onScroll, isMobile } from '../engine';

/** Un lien d'appel du contenu ou du pied est-il réellement visible (hors calque de lamelles et affiches inactives) ? */
const appelVisible = () =>
  [...document.querySelectorAll<HTMLElement>('main a[href^="tel:"], .footer a[href^="tel:"]')].some((a) => {
    if (a.closest('.lamelles') || !a.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    const r = a.getBoundingClientRect();
    return r.bottom > 0 && r.top < innerHeight && r.width > 0;
  });

onPage(() => {
  const pastille = document.querySelector<HTMLElement>('.pastille');
  if (!pastille) return;
  let rang = 0;
  const lire = () => {
    rang = 0;
    pastille.toggleAttribute('data-cachee', !isMobile() && appelVisible());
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
