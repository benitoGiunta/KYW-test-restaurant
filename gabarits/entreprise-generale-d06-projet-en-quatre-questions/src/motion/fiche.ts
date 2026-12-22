// Signature « composer » : chaque réponse s'écrit lettre à lettre dans la fiche (mono), puis la case se coche.
// La frappe découpe le texte plutôt que de cacher des lettres déjà posées (SplitText réserverait la place et le
// curseur resterait en bout de ligne) : le texte complet reste lisible par les lecteurs d'écran (span sr-only),
// la frappe visible est aria-hidden, et le noeud retrouve son texte brut à la fin. Reduced motion : rien, la valeur
// est déjà écrite d'un coup par peindre().
import { gsap } from 'gsap';
import { ease, prefersReducedMotion } from '../engine';

const en_cours = new WeakMap<HTMLElement, gsap.core.Tween>();
const visible = (n: Element) => n.getClientRects().length > 0;

/** Tape le texte actuel du noeud. Rend la durée de frappe (0 si rien n'est animé). */
export function taper(n: HTMLElement, delai = 0, fin?: () => void): number {
  // Le texte voulu (data-texte posé par peindre) ; une frappe en cours est abandonnée sans restaurer l'ancien.
  const texte = n.dataset.texte ?? n.textContent ?? '';
  const avant = en_cours.get(n);
  if (avant) { avant.kill(); en_cours.delete(n); n.classList.remove('is-frappe'); n.textContent = texte; }
  if (!texte || prefersReducedMotion() || !visible(n)) { fin?.(); return 0; }
  const lu = Object.assign(document.createElement('span'), { className: 'sr-only', textContent: texte });
  const vu = Object.assign(document.createElement('span'), { className: 'frappe' });
  vu.setAttribute('aria-hidden', 'true');
  n.replaceChildren(lu, vu);
  n.classList.add('is-frappe');
  const o = { i: 0 };
  const duree = Math.min(0.85, 0.04 * texte.length + 0.1);
  const finir = () => { n.textContent = texte; n.classList.remove('is-frappe'); en_cours.delete(n); fin?.(); };
  en_cours.set(n, gsap.to(o, {
    i: texte.length, duration: duree, delay: delai, ease: 'none',
    onUpdate: () => { vu.textContent = texte.slice(0, Math.round(o.i)); },
    onComplete: finir,
  }));
  return delai + duree;
}

const cocher = (els: Element[]) => {
  const vus = els.filter(visible);
  if (vus.length) gsap.fromTo(vus, { scale: 0.55 }, { scale: 1, duration: 0.55, ease: ease.spring, clearProps: 'transform' });
};

/** Écoute les écritures de la fiche (une fois, depuis setupMotion : document survit aux transitions). */
export function initFiche() {
  document.addEventListener('fiche:ecrite', (ev) => {
    const { cle, noeuds } = (ev as CustomEvent<{ cle: string; noeuds: HTMLElement[] }>).detail;
    let fin = 0;
    noeuds.forEach((n) => {
      const kase = n.closest<HTMLElement>('.case');
      kase?.setAttribute('data-ecrit', '');
      fin = Math.max(fin, taper(n, 0, () => {
        kase?.removeAttribute('data-ecrit');
        if (kase) cocher([kase.querySelector('.case__num')!]);
      }));
    });
    cocher([...document.querySelectorAll(`.points [data-case="${cle}"], [data-compte]`)]);
    // Les lignes « À vérifier » nouvelles s'écrivent après la valeur.
    requestAnimationFrame(() => {
      document.querySelectorAll<HTMLElement>('[data-verifs]').forEach((bloc) => {
        if (bloc.hasAttribute('data-apparu') && visible(bloc) && !prefersReducedMotion()) {
          gsap.from(bloc.querySelector('.fiche__verifs-titre'), { autoAlpha: 0, y: 6, duration: 0.4, delay: fin, ease: ease.soft });
        }
        bloc.removeAttribute('data-apparu');
        let d = fin + 0.15;
        bloc.querySelectorAll<HTMLElement>('li[data-neuf]').forEach((li) => { li.removeAttribute('data-neuf'); d = taper(li, d) + 0.1; });
      });
    });
  });
}
