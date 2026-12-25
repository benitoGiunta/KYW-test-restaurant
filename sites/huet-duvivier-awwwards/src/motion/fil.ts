// Module pilote « Le fil » : une variable par porteur du concept.
//   --h   (0 à 1) sur .hero    : le fil du hero se tend à l'intro (nom → portrait)
//   --fil (0 à 1) sur .relais  : le fil des trois maillons se trace au défilement (scrub)
//   x du .hero__noeud          : un nœud passe le long du fil quand le visiteur ne fait rien,
//                                suit le pointeur au survol du hero, s'arrête en 5 s au plus.
// Une seule horloge (gsap.ticker) ; état statique (fil complet) = valeur CSS par défaut, hors .motion.
import { gsap } from 'gsap';
import { ease, isTouch, onPage, onScroll, prefersReducedMotion } from '../engine';

const ATTENTE = 0.6; // s après la dernière interaction avant que le nœud reparte
const COURSE = 3; // s de course ; avec le freinage (≈ 1,6 s) le mouvement dure moins de 5 s (WCAG 2.2.2)
const VITESSE = 0.24; // fraction du fil par seconde

function repos(hero: HTMLElement) {
  const fil = hero.querySelector<HTMLElement>('.hero__fil');
  const noeud = hero.querySelector<HTMLElement>('.hero__noeud');
  if (!fil || !noeud) return () => {};
  const setX = gsap.quickSetter(noeud, 'x', 'px');
  const wrap = gsap.utils.wrap(0, 1);
  let largeur = fil.offsetWidth;
  let n = 0.08; // position sur le fil (0 à 1)
  let v = 0;
  let calme = 0; // secondes depuis la dernière interaction
  let cible: number | null = null; // position visée par le pointeur
  let visible = true;
  const reveil = () => { calme = 0; };
  const pointeur = (e: PointerEvent) => {
    reveil();
    if (isTouch()) return;
    const r = fil.getBoundingClientRect();
    if (e.clientY < r.top - 260 || e.clientY > r.bottom + 260) { cible = null; return; }
    cible = gsap.utils.clamp(0, 1, (e.clientX - r.left) / r.width);
  };
  const tick = (_t: number, dt: number) => {
    if (!visible) return;
    const s = Math.min(dt, 64) / 1000;
    calme += s;
    if (cible !== null && calme < ATTENTE) {
      n += (cible - n) * Math.min(1, s * 8); // le pointeur tend le fil
      v = 0;
    } else {
      cible = null;
      const voulue = calme > ATTENTE && calme < ATTENTE + COURSE ? VITESSE : 0;
      v += (voulue - v) * Math.min(1, s * 3);
      if (voulue === 0 && v < 0.002) v = 0; // arrêt franc, sinon la dérive ne s'annule jamais
      n = wrap(n + v * s);
    }
    setX(n * (largeur + noeud.offsetWidth) - noeud.offsetWidth);
  };
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(hero);
  const ro = new ResizeObserver(() => { largeur = fil.offsetWidth; });
  ro.observe(fil);
  const offScroll = onScroll(reveil);
  addEventListener('pointermove', pointeur, { passive: true });
  addEventListener('keydown', reveil);
  addEventListener('touchstart', reveil, { passive: true });
  gsap.ticker.add(tick);
  return () => {
    gsap.ticker.remove(tick);
    io.disconnect(); ro.disconnect(); offScroll();
    removeEventListener('pointermove', pointeur);
    removeEventListener('keydown', reveil);
    removeEventListener('touchstart', reveil);
  };
}

export function initFil() {
  onPage(({ intro }) => {
    if (prefersReducedMotion()) return;
    const hero = document.querySelector<HTMLElement>('.hero');
    if (hero) intro.fromTo(hero, { '--h': 0 }, { '--h': 1, duration: 1.2, ease: ease.inOut }, 0.1);
    document.querySelectorAll<HTMLElement>('.relais').forEach((r) => {
      gsap.fromTo(r, { '--fil': 0 }, {
        '--fil': 1, ease: 'none',
        scrollTrigger: { trigger: r, start: 'top 82%', end: 'bottom 80%', scrub: 0.6, invalidateOnRefresh: true },
      });
    });
    return hero ? repos(hero) : undefined;
  });
}
