// Signature d04 « graviter » : le collage des annexes.
// Bureau et tablette (≥ 640 px) : au départ, la façade assemblée (titre entier, deux bandeaux jointifs de trois
// photos) ; au défilement (section épinglée 100 vh), chaque photo gravite sur une courbe jusqu'à sa place autour du
// titre, dont les moitiés s'écartent vers les bords ; cartouches lisibles à 100 % ; au repos, les photos respirent.
// Téléphone (< 640 px) : la bande défilable au doigt devient un arc (les vignettes s'inclinent et descendent en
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

  mm.add('(min-width: 640px)', () => {
    section.classList.add('orbite--anime');
    // Section épinglée sous l'en-tête collant : sa hauteur est celle de l'écran moins l'en-tête.
    const rang = document.querySelector<HTMLElement>('.entete__rang');
    const hautEntete = () => Math.round(rang?.getBoundingClientRect().bottom ?? 0);
    const poserHauteur = () => section.style.setProperty('--haut-entete', `${hautEntete()}px`);
    poserHauteur();
    ScrollTrigger.addEventListener('refreshInit', poserHauteur);
    // Départ : la façade assemblée. Le titre se lit en entier au centre (« Annexes et garages ») et les six photos,
    // à la même taille, forment deux bandeaux jointifs (joints de 6 px) au-dessus et au-dessous de la ligne.
    // Au défilement, la façade se défait : chaque photo gravite sur une courbe jusqu'à sa place, les moitiés du titre
    // s'écartent vers les bords et libèrent le centre (lien « Extensions et annexes »).
    type Geo = { dx: number; dy: number; s: number; px: number; py: number };
    let geo: Geo[] = [];
    let ecartTitre = 0;
    let p = 0;
    let visible = false;
    let majSouffle = () => {};
    const JOINT = 6;
    const mesurer = () => {
      const S = section.getBoundingClientRect();
      const W = section.clientWidth;
      const cx = W / 2;
      const tg = gauche?.getBoundingClientRect();
      const td = droite?.getBoundingClientRect();
      const espace = parseFloat(getComputedStyle(gauche ?? section).fontSize) * 0.3;
      // Translation de chaque moitié pour que le titre se lise d'un tenant, centré (les moitiés sont aux bords à 100 %).
      const wT = tg && td ? tg.width + td.width + espace : 0;
      ecartTitre = tg && td ? Math.max(0, (td.left - tg.right - espace) / 2) : 0;
      const hautTitre = tg ? tg.top - S.top : section.clientHeight / 2 - 40;
      const basTitre = tg ? tg.bottom - S.top : section.clientHeight / 2 + 40;
      // Largeur des bandeaux au départ : 70 % de l'écran (80 % en tablette), dans les marges et sous la hauteur libre
      // au-dessus du titre (40 px gardés au bord) ; les photos rétrécissent ensuite jusqu'à leur place.
      const Bh = ((hautTitre - 28 - 40) / 0.75) * 3 + 2 * JOINT;
      const B = Math.min(W - 48, Bh, Math.max(wT * 0.85, W * (W < 1024 ? 0.8 : 0.7)));
      const T = (B - 2 * JOINT) / 3;
      const h = T * 0.75;
      const x0 = cx - B / 2;
      // Rangée du haut : pièces 1 à 3 ; rangée du bas : 4 à 6, rangées par x final (aucune trajectoire ne se croise).
      const fin = pieces.map((el) => ({ el, x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth }));
      const haut = fin.slice(0, 3).sort((a, b) => a.x - b.x);
      const bas = fin.slice(3).sort((a, b) => a.x - b.x);
      const depart = new Map<HTMLElement, { x: number; y: number }>();
      haut.forEach((f, c) => depart.set(f.el, { x: x0 + c * (T + JOINT), y: hautTitre - 28 - h }));
      bas.forEach((f, c) => depart.set(f.el, { x: x0 + c * (T + JOINT), y: basTitre + 28 }));
      geo = fin.map((f, i) => {
        const d = depart.get(f.el)!;
        const dx = d.x - f.x;
        const dy = d.y - f.y;
        // Courbe : écart perpendiculaire au trajet, tourné vers l'extérieur (loin de l'axe vertical).
        const L = Math.hypot(dx, dy) || 1;
        let px = dy / L, py = -dx / L;
        const cote = Math.sign(f.x + f.w / 2 - cx) || (i % 2 ? 1 : -1);
        if (Math.sign(px) !== cote) { px = -px; py = -py; }
        return { dx, dy, s: T / f.w, px: px * L * 0.14, py: py * L * 0.14 };
      });
    };
    const rendre = () => {
      // Les 8 premiers % gardent la façade fermée : l'état 0 % (titre entier, deux bandeaux) se lit à l'arrêt.
      const q = borne((p - 0.08) / 0.92);
      const e = q < 0.5 ? 4 * q ** 3 : 1 - (-2 * q + 2) ** 3 / 2;
      const arc = Math.sin(Math.PI * q);
      pieces.forEach((el, i) => {
        const g = geo[i];
        if (!g) return;
        const tx = g.dx * (1 - e) + g.px * arc;
        const ty = g.dy * (1 - e) + g.py * arc;
        const s = g.s + (1 - g.s) * e;
        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${(ROT[i % 6] * arc).toFixed(2)}deg) scale(${s.toFixed(3)})`;
        const l = legendes[i];
        if (l) l.style.opacity = borne((p - 0.72) / 0.22).toFixed(3);
      });
      const dx = (1 - e) * ecartTitre;
      if (gauche) gauche.style.transform = `translate3d(${dx.toFixed(1)}px, 0, 0)`;
      if (droite) droite.style.transform = `translate3d(${(-dx).toFixed(1)}px, 0, 0)`;
      if (suite) {
        const o = borne((p - 0.7) / 0.25);
        suite.style.opacity = o.toFixed(3);
        suite.style.pointerEvents = o > 0.5 ? '' : 'none';
      }
      majSouffle();
    };
    mesurer();
    const etat = { p: 0 };
    const course = gsap.to(etat, {
      p: 1, ease: 'none',
      onUpdate: () => { p = borne(etat.p / 0.85); rendre(); },
      // Épinglage de 100 vh : la façade se défait sur 85 %, les 15 derniers laissent lire les cartouches.
      scrollTrigger: { trigger: section, start: () => `top ${hautEntete()}px`, end: '+=100%', pin: true, scrub: 0.6, invalidateOnRefresh: true, refreshPriority: 1,
        onRefresh: (st) => { [gauche, droite].forEach((m) => m && (m.style.transform = '')); mesurer(); p = borne(st.progress / 0.85); rendre(); } },
    });
    // Au repos : les photos respirent de 4 px (graviter), en pause hors de l'écran.
    // Seulement une fois la façade défaite (p ≥ 0,95) : au départ, les joints restent nets.
    const souffle = gsap.timeline({ paused: true });
    majSouffle = () => {
      if (visible && p >= 0.95) { if (souffle.paused()) souffle.play(); }
      else if (!souffle.paused()) { souffle.pause(); gsap.to(cadres.filter(Boolean), { y: 0, duration: 0.4, overwrite: 'auto' }); }
    };
    cadres.forEach((c, i) => c && souffle.to(c, { y: i % 2 ? -4 : 4, duration: 2.6 + i * 0.35, ease: 'sine.inOut', yoyo: true, repeat: -1 }, i * 0.2));
    const veille = gsap.timeline({ scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', onToggle: (st) => { visible = st.isActive; majSouffle(); } } });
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

  mm.add('(max-width: 639px)', () => {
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
