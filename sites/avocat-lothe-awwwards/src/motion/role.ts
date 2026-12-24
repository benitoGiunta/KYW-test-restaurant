// Module pilote du concept « Le rôle ». Une variable : l'appel en cours (index du lieu) et le temps
// qui reste avant l'appel suivant (p, de 0 à 1). Elle est distribuée au titre du hero (le lieu se lève
// et prend sa place), au filet sous le titre (il se remplit jusqu'à l'appel suivant) et au registre de
// l'accueil (la ligne appelée porte la marque). Pointeur : survoler le titre suspend l'appel (lecture).
// Le bouton [data-role-pause] (clavier, toucher) arrête et reprend la rotation (WCAG 2.2.2).
// État de repos : le filet avance et les lieux se succèdent sans action du visiteur, en pause hors écran,
// arrêtés en mouvement réduit. Une seule horloge : gsap.ticker.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, onPage, prefersReducedMotion } from '../engine';

const APPEL = 3.2; // secondes entre deux appels

export function initRole() {
  onPage(({ intro }) => {
    const hero = document.querySelector<HTMLElement>('[data-role-hero]');
    if (!hero) return;
    const lieux = [...hero.querySelectorAll<HTMLElement>('[data-lieu]')];
    const fixe = hero.querySelector<HTMLElement>('.hero__ligne:not(.hero__lieux) .hero__in');
    const art = hero.querySelector<HTMLElement>('[data-art]');
    const filet = hero.querySelector<HTMLElement>('.hero__filet');
    const lignes = [...document.querySelectorAll<HTMLElement>('[data-role-ligne]')];
    const nom = (el: Element | null) => el?.textContent?.trim() ?? '';
    let i = 0;

    const marquer = () => {
      const n = nom(lieux[i]);
      lignes.forEach((li) => li.classList.toggle('is-appele', nom(li.querySelector('.lieu')) === n));
    };
    marquer();
    if (prefersReducedMotion() || !fixe || !filet || lieux.length < 2) return;

    // Le pilote prend la main : le secours CSS (animation lv-secours) ne doit plus écraser --lv.
    [fixe, ...lieux].forEach((el) => { el.style.animation = 'none'; });
    gsap.set(filet, { '--p': 0 });

    let p = 0;
    let started = false;
    let lecture = false;
    let vuHero = true;
    let vuRole = false;

    // Intro : les lignes du titre se lèvent l'une après l'autre (comparaître).
    intro.to([fixe, lieux[0]], { '--lv': 0, duration: 0.9, stagger: 0.08, ease: ease.out }, 0.05);
    intro.call(() => { started = true; }, [], 0.3);

    const appel = (anime: boolean) => {
      const cur = lieux[i];
      i = (i + 1) % lieux.length;
      const nxt = lieux[i];
      const a = nxt.dataset.artDe ?? '';
      marquer();
      if (!anime) {
        gsap.set(cur, { visibility: 'hidden', '--lv': 1 });
        gsap.set(nxt, { visibility: 'visible', '--lv': 0 });
        if (art) art.textContent = a;
        return;
      }
      gsap.timeline()
        .to(cur, { '--lv': -1, duration: 0.7, ease: ease.inOut })
        .set(cur, { visibility: 'hidden', '--lv': 1 })
        .set(nxt, { visibility: 'visible', '--lv': 1 }, 0.2)
        .to(nxt, { '--lv': 0, duration: 0.8, ease: ease.out }, 0.2);
      if (art && art.textContent !== a) {
        gsap.timeline()
          .to(art, { opacity: 0, duration: 0.2, ease: ease.soft })
          .call(() => { art.textContent = a; })
          .to(art, { opacity: 1, duration: 0.3, ease: ease.soft });
      }
    };

    ScrollTrigger.create({ trigger: hero, start: 'top bottom', end: 'bottom top', onToggle: (s) => { vuHero = s.isActive; } });
    const registre = lignes[0]?.closest('section');
    if (registre) ScrollTrigger.create({ trigger: registre, start: 'top bottom', end: 'bottom top', onToggle: (s) => { vuRole = s.isActive; } });

    const lire = () => { lecture = true; };
    const relacher = () => { lecture = false; };
    hero.addEventListener('pointerenter', lire);
    hero.addEventListener('pointerleave', relacher);

    const bouton = document.querySelector<HTMLButtonElement>('[data-role-pause]');
    let arret = false;
    const basculer = () => {
      arret = !arret;
      if (bouton) bouton.textContent = arret ? 'Reprendre le défilement' : 'Mettre en pause';
    };
    bouton?.addEventListener('click', basculer);

    const tick = () => {
      if (!started || arret || lecture || !(vuHero || vuRole)) return;
      p += gsap.ticker.deltaRatio(60) / 60 / APPEL;
      if (p >= 1) { p = 0; appel(vuHero); }
      filet.style.setProperty('--p', p.toFixed(4));
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      hero.removeEventListener('pointerenter', lire);
      hero.removeEventListener('pointerleave', relacher);
      bouton?.removeEventListener('click', basculer);
    };
  });
}
