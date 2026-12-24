// Module pilote du concept « Le trait » (verbe : relier).
// Une seule variable, `phase` (0 à 1, un passage puis arrêt : moins de 5 s), avance sur gsap.ticker et se distribue à tout ce qui
// porte le trait : le reflet qui parcourt le grand trait du hero, et l'encre qui coule le long du fil
// actif, de la matière vers l'avocat. Le pointeur l'influence (le grand trait se penche vers lui,
// le fil survolé devient le fil actif). Repos : startIdle() fait couler l'encre quand rien ne bouge.
// Mouvement réduit : rien ne tourne, tout est dessiné (états par défaut du CSS).
import { gsap } from 'gsap';
import { ease, isTouch, onPage, prefersReducedMotion, scrollState } from '../engine';

const VITESSE_REPOS = 0.22; // tours par seconde au repos
const VITESSE_ACTIVE = 0.1; // pendant que le visiteur agit, l'encre ralentit
const DELAI_REPOS = 1800; // ms sans geste avant l'entrée en repos

let phase = 0;
let vitesse = VITESSE_REPOS;
let dernierGeste = 0;
let enCours = true; // un seul passage, puis immobile jusqu’au prochain repos (WCAG 2.2.2)

/** Relance un passage de l’encre et du reflet. */
function relancer() { enCours = true; }

/** Entrée de repos : l'encre reprend sa vitesse de croisière. */
export function startIdle() {
  gsap.to({ v: vitesse }, { v: VITESSE_REPOS, duration: 1.2, ease: ease.soft, onUpdate() { vitesse = this.targets()[0].v; } });
}

function geste() {
  dernierGeste = performance.now();
  vitesse = VITESSE_ACTIVE;
}

/** Longueur à l'écran de chaque fil (le SVG est étiré, vector-effect: non-scaling-stroke) :
 *  pathLength="1" y donne des tirets faux dans Chromium, on écrit donc --L en px sur chaque fil. */
function mesurer(chemins: SVGPathElement[]) {
  chemins.forEach((c) => {
    const m = c.getScreenCTM();
    if (!m) return;
    const n = 24, total = c.getTotalLength();
    let L = 0, prec: DOMPoint | null = null;
    for (let i = 0; i <= n; i++) {
      const q = c.getPointAtLength((total * i) / n).matrixTransform(m);
      if (prec) L += Math.hypot(q.x - prec.x, q.y - prec.y);
      prec = q;
    }
    c.style.setProperty('--L', `${L.toFixed(1)}px`);
    c.dataset.l = L.toFixed(1);
  });
}

export function initTrait() {
  onPage(() => {
    const chemins = [...document.querySelectorAll<SVGPathElement>('.relier__fils path')];
    if (!chemins.length) return;
    const ro = new ResizeObserver(() => mesurer(chemins));
    ro.observe(chemins[0].ownerSVGElement!);
    return () => ro.disconnect();
  });
  if (prefersReducedMotion()) return;
  addEventListener('pointermove', geste, { passive: true });
  addEventListener('keydown', geste, { passive: true });
  let auRepos = true;
  gsap.ticker.add((_t, dt) => {
    const calme = performance.now() - dernierGeste > DELAI_REPOS;
    if (calme && !auRepos) { startIdle(); relancer(); }
    auRepos = calme;
    const elan = Math.min(Math.abs(scrollState().velocity) * 0.002, 0.3);
    if (!enCours) return;
    phase += (vitesse + elan) * dt / 1000;
    if (phase >= 1) { phase = 0; enCours = false; } // à 0, reflet et encre sont hors du trait
  });
  onPage(({ intro }) => {
    const nettoyages = [heroTrait(intro), plan()].filter(Boolean) as (() => void)[];
    return () => nettoyages.forEach((n) => n());
  });
}

/** Observe la visibilité d'un élément : les écritures par image ne visent que ce qui est à l'écran. */
function visible(el: Element) {
  const etat = { vu: false };
  const io = new IntersectionObserver(([e]) => { etat.vu = e.isIntersecting; });
  io.observe(el);
  return { etat, stop: () => io.disconnect() };
}

