// Module pilote « les parallèles de Thalès ». Une seule variable : la hauteur de la parallèle (`pos`, en px
// le long de la figure). Elle est distribuée à la règle or (translate + largeur proportionnelle) et à la
// bande qu'elle traverse (`is-lit`). Sources : défilement (la parallèle descend vers la base quand le hero
// sort), pointeur (la parallèle se reporte sur la bande survolée ou focalisée), repos (un seul balayage
// du sommet à la base puis retour, après 4 s sans interaction ; arrêt complet en moins de 5 s, WCAG 2.2.2).
// Une horloge : gsap.ticker. Rien en mouvement réduit (la figure statique est l'état dessiné).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, onPage, prefersReducedMotion } from '../engine';

type Point = [number, number]; // [y en px, largeur en fraction de la figure]

export function thales() {
  onPage(({ intro }) => {
    const fig = document.querySelector<HTMLElement>('[data-theoreme]');
    if (!fig || prefersReducedMotion()) return;
    const regle = fig.querySelector<HTMLElement>('.theoreme__regle');
    const sommet = fig.querySelector<HTMLElement>('.theoreme__sommet');
    const bandes = [...fig.querySelectorAll<HTMLElement>('.bande')];
    if (!regle || !sommet || bandes.length === 0) return;

    // Table de la figure : la largeur d'une parallèle est proportionnelle à sa distance au sommet.
    let pts: Point[] = [];
    let repos = 0; // la parallèle de repos : entre le sommet et la première bande
    let base = 0;
    let crans: number[] = []; // arrêts au défilement : repos, côté haut de chaque bande, base (jamais sur un titre)
    const mesure = () => {
      const y0 = fig.getBoundingClientRect().top;
      const r = (el: HTMLElement) => el.getBoundingClientRect();
      const s = r(sommet);
      pts = [[s.top - y0, 0], [s.bottom - y0, 0.25]];
      bandes.forEach((b, i) => {
        const k = i + 1, rb = r(b);
        pts.push([rb.top - y0, k * 0.25], [rb.bottom - y0, (k + 1) * 0.25]);
      });
      repos = (s.bottom + r(bandes[0]).top) / 2 - y0;
      base = pts[pts.length - 1][0] - 2;
      crans = [repos, ...bandes.map((b) => b.offsetTop + 1.5), base];
    };
    const largeur = (y: number) => {
      for (let i = 1; i < pts.length; i++) {
        const [ya, wa] = pts[i - 1], [yb, wb] = pts[i];
        if (y <= yb) return yb === ya ? wb : wa + ((y - ya) / (yb - ya)) * (wb - wa);
      }
      return 1;
    };

    mesure();
    const etat = { pos: repos, defil: repos, pointe: -1, balai: -1 };
    let ecrit = -1;
    let visible = true;

    const cible = () => (etat.balai >= 0 ? etat.balai : etat.pointe >= 0 ? etat.pointe : etat.defil);
    const tick = () => {
      if (!visible) return;
      const c = cible();
      etat.pos += (c - etat.pos) * 0.14;
      if (Math.abs(c - etat.pos) < 0.3) etat.pos = c; // sous le seuil : immobile, plus rien n'est écrit
      if (etat.pos === ecrit) return;
      ecrit = etat.pos;
      regle.style.setProperty('--ry', `${etat.pos.toFixed(1)}px`);
      regle.style.setProperty('--rw', largeur(etat.pos).toFixed(4));
      bandes.forEach((b) => {
        const rb = b.offsetTop, hb = b.offsetHeight;
        b.classList.toggle('is-lit', etat.pos >= rb && etat.pos <= rb + hb);
      });
    };
    gsap.ticker.add(tick);

    // Entrée : la règle part du sommet et se pose sur la parallèle de repos.
    gsap.set(etat, { pos: 0 });
    fig.classList.add('is-ready');
    bandes.forEach((b, i) => {
      intro.fromTo(b, { '--draw': 0 }, { '--draw': 1, duration: 1.1, ease: ease.out }, 0.15 + i * 0.08);
    });

    // Défilement : quand le hero sort, la parallèle descend jusqu'à la base (scrub, lit Lenis).
    const st = ScrollTrigger.create({
      trigger: fig, start: 'top 35%', end: 'bottom top', invalidateOnRefresh: true,
      onUpdate: (self) => { etat.defil = crans[Math.round(self.progress * (crans.length - 1))]; },
      onRefresh: () => { mesure(); etat.defil = repos; },
    });

    // Pointeur et clavier : la parallèle se reporte sur la bande visée.
    const vise = (b: HTMLElement) => () => { arret(); etat.pointe = b.offsetTop + 1.5; }; // la parallèle se pose sur le côté haut de la bande
    const lache = () => { etat.pointe = -1; relance(); };
    const off: (() => void)[] = [];
    bandes.forEach((b) => {
      const a = b.querySelector('a')!;
      const on = vise(b);
      a.addEventListener('pointerenter', on); a.addEventListener('focus', on);
      a.addEventListener('pointerleave', lache); a.addEventListener('blur', lache);
      off.push(() => {
        a.removeEventListener('pointerenter', on); a.removeEventListener('focus', on);
        a.removeEventListener('pointerleave', lache); a.removeEventListener('blur', lache);
      });
    });

    // Repos : un balayage sommet → base → repos (3,6 s), lancé après 4 s sans interaction, une fois.
    let attente: gsap.core.Tween | null = null;
    let balayage: gsap.core.Timeline | null = null;
    const startIdle = () => {
      if (etat.pointe >= 0) return;
      balayage = gsap.timeline({ onComplete: () => { etat.balai = -1; balayage = null; } })
        .fromTo(etat, { balai: repos }, { balai: base, duration: 2.2, ease: ease.inOut })
        .to(etat, { balai: repos, duration: 1.4, ease: ease.inOut });
    };
    function arret() {
      attente?.kill(); attente = null;
      if (balayage) { balayage.kill(); balayage = null; etat.balai = -1; }
    }
    function relance() {
      attente?.kill();
      attente = gsap.delayedCall(4, startIdle);
    }
    const interaction = () => { arret(); relance(); };
    const evts = ['pointermove', 'keydown', 'wheel', 'touchstart'] as const;
    evts.forEach((t) => addEventListener(t, interaction, { passive: true }));
    attente = gsap.delayedCall(0.9, startIdle); // premier balayage pendant l’intro, terminé avant 5 s (WCAG 2.2.2)

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(fig);
    const resize = () => { mesure(); ecrit = -1; };
    addEventListener('resize', resize);

    return () => {
      gsap.ticker.remove(tick);
      arret(); st.kill(); io.disconnect();
      evts.forEach((t) => removeEventListener(t, interaction));
      removeEventListener('resize', resize);
      off.forEach((f) => f());
      fig.classList.remove('is-ready');
    };
  });
}

// Tracés : tout filet `[data-trace]` (index des parallèles, registre, numéro) se reporte de gauche à
// droite à son entrée dans l'écran, par la variable --trace (0 → 1). Repli : --trace vaut 1 sans .motion.
export function traces() {
  onPage(() => {
    if (prefersReducedMotion()) return;
    document.querySelectorAll<HTMLElement>('[data-trace]').forEach((el, i) => {
      gsap.fromTo(el, { '--trace': 0 }, {
        '--trace': 1, duration: 1.1, ease: ease.out, delay: (i % 3) * 0.06,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });
  });
}
