// Signature d04 « graviter » : le collage des annexes.
// Bureau (≥ 1024 px) : au défilement, les six vignettes quittent une pile posée entre les deux moitiés du titre et
// rejoignent leur place sur une courbe (section épinglée 100 vh) ; les moitiés s'écartent de 8 vw ; cartouches
// lisibles à 100 % et au repos ; parallaxe de ±60 px par vignette à mi-course ; au repos, les photos respirent.
// Tactile (< 1024 px) : la bande défilable au doigt devient un arc (les vignettes s'inclinent et descendent en
// s'éloignant du centre) et les moitiés du titre s'écartent avec le geste.
// Chargé seulement si le mouvement est permis : en mouvement réduit, l'état statique (final) reste tel quel.
import type { gsap as Gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const ROT = [-6, 4, -3, 5, -4, 3];
const borne = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export function orbite(section: HTMLElement, gsap: typeof Gsap) {
  const pieces = [...section.querySelectorAll<HTMLElement>('[data-vignette]')];
  const legendes = pieces.map((p) => p.querySelector<HTMLElement>('figcaption'));
  const figures = pieces.map((p) => p.querySelector<HTMLElement>('figure'));
  const cadres = pieces.map((p) => p.querySelector<HTMLElement>('.vue__cadre'));
  const [gauche, droite] = ['gauche', 'droite'].map((m) => section.querySelector<HTMLElement>(`[data-moitie='${m}']`));
  const liste = section.querySelector<HTMLElement>('.orbite__liste');
  const suite = section.querySelector<HTMLElement>('.orbite__suite');
  if (!pieces.length || !liste) return;
  const mm = gsap.matchMedia();

  mm.add('(min-width: 1024px)', () => {
    section.classList.add('orbite--anime');
    // Section épinglée sous l'en-tête collant : sa hauteur est celle de l'écran moins l'en-tête.
    const rang = document.querySelector<HTMLElement>('.entete__rang');
    const hautEntete = () => Math.round(rang?.getBoundingClientRect().bottom ?? 0);
    const poserHauteur = () => section.style.setProperty('--haut-entete', `${hautEntete()}px`);
    poserHauteur();
    ScrollTrigger.addEventListener('refreshInit', poserHauteur);
    let geo: { dx: number; dy: number; marge: number }[] = [];
    let echelle0 = 0.5;
    let decal = 0;
    let decalX = 0;
    let p = 0;
    const mesurer = () => {
      const cx = section.clientWidth / 2;
      const cy = section.clientHeight / 2;
      geo = pieces.map((el, i) => {
        const h = cadres[i]?.offsetHeight ?? el.offsetHeight;
        const dx = el.offsetLeft + el.offsetWidth / 2 - cx;
        const dy = el.offsetTop + h / 2 - cy;
        // Marge vers le bord de la section : la parallaxe ne pousse jamais une vignette hors du cadre.
        const marge = dy < 0 ? el.offsetTop : section.clientHeight - (el.offsetTop + el.offsetHeight);
        return { dx, dy, marge: Math.max(0, marge - 8) };
      });
      // La pile tient dans l'écart des deux moitiés à 0 % (écart final moins 8 vw) : le titre reste entier lisible.
      const ecart = gauche && droite ? droite.offsetLeft - (gauche.offsetLeft + gauche.offsetWidth) : 200;
      // Les moitiés n'ont pas la même longueur : la pile se centre sur l'écart, pas sur la section.
      const ox = gauche?.parentElement?.offsetLeft ?? 0; // le titre est décalé de la marge
      decalX = gauche && droite ? ox + (gauche.offsetLeft + gauche.offsetWidth + droite.offsetLeft) / 2 - cx : 0;
      const large = Math.max(...pieces.map((el) => el.offsetWidth));
      const tient = (ecart - innerWidth * 0.08 - 24) / (large * 1.3);
      // Écart trop étroit (vers 1024 px) : la pile se pose au centre, juste sous la ligne du titre.
      echelle0 = tient >= 0.4 ? Math.min(tient, 0.5) : 0.34;
      const hautPile = Math.max(...cadres.map((c) => c?.offsetHeight ?? 0)) * echelle0;
      decal = tient >= 0.4 ? 0 : (gauche?.offsetHeight ?? 80) / 2 + hautPile / 2 + 20;
    };
    const rendre = () => {
      // Les 8 premiers % gardent la pile fermée : l'état 0 % (titre entier, pile dans l'écart) se lit à l'arrêt.
      const q = borne((p - 0.08) / 0.92);
      // Trajectoire courbe : la vignette quitte d'abord la ligne du titre (vertical rapide), puis s'écarte
      // (horizontal plus lent) ; une composante perpendiculaire, nulle aux deux bouts, la fait tourner vers l'axe
      // central à mi-course, toujours du côté opposé au titre.
      const ey = 1 - (1 - q) ** 3;
      const ex = 1 - (1 - q) ** 1.6;
      const tour = Math.sin(Math.PI * q) * 0.2;
      const e = ey;
      pieces.forEach((el, i) => {
        const g = geo[i];
        if (!g) return;
        const sg = Math.sign(g.dx * g.dy) || 1;
        const tx = g.dx * ex - g.dy * sg * tour - g.dx + decalX * (1 - ex);
        // Parallaxe ±60 px (44 pour la vignette du milieu), nulle aux deux bouts, à l'opposé du titre ; le tout est
        // borné par la marge vers le bord : aucune vignette ne sort du cadre en cours de route.
        const par = (i % 3 === 1 ? 44 : 60) * Math.sign(g.dy) * Math.sin(Math.PI * q);
        const brut = g.dy * ey + g.dx * sg * tour - g.dy + par;
        const ty = (g.dy < 0 ? Math.max(brut, -g.marge) : Math.min(brut, g.marge)) + decal * (1 - ey);
        const s = echelle0 + (1 - echelle0) * ey;
        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${(ROT[i % 6] * (1 - e)).toFixed(2)}deg) scale(${s.toFixed(3)})`;
        el.style.zIndex = String(10 - i);
        const l = legendes[i];
        if (l) l.style.opacity = borne((p - 0.72) / 0.22).toFixed(3);
      });
      const dx = (1 - ex) * innerWidth * 0.04;
      if (gauche) gauche.style.transform = `translate3d(${dx.toFixed(1)}px, 0, 0)`;
      if (droite) droite.style.transform = `translate3d(${(-dx).toFixed(1)}px, 0, 0)`;
      if (suite) {
        const o = borne((p - 0.7) / 0.25);
        suite.style.opacity = o.toFixed(3);
        suite.style.pointerEvents = o > 0.5 ? '' : 'none';
      }
    };
    mesurer();
    const etat = { p: 0 };
    const course = gsap.to(etat, {
      p: 1, ease: 'none',
      onUpdate: () => { p = borne(etat.p / 0.85); rendre(); },
      // Épinglage de 100 vh : l'orbite s'accomplit sur 85 %, les 15 derniers laissent lire les cartouches.
      scrollTrigger: { trigger: section, start: () => `top ${hautEntete()}px`, end: '+=100%', pin: true, scrub: 0.6, invalidateOnRefresh: true, refreshPriority: 1,
        onRefresh: (st) => { mesurer(); p = borne(st.progress / 0.85); rendre(); } },
    });
    // Au repos : les photos respirent de 4 px (graviter), en pause hors de l'écran.
    const souffle = gsap.timeline({ paused: true });
    cadres.forEach((c, i) => c && souffle.to(c, { y: i % 2 ? -4 : 4, duration: 2.6 + i * 0.35, ease: 'sine.inOut', yoyo: true, repeat: -1 }, i * 0.2));
    const veille = gsap.timeline({ scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', onToggle: (st) => (st.isActive ? souffle.play() : souffle.pause()) } });
    // L'épinglage arrive après les autres déclencheurs (import différé) : on recalcule leurs positions.
    requestAnimationFrame(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
    return () => {
      course.kill(); souffle.kill(); ScrollTrigger.removeEventListener('refreshInit', poserHauteur); section.style.removeProperty('--haut-entete'); veille.kill();
      section.classList.remove('orbite--anime');
      pieces.forEach((el) => { el.style.transform = ''; el.style.zIndex = ''; });
      legendes.forEach((l) => l && (l.style.opacity = ''));
      [gauche, droite].forEach((m) => m && (m.style.transform = ''));
      if (suite) { suite.style.opacity = ''; suite.style.pointerEvents = ''; }
      gsap.set([...figures, ...cadres].filter(Boolean), { clearProps: 'transform' });
    };
  });

  mm.add('(max-width: 1023px)', () => {
    section.classList.add('orbite--tactile');
    let raf = 0;
    const rendre = () => {
      raf = 0;
      const L = liste.getBoundingClientRect();
      const centre = L.left + L.width / 2;
      pieces.forEach((el) => {
        const b = el.getBoundingClientRect();
        const d = borne((b.left + b.width / 2 - centre) / L.width, -1, 1);
        el.style.setProperty('--d', d.toFixed(3));
        el.style.setProperty('--ad', Math.abs(d).toFixed(3));
      });
      const prog = liste.scrollLeft / Math.max(1, liste.scrollWidth - liste.clientWidth);
      const dx = prog * innerWidth * 0.04;
      if (gauche) gauche.style.transform = `translate3d(${(-dx).toFixed(1)}px, 0, 0)`;
      if (droite) droite.style.transform = `translate3d(${dx.toFixed(1)}px, 0, 0)`;
    };
    const surGeste = () => { if (!raf) raf = requestAnimationFrame(rendre); };
    liste.addEventListener('scroll', surGeste, { passive: true });
    addEventListener('resize', surGeste);
    rendre();
    // Entrée : les vignettes arrivent de la droite, en file, comme sur leur orbite.
    const entree = gsap.from(pieces, { x: 56, duration: 0.9, ease: 'power3.out', stagger: 0.08, scrollTrigger: { trigger: liste, start: 'top 88%', once: true } });
    return () => {
      liste.removeEventListener('scroll', surGeste);
      removeEventListener('resize', surGeste);
      cancelAnimationFrame(raf);
      entree.kill();
      section.classList.remove('orbite--tactile');
      gsap.set(pieces, { clearProps: 'transform' });
      pieces.forEach((el) => { el.style.removeProperty('--d'); el.style.removeProperty('--ad'); });
      [gauche, droite].forEach((m) => m && (m.style.transform = ''));
    };
  });
}
