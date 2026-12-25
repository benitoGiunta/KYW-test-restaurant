// Signature d04 « le témoin passe » (data-motion="passations"). Chargé par motion/gsap.ts, jamais en mouvement réduit.
// Bureau : scène collante (CSS sticky, piste de 145 vh posée par .est-epinglee) ; la première passation se joue à
// l'entrée de la scène, les suivantes se partagent la course (--t de 0 à 1 sur 80 % de leur part, puis repos). Mobile : --t de chaque passation
// suit son passage dans l'écran (filet vertical), sans épinglage.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const BUREAU = '(min-width: 900px) and (min-height: 600px)';
const MOBILE = '(max-width: 899px), (max-height: 599px)';

export function passations(section: HTMLElement) {
  section.classList.add('est-visible');
  const arts = [...section.querySelectorAll<HTMLElement>('[data-passation]')];
  const n = arts.length;
  const traits = [...section.querySelectorAll<HTMLElement>('.passations__traits span')];
  const rangEl = section.querySelector<HTMLElement>('.passations__rang');
  if (!n) return;
  const mm = gsap.matchMedia();

  mm.add(BUREAU, () => {
    section.classList.add('est-epinglee');
    let actif = -1;
    // Révision finale : la première passation se joue d'elle-même quand la scène entre dans l'écran (une fois,
    // 1,8 s : l'entreprise traverse, le panneau sombre et le repreneur arrivent) ; le défilement épinglé fait
    // ensuite passer les suivantes. Course : 20 % de repos sur la première, puis une part égale par passation.
    const intro = { v: 0 };
    const REPOS = n > 1 ? 0.2 : 1;
    const rang = (p: number) => (p < REPOS ? 0 : Math.min(n - 1, 1 + Math.floor(((p - REPOS) / (1 - REPOS)) * (n - 1))));
    // Jury final 3 (F2) : plus d'état intermédiaire figé au défilement ; quand une passation devient active, sa
    // transition se joue en une durée fixe (1,1 s) jusqu'à l'état complet, les autres sont posées à 0 ou 1.
    const vals = arts.map(() => ({ v: 0 }));
    const tweens: (gsap.core.Tween | null)[] = arts.map(() => null);
    const ecrire = () => arts.forEach((a, k) => a.style.setProperty('--t', String(k === 0 ? intro.v : vals[k].v)));
    const rendre = (p: number) => {
      const i = rang(p);
      if (i !== actif) {
        for (let k = 1; k < n; k++) {
          if (k === i) {
            if (vals[k].v < 1) { tweens[k]?.kill(); tweens[k] = gsap.to(vals[k], { v: 1, duration: 1.1, ease: 'power2.inOut', onUpdate: ecrire }); }
          } else { tweens[k]?.kill(); tweens[k] = null; vals[k].v = k < i ? 1 : 0; }
        }
      }
      ecrire();
      if (i !== actif) {
        arts.forEach((a, k) => a.classList.toggle('est-active', k === i));
        traits.forEach((t, k) => t.classList.toggle('est-passee', k <= i));
        if (rangEl) rangEl.textContent = String(i + 1);
        actif = i;
      }
    };
    const st = ScrollTrigger.create({
      trigger: section, start: 'top top', end: 'bottom bottom', refreshPriority: 1,
      onUpdate: (s) => rendre(s.progress), onRefresh: (s) => rendre(s.progress),
    });
    rendre(0);
    const jouer = gsap.to(intro, { v: 1, duration: 1.8, delay: 0.3, ease: 'power2.inOut', paused: true, onUpdate: () => rendre(st.progress) });
    const entree = ScrollTrigger.create({ trigger: section, start: 'top 85%', once: true, onEnter: () => jouer.play() });
    // Clavier : un lien d'une passation masquée amène la course jusqu'à elle (au repos, --t = 1).
    const focus = (e: FocusEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLElement>('[data-passation]');
      if (!a || a.classList.contains('est-active')) return;
      const k = arts.indexOf(a);
      if (k === 0) jouer.progress(1);
      const p = k === 0 ? REPOS / 2 : REPOS + ((k - 1 + 0.9) / (n - 1)) * (1 - REPOS);
      window.scrollTo({ top: st.start + p * (st.end - st.start), behavior: 'instant' as ScrollBehavior });
    };
    section.addEventListener('focusin', focus);
    return () => {
      section.removeEventListener('focusin', focus);
      jouer.kill(); entree.kill(); tweens.forEach((t) => t?.kill());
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
