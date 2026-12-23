// Signature « ouvrir » : la photo s'approche de l'organe (GSAP to() 600 ms), le repère se resserre dessus,
// puis l'étiquette se pose et son filet pointe la zone. Partagé par la Notice et les fiches de réalisations.
// Les valeurs viennent de lib/zoom.ts (data-vue = « tx ty s | l t w h | ex ey bas droite »), calculées au build.
import { gsap } from 'gsap';
import { prefersReducedMotion } from '../engine';

const DUREE = 0.6;
const EASE = 'power3.inOut';
type Vue = { z: number[]; r: number[] | null; e: number[] | null };
const lire = (data = '0 0 1'): Vue => {
  const [z, r, e] = data.split('|').map((p) => p.split(' ').map(Number));
  return { z, r: r ?? null, e: e ?? null };
};
const pc = (v: number) => `${v * 100}%`;

export interface Scene {
  calques: HTMLElement[];
  repere: HTMLElement;
  etiquette?: HTMLElement | null;
}

/** Pose la vue sans animation (état initial lu dans le HTML, ou mouvement réduit). */
function poser(s: Scene, image: string, v: Vue, texte?: string) {
  s.calques.forEach((c) => {
    const actif = !image || c.dataset.image === image;
    c.classList.toggle('is-actif', actif);
    c.style.transform = '';
    gsap.set(c, actif ? { autoAlpha: 1, x: 0, y: 0, xPercent: v.z[0] * 100, yPercent: v.z[1] * 100, scale: v.z[2] } : { autoAlpha: 0 });
  });
  s.repere.hidden = !v.r;
  if (v.r) gsap.set(s.repere, { left: pc(v.r[0]), top: pc(v.r[1]), width: pc(v.r[2]), height: pc(v.r[3]), autoAlpha: 1 });
  placerEtiquette(s, v, texte);
}

function placerEtiquette(s: Scene, v: Vue, texte?: string) {
  const el = s.etiquette;
  if (!el) return;
  if (texte !== undefined) (el.querySelector('span') ?? el).textContent = texte;
  if (!v.e) return void (el.dataset.libre = '');
  delete el.dataset.libre;
  el.style.setProperty('--ex', pc(v.e[0]));
  el.style.setProperty('--ey', pc(v.e[1]));
  el.style.setProperty('--bas', String(v.e[2]));
  el.style.setProperty('--droite', String(v.e[3]));
  el.toggleAttribute('data-droite', v.e[3] === 1);
  el.toggleAttribute('data-haut', v.e[2] === 0);
}

/** Crée le pilote d'une scène. `aller(image, data, texte)` ouvre une vue ; interruptible. */
export function piloter(s: Scene, initial: { image: string; data: string; texte?: string }) {
  let courant = initial.image;
  let tl: gsap.core.Timeline | null = null;
  poser(s, courant, lire(initial.data));

  const aller = (image: string, data: string, texte?: string, duree = DUREE) => {
    const v = lire(data);
    tl?.kill();
    if (prefersReducedMotion()) {
      courant = image;
      return void poser(s, image, v, texte);
    }
    const cible = s.calques.find((c) => !image || c.dataset.image === image) ?? s.calques[0];
    const ancien = s.calques.find((c) => c.classList.contains('is-actif') && c !== cible);
    tl = gsap.timeline({ defaults: { duration: duree, ease: duree > DUREE ? 'expo.inOut' : EASE } });
    if (s.etiquette) tl.to(s.etiquette, { autoAlpha: 0, duration: 0.15, ease: 'power1.in' }, 0);
    if (image !== courant && ancien) {
      // Autre photo : l'ancienne s'efface, la nouvelle entre en plan large puis s'approche.
      gsap.set(cible, { x: 0, y: 0, xPercent: 0, yPercent: 0, scale: 1, autoAlpha: 0 });
      cible.classList.add('is-actif');
      tl.to(ancien, { autoAlpha: 0, duration: 0.3, ease: 'power1.out', onComplete: () => ancien.classList.remove('is-actif') }, 0)
        .to(cible, { autoAlpha: 1, duration: 0.3, ease: 'power1.out' }, 0);
    }
    tl.to(cible, { x: 0, y: 0, xPercent: v.z[0] * 100, yPercent: v.z[1] * 100, scale: v.z[2] }, image !== courant ? 0.12 : 0);
    if (v.r) {
      const d = { left: pc(v.r[0]), top: pc(v.r[1]), width: pc(v.r[2]), height: pc(v.r[3]) };
      if (s.repere.hidden) {
        // Le repère naît resserré autour du centre de la zone, puis s'ouvre à sa taille.
        s.repere.hidden = false;
        gsap.set(s.repere, { left: pc(v.r[0] + v.r[2] / 2), top: pc(v.r[1] + v.r[3] / 2), width: 0, height: 0, autoAlpha: 0 });
        tl.to(s.repere, { ...d, autoAlpha: 1, duration: 0.45, ease: 'power3.out' }, duree * 0.42);
      } else tl.to(s.repere, d, 0);
    } else tl.to(s.repere, { autoAlpha: 0, duration: 0.2, onComplete: () => { s.repere.hidden = true; } }, 0);
    if (s.etiquette) {
      tl.call(() => placerEtiquette(s, v, texte), undefined, Math.min(0.16, duree / 2))
        // Le filet sort de l'organe, puis l'étiquette : la découpe part du côté du repère.
        .fromTo(s.etiquette, { autoAlpha: 1, clipPath: v.e?.[2] === 0 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.4, ease: 'power3.out' }, duree - 0.1);
    }
    courant = image;
  };
  return { aller, stop: () => tl?.kill() };
}
