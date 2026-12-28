// El Greco · mouvement (R10). Tout le contenu est visible sans ce script :
// les états de départ ne sont posés que sous `html.motion` (script inline du <head>,
// absent en prefers-reduced-motion, retiré si ce module ne s'exécute pas).
declare global { interface Window { __mvt?: boolean } }
window.__mvt = true;

const html = document.documentElement;
const motion = html.classList.contains('motion');

// 1. Accueil : le « Réserver » d'en-tête reste caché tant que la scène et son propre bouton sont à l'écran (R16).
const scene = document.querySelector<HTMLElement>('.page-accueil .badigeon');
if (scene) {
  new IntersectionObserver(([e]) => document.body.classList.toggle('scene-passee', !e.isIntersecting), {
    rootMargin: '-45% 0px 0px 0px',
  }).observe(scene);
}

// 2. Révélation au défilement : les traits et touches de lavis se peignent une fois, de gauche à droite.
const cibles = document.querySelectorAll<HTMLElement>('.trait, .touche-plat, .vedette__prix, .plan__dessin, .famille');
if (motion && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) if (e.isIntersecting) { e.target.classList.add('peint'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -12% 0px' });
  cibles.forEach((c) => io.observe(c));
} else {
  cibles.forEach((c) => c.classList.add('peint'));
}

// 3. Signature : sur la carte, la touche de lavis de l'index glisse sous la famille en cours de lecture.
const index = document.querySelector<HTMLElement>('.index');
const touche = index?.querySelector<HTMLElement>('.index__touche');
if (index && touche) {
  const liens = new Map<string, HTMLAnchorElement>();
  index.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => liens.set(a.hash.slice(1), a));
  let actif: HTMLAnchorElement | undefined;

  const placer = () => {
    if (!actif) return;
    const li = actif.parentElement as HTMLElement;
    if (!li.offsetParent) { touche.classList.remove('pose'); return; } // famille masquée par le filtre
    // largeur du texte du lien (le lien est un bloc pleine colonne en bureau)
    const r = document.createRange(); r.selectNodeContents(actif);
    const rt = r.getBoundingClientRect(), rl = li.getBoundingClientRect();
    touche.style.setProperty('--x', `${li.offsetLeft + rt.left - rl.left}px`);
    touche.style.setProperty('--y', `${li.offsetTop + li.offsetHeight}px`);
    touche.style.setProperty('--w', `${rt.width}px`);
    touche.classList.add('pose');
    if (index.scrollWidth > index.clientWidth + 2) {
      index.scrollTo({ left: Math.max(0, li.offsetLeft - 24), behavior: motion ? 'smooth' : 'auto' });
    }
  };
  const activer = (a?: HTMLAnchorElement) => {
    if (!a || a === actif) return;
    actif?.removeAttribute('aria-current');
    actif = a;
    a.setAttribute('aria-current', 'location');
    placer();
  };

  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) if (e.isIntersecting) activer(liens.get((e.target as HTMLElement).id));
  }, { rootMargin: '-30% 0px -60% 0px' });
  document.querySelectorAll<HTMLElement>('.famille').forEach((f) => io.observe(f));

  index.addEventListener('click', (ev) => {
    const a = (ev.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a) return;
    const f = document.getElementById(a.hash.slice(1));
    if (f instanceof HTMLDetailsElement) f.open = true; // famille repliée : on l'ouvre avant d'y aller
    activer(a);
  });
  document.querySelector('.filtre')?.addEventListener('change', () => requestAnimationFrame(() => {
    // la famille lue vient d'être masquée par le filtre : la touche part sur la première famille visible
    if (actif && !actif.parentElement?.offsetParent) {
      actif.removeAttribute('aria-current'); actif = undefined;
      activer([...liens.values()].find((a) => a.parentElement?.offsetParent));
    } else placer();
  }));
  addEventListener('resize', () => requestAnimationFrame(placer), { passive: true });
  document.fonts?.ready.then(placer);
}

export {};
