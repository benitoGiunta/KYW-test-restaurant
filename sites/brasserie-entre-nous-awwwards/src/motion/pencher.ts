// Pilote du concept « Se pencher » : une seule variable, la proximité de l'axe (--lean, 0 repos, 1 penché).
// Sources : distance du pointeur à l'axe, défilement du hero, intro, respiration de repos (idle).
// Le hero resserre la largeur (axe wdth d'Archivo) des mots ENTRE et NOUS et les rapproche de l'axe ;
// au pied, NOUS rejoint ENTRE quand on arrive en bas de page. Aucun code DOM au niveau du module.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, ease, isMobile, isTouch, prefersReducedMotion } from '../engine';
import { idle, startIdle } from './idle';

gsap.registerPlugin(ScrollTrigger);

type Mesure = { dirs: number[]; max: number[]; axe: number };

function mesurerHero(titre: HTMLElement, mots: HTMLElement[]): Mesure {
  titre.style.setProperty('--lean', '0');
  mots.forEach((m) => m.style.setProperty('--dx', '0px'));
  const box = titre.getBoundingClientRect();
  const axe = box.left + box.width / 2;
  const gap = parseFloat(getComputedStyle(document.querySelector('.hero__bas') ?? titre).columnGap) || 32;
  const r0 = mots.map((m) => m.getBoundingClientRect());
  titre.style.setProperty('--lean', '1');
  const w1 = mots.map((m) => m.getBoundingClientRect().width);
  titre.style.setProperty('--lean', '0');
  const mobile = isMobile();
  const dirs = [1, -1];
  const max = r0.map((r, i) => {
    if (mobile) return Math.max(0, Math.abs(axe - (i === 0 ? r.left + w1[i] / 2 : r.right - w1[i] / 2)) * 0.55);
    return Math.max(0, i === 0 ? axe - gap / 2 - (r.left + w1[i]) : r.right - w1[i] - (axe + gap / 2));
  });
  return { dirs, max, axe };
}

export function startPencher() {
  startIdle();
  const reduit = prefersReducedMotion();

  onPage(({ intro }) => {
    const nettoyages: (() => void)[] = [];

    // Hero : la signature
    const titre = document.querySelector<HTMLElement>('[data-pencher="hero"]');
    const mots = titre ? [...titre.querySelectorAll<HTMLElement>('[data-mot]')] : [];
    if (titre && mots.length === 2 && !reduit) {
      const hero = titre.closest<HTMLElement>('.hero') ?? titre;
      let m = mesurerHero(titre, mots);
      const etat = { scroll: 0, intro: 0, pointeur: 0 };
      const tactile = isTouch();
      const tick = () => {
        // pointeur : plus il approche de l'axe, plus les mots se penchent (retard de idle.ts)
        if (!tactile && idle.px >= 0) {
          const d = Math.min(1, Math.abs(idle.x + 0.5 - m.axe / innerWidth) * 2.2);
          etat.pointeur += ((1 - d) * (1 - d) * 0.5 - etat.pointeur) * 0.08;
        }
        const repos = 0.016 * (1 - Math.cos(idle.t * 0.6)); // respiration lente, environ 1 % de largeur
        const vitesse = tactile ? Math.abs(idle.y) * 0.25 : 0;
        const lean = gsap.utils.clamp(0, 1, etat.scroll * 0.85 + etat.intro + etat.pointeur + repos + vitesse);
        titre.style.setProperty('--lean', lean.toFixed(4));
        mots.forEach((mot, i) => mot.style.setProperty('--dx', `${(lean * m.max[i] * m.dirs[i]).toFixed(2)}px`));
      };
      const st = ScrollTrigger.create({
        // actif tant que le hero est visible (pause hors écran) ; le penché suit la part du hero déjà défilée
        trigger: hero, start: 'top bottom', end: 'bottom top',
        onUpdate: (s) => { etat.scroll = gsap.utils.clamp(0, 1, s.scroll() / (hero.offsetHeight || 1)); },
        onToggle: (s) => (s.isActive ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)),
        onRefreshInit: () => { gsap.ticker.remove(tick); },
        onRefresh: (s) => { m = mesurerHero(titre, mots); if (s.isActive) gsap.ticker.add(tick); },
      });
      gsap.ticker.add(tick);
      // Intro : les deux voix se penchent l'une vers l'autre puis se rasseyent ; l'axe se trace.
      intro.fromTo(hero, { '--axe': 0 }, { '--axe': 1, duration: 1.2, ease: ease.out }, 0);
      intro.to(etat, { intro: 0.45, duration: 0.55, ease: ease.soft }, 0.1);
      intro.to(etat, { intro: 0, duration: 1.1, ease: ease.out }, 0.65);
      nettoyages.push(() => { gsap.ticker.remove(tick); st.kill(); });
    }

    // Pied : NOUS rejoint ENTRE, l'axe entre eux s'efface
    const pied = document.querySelector<HTMLElement>('[data-pencher="pied"]');
    const nous = pied?.querySelectorAll<HTMLElement>('[data-mot]')[1];
    if (pied && nous && !reduit) {
      let libre = 0;
      const mesurer = () => {
        nous.style.setProperty('--dx', '0px');
        libre = Math.max(0, pied.getBoundingClientRect().right - nous.getBoundingClientRect().right);
      };
      mesurer();
      const appliquer = (p: number) => {
        const ecart = 1 - p;
        nous.style.setProperty('--dx', `${(ecart * libre).toFixed(1)}px`);
        pied.style.setProperty('--axe-pied', ecart.toFixed(3));
      };
      const st = ScrollTrigger.create({
        trigger: pied, start: 'top bottom', end: 'bottom 75%', scrub: 0.6,
        onRefreshInit: () => nous.style.setProperty('--dx', '0px'),
        onRefresh: (s) => { mesurer(); appliquer(s.progress); },
        onUpdate: (s) => appliquer(s.progress),
      });
      appliquer(st.progress);
      nettoyages.push(() => st.kill());
    }

    return () => nettoyages.forEach((f) => f());
  });
}
