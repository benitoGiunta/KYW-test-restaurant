// Signature « la carte tamponnée » : le geste du tampon encreur, partout où un tampon s'affiche.
// Verbe : situer. Un tampon s'imprime (scale 1,3 → 1, rotation ±6° qui retombe, encre qui se pose),
// le filet de route se trace depuis Namur, la fiche glisse comme une feuille posée sur la carte.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, prefersReducedMotion } from '../engine';

gsap.registerPlugin(ScrollTrigger);

// Angle propre à chaque tampon (stable d'une visite à l'autre) : la main ne tamponne jamais droit.
const angle = (i: number) => [-6, 4, -3, 6, -5, 2, 5, -4, 3, -2, 6, -6][i % 12];

/** Le geste : le tampon descend (plus grand, penché, sans encre), frappe, l'encre se pose. */
export function imprimer(el: Element, i = 0, residu = 0.35) {
  const a = angle(i);
  const encre = el.querySelector('.tampon__encre');
  const tl = gsap.timeline()
    .fromTo(el, { scale: 1.3, rotation: a, autoAlpha: 0, transformOrigin: '50% 50%' },
      { scale: 1, rotation: a * residu, autoAlpha: 1, duration: 0.3, ease: 'power4.in' })
    .to(el, { scale: 1.015, duration: 0.08, yoyo: true, repeat: 1, ease: 'power1.out' });
  // L'encre se pose après la frappe (seulement quand le groupe frappé contient l'encre, sinon conflit d'opacité).
  if (encre) tl.fromTo(encre, { opacity: 0.55 }, { opacity: 1, duration: 0.45, ease: 'power2.out', immediateRender: false }, 0.28);
  return tl;
}

onPage(({ intro }) => {
  const nettoyage: (() => void)[] = [];
  const reduit = prefersReducedMotion();

  // Fiche juridiction : la feuille glisse sur la carte, son tampon frappe à l'arrivée (fondu en mouvement réduit).
  const glisser = (d: HTMLDialogElement) => {
    if (reduit) { gsap.fromTo(d, { opacity: 0 }, { opacity: 1, duration: 0.25, clearProps: 'opacity' }); return; }
    const mobile = matchMedia('(max-width: 767px)').matches;
    gsap.fromTo(d, mobile ? { yPercent: 100 } : { xPercent: 100 },
      { xPercent: 0, yPercent: 0, duration: 0.6, ease: 'expo.out', clearProps: 'transform' });
    const t = d.querySelector('.panneau__tampon .tampon__encre');
    if (t) gsap.delayedCall(0.22, () => imprimer(t, 2, 0));
  };
  const obs = new MutationObserver((ms) => ms.forEach((m) => {
    const d = m.target as HTMLDialogElement;
    if (m.attributeName === 'open' && d.open) glisser(d);
  }));
  document.querySelectorAll('dialog.panneau').forEach((d) => obs.observe(d, { attributes: true, attributeFilter: ['open'] }));
  nettoyage.push(() => obs.disconnect());

  // Mouvement réduit : tampons posés, filets en pointillé (CSS), fiches en fondu ; rien d'autre.
  if (reduit) return () => nettoyage.forEach((f) => f());


  // 1. Accueil : la tournée des douze juridictions. Chaque filet part du cabinet, le tampon frappe à l'arrivée.
  const poses = gsap.utils.toArray<SVGGElement>('.carte .timbre__pose');
  if (poses.length) {
    const tl = gsap.timeline();
    tl.from('.carte__cabinet', { scale: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(3)' }, 0);
    poses.forEach((p, n) => {
      const i = Number(getComputedStyle(p).getPropertyValue('--i')) || n;
      const id = p.closest('[data-jur]')?.getAttribute('data-jur');
      const route = id ? document.querySelector<SVGPathElement>(`.route[data-route="${id}"]`) : null;
      const t = 0.25 + i * 0.09;
      if (route) {
        tl.fromTo(route, { opacity: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.32, ease: 'power2.inOut' }, t)
          .to(route, { opacity: 0, duration: 0.35, clearProps: 'opacity,strokeDashoffset' }, t + 0.5);
      }
      tl.add(imprimer(p, i), t + 0.26);
    });
    tl.from('.carte__ici', { autoAlpha: 0, y: 8, duration: 0.5, ease: 'power3.out' }, 0.2 + poses.length * 0.09);
    intro.add(tl, 0.1);
  }

  // 2. Pages intérieures et 404 : le tampon d'en-tête est frappé avec l'ouverture de la page.
  const tete = document.querySelector('.entete__tampon .tampon__encre');
  if (tete) intro.add(imprimer(tete, 3, 0), 0.35);

  // 3. Tampons des vignettes (cabinet, avocats) : frappés quand ils entrent à l'écran.
  gsap.utils.toArray<Element>('.vignette__tampon .tampon__encre, .personne__tampon .tampon__encre').forEach((el, n) => {
    gsap.set(el, { autoAlpha: 0 });
    const st = ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => imprimer(el, n + 5, 0) });
    nettoyage.push(() => st.kill());
  });

  // 5. Au repos : le point du cabinet bat doucement, en pause hors écran.
  const pouls = document.querySelector<SVGElement>('.carte__pouls');
  if (pouls) {
    const io = new IntersectionObserver(([e]) => pouls.classList.toggle('is-vivant', e.isIntersecting));
    io.observe(pouls.closest('svg')!);
    nettoyage.push(() => io.disconnect());
  }
  return () => nettoyage.forEach((f) => f());
});
