// Signature d02 « Tas de chantiers » : le tas de tirages se range dans la liste des situations au défilement.
// Verbe : rassembler. Chaque tirage vole du tas vers la vignette de sa ligne (même clé data-tirage / data-vignette),
// du dessus du tas (dernier dans le DOM) au dessous, et se pose quand sa ligne entre dans l'écran.
// GSAP n'anime jamais le li (il porte rotate et translate CSS) : il anime l'<a>, contre-tourné, et le CSS anime l'img.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { onPage, ease, prefersReducedMotion } from '../engine';

gsap.registerPlugin(ScrollTrigger, SplitText);

type Vol = { li: HTMLElement; a: HTMLElement; cible: HTMLElement; proprio: boolean; r: number; rang: number };
type Mesure = { x: number; y: number; s: number; clip: string; fin: number };

const rad = (d: number) => (d * Math.PI) / 180;
const haut = () => {
  const l = document.querySelector('.liste-situations');
  const h = document.querySelector<HTMLElement>('.header')?.offsetHeight ?? 0;
  return l ? l.getBoundingClientRect().top + scrollY - h : Infinity;
};

/** Géométrie sans transformations : offsets du li dans la liste du tas, rectangle de la vignette (jamais transformée). */
function mesurer(v: Vol, liste: HTMLElement): Mesure {
  const L = liste.getBoundingClientRect();
  const V = v.cible.getBoundingClientRect();
  const tw = v.li.offsetWidth;
  const th = v.li.offsetHeight || tw * 0.75;
  const dx = V.left + V.width / 2 - (L.left + v.li.offsetLeft + tw / 2);
  const dy = V.top + V.height / 2 - (L.top + v.li.offsetTop + th / 2);
  // Le li est tourné de r autour de son centre : la translation de l'<a> se donne dans ce repère tourné.
  const c = Math.cos(rad(-v.r));
  const sn = Math.sin(rad(-v.r));
  const s = Math.max(V.width / tw, V.height / th); // couvre la vignette, comme object-fit: cover
  const ix = ((1 - V.width / (tw * s)) / 2) * 100;
  const iy = ((1 - V.height / (th * s)) / 2) * 100;
  const vy = V.top + V.height / 2 + scrollY;
  return {
    x: dx * c - dy * sn,
    y: dx * sn + dy * c,
    s,
    clip: `inset(${iy.toFixed(2)}% ${ix.toFixed(2)}% ${iy.toFixed(2)}% ${ix.toFixed(2)}%)`,
    // Posé quand le centre de la vignette atteint 70 % de l'écran, et au plus tard quand la liste arrive sous
    // l'en-tête : quand on lit ou ouvre une ligne, plus aucun tirage ne vole par-dessus.
    fin: Math.min(vy - innerHeight * 0.7, haut()),
  };
}

