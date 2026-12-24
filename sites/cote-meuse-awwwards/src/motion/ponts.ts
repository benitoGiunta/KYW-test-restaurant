// Module pilote « Trois ponts ». Une variable : la profondeur dans le bateau (progression du défilement),
// distribuée à tout ce qui porte le concept : la jauge des ponts (remplissage, crans, nom et couleur du pont
// courant), la ligne de flottaison du hero (état de repos : le courant passe sous la coque à quai, le pointeur
// le presse ou le calme) et l'intro du hero (le titre monte d'un cran, comme on embarque).
// Une seule horloge : onScroll (Lenis sur gsap.ticker) et gsap.ticker. Aucun code DOM au niveau module.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, isTouch, onPage, onScroll, prefersReducedMotion, scrollState } from '../engine';

const NOMS = { jour: 'Pont supérieur', teck: 'Pont intermédiaire', cale: 'Pont inférieur' } as const;
type Ton = keyof typeof NOMS;
const tonDe = (el: Element): Ton => (el.classList.contains('tone-cale') ? 'cale' : el.classList.contains('tone-teck') ? 'teck' : 'jour');

/** Jauge des ponts : se remplit à la descente, cran à chaque changement de pont, nomme le pont sous elle. */
function jauge() {
  const root = document.getElementById('jauge');
  const plein = root?.querySelector<HTMLElement>('.jauge__plein');
  const crans = root?.querySelector<HTMLElement>('.jauge__crans');
  const nom = root?.querySelector<HTMLElement>('.jauge__txt');
  if (!root || !plein || !crans || !nom) return;
  const sections = [...document.querySelectorAll<HTMLElement>('main section[class*="tone-"], .pied')];
  let bornes: { ton: Ton; top: number }[] = [];
  let courant: Ton | null = null;

  const mesurer = () => {
    const limite = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    bornes = sections.map((s) => ({ ton: tonDe(s), top: s.getBoundingClientRect().top + scrollY }));
    // Un cran par changement de pont, placé là où la limite passe au milieu de l'écran.
    crans.replaceChildren(...bornes.filter((b, i) => i > 0 && b.ton !== bornes[i - 1].ton).map((b) => {
      const c = document.createElement('span');
      c.style.top = `${gsap.utils.clamp(0, 100, ((b.top - innerHeight / 2) / limite) * 100)}%`;
      return c;
    }));
  };
  const maj = () => {
    const s = scrollState();
    const pageCourte = document.documentElement.scrollHeight - innerHeight < 4;
    gsap.set(plein, { scaleY: pageCourte ? 0 : gsap.utils.clamp(0, 1, s.progress) });
    const milieu = scrollY + innerHeight / 2;
    let ton: Ton = bornes[0]?.ton ?? 'jour';
    for (const b of bornes) if (b.top <= milieu) ton = b.ton;
    if (ton === courant) return;
    const premier = courant === null;
    courant = ton;
    root.dataset.ton = ton;
    nom.textContent = NOMS[ton];
    if (!premier && !prefersReducedMotion()) gsap.fromTo(nom, { autoAlpha: 0, yPercent: -40 }, { autoAlpha: 1, yPercent: 0, duration: 0.5, ease: ease.soft });
  };
  mesurer();
  maj();
  const off = onScroll(maj);
  const st = ScrollTrigger.create({ onRefresh: () => { mesurer(); maj(); } });
  return () => { off(); st.kill(); };
}

/** Le courant de la Meuse passe sous la flottaison 5 s à l'arrivée, puis seulement quand le pointeur bouge (pas de boucle sans fin). */
function startIdle(chemin: SVGPathElement, cadre: Element) {
  if (prefersReducedMotion()) return;
  const periode = 120; // unités du viewBox, la vague du chemin se répète tous les 120
  const boucle = gsap.utils.wrap(-periode * 4, 0);
  let x = 0;
  let presse = 1; // influence du pointeur : 0,6 à gauche, 2 à droite du hero
  let cible = 1;
  let visible = true;
  let reste = 5000; // ms de courant avant l'arrêt
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(cadre);
  const tick = (_t: number, dt: number) => {
    if (!visible || reste <= 0) return;
    reste -= dt;
    presse += (cible - presse) * 0.05;
    x = boucle(x - (dt / 1000) * 34 * presse * Math.max(0, Math.min(1, reste / 1000)));
    gsap.set(chemin, { x });
  };
  gsap.ticker.add(tick);
  const pointeur = (e: PointerEvent) => { cible = 0.6 + (e.clientX / innerWidth) * 1.4; reste = Math.max(reste, 1200); };
  if (!isTouch()) addEventListener('pointermove', pointeur, { passive: true });
  return () => { gsap.ticker.remove(tick); io.disconnect(); removeEventListener('pointermove', pointeur); };
}

/** Intro du hero : sans rien cacher (LCP), le titre monte d'un cran, la photo se pose, la flottaison se trace. */
function introHero(intro: gsap.core.Timeline) {
  const hero = document.querySelector('.hero');
  if (!hero || prefersReducedMotion()) return;
  const mots = hero.querySelectorAll('.hero__titre span');
  const img = hero.querySelector('.hero__media img');
  const ligne = hero.querySelector('.flottaison');
  intro.to(mots, { '--monte': 0, duration: 1.2, ease: ease.out, stagger: 0.08 }, 0);
  if (img) intro.fromTo(img, { scale: 1.08 }, { scale: 1, duration: 1.6, ease: ease.out, clearProps: 'transform' }, 0);
  if (ligne) intro.fromTo(ligne, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: ease.inOut, clearProps: 'clipPath' }, 0.2);
}

/** Chiffres vrais (24, 44+, 670) : ils se comptent à l'arrivée. Texte final dans le HTML. */
function compteurs() {
  if (prefersReducedMotion()) return;
  document.querySelectorAll<HTMLElement>('[data-compte]').forEach((el) => {
    const fin = parseInt(el.dataset.compte || '0', 10);
    const suffixe = el.textContent?.replace(/[0-9]/g, '') ?? '';
    ScrollTrigger.create({
      trigger: el, start: 'top 88%', once: true,
      onEnter: () => {
        const o = { v: 0 };
        gsap.to(o, { v: fin, duration: 1.4, ease: ease.out, onUpdate: () => { el.textContent = `${Math.round(o.v)}${suffixe}`; } });
      },
    });
  });
}

export function setupPonts() {
  onPage(({ intro }) => {
    const finJauge = jauge();
    const rail = document.querySelector('#jauge .jauge__rail');
    if (rail && !prefersReducedMotion()) intro.fromTo(rail, { scaleY: 0 }, { scaleY: 1, transformOrigin: '50% 0%', duration: 1.2, ease: ease.out, clearProps: 'transform' }, 0.1);
    introHero(intro);
    compteurs();
    const chemin = document.querySelector<SVGPathElement>('.flottaison path');
    const finRepos = chemin ? startIdle(chemin, chemin.closest('.hero') ?? chemin) : undefined;
    return () => { finJauge?.(); finRepos?.(); };
  });
}
