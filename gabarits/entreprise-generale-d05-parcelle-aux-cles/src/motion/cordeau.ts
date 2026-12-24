// Signature « claquer » : à l'entrée de chaque étape ([data-etape]), le cordeau frappe toute la largeur en 0,15 s
// (scaleX expo.out), vibre deux fois (sinus amorti 0,3 s) et se fige ; l'aplat (--ground) change en même temps et
// les photos, posées de travers en attendant, s'alignent sur la ligne.
// Desktop : étape épinglée 40vh, claquage au début du pin. Mobile (≤ 767 px) : pas de pin, claquage quand la ligne
// passe aux deux tiers de l'écran. La première étape (ouverture) claque avec l'intro de la page.
// Reduced motion : rien ne tourne ; lignes tracées et aplats par section (CSS).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, ease, isMobile, prefersReducedMotion } from '../engine';

const ROOT = document.documentElement;
const couleur = (aplat: string) => getComputedStyle(ROOT).getPropertyValue(`--${aplat}`).trim();
// Un seul tween de sol à la fois (défilement rapide sur plusieurs étapes : la dernière demande gagne).
const sol = (c: string) => gsap.to(ROOT, { '--ground': c, duration: 0.25, ease: ease.soft, overwrite: true });

function claquer(section: HTMLElement) {
  const c = section.querySelector<HTMLElement>('[data-cordeau]');
  if (!c || section.classList.contains('is-claque')) { sol(couleur(section.dataset.aplat || 'beton')); return gsap.timeline(); }
  section.classList.add('is-claque');
  const trait = c.querySelector<HTMLElement>('.cordeau__trait');
  const fil = c.querySelector<HTMLElement>('.cordeau__fil');
  const photos = section.querySelectorAll<HTMLElement>('.photo');
  const n = c.querySelector<HTMLElement>('.cordeau__n span span');
  const v = { p: 0 };
  return gsap.timeline()
    .to(ROOT, { '--ground': couleur(section.dataset.aplat || 'beton'), duration: 0.25, ease: ease.soft, overwrite: true }, 0)
    .fromTo(trait, { scaleX: 0 }, { scaleX: 1, duration: 0.15, ease: ease.out }, 0)
    .to(fil, { autoAlpha: 0, duration: 0.1 }, 0.05)
    // Vibration : deux oscillations amorties, 4 px au plus.
    .to(v, { p: 1, duration: 0.3, ease: 'none', onUpdate: () => gsap.set(trait, { y: 4 * Math.sin(v.p * 4 * Math.PI) * (1 - v.p) ** 2 }) }, 0.15)
    .set(trait, { y: 0 })
    // Le numéro, porté par la ligne, arrive avec le claquage.
    .fromTo(n, { autoAlpha: 0, x: -16 }, { autoAlpha: 1, x: 0, duration: 0.25, ease: ease.out }, 0.08)
    .to(photos, { y: 0, rotate: 0, duration: 0.55, ease: ease.out, stagger: 0.06 }, 0.12);
}

export function initCordeau() {
  onPage(({ intro }) => {
    const etapes = gsap.utils.toArray<HTMLElement>('[data-etape]');
    if (!etapes.length || prefersReducedMotion()) return;
    const mobile = isMobile();
    const depart = getComputedStyle(document.body).backgroundColor;
    ROOT.classList.add('sol');
    gsap.set(ROOT, { '--ground': depart });

    // État « avant claquage » : fil tendu, craie absente, photos de travers.
    // L'étape en haut de page au chargement claque avec l'intro, sur son propre aplat, photo déjà droite (LCP).
    const enTete = window.scrollY < 10 ? etapes.find((s) => s.getBoundingClientRect().top < innerHeight * 0.5) : undefined;
    if (enTete) gsap.set(ROOT, { '--ground': couleur(enTete.dataset.aplat || 'beton') });

    etapes.forEach((s) => {
      gsap.set(s.querySelectorAll('.cordeau__trait'), { scaleX: 0 });
      gsap.set(s.querySelectorAll('.cordeau__n span span'), { autoAlpha: 0 });
      if (s === enTete) return;
      gsap.set(s.querySelectorAll('.cordeau__fil'), { autoAlpha: 1 });
      s.querySelectorAll<HTMLElement>('.photo').forEach((p, i) => gsap.set(p, { y: 28, rotate: i % 2 ? 0.7 : -0.6 }));
    });

    etapes.forEach((s, i) => {
      const avant = i > 0 ? couleur(etapes[i - 1].dataset.aplat || 'beton') : depart;
      const retour = () => sol(avant);
      const revenir = () => sol(couleur(s.dataset.aplat || 'beton'));
      if (s === enTete) {
        intro.add(claquer(s), 0.2);
        return;
      }
      const ligne = s.querySelector<HTMLElement>('[data-cordeau]') || s;
      // `data-sans-pin` (fiches de réalisation) : claquage au passage de la ligne, comme en mobile, sans épingler.
      ScrollTrigger.create(mobile || s.hasAttribute('data-sans-pin')
        ? { trigger: ligne, start: 'top 66%', onEnter: () => claquer(s), onEnterBack: revenir, onLeaveBack: retour }
        : { trigger: s, start: 'top top', end: '+=40%', pin: true, onEnter: () => claquer(s), onEnterBack: revenir, onLeaveBack: retour });
    });

    return () => { ROOT.classList.remove('sol'); ROOT.style.removeProperty('--ground'); };
  });
}
