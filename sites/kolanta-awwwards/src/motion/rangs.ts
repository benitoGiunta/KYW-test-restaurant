// Signature : les numéros arrivent avant les noms (verbe « énoncer »).
// À l'entrée d'une liste, chaque numéro compte de 0 à sa valeur réelle, puis le nom et le prix suivent.
// Au survol ou au focus d'un rang-lien, son numéro roule de nouveau comme un compteur.
// Texte réel en sr-only dans Rang.astro ; la copie animée est aria-hidden.
import { gsap } from 'gsap';
import { onPage, ease, prefersReducedMotion, isTouch } from '../engine';

function compter(el: HTMLElement, duree = 0.7, delai = 0) {
  const cible = el.dataset.num || '';
  const n = parseInt(cible, 10);
  const suffixe = cible.replace(/^\d+/, '');
  const o = { v: 0 };
  return gsap.to(o, {
    v: n, duration: duree, delay: delai, ease: ease.out, overwrite: true,
    onUpdate: () => { el.textContent = String(Math.round(o.v)); },
    onComplete: () => { el.textContent = cible; },
  });
}

export function startRangs() {
  onPage(() => {
    if (prefersReducedMotion()) return;
    document.querySelectorAll<HTMLElement>('.rangs').forEach((liste) => {
      const nums = [...liste.querySelectorAll<HTMLElement>('[data-num]')];
      const corps = [...liste.querySelectorAll<HTMLElement>('.rang__texte, .rang__prix')];
      nums.forEach((el) => { el.textContent = '0'; });
      gsap.set(corps, { autoAlpha: 0, y: 14 });
      gsap.timeline({ scrollTrigger: { trigger: liste, start: 'top 88%', once: true } })
        .add(() => { nums.forEach((el, i) => compter(el, 0.8, i * 0.04)); }, 0)
        .to(corps, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.04, ease: ease.out, clearProps: 'transform,opacity' }, 0.25);
    });
    if (isTouch()) return;
    const off: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>('a.rang').forEach((a) => {
      const el = a.querySelector<HTMLElement>('[data-num]');
      if (!el) return;
      const go = () => compter(el, 0.5);
      a.addEventListener('pointerenter', go); a.addEventListener('focus', go);
      off.push(() => { a.removeEventListener('pointerenter', go); a.removeEventListener('focus', go); });
    });
    return () => off.forEach((f) => f());
  });
}
