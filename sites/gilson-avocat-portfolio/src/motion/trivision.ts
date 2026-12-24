// Trivision : un calque de lamelles verticales, chacune un prisme CSS à trois faces (base triangulaire
// équilatérale). Au repos le calque est caché et le contenu réel est lu ; pour basculer, la face avant reçoit
// une copie de l'état de départ, la face suivante une copie de l'état d'arrivée (la face cachée est réécrite
// avant de tourner), puis chaque prisme tourne de 120 degrés, avec un décalage de gauche à droite.
import { gsap } from 'gsap';

const APOTHEME = 1 / (2 * Math.sqrt(3)); // distance axe-face, en largeurs de face
const mod3 = (x: number) => ((x % 3) + 3) % 3;

type Lamelle = { el: HTMLElement; faces: HTMLElement[]; gauche: number };

export type Trivision = {
  /** Bascule de `de` vers `vers` (copies prêtes, à la taille de la scène). Le calque reste visible : appeler cacher(). */
  tourner: (de: HTMLElement, vers: HTMLElement, sens: 1 | -1) => Promise<void>;
  cacher: () => void;
  detruire: () => void;
};

export function creerTrivision(
  scene: HTMLElement,
  o: { n: () => number; pas: () => number; duree?: number; classe?: string },
): Trivision {
  const calque = document.createElement('div');
  calque.className = ['lamelles', o.classe].filter(Boolean).join(' ');
  calque.setAttribute('aria-hidden', 'true');
  calque.inert = true;
  scene.appendChild(calque);
  let cle = '';
  let lamelles: Lamelle[] = [];
  let cran = 0; // face avant = cran mod 3

  function construire() {
    const W = scene.clientWidth;
    const H = scene.clientHeight;
    const n = o.n();
    const k = `${W}x${H}x${n}`;
    if (k === cle) return;
    cle = k;
    cran = 0;
    calque.textContent = '';
    calque.style.setProperty('--W', `${W}px`);
    calque.style.setProperty('--H', `${H}px`);
    lamelles = Array.from({ length: n }, (_, i) => {
      const gauche = Math.round((i * W) / n);
      const largeur = Math.round(((i + 1) * W) / n) - gauche;
      const a = largeur * APOTHEME;
      const el = document.createElement('div');
      el.className = 'lamelle';
      el.style.left = `${gauche}px`;
      el.style.width = `${largeur}px`;
      const faces = [0, 1, 2].map((f) => {
        const face = document.createElement('div');
        face.className = 'lamelle__face';
        face.style.transform = `rotateY(${f * 120}deg) translateZ(${a}px)`;
        el.appendChild(face);
        return face;
      });
      gsap.set(el, { z: -a, rotationY: 0 });
      calque.appendChild(el);
      return { el, faces, gauche };
    });
  }

  function remplir(f: number, contenu: HTMLElement | null) {
    for (const l of lamelles) {
      const face = l.faces[f];
      face.textContent = '';
      if (!contenu) continue;
      const boite = document.createElement('div');
      boite.className = 'lamelle__contenu';
      boite.style.left = `${-l.gauche}px`;
      boite.appendChild(contenu.cloneNode(true));
      face.appendChild(boite);
    }
  }

  return {
    async tourner(de, vers, sens) {
      construire();
      const avant = mod3(cran);
      remplir(avant, de);
      remplir(mod3(cran + sens), vers);
      remplir(mod3(cran - sens), null);
      calque.classList.add('est-visible');
      const els = lamelles.map((l) => l.el);
      gsap.killTweensOf(els);
      gsap.set(els, { rotationY: -avant * 120 });
      cran = avant + sens;
      await gsap.to(els, {
        rotationY: -cran * 120,
        duration: o.duree ?? 0.7,
        ease: 'power2.inOut',
        stagger: { each: o.pas(), from: sens > 0 ? 'start' : 'end' },
      });
    },
    cacher() {
      calque.classList.remove('est-visible');
    },
    detruire() {
      gsap.killTweensOf(lamelles.map((l) => l.el));
      calque.remove();
    },
  };
}

/** Copie décorative d'un élément : sans id, sans tabindex, sans l'entrée CSS. */
export function copie(el: HTMLElement) {
  const c = el.cloneNode(true) as HTMLElement;
  c.removeAttribute('id');
  c.removeAttribute('tabindex');
  c.classList.remove('est-active');
  c.querySelectorAll('.entree').forEach((x) => x.remove());
  c.querySelectorAll('[id]').forEach((x) => x.removeAttribute('id'));
  for (const x of [c, ...c.querySelectorAll('[data-qa-hover]')]) x.removeAttribute('data-qa-hover');
  return c;
}
