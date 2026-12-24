// Recalcule les pavés par mesure réelle (après chargement des polices et à chaque redimensionnement), en déplaçant les
// mêmes nœuds entre les lettres et la réserve ([data-reserve]) : aucun titre n'est dupliqué.
// Phase 2 : pose des pavés lettre par lettre ; sur l'accueil (≥ 900 px, mouvement autorisé), détachement au scrub sur
// 100vh : les pavés-titres quittent le nom par paquets de matière (Flip) et se posent dans la mosaïque ; au retour en
// haut, ils reprennent leur place dans le nom.
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, prefersReducedMotion } from '../engine';
import { paver, type Tient, type Titre } from '../lib/paves';
import { GLYPHES } from '../lib/glyphes';

gsap.registerPlugin(Flip, ScrollTrigger);
const EASE = 'power3.inOut';

onPage(() => {
  const racine = document.querySelector<HTMLElement>('[data-nom]');
  if (!racine) return;
  const lettres = [...document.querySelectorAll<HTMLElement>('[data-nom] [data-lettre]')];
  const reserve = document.querySelector<HTMLElement>('[data-reserve]');
  const pool = racine.dataset.matiere ?? '';
  const accueil = pool === 'accueil';
  // Nœuds disponibles : ceux déjà en lettres, plus les liens de la réserve (et les FAQ sur l'accueil).
  const noeuds = () => [...document.querySelectorAll<HTMLElement>('[data-memo]')];
  const sonde = document.createElement('div');
  sonde.className = 'pave sonde';
  sonde.setAttribute('aria-hidden', 'true');
  let annule = false, pose = false, delai = 0, largeur = 0, hauteur = 0;

  // Pose en cours : à terminer avant que le détachement n'enregistre l'état des pavés (retour, rechargement).
  let finirPose: (() => void) | null = null;

  const rendre = (n: HTMLElement) => {
    n.classList.replace('pave', 'tuile');
    n.classList.remove('pave--cle');
    n.removeAttribute('style');
  };
  const ranger = () => {
    if (!reserve) return;
    [...reserve.children].sort((a, b) => Number((a as HTMLElement).dataset.o) - Number((b as HTMLElement).dataset.o)).forEach((n) => reserve.appendChild(n));
  };
  const vider = () => {
    lettres.forEach((l) => l.querySelectorAll('.pave--plein').forEach((p) => p.remove()));
    const dans = noeuds().filter((n) => n.classList.contains('pave'));
    if (!dans.length) return;
    dans.forEach(rendre);
    if (!reserve) return;
    dans.forEach((n) => reserve.appendChild(n));
    ranger();
  };

  // Sous 900 px (accueil) : le nom n'a plus la place d'écrire les titres ; cinq matières pratiquées par une avocate
  // nommée sont montées sous le nom, en pavés.
  const boite = racine.querySelector<HTMLElement>('[data-cles]');
  const cles = () => {
    if (!boite || boite.offsetParent === null) return;
    const vues = new Set<string>();
    const cand = noeuds().filter((n) => n.dataset.type === 'matiere' && !('sansAvocate' in n.dataset)).sort((a, b) => +a.dataset.o! - +b.dataset.o!);
    lettres.forEach((l) => {
      const n = cand.find((x) => !vues.has(x.dataset.matiere!));
      if (!n) return;
      vues.add(n.dataset.matiere!);
      cand.splice(cand.indexOf(n), 1);
      gsap.killTweensOf(n);
      gsap.set(n, { clearProps: 'transform,opacity,visibility' });
      n.classList.replace('tuile', 'pave');
      n.classList.add('pave--cle');
      n.dataset.pose = '';
      boite.appendChild(n);
    });
  };

  // --- Détachement (accueil) ---------------------------------------------------------------------------------
  const place = new Map<HTMLElement, { aire: string; lettre: HTMLElement }>();
  let st: ScrollTrigger | null = null, vol: gsap.core.Timeline | null = null;
  let volants: HTMLElement[] = [], fins = new Map<HTMLElement, number>();
  const detachable = () => accueil && !!reserve && innerWidth >= 900 && !prefersReducedMotion() && lettres[0]?.offsetParent !== null;

  const partir = () => {
    finirPose?.();
    volants = [...place.keys()];
    const state = Flip.getState(volants);
    volants.forEach((n) => { rendre(n); n.classList.add('vol'); reserve!.appendChild(n); });
    ranger();
    // Paquets de matière, dans l'ordre de la mosaïque.
    const ordre = [...new Set([...volants].sort((a, b) => +a.dataset.o! - +b.dataset.o!).map((n) => n.dataset.matiere))];
    const retard = (n: HTMLElement) => ordre.indexOf(n.dataset.matiere) * 0.06;
    const total = 1 + Math.max(0, ...volants.map(retard));
    fins = new Map(volants.map((n) => [n, (retard(n) + 0.92) / total]));
    vol = gsap.timeline({ paused: true });
    vol.add(Flip.from(state, { scale: true, duration: 1, ease: EASE, stagger: (_i: number, el: HTMLElement) => retard(el) }), 0);
    const restes = racine.querySelectorAll('.nom__paves .pave--plein, .nom__paves .creux, .nom__accroche');
    // opacity (et non autoAlpha) : le h1 reste dans l'arbre d'accessibilité.
    vol.to(restes, { opacity: 0, y: -24, duration: 0.3, ease: 'power2.in', stagger: { amount: 0.15 } }, 0);
  };
  const revenir = () => {
    if (!vol) return;
    vol.progress(0).revert();
    vol = null;
    place.forEach(({ aire, lettre }, n) => {
      n.classList.replace('tuile', 'pave');
      n.classList.remove('vol');
      n.setAttribute('style', aire);
      lettre.appendChild(n);
    });
    volants = [];
  };
  const regler = (p: number) => {
    if (p > 0.002 && !vol) partir();
    else if (p <= 0.002 && vol) { revenir(); return; }
    if (!vol) return;
    vol.progress(p);
    volants.forEach((n) => n.classList.toggle('vol', p < fins.get(n)!));
  };
  // Sous 900 px (accueil) : les pavés pleins se détachent et tombent vers la mosaïque au défilement.
  let chute: gsap.core.Timeline | null = null;
  const armerMobile = () => {
    if (!accueil || prefersReducedMotion()) return;
    const lettresPleines = [...racine.querySelectorAll<HTMLElement>('.nom__plein .lettre')];
    if (!lettresPleines.length || lettresPleines[0].offsetParent === null) return;
    chute = gsap.timeline({ scrollTrigger: { trigger: racine.querySelector('.nom'), start: 'top top', end: () => `+=${innerHeight * 0.6}`, scrub: true, onUpdate: (s) => { if (s.progress > 0) finirPose?.(); } } });
    // Vitesses de chute inégales : le nom se défait en pavés, les plus rapides passent sous la mosaïque.
    const blocs = lettresPleines.flatMap((l) => [...l.children]);
    chute.fromTo(blocs, { y: 0, rotation: 0 }, { y: (i: number) => innerHeight * 0.6 * (0.8 + ((i * 37) % 11) / 20), rotation: (i: number) => ((i * 53) % 13) - 6, ease: 'none', duration: 1.5, immediateRender: false }, 0);
    chute.fromTo(blocs, { opacity: 1 }, { opacity: 0, duration: 0.45, ease: 'none', stagger: { amount: 0.4, from: 'random' }, immediateRender: false }, 0);
  };
  const desarmer = () => { st?.kill(); st = null; revenir(); chute?.scrollTrigger?.kill(); if (chute) { const blocs = chute.getChildren().flatMap((t) => (t as gsap.core.Tween).targets()); chute.kill(); gsap.set(blocs, { clearProps: 'transform,opacity' }); } chute = null; };
  const armer = () => {
    if (!detachable()) return;
    st = ScrollTrigger.create({
      trigger: racine.querySelector('.nom'), start: 'top top', end: () => `+=${innerHeight}`,
      onUpdate: (s) => regler(s.progress),
    });
    regler(st.progress);
  };

  // --- Pose : lettre par lettre, rangée par rangée -------------------------------------------------------------
  const poser = () => {
    if (pose) return;
    pose = true;
    // Page déjà défilée (rechargement, retour) : le nom est affiché tel quel.
    if (prefersReducedMotion() || scrollY > 2) return;
    const blocs = lettres.filter((l) => l.offsetParent !== null).flatMap((l, li) => [...l.children].map((b) => ({ b, li })));
    // Sous 1200 px, la pose anime la lettre entière et la chute ses pavés : pas de conflit sur la même opacité.
    racine.querySelectorAll<HTMLElement>('.nom__plein .lettre').forEach((l, li) => { if (l.offsetParent !== null) blocs.push({ b: l, li }); });
    const rang = (b: Element) => { const g = getComputedStyle(b); return (parseInt(g.gridRowStart) - 1) * 3 + parseInt(g.gridColumnStart) - 1 || 0; };
    const d = blocs.map(({ b, li }) => li * 0.12 + rang(b) * 0.03);
    const els = blocs.map((x) => x.b);
    const tween = gsap.fromTo(els, { autoAlpha: 0, yPercent: 30 }, {
      autoAlpha: 1, yPercent: 0, duration: 0.5, ease: 'power3.out', delay: (i: number) => d[i] || 0, clearProps: 'opacity,visibility',
    });
    finirPose = () => {
      finirPose = null;
      tween.kill();
      gsap.set(els, { clearProps: 'opacity,visibility,transform' });
    };
    // Filet : à la fin de la pose (ou si elle a été interrompue), tout pavé est rendu à sa place.
    gsap.delayedCall(Math.max(0, ...d) + 0.6, () => finirPose?.());
  };

  const composer = () => {
    if (annule) return;
    largeur = innerWidth; hauteur = innerHeight;
    finirPose?.();
    desarmer();
    const visible = lettres.length && lettres[0].offsetParent !== null;
    if (!visible) { vider(); cles(); racine.dataset.pret = ''; poser(); armerMobile(); return; } // mobile, accueil : pavés pleins décoratifs, titres dans la mosaïque
    const l = lettres[0].getBoundingClientRect();
    const mw = l.width / 3, mh = l.height / 5;
    const dispo = noeuds().filter((n) => n.classList.contains('pave') || accueil || (n.matches('a') && (!pool || n.dataset.matiere === pool)));
    const parId = new Map(dispo.map((n) => [n.dataset.memo!, n]));
    const titres: Titre[] = dispo.map((n) => ({ id: n.dataset.memo!, titre: n.querySelector('.memo__t')!.textContent!, faq: false }));
    lettres[0].appendChild(sonde);
    const cache = new Map<string, boolean>();
    const tient: Tient = (t, w, h) => {
      // Un titre long ne s'empile pas mot par mot dans un pavé d'un module de large.
      if (w === 1 && h > 1 && t.titre.length > 30) return false;
      const cle = `${t.id}|${w}|${h}`;
      let v = cache.get(cle);
      if (v === undefined) {
        sonde.style.width = `${w * mw - 2}px`;
        sonde.style.height = `${h * mh - 2}px`;
        sonde.textContent = t.titre;
        v = sonde.scrollHeight <= sonde.clientHeight && sonde.scrollWidth <= sonde.clientWidth;
        cache.set(cle, v);
      }
      return v;
    };
    const paves = paver(lettres.map((x) => GLYPHES[x.dataset.glyphe!]), titres, tient);
    sonde.remove();
    vider();
    place.clear();
    for (const p of paves) {
      const aire = `grid-area:${p.row + 1}/${p.col + 1}/span ${p.h}/span ${p.w}`;
      const n = p.id ? parId.get(p.id)! : Object.assign(document.createElement('span'), { className: 'pave pave--plein', ariaHidden: 'true' });
      if (p.id) {
        n.classList.replace('tuile', 'pave');
        // Une tuile venue de la mosaïque peut porter l'état d'attente de son entrée (y: 28, opacité 0, motion/setup.ts).
        gsap.killTweensOf(n);
        gsap.set(n, { clearProps: 'transform,opacity,visibility' });
        n.dataset.pose = ''; // exclu de l'entrée en stagger des tuiles (motion/setup.ts)
        place.set(n, { aire, lettre: lettres[p.lettre] });
      }
      n.setAttribute('style', aire);
      lettres[p.lettre].appendChild(n);
    }
    racine.dataset.pret = '';
    poser();
    armer();
  };

  const taille = () => {
    if (innerWidth === largeur && Math.abs(innerHeight - hauteur) < 80) return;
    clearTimeout(delai);
    delai = window.setTimeout(composer, 150);
  };
  addEventListener('resize', taille);
  document.fonts.load('400 13px "Plus Jakarta Sans"').then(() => document.fonts.ready).then(composer);
  return () => { annule = true; clearTimeout(delai); desarmer(); removeEventListener('resize', taille); };
});
