// Signature d04 « le témoin passe » (data-motion="passations"). Chargé par motion/gsap.ts, jamais en mouvement réduit.
// Bureau : scène collante (CSS sticky, piste de 145 vh posée par .est-epinglee), une passation par cinquième de course ;
// dans chaque cinquième, --t va de 0 à 1 sur 80 % puis la paire se tient au repos. Mobile : --t de chaque passation
// suit son passage dans l'écran (filet vertical), sans épinglage.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const BUREAU = '(min-width: 900px) and (min-height: 600px)';
const MOBILE = '(max-width: 899px), (max-height: 599px)';

export function passations(section: HTMLElement) {
  section.classList.add('est-visible');
  const arts = [...section.querySelectorAll<HTMLElement>('[data-passation]')];
  const n = arts.length;
  const traits = [...section.querySelectorAll<HTMLElement>('.passations__jauge span')];
  if (!n) return;
  const mm = gsap.matchMedia();

  mm.add(BUREAU, () => {
    section.classList.add('est-epinglee');
    let actif = -1;
    const rendre = (p: number) => {
      const i = Math.min(n - 1, Math.floor(p * n));
      arts.forEach((a, k) => a.style.setProperty('--t', String(Math.min(1, Math.max(0, (p * n - k) / 0.8)))));
      if (i !== actif) {
        arts.forEach((a, k) => a.classList.toggle('est-active', k === i));
        traits.forEach((t, k) => t.classList.toggle('est-passee', k <= i));
        actif = i;
      }
    };
    const st = ScrollTrigger.create({
      trigger: section, start: 'top top', end: 'bottom bottom', refreshPriority: 1,
      onUpdate: (s) => rendre(s.progress), onRefresh: (s) => rendre(s.progress),
    });
    rendre(0);
    // Clavier : un lien d'une passation masquée amène la course jusqu'à elle (au repos, --t = 1).
    const focus = (e: FocusEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLElement>('[data-passation]');
      if (!a || a.classList.contains('est-active')) return;
      const k = arts.indexOf(a);
      window.scrollTo({ top: st.start + ((k + 0.9) / n) * (st.end - st.start), behavior: 'instant' as ScrollBehavior });
    };
    section.addEventListener('focusin', focus);
    return () => {
      section.removeEventListener('focusin', focus);
      section.classList.remove('est-epinglee');
      arts.forEach((a) => { a.classList.remove('est-active'); a.style.removeProperty('--t'); });
      traits.forEach((t) => t.classList.remove('est-passee'));
    };
  });

  mm.add(MOBILE, () => {
    section.classList.add('est-relais');
    const sts = arts.map((a) => {
      const temoin = a.querySelector<HTMLElement>('[data-temoin]') || a;
      const etat = { t: 0 };
      return gsap.to(etat, {
        t: 1, ease: 'none',
        onUpdate: () => a.style.setProperty('--t', etat.t.toFixed(3)),
        scrollTrigger: { trigger: temoin, start: 'top 85%', end: 'top 45%', scrub: 0.4 },
      });
    });
    return () => {
      sts.forEach((t) => t.kill());
      section.classList.remove('est-relais');
      arts.forEach((a) => a.style.removeProperty('--t'));
    };
  });
  requestAnimationFrame(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
}
