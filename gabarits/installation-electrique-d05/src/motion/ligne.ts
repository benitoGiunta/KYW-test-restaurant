// Signature d05 « Ligne de lumière » : la ligne ambrée se trace sur un canvas 2D (pointer-events: none) posé sur la photo,
// relie un à un les points de lumière relevés (en % de l'image) et allume chaque point quand elle l'atteint.
// - premier écran (ouverture de l'accueil, en-têtes intérieurs) : tracé de 1,6 s avec l'intro de la page ;
// - chapitre Annevoie (desktop) : épinglé, la ligne descend vers l'applique, l'applique s'allume (photo exposée) ;
// - toutes les autres lignes : tracé au scrub ; les fils entre sections aussi (SVG, pathLength = 1).
// Reduced motion ou sans JS : le SVG statique de Ligne.astro / Fil.astro reste affiché, rien ne bouge.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, prefersReducedMotion } from '../engine';

type Pt = [number, number];
type Trace = {
  el: HTMLElement; cv: HTMLCanvasElement; cx: CanvasRenderingContext2D;
  pts: Pt[]; px: Pt[]; fr: number[]; total: number; p: number;
  points: { el: HTMLElement; i: number }[]; couleur: string;
};

const MAX_POINTS = 250; // cahier, 390 px : tracé limité à 250 points

function mesurer(t: Trace) {
  const w = t.el.clientWidth, h = t.el.clientHeight;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  t.cv.width = Math.max(1, Math.round(w * dpr));
  t.cv.height = Math.max(1, Math.round(h * dpr));
  t.cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  t.px = t.pts.map(([x, y]) => [(x * w) / 100, (y * h) / 100]);
  let acc = 0;
  const cum = [0];
  for (let i = 1; i < t.px.length; i++) {
    acc += Math.hypot(t.px[i][0] - t.px[i - 1][0], t.px[i][1] - t.px[i - 1][1]);
    cum.push(acc);
  }
  t.total = acc;
  t.fr = cum.map((c) => (acc ? c / acc : 0));
}

function dessiner(t: Trace) {
  const { cx, px } = t;
  cx.clearRect(0, 0, t.cv.width, t.cv.height);
  if (t.p > 0 && px.length > 1 && t.total > 0) {
    const fin = t.p * t.total;
    cx.beginPath();
    cx.moveTo(px[0][0], px[0][1]);
    let parcouru = 0;
    for (let i = 1; i < px.length; i++) {
      const seg = Math.hypot(px[i][0] - px[i - 1][0], px[i][1] - px[i - 1][1]);
      if (parcouru + seg >= fin) {
        const k = seg ? (fin - parcouru) / seg : 1;
        cx.lineTo(px[i - 1][0] + (px[i][0] - px[i - 1][0]) * k, px[i - 1][1] + (px[i][1] - px[i - 1][1]) * k);
        break;
      }
      cx.lineTo(px[i][0], px[i][1]);
      parcouru += seg;
    }
    cx.strokeStyle = t.couleur;
    cx.lineWidth = 2;
    cx.lineJoin = 'round';
    cx.lineCap = 'round';
    cx.stroke();
  }
  // Un point ne s'allume que quand la ligne l'atteint (tolérance d'un demi pour cent).
  for (const pt of t.points) pt.el.classList.toggle('is-on', t.p >= (t.fr[pt.i] ?? 0) - 0.005);
}

function creer(el: HTMLElement): Trace | null {
  const pts = (el.dataset.points || '').trim().split(/\s+/).map((s) => s.split(',').map(Number) as Pt).slice(0, MAX_POINTS);
  if (pts.length < 2 || pts.some((p) => p.some(Number.isNaN))) return null;
  const cv = document.createElement('canvas');
  cv.className = 'ligne__canvas';
  cv.setAttribute('aria-hidden', 'true');
  el.prepend(cv);
  el.classList.add('is-canvas');
  const t: Trace = {
    el, cv, cx: cv.getContext('2d')!, pts, px: [], fr: [], total: 0, p: 0,
    points: [...el.querySelectorAll<HTMLElement>('.point')].map((p) => ({ el: p, i: Number(p.dataset.i) })),
    couleur: getComputedStyle(el).getPropertyValue('--c-accent').trim() || '#e8b65c',
  };
  mesurer(t);
  dessiner(t);
  return t;
}

