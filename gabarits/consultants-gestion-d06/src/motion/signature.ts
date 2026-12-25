// Signature de d06 « Onze et des chiffres » (verbe : rassembler), chargée par motion/gsap.ts pour data-motion="signature".
// Bureau (≥ 1024 × 600) : la scène colle pendant 110 vh ; trois états tenus et aimantés (snap 0 / 0,5 / 1) :
//  A la mosaïque : onze visages, cinq chiffres et l'action, intercalés (6 × 3) ;
//  B le métier : la case 28 s'agrandit sur 2 × 2 (laiton, chiffre agrandi), les quatre autres chiffres sortent, les
//    visages déplacés prennent les cases libérées, la dernière accueille « Les onze parcours » ;
//  C le bilan : les onze visages réunis sur deux rangées avec l'action (une case), les cinq chiffres alignés à part sur
//    une bande de cinq colonnes, la 28 au centre ; l'or reste sur l'action et la 28 dans les trois états.
// Jury final 3 (F1) : aucune case ne traverse les autres. Chaque bascule est franche : la case qui change de place
// s'efface par un volet vers le haut, saute, et réapparaît par un volet à sa nouvelle place ; textes jamais fondus.
// Tactile (< 1024 px) : le chiffre de la 28 grandit au passage (classe est-grande), sans épinglage.
// Mouvement réduit : ce module n'est jamais chargé (M2.astro), la mosaïque reste en état A.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const BUREAU = '(min-width: 1024px) and (min-height: 600px)';
const TACTILE = '(max-width: 1023px)';
const COLS = 6;
type R = { x: number; y: number; w: number; h: number };
type Etat = Map<HTMLElement, R | null>;
type Plan = { A: Etat; B: Etat; C: Etat };
// Ordre des chiffres sur la bande finale : la 28 (laiton) au centre.
const ORDRE_C = ['fondation', 'bureaux', 'operations', 'fusacq', 'expertises'];

