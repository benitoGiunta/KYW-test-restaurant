// Motion globale : la signature « déplier la feuille depuis le cartouche ».
// Le rideau (#curtain) est une feuille pliée en 4 panneaux (2 sous 900 px), posée DANS le cadre et SOUS la voie basse :
// la navigation et le cartouche réduit restent visibles pendant tout le pliage.
//   leave (replier) : la feuille courante se replie de gauche à droite vers le cartouche (bas droit).
//   enter (déplier) : la nouvelle feuille se déplie depuis le cartouche, de droite à gauche, puis le focus va au h1.
// 0,6 s au total en desktop (4 × 0,3 s, décalage 0,1 s), 0,4 s en mobile (2 × 0,25 s, décalage 0,15 s).
// Reduced motion : le moteur joue sa variante courte ; le rideau est masqué en CSS (affichage direct).
import { gsap } from 'gsap';
import { setTransition, prefersReducedMotion } from '../engine';

const OUVERT = 'inset(0% 0% 0% 0%)';
const FERME = 'inset(0% 100% 0% 0%)'; // panneau replié sur son bord gauche
const EASE = 'power3.inOut';
const etroit = () => matchMedia('(max-width: 899px)').matches;
const rythme = () => (etroit() ? { n: 2, duree: 0.25, ecart: 0.15 } : { n: 4, duree: 0.3, ecart: 0.1 });
const panneaux = (c: HTMLElement) => [...c.querySelectorAll<HTMLElement>('.pli')];
const titre = (c: HTMLElement) => c.querySelector<HTMLElement>('.pli__titre')!;

let cible = ''; // chemin de la feuille demandée
let enCours = false;
const racine = document.documentElement;

// Intitulé de la feuille d'arrivée, lu dans la navigation (numéro + nom) : aucun texte en dur ici.
function intitule(chemin: string) {
  const net = (s: string) => s.replace(/\/+$/, '');
  const liens = [...document.querySelectorAll<HTMLAnchorElement>('.feuilles--large a')];
  const p = net(chemin);
  const a = liens.find((l) => net(new URL(l.href).pathname) === p)
    ?? liens.slice(1).find((l) => p.startsWith(net(new URL(l.href).pathname) + '/'));
  if (!a) return '';
  const n = a.querySelector('.feuilles__n')?.textContent ?? '';
  return `${n} · ${(a.textContent ?? '').replace(n, '').trim()}`;
}

function focusTitre() {
  const h1 = document.querySelector<HTMLElement>('main h1');
  if (!h1) return;
  if (!h1.hasAttribute('tabindex')) h1.setAttribute('tabindex', '-1');
  h1.focus({ preventScroll: true });
}

function fin() {
  enCours = false;
  racine.classList.remove('depli');
  focusTitre();
}

export function setupMotion() {
  document.addEventListener('astro:before-preparation', (e) => {
    cible = (e as unknown as { to: URL }).to.pathname;
    enCours = true;
    racine.classList.add('depli'); // garde le cartouche réduit visible, même sur l'accueil
    document.querySelectorAll<HTMLDetailsElement>('details.feuilles--mobile[open]').forEach((d) => { d.open = false; });
  });
  // Astro remplace les attributs de <html> au swap : on remet la marque avant le premier rendu.
  document.addEventListener('astro:after-swap', () => { if (enCours) racine.classList.add('depli'); });
  // Reduced motion : pas de timeline d'entrée à attendre.
  document.addEventListener('astro:page-load', () => { if (enCours && prefersReducedMotion()) fin(); });

  setTransition({
    leave: (c) => {
      const r = rythme();
      const t = titre(c);
      const plis = panneaux(c);
      gsap.killTweensOf([...plis, t]);
      const texte = intitule(cible);
      t.querySelector('[data-pli-titre]')!.textContent = texte;
      return gsap.timeline()
        .set(plis, { clipPath: FERME })
        .set(t, { autoAlpha: 0 })
        .set(c, { autoAlpha: 1 })
        .to(plis.slice(0, r.n), { clipPath: OUVERT, duration: r.duree, ease: EASE, stagger: r.ecart })
        .to(t, { autoAlpha: texte ? 1 : 0, duration: 0.2 }, r.duree); // une fois le premier panneau fermé
    },
    enter: (c) => {
      const r = rythme();
      const t = titre(c);
      const plis = panneaux(c).slice(0, r.n);
      gsap.killTweensOf([...plis, t]);
      return gsap.timeline({ onComplete: fin })
        .to(plis.reverse(), { clipPath: FERME, duration: r.duree, ease: EASE, stagger: r.ecart }, 0)
        .to(t, { autoAlpha: 0, duration: 0.15 }, (r.n - 1) * r.ecart)
        .set(c, { autoAlpha: 0 });
    },
  });
}