export function initLigne() {
  if (prefersReducedMotion()) return;
  gsap.registerPlugin(ScrollTrigger);

  onPage(({ intro }) => {
    const traces: Trace[] = [];
    const ro = new ResizeObserver((entries) => {
      for (const e of entries) {
        const t = traces.find((x) => x.el === e.target);
        if (t) { mesurer(t); dessiner(t); }
      }
    });
    const tracer = (t: Trace, vars: gsap.TweenVars) => gsap.to(t, { p: 1, ease: 'none', ...vars, onUpdate: () => dessiner(t) });

    document.querySelectorAll<HTMLElement>('[data-ligne]').forEach((el) => {
      const t = creer(el);
      if (!t) return;
      traces.push(t);
      ro.observe(el);
      if (el.closest('.ouverture, .entete')) {
        // Premier écran (accueil et en-têtes des pages intérieures) : photo et titre déjà peints ; seule la ligne se
        // pose, en 1,6 s, avec l'intro de la page.
        intro.add(tracer(t, { duration: 1.6, ease: 'power2.inOut' }), 0.15);
      } else if (el.closest('[data-chapitre]') && matchMedia('(min-width: 1024px)').matches) {
        return; // piloté par le chapitre épinglé ci-dessous
      } else {
        tracer(t, { scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 55%', scrub: 0.6 } });
      }
    });

    // Fils entre sections : la ligne sort d'un chantier et descend vers le suivant.
    // La courbe descend toujours : la dévoiler de haut en bas revient à la tracer (trait non déformé, non-scaling-stroke).
    document.querySelectorAll<SVGElement>('[data-fil] svg').forEach((svg) => {
      gsap.fromTo(svg, { clipPath: 'inset(0% 0% 100% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
        scrollTrigger: { trigger: svg.closest('[data-fil]'), start: 'top 85%', end: 'bottom 45%', scrub: 0.6 },
      });
    });

    // Chapitre Annevoie, desktop : épinglé ; la ligne descend du plafond, l'applique s'allume, la photo s'expose.
    const chap = document.querySelector<HTMLElement>('[data-chapitre]');
    const tChap = chap && traces.find((t) => chap.contains(t.el));
    if (chap && tChap && matchMedia('(min-width: 1024px)').matches) {
      const img = chap.querySelector('img');
      gsap.timeline({
        scrollTrigger: { trigger: chap, start: 'top top', end: '+=70%', pin: true, scrub: 0.8, anticipatePin: 1 },
      })
        .fromTo(img, { filter: 'brightness(0.35)' }, { filter: 'brightness(1)', ease: 'none', duration: 1 }, 0.35)
        .add(tracer(tChap, { duration: 0.5 }), 0);
    }

    // Réalisations, desktop : la rangée défile à l'horizontale pendant le défilement vertical (la molette n'est jamais
    // captée : la page continue de défiler, la scène est épinglée le temps de la rangée).
    const scene = document.querySelector<HTMLElement>('[data-rangee-scene]');
    const rangee = scene?.querySelector<HTMLElement>('[data-rangee]');
    let offFocus: (() => void) | undefined;
    if (scene && rangee && matchMedia('(min-width: 1024px)').matches) {
      // overflow visible : scrollWidth n'inclut pas la marge de fin, on la rajoute pour que la dernière fiche respire.
      const dist = () => Math.max(0, rangee.scrollWidth - rangee.clientWidth + parseFloat(getComputedStyle(rangee).paddingRight));
      if (dist() > 0) {
        const tw = gsap.to(rangee, {
          x: () => -dist(), ease: 'none',
          scrollTrigger: { trigger: scene, start: 'center center', end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true },
        });
        // Clavier : la fiche qui reçoit le focus est amenée à l'écran en déplaçant la page, pas la rangée.
        const onFocus = (e: FocusEvent) => {
          const card = (e.target as HTMLElement).closest<HTMLElement>('.fiche');
          const st = tw.scrollTrigger;
          if (!card || !st) return;
          const x = gsap.utils.clamp(0, dist(), card.offsetLeft - rangee.offsetLeft - parseFloat(getComputedStyle(rangee).paddingLeft));
          scrollTo({ top: st.start + (x / (dist() || 1)) * (st.end - st.start), behavior: 'instant' as ScrollBehavior });
        };
        rangee.addEventListener('focusin', onFocus);
        offFocus = () => rangee.removeEventListener('focusin', onFocus);
      }
    }

    return () => {
      ro.disconnect();
      offFocus?.();
      traces.forEach((t) => { t.cv.remove(); t.el.classList.remove('is-canvas'); });
    };
  });
}
