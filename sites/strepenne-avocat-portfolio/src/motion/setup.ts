// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// Transition de page : la route (rouge du logo) traverse l'écran de gauche à droite, puis libère la page.
// Sous le pli, le même verbe (jalonner) : la route descend le long des matières, les traits des secteurs se dessinent,
// la barre de rendez-vous s'efface quand le formulaire est à l'écran. Aucun contenu n'est caché.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, onPage, prefersReducedMotion, setLoaderFormat, setTransition } from '../engine';

export function setupMotion() {
  onPage(() => {
    const fins = [jalonner(), tracer(), barre()];
    return () => fins.forEach((f) => f?.());
  });
  setLoaderFormat((p) => String(Math.round(p)).padStart(3, '0'));
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { xPercent: -100, yPercent: 0 }, { xPercent: 0, duration: 0.7, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { xPercent: 100, duration: 0.8, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });
}

// La route descend le long de la liste : sa part parcourue suit le défilement, chaque jalon atteint s'allume.
function jalonner() {
  const liste = document.querySelector<HTMLElement>('[data-jalonnee]');
  if (!liste || prefersReducedMotion()) return;
  const items = [...liste.querySelectorAll<HTMLElement>('.matiere')];
  const poser = (p: number) => {
    liste.style.setProperty('--f', String(p));
    const fait = p * liste.offsetHeight;
    items.forEach((m) => m.classList.toggle('est-passee', p >= 0.999 || m.offsetTop - items[0].offsetTop <= fait));
  };
  liste.classList.add('est-suivie');
  const t = ScrollTrigger.create({ trigger: liste, start: 'top 65%', end: 'bottom 75%', onUpdate: (s) => poser(s.progress), onRefresh: (s) => poser(s.progress) });
  poser(t.progress);
  return () => { liste.classList.remove('est-suivie'); liste.style.removeProperty('--f'); };
}

function tracer() {
  const cibles = [...document.querySelectorAll<HTMLElement>('[data-trace]')];
  if (!cibles.length || prefersReducedMotion()) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
    e.target.classList.add('est-vu');
    io.unobserve(e.target);
  }), { rootMargin: '0px 0px -12% 0px' });
  cibles.forEach((c) => { c.classList.add('a-tracer'); io.observe(c); });
  return () => io.disconnect();
}

function barre() {
  const bar = document.querySelector<HTMLElement>('.rdv-bar');
  const forme = document.getElementById('rendez-vous');
  if (!bar || !forme) return;
  const io = new IntersectionObserver(([e]) => bar.classList.toggle('est-rangee', e.isIntersecting), { rootMargin: '0px 0px -20% 0px' });
  io.observe(forme);
  return () => io.disconnect();
}