function ranger(tas: HTMLElement) {
  const liste = tas.querySelector<HTMLElement>('.tas__liste')!;
  const lis = [...tas.querySelectorAll<HTMLElement>('li[data-tirage]')].filter((li) => li.getClientRects().length > 0);
  const vols: Vol[] = [];
  for (const li of lis) {
    const v = document.querySelector<HTMLElement>(`[data-slot] [data-vignette="${CSS.escape(li.dataset.tirage!)}"]`);
    if (!v) continue;
    const propre = v.getClientRects().length > 0;
    // Au téléphone, une seule vignette visible par ligne : les autres tirages se posent sur la première.
    const cible = propre ? v : [...v.parentElement!.children].find((e) => e.getClientRects().length > 0) as HTMLElement | undefined;
    if (!cible) continue;
    vols.push({ li, a: li.querySelector('a')!, cible, proprio: propre, r: parseFloat(li.style.getPropertyValue('--r')) || 0, rang: 0 });
  }
  if (!vols.length) return;
  // Une vignette n'a qu'un propriétaire : son propre tirage, sinon le premier qui s'y pose.
  const prises = new Set(vols.filter((v) => v.proprio).map((v) => v.cible));
  vols.forEach((v) => { if (!v.proprio && !prises.has(v.cible)) { v.proprio = true; prises.add(v.cible); } });
  vols.forEach((v, i) => { v.rang = vols.length - 1 - i; });

  gsap.set([...prises], { autoAlpha: 0 });
  let gen = 0;
  const cache = new Map<Vol, { gen: number; m: Mesure }>();
  const m = (v: Vol) => {
    const c = cache.get(v);
    if (c && c.gen === gen) return c.m;
    const n = mesurer(v, liste);
    cache.set(v, { gen, m: n });
    return n;
  };
  const neuf = () => { gen++; };
  ScrollTrigger.addEventListener('refreshInit', neuf);

  vols.forEach((v) => {
    const debut = 2 + v.rang * 14;
    const tl = gsap.timeline({
      defaults: { ease: 'power1.inOut' },
      scrollTrigger: {
        start: debut,
        end: () => Math.max(debut + 160, m(v).fin),
        scrub: 0.4,
        invalidateOnRefresh: true,
        toggleClass: { targets: v.li, className: 'vol' },
      },
    });
    // Le trajet suit le défilement ; la réduction arrive tôt, pour qu'un tirage en vol masque peu la liste.
    tl.fromTo(v.a, { x: 0, y: 0 }, { x: () => m(v).x, y: () => m(v).y, duration: 1, immediateRender: false }, 0);
    tl.fromTo(
      v.a,
      { rotation: 0, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' },
      { rotation: -v.r, scale: () => m(v).s, clipPath: () => m(v).clip, duration: 1, ease: 'power3.out', immediateRender: false },
      0,
    );
    // fromTo et non set : la remesure (invalidate) relirait sinon l'état posé comme état de départ.
    const pose = { duration: 0.001, ease: 'none', immediateRender: false };
    tl.fromTo(v.a, { autoAlpha: 1 }, { autoAlpha: 0, ...pose }, 1);
    if (v.proprio) tl.fromTo(v.cible, { autoAlpha: 0 }, { autoAlpha: 1, ...pose }, 1);
  });

  // Une ligne qui s'ouvre déplace les vignettes du dessous : remesurer après le dépliage.
  let t = 0;
  const replier = () => { clearTimeout(t); t = window.setTimeout(() => ScrollTrigger.refresh(), 340); };
  const details = [...document.querySelectorAll('.liste-situations details')];
  details.forEach((d) => d.addEventListener('toggle', replier));
  return () => {
    clearTimeout(t);
    ScrollTrigger.removeEventListener('refreshInit', neuf);
    details.forEach((d) => d.removeEventListener('toggle', replier));
  };
}

// Accueil : le tas se range dans la liste. Desktop et téléphone se reconstruisent au changement de seuil.
onPage(() => {
  const tas = document.querySelector<HTMLElement>('.tas--hero');
  if (!tas || prefersReducedMotion()) return;
  const mm = gsap.matchMedia();
  mm.add({ tel: '(max-width: 767px)', bureau: '(min-width: 768px)' }, () => ranger(tas));
  return () => mm.revert();
});

// Pages intérieures : le petit tas se rassemble en une pile nette quand la tête de page quitte l'écran.
onPage(() => {
  if (prefersReducedMotion()) return;
  document.querySelectorAll<HTMLElement>('.tas--page').forEach((tas) => {
    const liste = tas.querySelector<HTMLElement>('.tas__liste')!;
    const lis = [...liste.querySelectorAll<HTMLElement>('li[data-tirage]')];
    if (lis.length < 2) return;
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: tas, start: 'top 35%', end: 'bottom top', scrub: 0.4, invalidateOnRefresh: true },
    });
    lis.forEach((li, i) => {
      const r = parseFloat(li.style.getPropertyValue('--r')) || 0;
      const vers = () => {
        const dx = liste.offsetWidth / 2 - (li.offsetLeft + li.offsetWidth / 2) + (i - lis.length / 2) * 3;
        const dy = liste.offsetHeight / 2 - (li.offsetTop + li.offsetHeight / 2) + (i - lis.length / 2) * 3;
        const c = Math.cos(rad(-r));
        const s = Math.sin(rad(-r));
        return { x: dx * c - dy * s, y: dx * s + dy * c };
      };
      tl.to(li.querySelector('a'), { x: () => vers().x, y: () => vers().y, rotation: () => -r + (i % 2 ? 1.5 : -1.5), scale: 0.86 }, 0);
    });
  });
});

// Entrée de l'accueil : la phrase par lignes, sans la masquer (c'est le LCP) ; les tirages sont posés en CSS.
onPage(({ intro }) => {
  const h1 = document.querySelector<HTMLElement>('.ouverture__phrase');
  if (!h1 || prefersReducedMotion()) return;
  const split = SplitText.create(h1, { type: 'lines', linesClass: 'ligne' });
  intro.from(split.lines, { yPercent: 28, opacity: 0.22, duration: 1.1, stagger: 0.08, ease: ease.out }, 0);
  return () => split.revert();
});

// Chapitres : le mot géant glisse de 8vw pendant l'entrée de sa section.
onPage(() => {
  if (prefersReducedMotion()) return;
  document.querySelectorAll<HTMLElement>('.chapitre').forEach((c, i) => {
    const mot = c.querySelector('.chapitre__mot');
    if (!mot) return;
    const amp = innerWidth < 768 ? 3 : 8; // au téléphone, rester dans la gouttière
    gsap.fromTo(mot, { x: `${i % 2 ? -amp : amp}vw` }, {
      x: 0, ease: 'none',
      scrollTrigger: { trigger: c, start: 'top bottom', end: 'top 25%', scrub: 0.4 },
    });
  });
});
