// Motion globale du site : tourne une fois sur le client, avant l'initialisation de la première page.
// La coche des lots (mémorisée pour le devis) et la signature : le lot actif se soulève de l'établi.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { onPage, prefersReducedMotion, ease } from '../engine';

gsap.registerPlugin(ScrollTrigger, Flip);

/** Accueil, bureau : la scène reste collée (CSS), les lots défilent par-dessus ; chaque palier soulève son lot (Flip). */
function scene(sequence: HTMLElement) {
  const etabli = sequence.querySelector<HTMLElement>('[data-etabli]');
  const tete = sequence.querySelector<HTMLElement>('.ouverture__tete');
  const panneaux = [...sequence.querySelectorAll<HTMLElement>('[data-lot-panneau]')];
  if (!etabli || !panneaux.length) return () => {};
  const lis = [...etabli.querySelectorAll<HTMLElement>('[data-lot]')];
  const objets = [...etabli.querySelectorAll<HTMLElement>('.objet')];
  let etat = '0';
  let vol: gsap.core.Animation | null = null;
  const poses = [...etabli.querySelectorAll<HTMLElement>('.etabli__pose')];
  const reperes = [...etabli.querySelectorAll<HTMLElement>('.etabli__repere')];
  // Seuls les objets volent (Flip à l'échelle, sans déformation) ; filets et repères se retracent à l'arrivée.
  const poser = (n: string) => {
    if (n === etat) return;
    etat = n;
    const avant = Flip.getState(objets);
    vol?.kill();
    etabli.dataset.etat = n;
    lis.forEach((li) => li.classList.toggle('is-actif', li.dataset.lot === n));
    vol = gsap.timeline()
      .add(Flip.from(avant, { duration: 0.9, ease: ease.inOut, scale: true, stagger: 0.03 }), 0)
      .fromTo(poses, { backgroundSize: '0% 3px' }, { backgroundSize: '100% 3px', duration: 0.7, ease: ease.out, stagger: 0.06 }, 0.4)
      .fromTo(reperes, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: ease.out, stagger: 0.06 }, 0.55);
  };
  etabli.dataset.etat = '0';
  // L'ouverture s'efface pendant que le lot 01 monte.
  if (tete) gsap.fromTo(tete, { opacity: 1, y: 0 }, { opacity: 0, y: -80, ease: 'none', scrollTrigger: { trigger: panneaux[0], start: 'top bottom', end: 'top 86%', scrub: true } });
  // Palier courant recalculé à chaque défilement (un saut, Origine ou clic sur un repère, ne saute aucun état).
  // Lot 01 bascule tôt (son texte est encore sous la ligne de flottaison) ; les suivants à 62 % de la hauteur.
  const calculer = () => {
    let n = '0';
    panneaux.forEach((p, i) => { if (p.getBoundingClientRect().top < innerHeight * (i === 0 ? 0.84 : 0.62)) n = p.dataset.lotPanneau!; });
    poser(n);
  };
  const declencheurs = [ScrollTrigger.create({ trigger: sequence, start: 'top top', end: 'bottom bottom', onUpdate: calculer, onRefresh: calculer })];
  return () => {
    vol?.kill();
    declencheurs.forEach((t) => t.kill());
    delete etabli.dataset.etat;
    lis.forEach((li) => li.classList.remove('is-actif'));
    gsap.set([...objets, ...poses, ...reperes], { clearProps: 'transform,opacity,visibility,backgroundSize' });
  };
}

/** Geste commun (mobile, tablette, pages de lot) : l'objet du lot se soulève de son filet en défilant. */
function soulever(objets: HTMLElement[]) {
  objets.forEach((o) => gsap.fromTo(o, { y: 40, scale: 0.9 }, {
    y: -6, scale: 1, transformOrigin: '50% 100%', ease: 'none',
    scrollTrigger: { trigger: o.parentElement, start: 'top 88%', end: 'center 50%', scrub: 0.6 },
  }));
}

function signature(intro: gsap.core.Timeline) {
  if (prefersReducedMotion()) return () => {};
  const mm = gsap.matchMedia();
  const sequence = document.querySelector<HTMLElement>('[data-sequence]');
  const horsScene = [...document.querySelectorAll<HTMLElement>('.lot__pose .objet')].filter((o) => !sequence?.contains(o));
  soulever(horsScene);
  if (sequence) {
    mm.add('(min-width: 1024px)', () => scene(sequence));
    mm.add('(max-width: 1023px)', () => {
      soulever([...sequence.querySelectorAll<HTMLElement>('.lot__pose .objet')]);
      // Rail collant : le repère du lot en cours passe à l'ocre.
      const liens = [...sequence.querySelectorAll<HTMLAnchorElement>('.rail a')];
      sequence.querySelectorAll<HTMLElement>('[data-lot-panneau]').forEach((p, i) => ScrollTrigger.create({
        trigger: p, start: 'top 50%', end: 'bottom 50%',
        onToggle: (self) => liens[i]?.classList.toggle('is-actif', self.isActive),
      }));
      return () => liens.forEach((l) => l.classList.remove('is-actif'));
    });
  }
  // Pages intérieures : le lot de la page se soulève à l'arrivée, après le rideau.
  const actif = document.querySelector<HTMLElement>('.etabli--avec-actif .is-actif .objet');
  if (actif) intro.add(gsap.from(actif, { y: 28, duration: 1.2, ease: ease.out, clearProps: 'transform' }), 0.25);
  return () => mm.revert();
}

export const CLE_LOTS = 'd09-lots';
export const lireLots = (): string[] => {
  try { return JSON.parse(localStorage.getItem(CLE_LOTS) ?? '[]'); } catch { return []; }
};
export const ecrireLots = (ids: string[]) => {
  try { localStorage.setItem(CLE_LOTS, JSON.stringify(ids)); } catch { /* stockage refusé */ }
};

export function setupMotion() {
  onPage(({ intro }) => signature(intro));
  onPage(() => {
    const boutons = [...document.querySelectorAll<HTMLAnchorElement>('[data-case-lot]')];
    const peindre = () => {
      const choisis = lireLots();
      boutons.forEach((b) => {
        const oui = choisis.includes(b.dataset.caseLot!);
        const n = b.dataset.n;
        b.classList.toggle('is-coche', oui);
        b.querySelector('[data-case-texte]')!.textContent = oui ? `Lot ${n} dans mon devis (retirer)` : `Ajouter le lot ${n} à mon devis`;
      });
    };
    const clic = (e: MouseEvent) => {
      e.preventDefault();
      const id = (e.currentTarget as HTMLElement).dataset.caseLot!;
      const choisis = lireLots();
      ecrireLots(choisis.includes(id) ? choisis.filter((x) => x !== id) : [...choisis, id]);
      peindre();
    };
    boutons.forEach((b) => { b.setAttribute('role', 'button'); b.addEventListener('click', clic); });
    peindre();
    return () => boutons.forEach((b) => b.removeEventListener('click', clic));
  });
}
