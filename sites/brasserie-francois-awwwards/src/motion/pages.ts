// Détails de page, tous dans onPage() (nettoyés par le gsap.context de l'engine).
// Calendrier de l'accueil : les mois de saison se remplissent ligne après ligne quand le tableau entre à l'écran,
// comme l'année qui passe ; en mouvement réduit (et sans JS), les cases sont pleines d'emblée.
import { gsap } from 'gsap';
import { onPage, ease, prefersReducedMotion } from '../engine';

export function startPages() {
  onPage(() => {
    if (prefersReducedMotion()) return;
    const cal = document.querySelector<HTMLElement>('.cal');
    if (!cal) return;
    const lignes = [...cal.querySelectorAll<HTMLElement>('.cal__ligne')];
    const tl = gsap.timeline({ paused: true });
    lignes.forEach((l, i) => {
      const cases = l.querySelectorAll('.cal__case.is-on');
      tl.fromTo(cases, { scaleX: 0 }, { scaleX: 1, transformOrigin: '0% 50%', duration: 0.9, ease: ease.out, stagger: 0.05 }, i * 0.12);
    });
    gsap.set(cal.querySelectorAll('.cal__case.is-on'), { scaleX: 0, transformOrigin: '0% 50%' });
    const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { tl.play(); io.disconnect(); } }, { rootMargin: '0px 0px -15% 0px' });
    io.observe(cal);
    return () => io.disconnect();
  });
}