/** Hero : le trait se dessine à l'intro, se penche vers le pointeur, un reflet le parcourt. */
function heroTrait(intro: gsap.core.Timeline) {
  const svg = document.querySelector<SVGSVGElement>('.affiche__trait');
  if (!svg) return;
  intro.fromTo(svg, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: ease.inOut, clearProps: 'clipPath' }, 0.1);
  const stops = [...svg.querySelectorAll<SVGStopElement>('[data-reflet]')];
  const vue = visible(svg);
  const tick = () => {
    if (!vue.etat.vu || !stops.length) return;
    const b = phase * 1.6 - 0.3; // la bande entre par le bas, sort par le haut
    const o = [b - 0.14, b, b + 0.14].map((x) => gsap.utils.clamp(0, 1, x).toFixed(4));
    stops.forEach((s, i) => s.setAttribute('offset', o[i]));
  };
  gsap.ticker.add(tick);
  let quitter = () => {};
  if (!isTouch()) {
    const pencher = gsap.quickTo(svg, 'rotation', { duration: 1.2, ease: ease.soft });
    gsap.set(svg, { transformOrigin: '8% 96%' });
    const bouger = (e: PointerEvent) => pencher(gsap.utils.clamp(-3, 3, ((e.clientX / innerWidth) - 0.7) * 8));
    addEventListener('pointermove', bouger, { passive: true });
    quitter = () => removeEventListener('pointermove', bouger);
  }
  return () => { gsap.ticker.remove(tick); vue.stop(); quitter(); };
}

/** Plan « matière, fil, avocat » : les fils se tirent à l'entrée, l'encre coule sur le fil actif. */
function plan() {
  const plan = document.querySelector<HTMLElement>('.relier__plan');
  const pouls = plan?.querySelector<SVGPathElement>('.relier__pouls');
  if (!plan || !pouls) return;
  const fils = [...plan.querySelectorAll<SVGPathElement>('.fil')];
  gsap.to(fils, {
    strokeDashoffset: 0, duration: 1.1, ease: ease.inOut, stagger: 0.06,
    scrollTrigger: { trigger: plan, start: 'top 78%', once: true },
    onComplete: () => { plan.classList.add('is-trace'); phase = 0; relancer(); },
  });
  const defaut = fils[0]?.dataset.fil;
  let cible = fils[0];
  const viser = (id?: string) => {
    const f = fils.find((p) => p.dataset.fil === id) ?? fils[0];
    if (!f) return;
    cible = f;
    if (pouls.getAttribute('d') !== f.getAttribute('d')) pouls.setAttribute('d', f.getAttribute('d')!);
  };
  viser(defaut);
  const surMatiere = (e: Event) => {
    const t = e.target as HTMLElement;
    const m = t.closest<HTMLElement>('[data-m]')?.dataset.m;
    const a = t.closest<HTMLElement>('[data-a]')?.dataset.a;
    if (m) viser(m);
    else if (a) viser(fils.find((p) => p.dataset.qui === a)?.dataset.fil);
  };
  const sortir = () => viser(defaut);
  plan.addEventListener('pointerover', surMatiere);
  plan.addEventListener('focusin', surMatiere);
  plan.addEventListener('pointerleave', sortir);
  plan.addEventListener('focusout', sortir);
  const vue = visible(plan);
  const tick = () => {
    if (!vue.etat.vu || !plan.classList.contains('is-trace')) return;
    const L = parseFloat(cible?.dataset.l ?? '0');
    pouls.style.setProperty('--L', `${L}px`);
    pouls.style.strokeDashoffset = `${(L * (0.16 - phase * 1.32)).toFixed(1)}px`;
  };
  gsap.ticker.add(tick);
  return () => {
    gsap.ticker.remove(tick); vue.stop();
    plan.removeEventListener('pointerover', surMatiere); plan.removeEventListener('focusin', surMatiere);
    plan.removeEventListener('pointerleave', sortir); plan.removeEventListener('focusout', sortir);
  };
}
