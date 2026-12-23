// Signature « Journée allumée » : UNE valeur f (0 → nombre d'heures - 1) pilote tout.
//   ≥ 1024 px : la vue est collante (CSS, sous html.motion), la piste glisse à l'horizontale (--avance = f).
//   < 1024 px : frise verticale, f se lit d'après la position des panneaux sous la règle collante.
// Fond (--vive) et règle suivent l'heure ; l'encre (--encre-vive) est celle qui contraste le mieux avec le fond
// courant ; le grain monte avec la nuit (--grain). Les photos ne reçoivent jamais ni voile ni filtre.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollToTarget } from '../engine';
import { regleVive } from './regle';

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const rgb = (c: string) => (c.startsWith('#') ? hex(c) : (c.match(/[\d.]+/g) ?? ['0', '0', '0']).slice(0, 3).map(Number));
const lum = ([r, g, b]: number[]) => {
  const f = (v: number) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const contraste = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const enPixels = (v: string) => parseFloat(v) * (v.endsWith('rem') ? parseFloat(getComputedStyle(document.documentElement).fontSize) : 1);

export function initFrise(frise: HTMLElement) {
  const panneaux = gsap.utils.toArray<HTMLElement>('[data-heure]', frise);
  const n = panneaux.length;
  const nav = frise.querySelector<HTMLElement>('[data-regle]');
  if (n < 2 || !nav) return;
  const heures = panneaux.map((p) => Number(p.dataset.h));
  const fonds = panneaux.map((p) => p.dataset.fond!);
  const encres = [...new Set(panneaux.map((p) => p.dataset.texte!))].map((c) => ({ c, l: lum(hex(c)) }));
  const jour = getComputedStyle(document.documentElement).getPropertyValue('--c-jour').trim() || '#F7F6F1';
  const barre = frise.querySelector<HTMLElement>('[data-frise-regle]')!;
  const liens = [...nav.querySelectorAll<HTMLAnchorElement>('a[data-h]')];
  const regle = regleVive(nav);
  const horizontal = () => matchMedia('(min-width: 64em)').matches;
  const entete = () => enPixels(getComputedStyle(document.documentElement).getPropertyValue('--h-entete').trim() || '68');

  const etat = { f: 0, aube: 0 };
  let tops: number[] = [], hauts: number[] = [], y0 = 0, actif = -1;

  const appliquer = () => {
    const { f } = etat;
    const i = Math.min(n - 2, Math.floor(f)), t = f - i;
    const fond = gsap.utils.interpolate(jour, gsap.utils.interpolate(fonds[i], fonds[i + 1], t), etat.aube) as string;
    const lf = lum(rgb(fond));
    const encre = encres.reduce((a, b) => (contraste(b.l, lf) > contraste(a.l, lf) ? b : a)).c;
    const h = heures[i] + (heures[i + 1] - heures[i]) * t;
    frise.style.setProperty('--vive', fond);
    frise.style.setProperty('--encre-vive', encre);
    frise.style.setProperty('--avance', f.toFixed(4));
    frise.style.setProperty('--grain', gsap.utils.clamp(0, 1, (h - 18) / 3).toFixed(3));
    regle?.aller(h);
    const a = Math.round(f);
    if (a !== actif) {
      actif = a;
      liens.forEach((l) => (Number(l.dataset.h) === heures[a] ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current')));
    }
  };

  const mesurer = () => {
    tops = panneaux.map((p) => p.getBoundingClientRect().top + scrollY);
    hauts = panneaux.map((p) => p.offsetHeight || 1);
    y0 = entete() + barre.offsetHeight;
  };
  const lire = (s: ScrollTrigger) => {
    if (horizontal()) etat.f = s.progress * (n - 1);
    else {
      const y = s.scroll() + y0;
      let v = 0;
      for (let k = 0; k < n; k++) if (y >= tops[k] - 1) v = k + Math.min(1, (y - tops[k]) / hauts[k]);
      etat.f = gsap.utils.clamp(0, n - 1, v);
    }
    appliquer();
  };
  const st = ScrollTrigger.create({
    trigger: frise,
    start: () => `top top+=${entete()}`,
    end: 'bottom bottom',
    onRefresh: (s) => { mesurer(); lire(s); },
    onUpdate: lire,
  });
  const cible = (k: number) => (horizontal() ? st.start + ((st.end - st.start) * k) / (n - 1) : tops[k] - y0);

  // Clic sur une heure de la règle : on fait défiler jusqu'à elle (Lenis anchors et le routeur ne la voient pas).
  const clic = (e: MouseEvent) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[data-h]');
    const k = a ? heures.indexOf(Number(a.dataset.h)) : -1;
    if (k < 0) return;
    e.preventDefault();
    e.stopPropagation();
    scrollToTarget(cible(k));
  };
  // Clavier : un lien d'un panneau hors champ amène son heure à l'écran (la vue est en overflow: clip).
  const focus = (e: FocusEvent) => {
    if (!horizontal()) return;
    const k = panneaux.findIndex((p) => p.contains(e.target as Node));
    if (k >= 0 && k !== Math.round(etat.f)) scrollToTarget(cible(k), true);
  };
  frise.addEventListener('click', clic);
  frise.addEventListener('focusin', focus);

  // Arrivée par /#h18 (lien de la règle d'une page intérieure) : aller à l'heure demandée.
  const voulu = heures.indexOf(Number(location.hash.match(/^#h(\d+)$/)?.[1]));
  if (voulu > 0) {
    etat.aube = 1;
    requestAnimationFrame(() => { ScrollTrigger.refresh(); scrollToTarget(cible(voulu), true); });
  } else {
    // Fondu de l'aube : le fond part du blanc de l'en-tête et se réchauffe vers la première heure.
    gsap.to(etat, { aube: 1, duration: 1.8, ease: 'power2.inOut', delay: 0.15, onUpdate: appliquer });
    const traits = nav.querySelectorAll('.regle__tick');
    gsap.from(traits, { scaleY: 0, transformOrigin: '50% 100%', duration: 0.9, ease: 'expo.out', stagger: 0.04, delay: 0.3 });
  }
  appliquer();

  return () => {
    frise.removeEventListener('click', clic);
    frise.removeEventListener('focusin', focus);
    regle?.detruire();
    ['--vive', '--encre-vive', '--avance', '--grain'].forEach((p) => frise.style.removeProperty(p));
  };
}
