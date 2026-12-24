// Signature de d06 « Onze et des chiffres » (verbe : rassembler), chargée par motion/gsap.ts pour data-motion="signature".
// Bureau (≥ 1024 px de large ET ≥ 880 px de haut, sinon la scène ne tient pas sous l'en-tête) : la scène colle pendant
// 110 vh ; 0 % mosaïque telle quelle, 50 % la case « operations » agrandie sur 2 × 2 (les autres en retrait), 100 % les
// chiffres réunis en bande laiton sur la dernière rangée, les portraits recomposés au-dessus dans leur ordre.
// Tactile (< 1024 px) : la case « operations » passe sur deux colonnes au passage (Flip), sans épinglage.
// Mouvement réduit : ce module n'est jamais chargé (M2.astro), la mosaïque et la bande statique restent l'une sous l'autre.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';

gsap.registerPlugin(ScrollTrigger, Flip);

const BUREAU = '(min-width: 1024px) and (min-height: 880px)';
const TACTILE = '(max-width: 1023px)';
const COLS = 6;
type Pos = { c: number; r: number };
type Plan = { w: number; h: number; A: Map<HTMLElement, Pos>; B: Pos; C: Map<HTMLElement, Pos>; police: number; base: number };

export function signature(section: HTMLElement) {
  const mo = section.querySelector<HTMLElement>('.mo');
  if (!mo) return;
  const cases = Array.from(mo.children) as HTMLElement[];
  const chiffres = cases.filter((c) => c.classList.contains('case--chiffre'));
  const portraits = cases.filter((c) => c.classList.contains('case--portrait'));
  const action = cases.find((c) => c.classList.contains('case--action')) ?? null;
  const grande = mo.querySelector<HTMLElement>('[data-chiffre="operations"]') ?? chiffres[0];
  if (!grande || !portraits.length) return;
  const valeur = grande.querySelector<HTMLElement>('.case__valeur');
  const html = document.documentElement;
  const mm = gsap.matchMedia();

  mm.add(BUREAU, () => {
    html.classList.add('signature');
    // Plan des trois états, mesuré sur la grille statique (offsetLeft/Top ignorent les transformations en cours).
    let cache: Plan | null = null;
    const mesurer = (): Plan | null => {
      const w = mo.clientWidth / COLS, h = portraits[0].offsetHeight;
      const rangs = Math.round(mo.offsetHeight / h), total = rangs * COLS;
      const occ = (el: HTMLElement) => (el === action ? Math.max(1, Math.round(el.offsetWidth / w)) : 1);
      if (cases.reduce((s, el) => s + occ(el), 0) !== total || chiffres.length > COLS) return null;
      const A = new Map(cases.map((el) => [el, { c: Math.round(el.offsetLeft / w), r: Math.round(el.offsetTop / h) }]));
      const libre = Array.from({ length: total }, () => true);
      const C = new Map<HTMLElement, Pos>();
      if (action) { const a = A.get(action)!; C.set(action, a); for (let k = 0; k < occ(action); k++) libre[a.r * COLS + a.c + k] = false; }
      for (const [i, el] of chiffres.entries()) { const k = (rangs - 1) * COLS + i; if (!libre[k]) return null; libre[k] = false; C.set(el, { r: rangs - 1, c: i }); }
      let k = 0;
      for (const el of portraits) { while (k < total && !libre[k]) k++; C.set(el, { r: Math.floor(k / COLS), c: k % COLS }); libre[k] = false; }
      const g = A.get(grande)!;
      const B = { c: g.c >= COLS - 1 ? g.c - 1 : g.c, r: g.r >= rangs - 1 ? g.r - 1 : g.r };
      // Le chiffre agrandi reste plus petit que le h1.
      const h1 = parseFloat(getComputedStyle(document.querySelector('h1') ?? html).fontSize);
      const temoin = chiffres.find((c) => c !== grande)?.querySelector('.case__valeur') ?? valeur;
      const base = temoin ? parseFloat(getComputedStyle(temoin).fontSize) : 0;
      return { w, h, A, B, C, police: Math.min(h1 - 8, base * 1.25), base };
    };
    const plan = () => (cache ??= mesurer());
    if (!plan()) { html.classList.remove('signature'); return; }
    const raz = () => { cache = null; };
    ScrollTrigger.addEventListener('refreshInit', raz);

    const css = getComputedStyle(html);
    const accent = css.getPropertyValue('--c-accent').trim(), surAccent = css.getPropertyValue('--c-sur-accent').trim();
    const dx = (el: HTMLElement, etat: 'B' | 'C') => { const p = plan()!; const de = p.A.get(el)!; return ((etat === 'B' ? p.B : p.C.get(el)!).c - de.c) * p.w; };
    const dy = (el: HTMLElement, etat: 'B' | 'C') => { const p = plan()!; const de = p.A.get(el)!; return ((etat === 'B' ? p.B : p.C.get(el)!).r - de.r) * p.h; };
    const autres = cases.filter((c) => c !== grande);
    const autresChiffres = chiffres.filter((c) => c !== grande);
    const glisse = 'power2.inOut';

    // Course 0 → 1 : tenir A (0,08) · agrandir (0,34) · tenir B (0,13) · réunir (0,37) · tenir C (0,08).
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true },
    });
    // Réunir : retour à l'opacité d'abord (pas de cases translucides qui se croisent), portraits puis chiffres en cascade.
    tl.to(grande, { x: () => dx(grande, 'B'), y: () => dy(grande, 'B'), width: () => plan()!.w * 2, height: () => plan()!.h * 2, backgroundColor: accent, color: surAccent, duration: 0.34, ease: glisse }, 0.08)
      .to(autres, { opacity: 0.4, duration: 0.34, ease: glisse }, 0.08)
      .to(autres, { opacity: 1, duration: 0.07 }, 0.55)
      .to(portraits, { x: (_i: number, el: HTMLElement) => dx(el, 'C'), y: (_i: number, el: HTMLElement) => dy(el, 'C'), duration: 0.3, ease: glisse }, 0.58)
      .to(grande, { x: () => dx(grande, 'C'), y: () => dy(grande, 'C'), width: () => plan()!.w, height: () => plan()!.h, duration: 0.3, ease: glisse }, 0.6)
      .to(autresChiffres, { x: (_i: number, el: HTMLElement) => dx(el, 'C'), y: (_i: number, el: HTMLElement) => dy(el, 'C'), backgroundColor: accent, color: surAccent, duration: 0.26, stagger: 0.02, ease: glisse }, 0.6)
      .set({}, {}, 1);
    if (valeur) tl.to(valeur, { fontSize: () => plan()!.police, duration: 0.34, ease: glisse }, 0.08).to(valeur, { fontSize: () => plan()!.base, duration: 0.3, ease: glisse }, 0.6);

    requestAnimationFrame(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
    return () => {
      ScrollTrigger.removeEventListener('refreshInit', raz);
      html.classList.remove('signature');
      gsap.set([...cases, valeur].filter(Boolean), { clearProps: 'all' });
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };
  });

  mm.add(TACTILE, () => {
    const basculer = (on: boolean) => {
      if (grande.classList.contains('est-grande') === on) return;
      const etat = Flip.getState(cases);
      grande.classList.toggle('est-grande', on);
      Flip.from(etat, { duration: 0.6, ease: 'power3.inOut', scale: false });
    };
    ScrollTrigger.create({ trigger: grande, start: 'top 80%', end: 'center 45%', onToggle: (s) => basculer(s.isActive) });
    return () => { grande.classList.remove('est-grande'); gsap.set(cases, { clearProps: 'all' }); };
  });
}
