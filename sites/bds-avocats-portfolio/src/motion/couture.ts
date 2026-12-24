// La couture à la main : une étiquette passe d'un côté par clic, flèches ou glisser (Draggable),
// son déplacement est un Flip, et le texte du côté choisi sort de l'étiquette avec ses pastilles.
import { gsap } from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { Flip } from 'gsap/Flip';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(Draggable, Flip, CustomEase);
// La courbe unique du gabarit : cubic-bezier(.2, .8, .2, 1).
export const COURBE = CustomEase.create('couture', 'M0,0 C0.2,0.8 0.2,1 1,1');

export type Etat = 'particulier' | 'entreprise' | 'centre';
const noms: Record<Etat, string> = { particulier: 'côté particulier', entreprise: 'côté entreprise', centre: 'sur la couture' };
const bouge = () => document.documentElement.classList.contains('motion');
const large = () => matchMedia('(min-width: 900px)').matches;

/** Pose l'étiquette du fil sur `etat` (sans bascule) et anime le passage. */
export function aller(fil: HTMLElement, etat: Etat, annoncer = true) {
  const etiq = fil.querySelector<HTMLElement>('.fil__etiq')!;
  const avant = fil.dataset.etat as Etat;
  const flip = bouge() && large() ? Flip.getState(etiq) : null;
  gsap.set(etiq, { x: 0 });
  fil.dataset.etat = etat;
  fil.querySelectorAll<HTMLButtonElement>('[data-vers]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.vers === etat)));
  if (annoncer) {
    const annonce = document.querySelector('[data-annonce]');
    if (annonce) annonce.textContent = `${fil.dataset.nom} : ${noms[etat]}`;
  }
  if (flip) Flip.from(flip, { duration: 0.55, ease: COURBE });
  if (etat === 'centre' || etat === avant) return;
  const texte = fil.querySelector<HTMLElement>(`.fil__texte--${etat}`);
  if (!texte) return;
  const p = texte.querySelector('p');
  if (!bouge()) {
    gsap.fromTo(texte, { opacity: 0 }, { opacity: 1, duration: 0.25, clearProps: 'opacity' });
    return;
  }
  // Le texte sort de l'étiquette : il glisse depuis la couture vers le bord de son côté.
  const sens = etat === 'particulier' ? 1 : -1;
  gsap.fromTo(p, { x: 28 * sens, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, delay: 0.1, ease: COURBE, clearProps: 'transform,opacity' });
  // Les pastilles sont attachées à l'étiquette : elles partent de son centre.
  const r = etiq.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  texte.querySelectorAll<HTMLElement>('.pastilles li').forEach((li, i) => {
    const b = li.getBoundingClientRect();
    gsap.fromTo(li,
      { x: cx - (b.left + b.width / 2), y: cy - (b.top + b.height / 2), scale: 0.4, opacity: 0 },
      { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.7, delay: 0.08 + i * 0.06, ease: COURBE, clearProps: 'transform,opacity' });
  });
}

/** Clic sur un demi-bouton : le côté, ou retour sur la couture si l'étiquette y est déjà. */
export function basculer(fil: HTMLElement, cote: Etat) {
  aller(fil, fil.dataset.etat === cote ? 'centre' : cote);
}

/** Draggable sur chaque étiquette (≥ 900 px) : lâchée, elle se pose sur la position la plus proche. */
export function initCouture(root: ParentNode = document) {
  const fils = Array.from(root.querySelectorAll<HTMLElement>('.fil'));
  if (!fils.length) return;
  const drags: Draggable[] = [];
  const mq = matchMedia('(min-width: 900px)');
  const monter = () => {
    drags.splice(0).forEach((d) => d.kill());
    if (!mq.matches) return;
    fils.forEach((fil) => {
      const etiq = fil.querySelector<HTMLElement>('.fil__etiq')!;
      let tire = false; // isDragging passe à false avant onRelease : drapeau posé à onDragStart
      const [d] = Draggable.create(etiq, {
        type: 'x',
        trigger: etiq.querySelector('.fil__nom'),
        minimumMovement: 6,
        onPress() {
          const pas = etiq.offsetWidth / 2 + 12;
          const base = { particulier: -pas, centre: 0, entreprise: pas }[fil.dataset.etat as Etat];
          this.applyBounds({ minX: -pas - 32 - base, maxX: pas + 32 - base });
        },
        onDragStart() { tire = true; fil.classList.add('fil--tire'); },
        onRelease() {
          fil.classList.remove('fil--tire');
          if (!tire) return;
          tire = false;
          const pas = etiq.offsetWidth / 2 + 12;
          const base = { particulier: -pas, centre: 0, entreprise: pas }[fil.dataset.etat as Etat];
          const pos = base + this.x;
          aller(fil, pos < -pas / 2 ? 'particulier' : pos > pas / 2 ? 'entreprise' : 'centre');
        },
      });
      drags.push(d);
    });
  };
  monter();
  mq.addEventListener('change', monter);
  return () => { mq.removeEventListener('change', monter); drags.splice(0).forEach((d) => d.kill()); };
}
