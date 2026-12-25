// Signature « Cinq atouts » : la phrase reste fixe, ses cinq compléments basculent l'un après l'autre.
// - Volets (≥ 1024 px de large, ≥ 680 px de haut, et si tout le premier écran tient dans la fenêtre) : la section
//   est épinglée 100 vh (révision 2 : 145 vh jugés trop longs) ; le complément bascule (rotateX + translateY, atout entier, sans opacité) à 20, 40, 60 et
//   80 % ; compteur 1/5 → 5/5 ; la liste des cinq (index) reste dessous, l'atout courant allumé.
// - Liste (mobile, fenêtre basse) : les cinq atouts restent listés et chacun bascule à son entrée (IO), sans épinglage.
// - Sans JS ou mouvement réduit : la liste statique (ce module n'est jamais chargé).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const VOLETS = '(min-width: 1024px) and (min-height: 680px)';

export function atouts(phrase: HTMLElement) {
  const section = phrase.closest<HTMLElement>('[data-signature]') ?? phrase;
  const items = [...phrase.querySelectorAll<HTMLElement>('.phrase__atouts > .atout')];
  const index = [...phrase.querySelectorAll<HTMLButtonElement>('.phrase__index button')];
  if (items.length < 2) return;
  const mm = gsap.matchMedia();

  mm.add(VOLETS, () => {
    // Décalage d'en-tête : la section remonte sous l'en-tête collant (padding compensé) pour épingler dès 0.
    section.style.setProperty('--decale', `${Math.round(section.getBoundingClientRect().top + scrollY)}px`);
    phrase.dataset.mode = 'volets';
    section.classList.add('est-epinglee');
    // zone = hauteur du plus long des cinq (trois lignes au plus) : aucun saut, aucune ligne coupée
    const zone = phrase.querySelector<HTMLElement>('.phrase__atouts')!;
    zone.style.setProperty('--zone', `${Math.max(...items.map((it) => it.offsetHeight))}px`);
    if (section.offsetHeight > innerHeight) { // le premier écran ne tient pas : on reste en liste
      delete phrase.dataset.mode; section.classList.remove('est-epinglee'); zone.style.removeProperty('--zone');
      return liste(phrase, items);
    }
    let courant = 0;
    const poser = (i: number) => {
      items.forEach((it, k) => it.classList.toggle('est-actif', k === i));
      index.forEach((b, k) => { b.classList.toggle('est-actif', k === i); b.classList.toggle('est-fait', k < i); });
      phrase.classList.toggle('est-fini', i === items.length - 1);
    };
    items.forEach((it, k) => gsap.set(it, k === 0 ? { rotationX: 0, yPercent: 0 } : { rotationX: -90, yPercent: 100 }));
    poser(0);
    const aller = (i: number) => {
      if (i === courant) return;
      const sens = i > courant ? 1 : -1;
      const sortant = items[courant], entrant = items[i];
      gsap.killTweensOf(items);
      items.forEach((it, k) => { if (k !== courant && k !== i) gsap.set(it, { rotationX: -90 * sens, yPercent: 100 * sens }); });
      gsap.to(sortant, { rotationX: 90 * sens, yPercent: -100 * sens, duration: 0.32, ease: 'power2.in' });
      gsap.fromTo(entrant, { rotationX: -90 * sens, yPercent: 100 * sens }, { rotationX: 0, yPercent: 0, duration: 0.36, ease: 'back.out(1.1)' });
      courant = i; poser(i);
    };
    const st = ScrollTrigger.create({
      trigger: section, start: 'top top', end: () => `+=${Math.round(innerHeight * 1.0)}`,
      pin: true, anticipatePin: 1, invalidateOnRefresh: true,
      onUpdate: (s) => aller(Math.min(items.length - 1, Math.floor(s.progress * items.length))),
    });
    const sauter = (e: Event) => {
      const k = index.indexOf(e.currentTarget as HTMLButtonElement);
      window.scrollTo({ top: st.start + ((st.end - st.start) * (k + 0.5)) / items.length, behavior: 'smooth' });
    };
    index.forEach((b) => b.addEventListener('click', sauter));
    return () => {
      index.forEach((b) => b.removeEventListener('click', sauter));
      items.forEach((it) => it.classList.remove('est-actif'));
      phrase.classList.remove('est-fini');
      delete phrase.dataset.mode; section.classList.remove('est-epinglee'); zone.style.removeProperty('--zone');
    };
  });

  mm.add(`not all and ${VOLETS}`, () => liste(phrase, items));
}

/** Liste : chaque atout bascule à son entrée ; ceux sautés (ancre, touche Fin) sont posés sans animation. */
export function liste(phrase: HTMLElement, items: HTMLElement[]) {
  phrase.dataset.mode = 'liste';
  let rang = 0, lot: ReturnType<typeof setTimeout> | undefined;
  const io = new IntersectionObserver((entrees) => {
    entrees.filter((e) => e.isIntersecting).forEach((e) => {
      const it = e.target as HTMLElement;
      it.style.setProperty('--delai', `${(rang++) * 90}ms`);
      it.classList.add('est-vu'); io.unobserve(it);
    });
    clearTimeout(lot); lot = setTimeout(() => { rang = 0; }, 120);
  }, { rootMargin: '0px 0px -12% 0px' });
  const sautes = () => items.forEach((it) => {
    if (!it.classList.contains('est-vu') && it.getBoundingClientRect().bottom < 0) { it.style.setProperty('--delai', '0ms'); it.classList.add('est-vu', 'sans-anim'); io.unobserve(it); }
  });
  items.forEach((it) => io.observe(it));
  addEventListener('scroll', sautes, { passive: true });
  return () => {
    io.disconnect(); removeEventListener('scroll', sautes);
    items.forEach((it) => it.classList.remove('est-vu', 'sans-anim'));
    delete phrase.dataset.mode;
  };
}
