// Signature d14 : la ligne des bureaux (components/LigneBureaux.astro), déclarée par data-motion="ligne" sur
// l'ouverture de l'accueil. >= 900 px : bloc [data-reseau] épinglé 70 vh sous l'en-tête ; la ligne se trace de Namur à Watermael-Boitsfort
// sur 90 % de la course (50 % : Herstal), chaque station atteinte prend le panneau, qui glisse de deux colonnes ;
// les 10 % restants tiennent Watermael-Boitsfort, état de fin et de repos. < 900 px : tracé vertical station par
// station (IntersectionObserver), sans épinglage. Chargé seulement par motion/gsap.ts (donc jamais en mouvement réduit).
import type { gsap as Gsap } from 'gsap';
import type { ScrollTrigger as ST } from 'gsap/ScrollTrigger';

export function ligne(el: HTMLElement, gsap: typeof Gsap, ScrollTrigger: typeof ST) {
  const reseau = el.querySelector<HTMLElement>('[data-reseau]');
  const course = reseau?.querySelector<SVGLineElement>('.reseau__course');
  if (!reseau || !course) return;
  el.classList.add('est-visible');
  const stations = [...reseau.querySelectorAll<HTMLElement>('.station')];
  const der = stations.length - 1;
  const TRACE = 0.9;
  const montrer = (i: number) => reseau.dispatchEvent(new CustomEvent('reseau:montrer', { detail: i }));
  const mm = gsap.matchMedia();

  mm.add('(min-width: 900px)', () => {
    const etat = { t: 0 };
    let actif = -1;
    const rendre = () => {
      const t = etat.t;
      course.style.strokeDasharray = '1 1';
      course.style.strokeDashoffset = String(1 - t);
      reseau.style.setProperty('--p', t.toFixed(4));
      const i = Math.min(der, Math.floor(t * der + 1e-4));
      if (i === actif) return;
      actif = i;
      stations.forEach((s, k) => s.classList.toggle('est-atteinte', k <= i));
      montrer(i);
    };
    rendre();
    reseau.setAttribute('data-pilote', '');
    const tl = gsap.timeline({
      // Révision finale : seul le bloc choix + panneau + ligne est épinglé, son haut calé sous l'en-tête collant (le h1
      // a fini de défiler avant l'épinglage et n'est jamais figé sous l'en-tête).
      scrollTrigger: {
        trigger: reseau,
        pin: reseau,
        start: () => `top ${(document.querySelector<HTMLElement>('.entete')?.offsetHeight ?? 76) + 12}px`,
        end: () => `+=${Math.round(innerHeight * 0.7)}`,
        scrub: 0.5,
        invalidateOnRefresh: true,
      },
    });
    tl.to(etat, { t: 1, duration: TRACE, ease: 'none', onUpdate: rendre }).to({}, { duration: 1 - TRACE });

    // Clic sur une station : pendant l'épinglage, on défile jusqu'à elle ; hors course, la station prend le panneau.
    const aller = (e: Event) => {
      const k = (e as CustomEvent<number>).detail;
      const st = tl.scrollTrigger!;
      if (scrollY >= st.start - 2 && scrollY <= st.end - 2) {
        window.scrollTo({ top: Math.ceil(st.start + (k / der) * TRACE * (st.end - st.start)) + 2, behavior: 'smooth' });
      } else {
        actif = k;
        montrer(k);
        reseau.style.setProperty('--p', String(k / der));
      }
    };
    reseau.addEventListener('reseau:aller', aller);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      reseau.removeEventListener('reseau:aller', aller);
      reseau.removeAttribute('data-pilote');
      course.style.strokeDasharray = '';
      course.style.strokeDashoffset = '';
      reseau.style.setProperty('--p', '0');
      stations.forEach((s) => s.classList.remove('est-atteinte'));
      montrer(0);
    };
  });

  mm.add('(max-width: 899px)', () => {
    reseau.classList.add('trace-vertical');
    const atteindre = (s: Element) => { s.classList.add('est-atteinte'); io.unobserve(s); };
    const io = new IntersectionObserver(
      (es) => es.forEach((en) => { if (en.isIntersecting || en.boundingClientRect.bottom < 0) atteindre(en.target); }),
      { rootMargin: '0px 0px -30% 0px' },
    );
    stations.forEach((s) => io.observe(s));
    // Saut par ancre ou touche Fin : l'observateur ne voit pas une station passée d'un coup au-dessus de l'écran.
    const sauts = () => stations.forEach((s) => { if (!s.classList.contains('est-atteinte') && s.getBoundingClientRect().top < innerHeight * 0.7) atteindre(s); });
    addEventListener('scroll', sauts, { passive: true });
    return () => {
      io.disconnect();
      removeEventListener('scroll', sauts);
      reseau.classList.remove('trace-vertical');
      stations.forEach((s) => s.classList.remove('est-atteinte'));
    };
  });
}
