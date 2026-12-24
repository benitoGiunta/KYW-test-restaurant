// Signature d10 : soleil déplaçable sur l'arc (5 crans), flux de particules sur canvas, liens pastille ↔ dessin.
// Sans JS : dessin et traits de l'état initial. Reduced motion : traits fixes colorés, changement d'état instantané.
import { gsap } from 'gsap';
import { maquette } from '../data/site';
import { surArc, VUE } from '../lib/axo';
import { prefersReducedMotion, isMobile } from '../engine/env';

type Etat = (typeof maquette.etats)[number];
const COULEUR: Record<string, string> = { solaire: '#F0A21A', batterie: '#227650', reseau: '#8A97A3' };
const ECHANTILLONS = Array.from({ length: 201 }, (_, i) => { const t = i / 200; return { t, p: surArc(t) }; });

interface Piste { pts: Float32Array; n: number; len: number; couleur: string; inverse: boolean; reduit: boolean; a: number; cible: number }

export function initMaquette(m: HTMLElement, signal: AbortSignal) {
  const svg = m.querySelector<SVGSVGElement>('.maquette__dessin')!;
  const soleil = m.querySelector<SVGGElement>('[data-soleil]')!;
  const boutons = [...m.querySelectorAll<HTMLButtonElement>('[data-heure]')];
  const texte = m.querySelector<HTMLElement>('[data-texte]')!;
  const chemins = [...m.querySelectorAll<SVGPathElement>('[data-flux]')];
  const vivant = !prefersReducedMotion();
  const pos = { t: maquette.etats.find((e) => e.id === m.dataset.etat)?.t ?? 0.5 };
  let tween: gsap.core.Tween | null = null;

  const placer = (t: number) => {
    const [x, y] = surArc(t);
    soleil.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
  };

  // --- Pistes de particules (géométrie échantillonnée une fois, couleur et sens selon l'état).
  const pistes = new Map<string, Piste>();
  chemins.forEach((c) => {
    const len = c.getTotalLength();
    const n = Math.max(2, Math.ceil(len / 2));
    const pts = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) { const q = c.getPointAtLength((i / (n - 1)) * len); pts[i * 2] = q.x; pts[i * 2 + 1] = q.y; }
    pistes.set(c.dataset.flux!, { pts, n, len, couleur: COULEUR.solaire, inverse: false, reduit: false, a: 0, cible: 0 });
  });

  const choisir = (id: string, { soleilAussi = true } = {}) => {
    const e = maquette.etats.find((x) => x.id === id) as Etat | undefined;
    if (!e) return;
    const change = m.dataset.etat !== id;
    m.dataset.etat = id;
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.heure === id)));
    if (change || !texte.textContent) texte.textContent = e.texte;
    chemins.forEach((path) => {
      const f = e.flux.find((v) => v.id === path.dataset.flux);
      if (f) path.dataset.energie = f.energie; else delete path.dataset.energie;
      path.toggleAttribute('data-reduit', !!f?.reduit);
      path.toggleAttribute('data-inverse', !!f?.inverse);
      const p = pistes.get(path.dataset.flux!)!;
      p.cible = f ? 1 : 0;
      if (f) { p.couleur = COULEUR[f.energie]; p.inverse = !!f.inverse; p.reduit = !!f.reduit; }
    });
    if (soleilAussi) {
      tween?.kill();
      if (vivant) tween = gsap.to(pos, { t: e.t, duration: 0.9, ease: 'expo.out', onUpdate: () => placer(pos.t) });
      else { pos.t = e.t; placer(e.t); }
    }
    if (change) m.dispatchEvent(new CustomEvent('maquette:etat', { detail: e }));
  };

  const joue = () => m.classList.add('a-joue');
  boutons.forEach((b, i) => {
    b.addEventListener('click', () => { joue(); choisir(b.dataset.heure!); }, { signal });
    b.addEventListener('keydown', (ev) => {
      const pas = ev.key === 'ArrowRight' ? 1 : ev.key === 'ArrowLeft' ? -1 : 0;
      if (!pas) return;
      ev.preventDefault();
      const n = boutons[(i + pas + boutons.length) % boutons.length];
      n.focus();
      joue();
      choisir(n.dataset.heure!);
    }, { signal });
  });

  // --- Glisser le soleil sur l'arc : suit le pointeur, l'état bascule au cran le plus proche, retour au cran au lâcher.
  const plusProche = (t: number) => maquette.etats.reduce((a, e) => (Math.abs(e.t - t) < Math.abs(a.t - t) ? e : a));
  const tSous = (ev: PointerEvent) => {
    const ctm = svg.getScreenCTM();
    if (!ctm) return pos.t;
    const q = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(ctm.inverse());
    let best = ECHANTILLONS[0], d = Infinity;
    for (const s of ECHANTILLONS) { const dd = (s.p[0] - q.x) ** 2 + (s.p[1] - q.y) ** 2; if (dd < d) { d = dd; best = s; } }
    return best.t;
  };
  let tire = false;
  const bouger = (ev: PointerEvent) => {
    if (!tire) return;
    pos.t = tSous(ev);
    placer(pos.t);
    const e = plusProche(pos.t);
    if (e.id !== m.dataset.etat) choisir(e.id, { soleilAussi: false });
  };
  const lacher = () => {
    if (!tire) return;
    tire = false;
    m.classList.remove('tire-soleil');
    choisir(plusProche(pos.t).id);
  };
  m.querySelectorAll<SVGElement>('[data-prise]').forEach((el) => el.addEventListener('pointerdown', (ev) => {
    if (ev.button !== 0) return;
    ev.preventDefault();
    tween?.kill();
    tire = true;
    joue();
    m.classList.add('tire-soleil');
    svg.setPointerCapture(ev.pointerId);
    bouger(ev);
  }, { signal }));
  svg.addEventListener('pointermove', bouger, { signal });
  svg.addEventListener('pointerup', lacher, { signal });
  svg.addEventListener('pointercancel', lacher, { signal });

  // --- Pastille survolée ou focalisée : l'appareil et son rappel s'allument dans le dessin.
  m.querySelectorAll<HTMLElement>('[data-appareil]').forEach((a) => {
    const on = () => { m.dataset.survol = a.dataset.appareil!; };
    const off = () => { delete m.dataset.survol; };
    a.addEventListener('pointerenter', on, { signal });
    a.addEventListener('focus', on, { signal });
    a.addEventListener('pointerleave', off, { signal });
    a.addEventListener('blur', off, { signal });
  });

  choisir(m.dataset.etat!, { soleilAussi: false });
  pistes.forEach((p) => (p.a = p.cible));
  placer(pos.t);
  if (!vivant) return () => tween?.kill();

  // --- Canvas : particules le long des pistes actives (300 au plus, 250 en mobile), en pause hors écran.
  const canvas = m.querySelector<HTMLCanvasElement>('[data-flux-canvas]')!;
  const ctx = canvas.getContext('2d')!;
  let k = 1, dpr = 1, visible = false, raf = 0, dernier = 0, temps = 0;
  const taille = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    const w = canvas.clientWidth, h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    k = w / VUE.l;
  };
  const plafond = isMobile() ? 250 : 300;
  const pas = () => {
    const total = [...pistes.values()].reduce((s, p) => s + (p.cible ? p.len / (p.reduit ? 52 : 24) : 0), 0);
    return Math.max(1, total / plafond);
  };
  const dessiner = (now: number) => {
    raf = requestAnimationFrame(dessiner);
    const dt = Math.min(0.05, (now - (dernier || now)) / 1000);
    dernier = now; temps += dt;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const echelle = pas();
    const r = Math.max(1.4, 3.2 * k);
    pistes.forEach((p) => {
      p.a += (p.cible - p.a) * Math.min(1, dt * 6);
      if (p.a < 0.02) return;
      const ecart = (p.reduit ? 52 : 24) * echelle;
      const vitesse = p.reduit ? 20 : 64;
      const nb = Math.floor(p.len / ecart);
      ctx.fillStyle = p.couleur;
      for (let j = 0; j < nb; j++) {
        let s = (j * ecart + temps * vitesse) % p.len;
        if (p.inverse) s = p.len - s;
        for (let q = 0; q < 3; q++) {
          const sq = p.inverse ? s + q * 4 : s - q * 4;
          if (sq < 0 || sq > p.len) continue;
          const i = Math.min(p.n - 1, Math.round((sq / p.len) * (p.n - 1)));
          ctx.globalAlpha = p.a * (q === 0 ? 1 : q === 1 ? 0.45 : 0.18);
          ctx.beginPath();
          ctx.arc(p.pts[i * 2] * k, p.pts[i * 2 + 1] * k, q === 0 ? r : r * 0.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    });
    ctx.globalAlpha = 1;
  };
  const marche = () => {
    cancelAnimationFrame(raf);
    dernier = 0;
    if (visible && !document.hidden) raf = requestAnimationFrame(dessiner);
  };
  taille();
  m.classList.add('flux-vivant');
  const ro = new ResizeObserver(taille);
  ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; m.classList.toggle("hors-champ", !visible); marche(); });
  io.observe(m);
  document.addEventListener('visibilitychange', marche, { signal });
  return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); tween?.kill(); };
}
