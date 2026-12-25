// d15 · L'arche qui s'ouvre (signature de l'accueil, code M2). Chargé par motion/gsap.ts pour data-motion="arche".
// Bureau (>= 1024 px, mouvement permis) : la section porte `est-epinglee` (posée avant le premier rendu par le
// script en ligne de pages/index.astro) ; un seul tween scrubé fait passer --o de 0 à 1 sur la course collante
// (120vh), et le canvas trace le double liseré prune au bord de la fenêtre : le pas entre les deux traits se
// resserre de 16 à 9 px en s'ouvrant, et respire d'un pixel au repos (arrêté hors écran). Ailleurs : rien
// (arche ouverte, liseré CSS fixe).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Fenêtre de départ : 68 % de la hauteur d'écran (bornée par l'arche pleine), au rapport 3:4 (cf. --h0 / --w0).
const MARGE = 24; // débord du canvas autour de la figure (inset: -24px)

function lisere(canvas: HTMLCanvasElement, fig: HTMLElement) {
  const ctx = canvas.getContext('2d');
  const couleur = getComputedStyle(fig).getPropertyValue('--c-accent').trim() || '#7A2E5C';
  const st = { o: 0, trace: 0, souffle: 0, h0: 0 };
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
    const H0 = st.h0 || Math.min(window.innerHeight * 0.4, H), W0 = H0 * 0.75;
    const w = W0 + st.o * (W - W0);
    const h = H0 + st.o * (H - H0);
    // Révision final2 (F1) : le second trait reste calé sur la découpe (6 à 9 px), à toutes les étapes.
    const pas = 6 + 3 * (1 - st.o) + st.souffle * 0.6;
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
    // Révision final3 (F2) : le seuil ferme le dessin de la porte (arche entière dès 0 %), tracé après les piédroits.
    const ts = Math.min(1, Math.max(0, (st.trace - 0.5) / 0.5));
    if (ts > 0) {
      const cx = MARGE + W / 2, base = MARGE + H - 0.75, demi = (w / 2 + pas + 10) * ts;
      ctx.setLineDash([]);
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(cx - demi, base); ctx.lineTo(cx + demi, base); ctx.stroke();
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
    fenetre(h0: number) { st.h0 = h0; taille(); },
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
    // Révision 2 : le h1 se range (échelle) au lieu de s'effacer. On mesure sa hauteur à l'échelle 1 (--h1h, qui
    // place la ligne commune sous le h1 rangé) puis la fenêtre de départ --h0 : sous le h1 entier, avec 2 rem d'air.
    const h1 = section.querySelector<HTMLElement>('h1');
    const scene = section.querySelector<HTMLElement>('.ouverture__scene');
    const mesurer = () => {
      if (!h1 || !scene) return;
      const h1h = h1.offsetHeight;
      section.style.setProperty('--h1h', `${h1h}px`);
      // Révision finale : fenêtre de départ à 68 % de l'écran (jamais plus que l'arche pleine), au rapport 3:4.
      const fr = fig.getBoundingClientRect();
      const h0 = Math.max(160, Math.min(window.innerHeight * 0.68, fr.height));
      section.style.setProperty('--h0', `${Math.round(h0)}px`);
      lis.fenetre(Math.round(h0));
    };
    mesurer();
    ScrollTrigger.addEventListener('refreshInit', mesurer);
    const poser = () => {
      // En haut de page, l'arche est fermée quoi que dise le lissage du scrub (un tween de retour peut encore tourner
      // après le saut en haut : h1 effacé ~0,5 s, FAIL h1-accueil intermittent du contrôle en parallèle).
      if (window.scrollY <= 1) etat.o = 0;
      section.style.setProperty('--o', etat.o.toFixed(4));
      lis.poser(Math.min(1, etat.o / 0.4));
      // Révision final3 : le lien de la porte fermée n'existe (visible, focalisable) qu'une fois la porte fermée.
      section.classList.toggle('est-signee', etat.o > 0.93);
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
      ScrollTrigger.removeEventListener('refreshInit', mesurer);
      section.style.removeProperty('--h1h');
      section.style.removeProperty('--h0');
      tw.scrollTrigger?.kill();
      tw.kill();
      lis.arreter();
      section.classList.remove('est-epinglee', 'est-signee');
      section.style.removeProperty('--o');
    };
  });
  // Sous 1024 px : disposition ouverte, le filet du script en ligne n'a plus rien à retirer.
  mm.add('(max-width: 1023px), (prefers-reduced-motion: reduce)', () => {
    section.classList.add('est-pilotee');
    section.classList.remove('est-epinglee');
  });
}
