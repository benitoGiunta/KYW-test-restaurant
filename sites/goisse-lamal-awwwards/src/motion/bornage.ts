// Module pilote du concept « Bornage ». Une variable : la parcelle bornée (index dans le plan).
// Accueil : quatre jalons rouges voyagent d'angle en angle vers la parcelle visée (pointeur, clavier,
// toucher) ; à l'entrée, les parcelles se déroulent comme un relevé, puis les jalons se plantent sur
// le bail à ferme. Repos (startIdle) : après 4 s sans geste, les jalons font un seul tour du plan
// (3 parcelles, moins de 5 s) et s'arrêtent ; le tour ne reprend qu'après une nouvelle interaction.
// Matières : les bornes de chaque parcelle se plantent à son entrée, le sommaire suit la lecture.
// Une seule horloge (gsap.ticker, delayedCall, ScrollTrigger) ; rien en mouvement réduit.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, ease, prefersReducedMotion } from '../engine';

const DUREES = [0.55, 0.63, 0.71, 0.79]; // grands déplacements plus lents ; écart de 80 ms entre jalons
const REPOS = 4; // secondes sans geste avant le tour
const PAS = 1.35; // secondes par parcelle pendant le tour (3 pas : 4,05 s, sous la limite de 5 s)

function planAccueil(intro: gsap.core.Timeline) {
  const cadre = document.querySelector<HTMLElement>('.hero__plan');
  const parcelles = cadre ? [...cadre.querySelectorAll<HTMLElement>('a.parcelle')] : [];
  if (!cadre || !parcelles.length) return;

  // Jalons : quatre bornes partagées, posées par le script (décor, aria-hidden).
  const couche = document.createElement('div');
  couche.className = 'bornage';
  couche.setAttribute('aria-hidden', 'true');
  couche.innerHTML = '<span class="jalon"></span>'.repeat(4);
  cadre.append(couche);
  const jalons = [...couche.children] as HTMLElement[];
  const qx = jalons.map((j, i) => gsap.quickTo(j, 'x', { duration: DUREES[i], ease: ease.out }));
  const qy = jalons.map((j, i) => gsap.quickTo(j, 'y', { duration: DUREES[i], ease: ease.out }));
  document.documentElement.classList.add('bornage-on');

  let courante = 0;
  const coins = (p: HTMLElement) => {
    const a = cadre.getBoundingClientRect();
    const r = p.getBoundingClientRect();
    const g = r.left - a.left, h = r.top - a.top;
    return [[g, h], [g + r.width, h], [g, h + r.height], [g + r.width, h + r.height]];
  };
  const borner = (i: number, immediat = false) => {
    courante = i;
    parcelles.forEach((p, k) => p.classList.toggle('est-visee', k === i));
    coins(parcelles[i]).forEach(([x, y], k) => {
      if (immediat) { qx[k](x, x); qy[k](y, y); } else { qx[k](x); qy[k](y); }
    });
  };

  // Entrée : le relevé se déroule parcelle par parcelle, puis les jalons se plantent.
  gsap.set(jalons, { scale: 2.4, autoAlpha: 0 });
  borner(0, true);
  cadre.classList.add('est-releve'); // l'état caché du CSS cède à l'état posé par la timeline
  intro.fromTo(parcelles, { clipPath: 'inset(0% 100% 0% 0%)' }, {
    clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: ease.out, stagger: 0.06, clearProps: 'clipPath',
  }, 0.05);
  intro.to(jalons, { scale: 1, autoAlpha: 1, duration: 0.5, ease: ease.spring, stagger: 0.05 }, 0.75);

  // Pointeur, clavier, toucher : la parcelle visée reçoit les jalons.
  const vers = (e: Event) => {
    const p = (e.target as HTMLElement).closest<HTMLElement>('a.parcelle');
    const i = p ? parcelles.indexOf(p) : -1;
    if (i >= 0 && i !== courante) borner(i);
  };
  const retour = () => { if (!cadre.contains(document.activeElement)) borner(0); };
  const sortie = () => gsap.delayedCall(0.05, retour); // focusout précède le focusin suivant
  cadre.addEventListener('pointerover', vers);
  cadre.addEventListener('focusin', vers);
  cadre.addEventListener('pointerleave', retour);
  cadre.addEventListener('focusout', sortie);

  // Repos : un tour du plan, une fois par période d'inactivité, seulement si le plan est visible.
  let visible = true;
  let tour: gsap.core.Timeline | null = null;
  let attente: gsap.core.Tween | null = null;
  const arreterTour = () => { tour?.kill(); tour = null; };
  const startIdle = () => {
    attente?.kill();
    attente = gsap.delayedCall(REPOS, () => {
      if (!visible || cadre.matches(':hover') || cadre.contains(document.activeElement)) return;
      const etapes = [2, 5, 0].filter((k) => k < parcelles.length);
      tour = gsap.timeline({ onComplete: () => { tour = null; } });
      etapes.forEach((k, n) => tour!.call(() => borner(k), [], n * PAS));
    });
  };
  const geste = () => {
    if (tour) { arreterTour(); borner(0); }
    startIdle();
  };
  const st = ScrollTrigger.create({
    trigger: cadre, start: 'top bottom', end: 'bottom top',
    onToggle: (s) => { visible = s.isActive; if (!visible) { arreterTour(); attente?.kill(); } else startIdle(); },
  });
  const evts = ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart'] as const;
  evts.forEach((t) => addEventListener(t, geste, { passive: true }));
  intro.call(startIdle, [], 1.2);

  // Mise en page qui change : les jalons suivent sans animation.
  const ro = new ResizeObserver(() => borner(courante, true));
  ro.observe(cadre);

  return () => {
    evts.forEach((t) => removeEventListener(t, geste));
    cadre.removeEventListener('pointerover', vers);
    cadre.removeEventListener('focusin', vers);
    cadre.removeEventListener('pointerleave', retour);
    cadre.removeEventListener('focusout', sortie);
    ro.disconnect();
    st.kill();
    arreterTour();
    attente?.kill();
    couche.remove();
    document.documentElement.classList.remove('bornage-on');
  };
}

function pageMatieres() {
  const sections = [...document.querySelectorAll<HTMLElement>('.matiere')];
  if (!sections.length) return;
  const liens = new Map<string, HTMLElement>();
  document.querySelectorAll<HTMLAnchorElement>('.sommaire a').forEach((a) => liens.set(a.hash.slice(1), a));
  sections.forEach((s) => {
    // Les bornes se plantent quand la parcelle entre dans le cadre.
    ScrollTrigger.create({ trigger: s, start: 'top 80%', once: true, onEnter: () => s.classList.add('est-plantee') });
    // Le sommaire borne la matière en cours de lecture.
    ScrollTrigger.create({
      trigger: s, start: 'top 45%', end: 'bottom 45%',
      onToggle: (st) => liens.get(s.id)?.classList.toggle('est-ici', st.isActive),
    });
  });
  return () => liens.forEach((a) => a.classList.remove('est-ici'));
}

export function initBornage() {
  onPage(({ intro }) => {
    if (prefersReducedMotion()) return;
    const a = planAccueil(intro);
    const b = pageMatieres();
    return () => { a?.(); b?.(); };
  });
}

