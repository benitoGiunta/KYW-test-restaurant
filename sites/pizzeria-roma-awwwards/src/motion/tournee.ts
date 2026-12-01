// Module pilote « La tournée » (patterns.md § 1). Une variable : l'angle de la camionnette sur le cadran.
// Il avance à l'horloge (un tour en 20 s, état de repos), accélère avec la vitesse de défilement et se penche vers le pointeur.
// Tout ce qui porte le concept le lit : la camionnette (rotation), les quartiers qu'elle dessert (points allumés à son passage),
// les listes de quartiers (survol = point visé). Le dessin du cadran (anneaux, graduations, points, du centre vers l'extérieur)
// est le verbe « rayonner » ; les compteurs 12 et 4 comptent les points qui s'allument.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, prefersReducedMotion, ease } from '../engine';
import { idle, startIdle } from './idle';

const DEPART = 255; // angle de repos de la camionnette (Cadran.astro), en degrés depuis midi
const VITESSE = 18; // degrés par seconde : un tour en 20 s
let angle = 0;

const compter = (el: HTMLElement, duree: number) => {
  const n = Number(el.dataset.compte); const o = { v: 0 };
  return gsap.to(o, { v: n, duration: duree, ease: 'none', onStart: () => { el.textContent = '0'; }, onUpdate: () => { el.textContent = String(Math.round(o.v)); } });
};

function dessin(cad: HTMLElement, compteurs: HTMLElement[]) {
  const q = (s: string) => cad.querySelectorAll<SVGElement>(s);
  const tl = gsap.timeline({ paused: true, defaults: { ease: ease.out } });
  const centre = cad.querySelector('.cadran__centre');
  if (centre) tl.from(centre, { scale: 0.6, autoAlpha: 0, duration: 1.2 }, 0);
  tl.fromTo(q('.cadran__anneau--0, .cadran__anneau--2'), { strokeDasharray: '100 100', strokeDashoffset: 100 },
    { strokeDashoffset: 0, duration: 1.3, stagger: 0.12, clearProps: 'strokeDasharray,strokeDashoffset' }, 0.1)
    .from(q('.cadran__anneau--3'), { scale: 0.86, autoAlpha: 0, svgOrigin: '300 300', duration: 1.2 }, 0.35)
    .from(q('.cadran__grad'), { autoAlpha: 0, duration: 0.25, stagger: 0.006 }, 0.3)
    .from(q('.cadran__points--2 circle'), { scale: 0, transformOrigin: '50% 50%', duration: 0.6, stagger: 0.07 }, 0.55)
    .from(q('.cadran__points--3 circle'), { scale: 0, transformOrigin: '50% 50%', duration: 0.6, stagger: 0.12 }, 1.35)
    .from(q('.cadran__camion'), { scale: 0, transformOrigin: '50% 50%', duration: 0.8 }, 1.4)
    .from(cad.querySelectorAll('.cadran__numero'), { scale: 0, duration: 0.9 }, 0.7);
  if (compteurs[0]) tl.add(compter(compteurs[0], 0.07 * 11 + 0.3), 0.6);
  if (compteurs[1]) tl.add(compter(compteurs[1], 0.12 * 3 + 0.3), 1.4);
  return tl;
}

export function startTournee() {
  startIdle();
  onPage(({ intro }) => {
    const cadrans = [...document.querySelectorAll<HTMLElement>('[data-cadran]')];
    if (!cadrans.length) return;
    const reduit = prefersReducedMotion();
    const offs: (() => void)[] = [];
    for (const cad of cadrans) {
      const section = cad.closest('section');
      const compteurs = section ? [...section.querySelectorAll<HTMLElement>('[data-compte]')] : [];
      const orbite = cad.querySelector<SVGGElement>('.cadran__orbite');
      const points = [...cad.querySelectorAll<SVGCircleElement>('.cadran__points--2 circle')];
      // Survol d'un quartier : son point s'allume sur le cadran (décor, la liste reste lisible sans).
      const listes = section?.querySelectorAll<HTMLElement>('[data-i]') ?? [];
      const vise = (e: Event) => { const i = Number((e.currentTarget as HTMLElement).dataset.i); points[i]?.classList.add('is-vise'); };
      const quitte = () => points.forEach((p) => p.classList.remove('is-vise'));
      listes.forEach((li) => { li.addEventListener('pointerenter', vise); li.addEventListener('pointerleave', quitte); });
      offs.push(() => listes.forEach((li) => { li.removeEventListener('pointerenter', vise); li.removeEventListener('pointerleave', quitte); }));
      if (reduit || !orbite) continue;
      const tl = dessin(cad, compteurs);
      if (cad.getBoundingClientRect().top < innerHeight * 0.85) intro.add(() => { tl.play(); }, 0.15);
      else { const d = ScrollTrigger.create({ trigger: cad, start: 'top 85%', once: true, onEnter: () => { tl.play(); } }); offs.push(() => d.kill()); }
      // Horloge unique : la camionnette tourne tant que le cadran est à l'écran.
      const tick = () => {
        const dt = gsap.ticker.deltaRatio() / 60;
        angle = (angle + dt * VITESSE * (1 + idle.v * 5)) % 360;
        const a = angle + idle.x * 24;
        orbite.style.rotate = `${a.toFixed(2)}deg`;
        const pos = (DEPART + a) % 360;
        points.forEach((p, i) => {
          const d = Math.abs(((i * 30 + 15 - pos + 540) % 360) - 180);
          p.classList.toggle('is-passe', d < 14);
        });
      };
      const st = ScrollTrigger.create({ trigger: cad, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)) });
      if (st.isActive) gsap.ticker.add(tick);
      offs.push(() => { gsap.ticker.remove(tick); st.kill(); });
    }
    return () => offs.forEach((f) => f());
  });
}
