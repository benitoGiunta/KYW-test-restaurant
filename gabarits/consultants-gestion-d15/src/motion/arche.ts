// d15 · L'arche qui s'ouvre (signature de l'accueil, code M2). Chargé par motion/gsap.ts pour data-motion="arche".
// Bureau (>= 1024 px, mouvement permis) : la section porte `est-epinglee` (posée avant le premier rendu par le
// script en ligne de pages/index.astro) ; un seul tween scrubé fait passer --o de 0 à 1 sur la course collante
// (120vh), et le canvas trace le double liseré prune au bord de la fenêtre : le pas entre les deux traits se
// resserre de 16 à 9 px en s'ouvrant, et respire d'un pixel au repos (arrêté hors écran). Ailleurs : rien
// (arche ouverte, liseré CSS fixe).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const W0 = 240;
const H0 = 320;
const MARGE = 24; // débord du canvas autour de la figure (inset: -24px)

function lisere(canvas: HTMLCanvasElement, fig: HTMLElement) {
  const ctx = canvas.getContext('2d');
  const couleur = getComputedStyle(fig).getPropertyValue('--c-accent').trim() || '#7A2E5C';
  const st = { o: 0, trace: 0, souffle: 0 };
  let W = 0;
  let H = 0;
  let dpr = 1;

  // Arche de la fenêtre (w × h posée au centre bas de la figure), décalée de d vers l'extérieur.
  const chemin = (w: number, h: number, d: number) => {
    const cx = MARGE + W / 2;
    const base = MARGE + H;
    const r = w / 2 + d;
    const cy = base - h + w / 2;
    const p = new Path2D();
    p.moveTo(cx - r, base);
    p.lineTo(cx - r, cy);
    p.arc(cx, cy, r, Math.PI, 0);
    p.lineTo(cx + r, base);
    return { p, long: 2 * (base - cy) + Math.PI * r };
  };

  const dessiner = () => {
    if (!ctx || !W) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W + 2 * MARGE, H + 2 * MARGE);
    const w = W0 + st.o * (W - W0);
    const h = H0 + st.o * (H - H0);
    const pas = 9 + 7 * (1 - st.o) + st.souffle;
    ctx.strokeStyle = couleur;
    ctx.lineCap = 'butt';
    for (const [d, epaisseur, retard] of [[0.5, 1, 0], [pas, 1.5, 0.18]] as const) {
      const { p, long } = chemin(w, h, d);
      const t = Math.min(1, Math.max(0, (st.trace - retard) / (1 - retard)));
      if (t <= 0) continue;
      ctx.lineWidth = epaisseur;
      ctx.setLineDash(t < 1 ? [long * t, long] : []);
      ctx.stroke(p);
    }
  };

  const taille = () => {
    const r = fig.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = r.width;
    H = r.height;
    canvas.width = Math.round((W + 2 * MARGE) * dpr);
    canvas.height = Math.round((H + 2 * MARGE) * dpr);
    dessiner();
  };
  const ro = new ResizeObserver(taille);
  ro.observe(fig);
  taille();

  // Entrée : les deux traits se tracent depuis la base gauche (1,1 s), puis respiration lente tant que visible.
  const entree = gsap.to(st, { trace: 1, duration: 1.1, ease: 'expo.out', delay: 0.15, onUpdate: dessiner });
  let visible = true;
  const respirer = (t: number) => {
    if (!visible) return;
    st.souffle = Math.sin((t * Math.PI * 2) / 6) * 1.1;
    dessiner();
  };
  gsap.ticker.add(respirer);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(fig);

  return {
    poser(o: number) { st.o = o; dessiner(); },
    arreter() { entree.kill(); gsap.ticker.remove(respirer); io.disconnect(); ro.disconnect(); },
  };
}

export function ouvrir(section: HTMLElement) {
  const fig = section.querySelector<HTMLElement>('.ouverture__arche');
  const canvas = section.querySelector<HTMLCanvasElement>('.ouverture__lisere');
  if (!fig || !canvas) { section.classList.remove('est-epinglee'); return; }
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    section.classList.add('est-epinglee', 'est-pilotee');
    const lis = lisere(canvas, fig);
    const etat = { o: 0 };
    const poser = () => {
      section.style.setProperty('--o', etat.o.toFixed(4));
      lis.poser(etat.o);
    };
    const tw = gsap.to(etat, {
      o: 1,
      ease: 'none',
      onUpdate: poser,
      scrollTrigger: {
        trigger: section, start: 'top top', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true,
      },
    });
    poser();
    requestAnimationFrame(() => ScrollTrigger.refresh());
    // Retour brusque en haut (scrollTo(0), touche Début) : finir le lissage tout de suite, sinon le h1 reste effacé
    // une demi-seconde (plus sur machine chargée). La course démarre à 0 : onLeaveBack ne s'y déclenche jamais.
    const enHaut = () => requestAnimationFrame(() => {
      if (window.scrollY > 1) return;
      tw.scrollTrigger?.getTween()?.progress(1);
      tw.progress(0);
      etat.o = 0;
      poser();
    });
    window.addEventListener('scroll', enHaut, { passive: true });
    return () => {
      window.removeEventListener('scroll', enHaut);
      tw.scrollTrigger?.kill();
      tw.kill();
      lis.arreter();
      section.classList.remove('est-epinglee');
      section.style.removeProperty('--o');
    };
  });
  // Sous 1024 px : disposition ouverte, le filet du script en ligne n'a plus rien à retirer.
  mm.add('(max-width: 1023px), (prefers-reduced-motion: reduce)', () => {
    section.classList.add('est-pilotee');
    section.classList.remove('est-epinglee');
  });
}
