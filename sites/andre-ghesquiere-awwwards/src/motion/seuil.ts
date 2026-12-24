// Module pilote du concept « Le seuil ». Une seule variable : qui porte (andre, ghesquiere ou personne),
// écrite sur `.porte[data-choix]` par l'appui sur un nom du linteau ; le survol et le focus passent par
// CSS (:has) sur la même règle. Le verbe : poser pierre sur pierre (la baie se maçonne du bas vers le
// haut, le linteau en dernier), puis franchir (transition : deux montants se joignent, puis s'écartent).
// Repos : immobile, décidé dans DESIGN.md (la maçonnerie ne bouge pas, le public lit).
import { gsap } from 'gsap';
import { ease, onPage, prefersReducedMotion, scrollToTarget, setTransition } from '../engine';

/** Transition « franchir » : les deux montants viennent des côtés et se joignent, puis s'écartent. */
function franchir() {
  const m = (c: HTMLElement) => [c.querySelector('.curtain__montant--g'), c.querySelector('.curtain__montant--d')];
  setTransition({
    leave: (c) => {
      const [g, d] = m(c);
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(g, { xPercent: -100 }, { xPercent: 0, duration: 0.45, ease: ease.inOut }, 0)
        .fromTo(d, { xPercent: 100 }, { xPercent: 0, duration: 0.45, ease: ease.inOut }, 0);
    },
    enter: (c) => {
      const [g, d] = m(c);
      return gsap.timeline()
        .to(g, { xPercent: -100, duration: 0.55, ease: ease.inOut }, 0)
        .to(d, { xPercent: 100, duration: 0.55, ease: ease.inOut }, 0)
        .set(c, { autoAlpha: 0 });
    },
  });
}

/** Ancres de la page courante (lien d'évitement compris) : interceptées en capture, défilées par Lenis. */
function ancres() {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element).closest?.('a[href*="#"]') as HTMLAnchorElement | null;
    if (!a || a.origin !== location.origin || a.pathname !== location.pathname || !a.hash) return;
    const cible = document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if (!cible) return;
    e.preventDefault();
    e.stopPropagation();
    history.pushState({ ...history.state, scrollX: 0, scrollY: 0 }, '', a.hash);
    if (prefersReducedMotion()) cible.scrollIntoView(); else scrollToTarget(cible);
    if (!cible.matches('a, button, input, select, textarea, [tabindex]')) cible.setAttribute('tabindex', '-1');
    cible.focus({ preventScroll: true });
  }, true);
}

/** Le linteau : un appui sur un nom montre ses pierres (toucher et clavier) ; un second appui les rend. */
function linteau(porte: HTMLElement) {
  const noms = [...porte.querySelectorAll<HTMLButtonElement>('.porte__nom')];
  const choisir = (qui: string | null) => {
    if (qui) porte.dataset.choix = qui; else delete porte.dataset.choix;
    noms.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.qui === qui)));
  };
  const clic = (e: Event) => {
    const b = e.currentTarget as HTMLButtonElement;
    choisir(porte.dataset.choix === b.dataset.qui ? null : b.dataset.qui!);
  };
  noms.forEach((b) => b.addEventListener('click', clic));
  return () => noms.forEach((b) => b.removeEventListener('click', clic));
}

/** Poser : les pierres arrivent rang par rang depuis le bas de la baie, le linteau se pose en dernier. */
function poser(porte: HTMLElement) {
  const pierres = [...porte.querySelectorAll<HTMLElement>('.pierre')];
  const rangs = new Map<number, HTMLElement[]>();
  pierres.forEach((p) => { const y = Math.round(p.offsetTop); rangs.set(y, [...(rangs.get(y) ?? []), p]); });
  const ordre = [...rangs.keys()].sort((a, b) => b - a).map((y) => rangs.get(y)!);
  const tl = gsap.timeline({ scrollTrigger: { trigger: porte, start: 'top 78%', once: true } });
  ordre.forEach((rang, i) => tl.from(rang, { yPercent: -45, autoAlpha: 0, duration: 0.6, ease: ease.out, stagger: 0.06 }, i * 0.07));
  tl.from(porte.querySelector('.porte__linteau'), { yPercent: -60, autoAlpha: 0, duration: 0.7, ease: ease.out }, '-=0.3');
}

/** Les demi-pierres d'une matière (page Matières) se posent sur leurs montants. */
function portees() {
  document.querySelectorAll<HTMLElement>('.portee').forEach((p) => {
    gsap.from(p.children, { yPercent: -50, autoAlpha: 0, duration: 0.6, ease: ease.out, stagger: 0.08, scrollTrigger: { trigger: p, start: 'top 90%', once: true } });
  });
}

export function startSeuil() {
  franchir();
  ancres();
  onPage(({ intro }) => {
    const porte = document.querySelector<HTMLElement>('[data-porte]');
    const nettoyer = porte ? linteau(porte) : undefined;
    if (prefersReducedMotion()) return nettoyer;
    // La porte du hero s'ouvre depuis son milieu pendant l'intro (état de départ posé en CSS sous html.motion).
    const baie = document.querySelector<HTMLElement>('.hero__porte');
    if (baie) intro.fromTo(baie, { clipPath: 'inset(0% 30% 0% 30%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: ease.out }, 0.05);
    if (porte) poser(porte);
    portees();
    return nettoyer;
  });
}
