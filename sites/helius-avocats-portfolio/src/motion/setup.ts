// Motion « encrer » (phase 2). Une seule mécanique, partout où un Seuil porte une réponse ([data-reponse]) :
// - ouverture : l'encre monte du bas (CSS seul, base.css `encre-monte`), puis la présentation s'écrit ligne à
//   ligne (fini avant 1,5 s) ; la devise et « Prendre rendez-vous » ne sont jamais masqués ;
// - chapitres suivants : au défilement, seule l'encre monte d'un cran (écart avec le chapitre précédent) ; la réponse
//   s'écrit au temps (1,1 s) dès qu'elle entre à l'écran, puis reste entière. Pas d'épinglage ;
// - reduced motion : rien ne bouge, chaque chapitre garde sa ligne (paliers).
// Le texte n'est jamais caché sans JS ; un focus clavier dans un chapitre l'écrit en entier.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { onPage, setTransition, scrollToTarget, ease, prefersReducedMotion } from '../engine';

gsap.registerPlugin(ScrollTrigger, SplitText);
const clamp = gsap.utils.clamp(0, 1);

function chapitre(sec: HTMLElement, cran: number, premier: boolean) {
  const rep = sec.querySelector<HTMLElement>('[data-reponse]')!;
  const suite: HTMLElement[] = [];
  if (!premier) for (let n = rep.nextElementSibling; n; n = n.nextElementSibling) suite.push(n as HTMLElement);
  // p : écriture de la réponse (au temps) ; monte : montée de l'encre (au défilement).
  const st = { p: 0, monte: 0, ecrit: false };
  let lignes: HTMLElement[] = [];

  const render = () => {
    const p = st.ecrit ? 1 : st.p;
    if (cran) sec.style.setProperty('--delta', `${(cran * (1 - (st.ecrit ? 1 : st.monte))).toFixed(2)}svh`);
    const a = p * lignes.length;
    lignes.forEach((l, i) => {
      const v = clamp(a - i);
      l.style.clipPath = v >= 1 ? 'none' : `inset(-0.3em ${((1 - v) * 101).toFixed(1)}% -0.3em -0.1em)`;
    });
    // L'avocat du sujet et le lien paraissent avec le début de la réponse.
    const f = clamp((p - 0.1) / 0.4);
    suite.forEach((e) => { e.style.opacity = String(f); e.style.translate = `0 ${((1 - f) * 0.6).toFixed(2)}rem`; });
  };

  // aria: 'none' : les lignes entières se lisent dans l'ordre, sans aria-label posé sur un <p>.
  const split = SplitText.create(rep, {
    type: 'lines', linesClass: 'encre-ligne', autoSplit: true, aria: 'none',
    onSplit(self) { lignes = self.lines as HTMLElement[]; render(); },
  });
  sec.addEventListener('focusin', () => { if (!st.ecrit) { st.ecrit = true; render(); } });

  if (premier) {
    // Ouverture : écrite au temps pendant que l'encre monte. Si le JS arrive tard, rien ne disparaît.
    const t = performance.now();
    if (t > 600 || sessionStorage.getItem('helius-avocats-vu')) st.ecrit = true;
    else gsap.to(st, { p: 1, duration: 0.8, delay: (600 - t) / 1000, ease: 'none', onUpdate: render });
    sessionStorage.setItem('helius-avocats-vu', '1');
  } else {
    gsap.to(st, { p: 1, duration: 1.1, ease: 'power2.out', onUpdate: render,
      scrollTrigger: { trigger: rep, start: 'top 90%', once: true } });
    if (cran) gsap.to(st, { monte: 1, ease: 'none', onUpdate: render,
      scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top 35%', scrub: 0.4 } });
  }
  render();
  return () => { split.revert(); suite.forEach((e) => { e.style.opacity = ''; e.style.translate = ''; }); };
}

// Sommaire : le saut arrive au début du chapitre et le focus l'écrit en entier.
function sommaire() {
  const liens = [...document.querySelectorAll<HTMLAnchorElement>('.sommaire a[href^="#"]')];
  const aller = (e: MouseEvent) => {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const lien = e.currentTarget as HTMLAnchorElement;
    const cible = document.getElementById(lien.hash.slice(1));
    const titre = cible?.querySelector('h2');
    if (!cible || !titre) return;
    e.preventDefault();
    const marge = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const y = cible.getBoundingClientRect().top + scrollY - marge;
    titre.tabIndex = -1;
    titre.focus({ preventScroll: true });
    history.replaceState(history.state, '', lien.hash);
    scrollToTarget(Math.ceil(y));
  };
  liens.forEach((l) => l.addEventListener('click', aller));
  return () => liens.forEach((l) => l.removeEventListener('click', aller));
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

  onPage(() => sommaire());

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
        fins.push(chapitre(sec, cran, premier));
      });
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      return () => { fins.forEach((f) => f()); secs.forEach((s) => s.style.removeProperty('--delta')); };
    });
    return () => mm.revert();
  });
}
