// Signature : le mur qui se monte, rang par rang, de bas en haut ; au survol la brique sort et ses voisines
// s'écartent d'un joint ; au repos (accueil) une brique sort et rentre toutes les 10 s.
// Le mortier qui couvre une brique est son ::after (`--mortier` : 1 couvert, 0 posé ; voir base.css).
// Les rangs se lisent dans la mise en page (même offsetTop) : un seul code pour le bureau et le mobile,
// demi-briques et briques de remplissage comprises.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, prefersReducedMotion } from '../engine';

const enfants = (mur: Element) =>
  [...mur.children].filter((e): e is HTMLElement => e instanceof HTMLElement && e.getClientRects().length > 0);

/** Rangs du mur, de haut en bas. */
export function rangs(mur: Element) {
  const parRang = new Map<number, HTMLElement[]>();
  enfants(mur).forEach((el) => {
    const t = Math.round(el.offsetTop / 4);
    parRang.set(t, [...(parRang.get(t) ?? []), el]);
  });
  return [...parRang.entries()].sort((a, b) => a[0] - b[0]).map(([, r]) => r);
}

// Une brique hors filtre reste sous le mortier.
const couvert = (_: number, el: HTMLElement) => (el.classList.contains('hors') ? 1 : 0);
const poser = (rang: HTMLElement[]) =>
  gsap.fromTo(rang, { y: -14, '--mortier': 1 }, {
    y: 0, '--mortier': couvert, duration: 0.5, ease: 'power3.out', stagger: 0.04, clearProps: 'transform',
  });

const attendre = (s: number) => new Promise((r) => setTimeout(r, s * 1000));
function pret(mur: Element) {
  const imgs = [...mur.querySelectorAll<HTMLImageElement>('img[loading="eager"]')];
  const charges = Promise.all([document.fonts.ready, ...imgs.map((i) => (i.complete ? 0 : i.decode().catch(() => 0)))]);
  return Promise.race([charges, attendre(1.2)]);
}

function monter(mur: HTMLElement, premier: boolean) {
  const tous = rangs(mur);
  gsap.set(tous.flat(), { '--mortier': 1 });
  mur.classList.add('posee'); // la couverture CSS d'avant le JS cède la place aux styles en ligne
  const vus = tous.filter((r) => r[0].getBoundingClientRect().top < innerHeight);
  const pas = vus.length > 1 ? Math.min(0.22, 0.7 / (vus.length - 1)) : 0;
  // Rangs visibles : de bas en haut, ≈ 1,2 s en tout.
  const tl = gsap.timeline({ paused: true });
  vus.slice().reverse().forEach((r, i) => tl.add(poser(r), i * pas));
  let joue = false;
  const jouer = () => { if (!joue) { joue = true; tl.play(); } };
  // Premier chargement : dès que le nom et les photos du haut sont prêts (≤ 1,2 s). Navigation : pendant que le
  // pan de mortier se lève (il découvre le bas d'abord, comme le mur se monte).
  pret(mur).then(() => (premier ? jouer() : gsap.delayedCall(0.2, jouer)));
  // Rangs plus bas : chacun se pose en entrant.
  tous.slice(vus.length).forEach((r) => {
    ScrollTrigger.create({ trigger: r[0], start: 'top 94%', once: true, onEnter: () => { poser(r); } });
  });
}

// Survol : la brique sort (CSS), ses voisines de rang s'écartent d'un joint.
function ecarter(brique: HTMLElement, oui: boolean) {
  const mur = brique.parentElement;
  if (!mur) return;
  const rang = enfants(mur).filter((e) => e.offsetTop === brique.offsetTop);
  const i = rang.indexOf(brique);
  rang[i - 1]?.classList.toggle('ecarte-g', oui);
  rang[i + 1]?.classList.toggle('ecarte-d', oui);
}

export function setupMur() {
  (window as unknown as { __mur: boolean }).__mur = true;
  let premier = true;
  onPage(() => {
    const p = premier;
    premier = false;
    const murs = [...document.querySelectorAll<HTMLElement>('.mur')];
    if (!murs.length) return;
    if (prefersReducedMotion()) { murs.forEach((m) => m.classList.add('posee')); return; }
    murs.forEach((m) => monter(m, p));

    const fin: (() => void)[] = [];
    const sur = (e: Event) => {
      const b = (e.target as Element).closest?.('.mur > a.brique') as HTMLElement | null;
      if (b && !b.contains((e as PointerEvent).relatedTarget as Node)) ecarter(b, e.type === 'pointerover' || e.type === 'focusin');
    };
    murs.forEach((m) => {
      ['pointerover', 'pointerout', 'focusin', 'focusout'].forEach((t) => m.addEventListener(t, sur));
      fin.push(() => ['pointerover', 'pointerout', 'focusin', 'focusout'].forEach((t) => m.removeEventListener(t, sur)));
    });

    // Au repos, accueil seulement : une brique photo visible sort puis rentre, toutes les 10 s.
    const accueil = murs[0].querySelector('.brique--nom');
    if (accueil) {
      let derniere: HTMLElement | null = null;
      const respirer = () => {
        if (document.hidden || murs[0].matches(':hover')) return;
        const vues = [...murs[0].querySelectorAll<HTMLElement>('a.brique--photo')].filter((b) => {
          const r = b.getBoundingClientRect();
          return b !== derniere && r.top > 0 && r.bottom < innerHeight && r.width > 0;
        });
        const b = vues[Math.floor(Math.random() * vues.length)];
        if (!b) return;
        derniere = b;
        b.classList.add('sort');
        ecarter(b, true);
        gsap.delayedCall(1.6, () => { b.classList.remove('sort'); ecarter(b, false); });
      };
      const id = window.setInterval(respirer, 10000);
      fin.push(() => window.clearInterval(id));
    }
    return () => fin.forEach((f) => f());
  });
}
