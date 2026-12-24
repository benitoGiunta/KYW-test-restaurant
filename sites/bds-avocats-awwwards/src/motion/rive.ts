// Module pilote « La même rive ». Une variable : la matière choisie (ou survolée, en aperçu). Elle
// place la ligne d'eau sous les avocats qui la citent (de la première à la dernière personne concernée)
// et fait remonter ces avocats sur la rive pendant que les autres s'en écartent : le verbe est « réunir ».
// Le pointeur tire légèrement la ligne vers lui. Repos : immobile, décision écrite dans DESIGN.md
// (public en situation de stress) ; startIdle() pose seulement l'état de repos (toute l'équipe).
// Une seule horloge (gsap.ticker), écriture suspendue hors écran, aucun code DOM au niveau module.
import { gsap } from 'gsap';
import { ease, isTouch, onPage, prefersReducedMotion } from '../engine';

type Etat = { l: number; w: number; p: number };

function cible(scroll: HTMLElement, choix: string) {
  const lis = [...scroll.querySelectorAll<HTMLLIElement>('.bande > li')];
  const retenus = lis.filter((li) => li.matches(choix));
  if (!retenus.length) {
    const r = scroll.querySelector<HTMLElement>('.bande')!;
    return { l: r.offsetLeft + r.offsetWidth / 2, w: 0, premier: null as HTMLLIElement | null };
  }
  const g = Math.min(...retenus.map((li) => li.offsetLeft));
  const d = Math.max(...retenus.map((li) => li.offsetLeft + li.offsetWidth));
  return { l: g, w: d - g, premier: retenus[0] };
}

/** Pose l'état de repos : la ligne sous toute l'équipe, sans mouvement. */
export function startIdle(scroll: HTMLElement, etat: Etat) {
  const t = cible(scroll, '*');
  etat.l = t.l; etat.w = t.w; etat.p = 0;
}

const versSelecteur = (input: HTMLInputElement | null) => {
  if (!input || !input.hasAttribute('data-avocats')) return '*';
  const ids = (input.dataset.avocats || '').split(' ').filter(Boolean);
  return ids.length ? ids.map((a) => `[data-a="${a}"]`).join(',') : ':not(*)';
};

