// Module pilote « La même farde » (patterns.md § 1). Une variable : la position de lecture dans la
// farde (défilement), distribuée à chaque intercalaire :
//   --range  0 → 1  la feuille se range sous la suivante (bureau, intercalaires collants)
//   --leve   px     l'onglet se soulève : survol ou focus de la feuille, et repos de la matière courante
//   .est-deplie     l'onglet se déplie à l'entrée de la feuille (bureau et téléphone)
// Le pointeur s'ajoute au soulèvement de la feuille courante ; le repos (idle.t) la fait respirer.
// Mouvement réduit : rien ne bouge, CSS garde l'état statique (onglets visibles, feuilles à plat).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, onScroll, prefersReducedMotion, scrollState } from '../engine';
import { idle } from './idle';

type Feuille = { li: HTMLElement; onglet: HTMLElement; flux: number; debut: number; fin: number; range: number; leve: number; survol: boolean };

let feuilles: Feuille[] = [];
let liste: HTMLElement | null = null;
let courant = -1;
const empile = () => matchMedia('(min-width: 900px)').matches; // sous 900 px, les feuilles ne collent pas

// Même hauteur pour toutes les feuilles empilées : elles se décollent ensemble, les onglets gardent leur pas.
function egaliser() {
  const corps = [...document.querySelectorAll<HTMLElement>('.intercalaire__feuille')];
  corps.forEach((c) => { c.style.minHeight = ''; });
  if (!empile() || corps.length < 2) return;
  const h = Math.max(...corps.map((c) => c.offsetHeight));
  corps.forEach((c) => { c.style.minHeight = `${h}px`; });
}

function mesurer() {
  if (!liste) return;
  egaliser();
  const tab = feuilles[0]?.onglet.offsetHeight || 52;
  // Positions calculées sur le flux (somme des hauteurs), jamais sur le rect d'un élément collant.
  let flux = liste.getBoundingClientRect().top + scrollState().y;
  feuilles.forEach((f, i) => {
    f.flux = flux;
    f.debut = flux - i * tab; // défilement auquel la feuille i se colle sous ses aînées
    const suivant = feuilles[i + 1]?.li;
    flux += f.li.offsetHeight + parseFloat(getComputedStyle(f.li).marginBottom || '0') + (suivant ? parseFloat(getComputedStyle(suivant).marginTop || '0') : 0);
  });
  feuilles.forEach((f, i) => { const n = feuilles[i + 1]; f.fin = n ? n.debut : f.debut + 1; });
  appliquer(scrollState().y);
}

function appliquer(y: number) {
  const pile = empile();
  let c = -1;
  feuilles.forEach((f, i) => {
    const r = pile && i < feuilles.length - 1 ? gsap.utils.clamp(0, 1, (y - f.debut) / Math.max(1, f.fin - f.debut)) : 0;
    const arrondi = Math.round(r * 100) / 100;
    if (arrondi !== f.range) { f.range = arrondi; f.li.style.setProperty('--range', String(arrondi)); }
    const haut = f.flux - y; // position de la feuille dans la fenêtre si elle ne collait pas
    if (haut < innerHeight * 0.88) f.li.classList.add('est-deplie');
    if (haut < innerHeight * 0.5) c = i;
  });
  if (c !== courant) {
    feuilles[courant]?.li.classList.remove('est-courant');
    courant = c;
    feuilles[courant]?.li.classList.add('est-courant');
  }
}

// Repos : la feuille courante respire (soulèvement de 1 à 4 px), le pointeur l'incline un peu,
// la feuille survolée ou focalisée se lève de 4 px de plus. Une seule horloge : gsap.ticker, seulement farde à l'écran.
function battre() {
  const r = 1 - Math.pow(0.82, gsap.ticker.deltaRatio());
  feuilles.forEach((f, i) => {
    const repos = i === courant ? 2.5 + 1.5 * Math.sin(idle.t * 1.7) + idle.x * 2 : 0;
    const cible = (f.survol ? 4 : 0) + repos;
    const v = f.leve + (cible - f.leve) * r;
    if (Math.abs(v - f.leve) > 0.01) { f.leve = v; f.onglet.style.setProperty('--leve', v.toFixed(2)); }
  });
}

export function startFarde() {
  if (prefersReducedMotion()) {
    onPage(() => {
      egaliser();
      addEventListener('resize', egaliser);
      return () => removeEventListener('resize', egaliser);
    });
    return;
  }
  onScroll(({ y }) => appliquer(y));
  onPage(() => {
    liste = document.querySelector<HTMLElement>('.intercalaires');
    if (!liste) return;
    feuilles = [...liste.querySelectorAll<HTMLElement>(':scope > .intercalaire')].map((li) => {
      const f: Feuille = { li, onglet: li.querySelector<HTMLElement>('.intercalaire__onglet')!, flux: 0, debut: 0, fin: 0, range: -1, leve: 0, survol: false };
      const on = () => { f.survol = true; };
      const off = () => { f.survol = false; };
      li.addEventListener('pointerenter', on);
      li.addEventListener('pointerleave', off);
      li.addEventListener('focusin', on);
      li.addEventListener('focusout', off);
      return f;
    });
    courant = -1;
    let tourne = false;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !tourne) { gsap.ticker.add(battre); tourne = true; }
      else if (!e.isIntersecting && tourne) { gsap.ticker.remove(battre); tourne = false; }
    });
    io.observe(liste);
    ScrollTrigger.addEventListener('refresh', mesurer);
    mesurer();
    return () => {
      io.disconnect();
      gsap.ticker.remove(battre);
      ScrollTrigger.removeEventListener('refresh', mesurer);
      feuilles = [];
      liste = null;
      courant = -1;
    };
  });
}
