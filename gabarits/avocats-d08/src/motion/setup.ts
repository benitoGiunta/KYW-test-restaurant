// Motion « encrer » (phase 2). Une seule mécanique, partout où un Seuil porte une réponse ([data-reponse]) :
// - ouverture : l'encre monte du bas (CSS seul, base.css `encre-monte`), puis la réponse du premier chapitre
//   s'écrit ligne à ligne (masque de gauche à droite, pleine opacité dès qu'elle paraît) ;
// - chapitres suivants, bureau : pin 100vh + scrub ; l'encre monte d'un cran (écart avec le chapitre précédent),
//   la réponse s'écrit, puis « Au cabinet, pour ce sujet » et le lien paraissent ;
// - < 900 px, ou chapitre plus haut que l'écran : pas de pin, la même écriture se joue à l'entrée du chapitre (1,1 s) ;
// - reduced motion : rien ne bouge, chaque chapitre garde sa ligne (paliers).
// Le texte n'est jamais caché sans JS ; un focus clavier dans un chapitre l'écrit en entier.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { onPage, setTransition, ease, prefersReducedMotion } from '../engine';

gsap.registerPlugin(ScrollTrigger, SplitText);
const clamp = gsap.utils.clamp(0, 1);

function chapitre(sec: HTMLElement, cran: number, premier: boolean, mobile: boolean) {
  const rep = sec.querySelector<HTMLElement>('[data-reponse]')!;
  const suite: HTMLElement[] = [];
  for (let n = rep.nextElementSibling; n; n = n.nextElementSibling) suite.push(n as HTMLElement);
  const st = { p: 0, pre: 0, amorce: false, ecrit: false };
  let lignes: HTMLElement[] = [];

  const render = () => {
    const p = st.ecrit ? 1 : st.p;
    if (cran) sec.style.setProperty('--delta', `${(cran * (1 - clamp(p / 0.3))).toFixed(2)}svh`);
    // Amorce (bureau épinglé) : pendant que le chapitre monte dans l'écran, le premier tiers de la réponse
    // s'écrit déjà ; le pin écrit le reste. La question n'arrive jamais seule sur le noir.
    const e = st.amorce ? (st.ecrit ? 1 : 0.45 * st.pre + 0.55 * clamp((p - 0.05) / 0.7)) : clamp((p - 0.12) / 0.68);
    const a = e * lignes.length;
    lignes.forEach((l, i) => {
      const v = clamp(a - i);
      l.style.clipPath = v >= 1 ? 'none' : `inset(-0.3em ${((1 - v) * 101).toFixed(1)}% -0.3em -0.1em)`;
    });
    // Avec l'amorce, l'avocat du sujet et le lien paraissent avec la question (colonne de droite déjà occupée).
    const f = st.amorce ? clamp((e - 0.25) / 0.35) : clamp((p - 0.8) / 0.16);
    suite.forEach((e) => { e.style.opacity = String(f); e.style.translate = `0 ${((1 - f) * 0.6).toFixed(2)}rem`; });
  };

  const split = SplitText.create(rep, {
    type: 'lines', linesClass: 'encre-ligne', autoSplit: true,
    onSplit(self) { lignes = self.lines as HTMLElement[]; render(); },
  });
  sec.addEventListener('focusin', () => { if (!st.ecrit) { st.ecrit = true; render(); } });

  if (premier) {
    // Ouverture : écrite au temps, après la montée de l'encre (1,2 s). Si le JS arrive tard, rien ne disparaît.
    if (performance.now() > 1400 && !sessionStorage.getItem('d08-vu')) { st.ecrit = true; render(); }
    else gsap.to(st, { p: 1, duration: Math.min(0.45 * Math.max(lignes.length, 2) + 0.6, 3.2), delay: 0.9, ease: 'none', onUpdate: render });
    sessionStorage.setItem('d08-vu', '1');
  } else if (mobile || sec.offsetHeight > innerHeight + 1) {
    // Sans pin (téléphone, ou chapitre plus haut que l'écran) : écrit à l'entrée.
    gsap.to(st, { p: 1, duration: 1.1, ease: 'power2.out', onUpdate: render,
      scrollTrigger: { trigger: sec, start: 'top 70%', once: true } });
  } else {
    st.amorce = true;
    gsap.to(st, { pre: 1, ease: 'none', onUpdate: render,
      scrollTrigger: { trigger: sec, start: 'top 85%', end: 'top 15%', scrub: 0.4 } });
    gsap.to(st, { p: 1, ease: 'none', onUpdate: render,
      scrollTrigger: { trigger: sec, start: 'top top', end: '+=100%', pin: true, scrub: 0.6, anticipatePin: 1 } });
  }
  render();
  return () => { split.revert(); suite.forEach((e) => { e.style.opacity = ''; e.style.translate = ''; }); };
}

export function setupMotion() {
  // Transition : l'encre monte sur toute la page, puis redescend et découvre la page suivante.
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { yPercent: 100 }, { yPercent: 0, duration: 0.8, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { yPercent: 100, duration: 0.9, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });

  onPage(() => {
    if (prefersReducedMotion()) return;
    const secs = [...document.querySelectorAll<HTMLElement>('main > .seuil')];
    const mm = gsap.matchMedia();
    mm.add({ mobile: '(max-width: 899px)', bureau: '(min-width: 900px)' }, (c) => {
      const fins: (() => void)[] = [];
      secs.forEach((sec, i) => {
        if (!sec.querySelector('[data-reponse]')) return;
        const prev = i > 0 ? Number(secs[i - 1].dataset.seuil) : null;
        const premier = i === 0;
        // Sous 900 px, les lignes sont à 60 % (base.css) : le cran aussi.
        const k = c.conditions?.mobile ? 0.6 : 1;
        const cran = premier || prev == null ? 0 : k * Math.max(0, prev - Number(sec.dataset.seuil));
        fins.push(chapitre(sec, cran, premier, Boolean(c.conditions?.mobile)));
      });
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      return () => { fins.forEach((f) => f()); secs.forEach((s) => s.style.removeProperty('--delta')); };
    });
    return () => mm.revert();
  });
}