export function initRive() {
  onPage(() => {
    const champ = document.querySelector<HTMLFieldSetElement>('.rive-qui');
    const scroll = champ?.querySelector<HTMLElement>('.bande-scroll');
    const ligne = champ?.querySelector<HTMLElement>('.ligne-eau');
    if (!champ || !scroll || !ligne) return;
    const reduit = prefersReducedMotion();
    const etat: Etat = { l: 0, w: 0, p: 0 };
    const liens = [...scroll.querySelectorAll<HTMLElement>('.bande > li > a')];
    startIdle(scroll, etat);
    let visible = true;
    let sale = true;

    const coche = () => champ.querySelector<HTMLInputElement>('input[name="matiere"]:checked');
    // Un segment de filet par personne retenue : la ligne ne passe pas sous les avocats grisés.
    let segments: HTMLLIElement[] = [];
    const masque = (l: number) => {
      if (!segments.length) return 'none';
      const stops = segments.map((li) => {
        const g = (li.offsetLeft - l).toFixed(1);
        const d = (li.offsetLeft + li.offsetWidth - l).toFixed(1);
        return `transparent ${g}px, #000 ${g}px, #000 ${d}px, transparent ${d}px`;
      });
      return `linear-gradient(90deg, ${stops.join(', ')})`;
    };
    const ecrire = () => {
      const l = etat.l + etat.p * 0.06 * etat.w;
      ligne.style.maskImage = masque(l);
      ligne.style.setProperty('--l', `${l.toFixed(1)}px`);
      ligne.style.setProperty('--w', `${etat.w.toFixed(1)}px`);
    };
    const tick = () => { if (visible && sale) { ecrire(); sale = false; } };
    gsap.ticker.add(tick);
    const marquer = () => { sale = true; };

    // Les avocats retenus remontent sur la rive, les autres s'en écartent d'un pas (12 px).
    const reunir = (choix: string, anime: boolean) => {
      if (reduit) return;
      const ecart = (_i: number, el: HTMLElement) => (choix === '*' || el.parentElement!.matches(choix) ? 0 : 12);
      if (!anime) { gsap.set(liens, { y: ecart }); return; }
      gsap.to(liens, { y: ecart, duration: 0.7, ease: ease.inOut, stagger: 0.045, overwrite: 'auto' });
    };

    const montrer = (input: HTMLInputElement | null) => {
      champ.dataset.vue = input?.hasAttribute('data-avocats') ? input.id.slice(2) : 'toutes';
    };
    montrer(coche());

    const placer = (choix: string, anime: boolean, suivre = false) => {
      const t = cible(scroll, choix);
      gsap.killTweensOf(etat, 'l,w');
      segments = choix === '*' ? [] : [...scroll.querySelectorAll<HTMLLIElement>('.bande > li')].filter((li) => li.matches(choix));
      sale = true;
      reunir(choix, anime);
      // Au téléphone, la bande défile : on amène la première personne concernée à l'écran.
      if (suivre && t.premier && scroll.scrollWidth > scroll.clientWidth + 1) {
        scroll.scrollTo({ left: Math.max(0, t.premier.offsetLeft - 16), behavior: reduit ? 'auto' : 'smooth' });
      }
      if (!anime || reduit) { etat.l = t.l; etat.w = t.w; sale = true; return; }
      gsap.to(etat, { l: t.l, w: t.w, duration: 0.9, ease: ease.inOut, onUpdate: marquer });
    };
    const change = () => { montrer(coche()); placer(versSelecteur(coche()), true, true); };
    champ.addEventListener('change', change);

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) sale = true; });
    io.observe(scroll);
    const ro = new ResizeObserver(() => placer(versSelecteur(coche()), false));
    ro.observe(scroll);

    // Pointeur fin seulement : la ligne penche vers la personne survolée, et le survol d'une matière
    // en montre l'aperçu (la ligne et les avocats se déplacent), rendu au choix courant en sortie.
    let quitter = () => {};
    if (!reduit && !isTouch()) {
      const vers = gsap.quickTo(etat, 'p', { duration: 0.6, ease: ease.soft, onUpdate: marquer });
      const bouge = (e: PointerEvent) => {
        const r = scroll.getBoundingClientRect();
        const x = e.clientX - r.left + scroll.scrollLeft;
        vers(gsap.utils.clamp(-1, 1, etat.w ? (x - (etat.l + etat.w / 2)) / (etat.w / 2) : 0));
      };
      const sort = () => vers(0);
      const labels = [...champ.querySelectorAll<HTMLLabelElement>('.choix label')];
      let delai: gsap.core.Tween | null = null;
      const apercu = (e: PointerEvent) => {
        delai?.kill();
        const input = (e.currentTarget as HTMLLabelElement).querySelector('input');
        delai = gsap.delayedCall(0.08, () => { montrer(input); placer(versSelecteur(input), true); });
      };
      const rendre = () => {
        delai?.kill();
        delai = gsap.delayedCall(0.12, () => { montrer(coche()); placer(versSelecteur(coche()), true); });
      };
      scroll.addEventListener('pointermove', bouge);
      scroll.addEventListener('pointerleave', sort);
      labels.forEach((l) => { l.addEventListener('pointerenter', apercu); l.addEventListener('pointerleave', rendre); });
      quitter = () => {
        delai?.kill();
        scroll.removeEventListener('pointermove', bouge);
        scroll.removeEventListener('pointerleave', sort);
        labels.forEach((l) => { l.removeEventListener('pointerenter', apercu); l.removeEventListener('pointerleave', rendre); });
      };
    }

    return () => {
      gsap.ticker.remove(tick);
      gsap.killTweensOf(etat);
      gsap.killTweensOf(liens);
      champ.removeEventListener('change', change);
      io.disconnect();
      ro.disconnect();
      quitter();
    };
  });
}