export function signature(section: HTMLElement) {
  const mo = section.querySelector<HTMLElement>('.mo');
  if (!mo) return;
  // La case « équipe » n'existe que sous 1024 px (display: none au bureau) : hors du plan.
  const cases = (Array.from(mo.children) as HTMLElement[]).filter((c) => !c.classList.contains('case--equipe'));
  const chiffres = cases.filter((c) => c.classList.contains('case--chiffre'));
  const portraits = cases.filter((c) => c.classList.contains('case--portrait'));
  const action = cases.find((c) => c.classList.contains('case--action')) ?? null;
  const grande = mo.querySelector<HTMLElement>('[data-chiffre="operations"]') ?? chiffres[0];
  if (!grande || !portraits.length) return;
  const scene = section.querySelector<HTMLElement>('[data-scene]');
  const valeur = grande.querySelector<HTMLElement>('.case__valeur');
  const autres = chiffres.filter((c) => c !== grande);
  const html = document.documentElement;
  const mm = gsap.matchMedia();

  mm.add(BUREAU, () => {
    html.classList.add('signature');
    const equipe = mo.querySelector<HTMLElement>('.case--equipe');
    const phrase = action?.querySelector<HTMLElement>('.case__phrase') ?? null;
    const h1 = document.querySelector<HTMLElement>('h1');
    const tous = equipe ? [...cases, equipe] : cases;
    let cache: Plan | null = null;
    let haut = 0;
    // Rangée : les trois rangées tiennent sous le titre au premier écran (jury final 3, F2), entre 0,62 et 0,9 de la largeur.
    const caler = () => {
      if (!scene) return;
      scene.style.setProperty('--scene-top', '0px');
      const depart = section.getBoundingClientRect().top + scrollY;
      const haut0 = depart + parseFloat(getComputedStyle(scene).paddingTop);
      const w6 = mo.clientWidth / COLS;
      const h = Math.round(Math.min(0.9 * w6, Math.max(0.62 * w6, (innerHeight - haut0 - 12) / 3)));
      mo.style.setProperty('--rang', `${h}px`);
      haut = Math.round(Math.max(0, Math.min((innerHeight - scene.offsetHeight) / 2, depart)));
      scene.style.setProperty('--scene-top', `${haut}px`);
    };
    const mesurer = (): Plan | null => {
      gsap.set(tous, { clearProps: 'x,y,width,height,clipPath,visibility' });
      if (valeur) gsap.set(valeur, { clearProps: 'fontSize' });
      gsap.set([phrase, grande.querySelector('.case__libelle'), action?.querySelector('.case__appel')].filter(Boolean), { clearProps: 'display,fontSize' });
      const W = mo.clientWidth, w6 = W / COLS, h = portraits[0].offsetHeight;
      const rangs = Math.round(mo.offsetHeight / h), total = rangs * COLS;
      const occ = (el: HTMLElement) => Math.max(1, Math.round(el.offsetWidth / w6));
      if (rangs < 3 || cases.reduce((s, el) => s + occ(el), 0) !== total || chiffres.some((c) => occ(c) !== 1)) return null;
      const r0 = (el: HTMLElement): R => ({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
      const A: Etat = new Map(cases.map((el) => [el, r0(el)]));
      if (equipe) A.set(equipe, null);
      const cell = (el: HTMLElement) => ({ c: Math.round(el.offsetLeft / w6), r: Math.round(el.offsetTop / h) });
      const rect = (c: number, r: number, sc = 1, sr = 1): R => ({ x: c * w6, y: r * h, w: sc * w6, h: sr * h });
      const cote = (p: R, q: R) => { const ox = Math.min(p.x + p.w, q.x + q.w) - Math.max(p.x, q.x), oy = Math.min(p.y + p.h, q.y + q.h) - Math.max(p.y, q.y); return (ox > 1 && Math.abs(oy) < 1) || (oy > 1 && Math.abs(ox) < 1); };
      const ra = action ? A.get(action)! : null;
      const croise = (p: R, q: R) => p.x < q.x + q.w - 1 && q.x < p.x + p.w - 1 && p.y < q.y + q.h - 1 && q.y < p.y + p.h - 1;

      // B : bloc 2 × 2 de la 28 hors de l'action et sans côté commun avec elle, qui déplace le moins de visages.
      const g = cell(grande);
      let best: { c: number; r: number; cout: number } | null = null;
      for (let r = 0; r <= rangs - 2; r++) for (let c = 0; c <= COLS - 2; c++) {
        const bloc = rect(c, r, 2, 2);
        if (ra && (croise(bloc, ra) || cote(bloc, ra))) continue;
        const cout = portraits.filter((p) => croise(A.get(p)!, bloc)).length - (g.c >= c && g.c <= c + 1 && g.r >= r && g.r <= r + 1 ? 0.5 : 0);
        if (!best || cout < best.cout) best = { c, r, cout };
      }
      let B: Etat = A;
      if (best) {
        const bloc = rect(best.c, best.r, 2, 2);
        B = new Map(); const libre = Array.from({ length: total }, () => true);
        const prendre = (q: R) => { for (let r = Math.round(q.y / h); r < Math.round((q.y + q.h) / h); r++) for (let c = Math.round(q.x / w6); c < Math.round((q.x + q.w) / w6); c++) libre[r * COLS + c] = false; };
        if (action && ra) { B.set(action, ra); prendre(ra); }
        B.set(grande, bloc); prendre(bloc);
        autres.forEach((el) => B.set(el, null));
        const deplaces: HTMLElement[] = [];
        portraits.forEach((p) => { const q = A.get(p)!; if (croise(q, bloc)) deplaces.push(p); else { B.set(p, q); prendre(q); } });
        const cellules = libre.map((v, i) => (v ? i : -1)).filter((i) => i >= 0);
        deplaces.forEach((p, i) => { const k = cellules[i]; B.set(p, rect(k % COLS, Math.floor(k / COLS))); });
        const reste = cellules.slice(deplaces.length);
        if (equipe) B.set(equipe, reste.length === 1 ? rect(reste[0] % COLS, Math.floor(reste[0] / COLS)) : null);
        if (reste.length > (equipe ? 1 : 0) || cellules.length < deplaces.length) B = A;
      }

      // C : visages et action sur les rangées du haut (action à sa colonne, une case), bande des chiffres à part en bas.
      const haute = (rangs - 1) * COLS;
      if (portraits.length + (action ? 1 : 0) !== haute) return null;
      const enBas = ORDRE_C.map((id) => chiffres.find((c) => c.dataset.chiffre === id)).filter((c): c is HTMLElement => !!c);
      if (enBas.length !== chiffres.length) return null;
      const C: Etat = new Map();
      const pris = new Set<number>();
      if (action) { const a0 = cell(action); const k = (rangs - 2) * COLS + a0.c; pris.add(k); C.set(action, rect(a0.c, rangs - 2)); }
      let k = 0;
      portraits.forEach((p) => { while (pris.has(k)) k++; C.set(p, rect(k % COLS, Math.floor(k / COLS))); k++; });
      const ecart = 16, n = enBas.length;
      enBas.forEach((el, i) => C.set(el, { x: (i * W) / n, y: (rangs - 1) * h + ecart, w: W / n, h: h - ecart }));
      if (equipe) C.set(equipe, null);
      return { A, B, C };
    };
    const plan = () => (cache ??= mesurer());
    caler();
    if (!plan()) { html.classList.remove('signature'); mo.style.removeProperty('--rang'); scene?.style.removeProperty('--scene-top'); return; }
    const raz = () => { cache = null; caler(); };
    ScrollTrigger.addEventListener('refreshInit', raz);

    const VOLET_HAUT = 'inset(0% 0% 100% 0%)', VOLET_BAS = 'inset(100% 0% 0% 0%)', PLEIN = 'inset(0% 0% 0% 0%)';
    const geo = (etat: keyof Plan) => ({
      x: (_i: number, el: HTMLElement) => (plan()![etat].get(el) ?? plan()!.A.get(el) ?? { x: 0 }).x - (plan()!.A.get(el)?.x ?? 0),
      y: (_i: number, el: HTMLElement) => (plan()![etat].get(el) ?? plan()!.A.get(el) ?? { y: 0 }).y - (plan()!.A.get(el)?.y ?? 0),
      width: (_i: number, el: HTMLElement) => (plan()![etat].get(el) ?? plan()!.A.get(el))?.w ?? el.offsetWidth,
      height: (_i: number, el: HTMLElement) => (plan()![etat].get(el) ?? plan()!.A.get(el))?.h ?? el.offsetHeight,
    });
    const meme = (p: R | null | undefined, q: R | null | undefined) => !!p && !!q && Math.abs(p.x - q.x) < 1 && Math.abs(p.y - q.y) < 1 && Math.abs(p.w - q.w) < 1 && Math.abs(p.h - q.h) < 1;
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: {
      trigger: section, start: () => `top ${haut}px`, end: () => `+=${Math.round(innerHeight * 1.1)}`, scrub: 0.3, invalidateOnRefresh: true,
      snap: { snapTo: [0, 0.5, 1], duration: { min: 0.2, max: 0.5 }, delay: 0.12, ease: 'power1.inOut', directional: false, inertia: false },
    } });
    // Bascule d'un état à l'autre (plans calculés une fois ; la liste des cases touchées est fixée à la construction).
    const bascule = (de: keyof Plan, vers: keyof Plan, t: number) => {
      const p = plan()!;
      const sortent = tous.filter((el) => p[de].get(el) && !meme(p[de].get(el), p[vers].get(el)));
      const entrent = tous.filter((el) => p[vers].get(el) && !meme(p[de].get(el), p[vers].get(el)));
      const pas = 0.06 / Math.max(1, sortent.length);
      if (sortent.length) tl.fromTo(sortent, { clipPath: PLEIN }, { clipPath: VOLET_HAUT, duration: 0.05, ease: 'power2.in', stagger: pas, immediateRender: false }, t);
      tl.set(sortent.filter((el) => !p[vers].get(el)), { visibility: 'hidden' }, t + 0.115);
      if (entrent.length) {
        tl.set(entrent, { ...geo(vers), visibility: 'visible', clipPath: VOLET_BAS }, t + 0.115);
        tl.to(entrent, { clipPath: PLEIN, duration: 0.05, ease: 'power2.out', stagger: 0.06 / Math.max(1, entrent.length) }, t + 0.12);
      }
    };
    // Chiffre de la 28 en état B : agrandi avec sa case, toujours plus petit que le h1.
    const tailleB = () => { const v = valeur ? parseFloat(getComputedStyle(valeur).fontSize) : 0, t1 = h1 ? parseFloat(getComputedStyle(h1).fontSize) : 72; return `${Math.round(Math.min(v * 1.9, t1 * 0.85))}px`; };
    if (equipe) tl.set(equipe, { visibility: 'hidden', clipPath: VOLET_BAS }, 0);
    bascule('A', 'B', 0.18);
    if (valeur) tl.set(valeur, { fontSize: tailleB }, 0.295);
    // B : la légende de la 28 grandit avec sa case ; C : la case d'action (une case) garde son appel et son lien.
    const libelle = grande.querySelector<HTMLElement>('.case__libelle'), appel = action?.querySelector<HTMLElement>('.case__appel') ?? null;
    if (libelle) tl.set(libelle, { fontSize: '1.125rem' }, 0.295).set(libelle, { fontSize: () => getComputedStyle(autres[0]?.querySelector('.case__libelle') ?? libelle).fontSize }, 0.695);
    if (appel) tl.set(appel, { fontSize: '1.25rem' }, 0.695);
    if (phrase) tl.set(phrase, { display: 'none' }, 0.695);
    bascule('B', 'C', 0.58);
    // En C, la 28 reprend la taille des autres chiffres de la bande.
    const base = autres[0]?.querySelector<HTMLElement>('.case__valeur') ?? null;
    if (valeur && base) tl.set(valeur, { fontSize: () => getComputedStyle(base).fontSize }, 0.695);
    tl.set({}, {}, 1);

    requestAnimationFrame(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
    return () => {
      ScrollTrigger.removeEventListener('refreshInit', raz);
      html.classList.remove('signature');
      gsap.set(tous, { clearProps: 'all' });
      if (valeur) gsap.set(valeur, { clearProps: 'all' });
      gsap.set([phrase, grande.querySelector('.case__libelle'), action?.querySelector('.case__appel')].filter(Boolean), { clearProps: 'all' });
      mo.style.removeProperty('--rang');
      scene?.style.removeProperty('--scene-top');
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };
  });

  mm.add(TACTILE, () => {
    const t = ScrollTrigger.create({ trigger: grande, start: 'top 80%', end: 'bottom 20%', onToggle: (s) => grande.classList.toggle('est-grande', s.isActive) });
    return () => { t.kill(); grande.classList.remove('est-grande'); };
  });
}
