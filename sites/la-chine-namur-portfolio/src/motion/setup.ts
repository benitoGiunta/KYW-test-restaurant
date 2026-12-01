// Motion « Ardoise » de La Chine : s'efface et se réécrit. Loader à trait doré, rideau qui balaie de gauche à droite,
// lignes et titres de rubrique qui s'écrivent, index sticky à trait glissant (scroll-spy), aperçu photo qui suit le pointeur, marquee d'état.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setLoaderFormat, setLoaderExit, setTransition, ease, onPage, onScroll, prefersReducedMotion, isTouch } from '../engine';

gsap.registerPlugin(ScrollTrigger);

type Creneau = { ouverture: string; fermeture: string };
type Horaire = { jour: string; creneaux: Creneau[]; note?: string };
const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];

export function setupMotion() {
  setLoaderFormat((p) => String(Math.round(p)).padStart(2, '0'));
  setLoaderExit((root) =>
    gsap.timeline()
      .to(root.querySelectorAll('[data-loader-out]'), { autoAlpha: 0, y: -6, duration: 0.25, ease: ease.inOut, stagger: 0.04 })
      .to(root, { clipPath: 'inset(0 0 0 100%)', duration: 0.5, ease: ease.inOut }, '-=0.1'),
  );
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { xPercent: -100 }, { xPercent: 0, duration: 0.6, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { xPercent: 100, duration: 0.6, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });

  onPage(() => {
    const cleanups = [etat(), rubriques(), lignesEcrites(), apercu(), prixEcrits(), motsGeants(), aujourdhui(), dragon()];
    return () => cleanups.forEach((c) => c && c());
  });
}

/* ---------- Outils horaires (aucune date en dur : tout vient de data-horaires et de l'horloge du visiteur) ---------- */
const minutes = (hhmm: string) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
const hhmm = (s: string) => s.replace(':', 'h');
function etatOuverture(horaires: Horaire[], now = new Date()) {
  const jourIdx = now.getDay();
  const t = now.getHours() * 60 + now.getMinutes();
  const h = horaires.find((x) => x.jour === JOURS[jourIdx]);
  const ouvert = h?.creneaux.find((c) => t >= minutes(c.ouverture) && t < minutes(c.fermeture));
  if (ouvert) return { ouvert: true, texte: `Ouvert jusqu'à ${hhmm(ouvert.fermeture)}` };
  const plusTard = h?.creneaux.find((c) => t < minutes(c.ouverture));
  if (plusTard) return { ouvert: false, texte: `Fermé, ouvre aujourd'hui à ${hhmm(plusTard.ouverture)}` };
  for (let i = 1; i <= 7; i++) {
    const j = horaires.find((x) => x.jour === JOURS[(jourIdx + i) % 7]);
    if (j?.creneaux.length) return { ouvert: false, texte: `Fermé, ouvre ${i === 1 ? 'demain' : j.jour} à ${hhmm(j.creneaux[0].ouverture)}` };
  }
  return { ouvert: false, texte: 'Fermé' };
}

/** Barre d'état : texte calculé à l'heure du visiteur, défilement lent (idle du site), statique en reduced motion. */
function etat() {
  const root = document.querySelector<HTMLElement>('[data-etat]');
  if (!root) return;
  const horaires = JSON.parse(root.dataset.horaires || '[]') as Horaire[];
  const texte = root.querySelector<HTMLElement>('[data-etat-texte]');
  const copie = root.querySelector<HTMLElement>('[data-etat-copie]');
  const piste = root.querySelector<HTMLElement>('[data-etat-piste]');
  const maj = () => {
    const s = etatOuverture(horaires);
    const base = texte?.textContent?.split(' · ')[0] || '';
    const ligne = `${s.texte} · ${root.dataset.statique || base}`;
    root.dataset.statique = root.dataset.statique || base;
    if (texte) texte.textContent = ligne;
    if (copie) copie.textContent = ligne;
    root.dataset.ouvert = s.ouvert ? 'oui' : 'non';
  };
  maj();
  const id = setInterval(maj, 60_000);
  if (!prefersReducedMotion() && piste) piste.dataset.anime = '';
  return () => clearInterval(id);
}

/** Les lignes s'écrivent de haut en bas (clip-path gauche → droite, stagger 0,04). CSS : .motion [data-ecrit] .ligne clip fermé. */
function lignesEcrites() {
  if (prefersReducedMotion()) return;
  const listes = document.querySelectorAll<HTMLElement>('[data-ecrit]');
  listes.forEach((l) => {
    const lignes = l.querySelectorAll<HTMLElement>('.ligne');
    ScrollTrigger.create({
      trigger: l, start: 'top 92%', once: true,
      onEnter: () => {
        l.classList.add('est-ecrit');
        const cat = l.closest<HTMLElement>('.cat');
        if (cat) { cat.classList.add('est-ecrite'); gsap.fromTo(cat.querySelector('.cat__titre'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.6, ease: ease.out, clearProps: 'clipPath' }); }
        gsap.fromTo(lignes, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.7, ease: ease.out, stagger: 0.04, clearProps: 'clipPath' });
      },
    });
  });
}

/** Aperçu photo qui suit le pointeur et s'incline selon la vitesse (desktop pointeur fin) ; aussi au focus.
 *  Tout défilement le cache ; il revient au prochain mouvement du pointeur sur une ligne. */
function apercu() {
  const box = document.querySelector<HTMLElement>('[data-apercu]');
  const lignes = [...document.querySelectorAll<HTMLElement>('[data-preview]')];
  if (!box || !lignes.length || isTouch() || prefersReducedMotion() || innerWidth < 1024) return;
  const img = box.querySelector('img')!;
  const x = gsap.quickTo(box, 'x', { duration: 0.6, ease: 'power3.out' });
  const y = gsap.quickTo(box, 'y', { duration: 0.6, ease: 'power3.out' });
  const rot = gsap.quickTo(box, 'rotate', { duration: 0.8, ease: 'power3.out' });
  let lastX = 0, visible = false, src = '';
  const montrer = (s: string) => {
    if (src !== s) { src = s; img.src = s; }
    if (visible) return;
    visible = true;
    gsap.to(box, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'expo.out', overwrite: true });
  };
  const cacher = () => { if (!visible) return; visible = false; gsap.to(box, { autoAlpha: 0, scale: 0.85, duration: 0.3, ease: 'expo.out', overwrite: true }); };
  const move = (e: PointerEvent) => {
    x(e.clientX); y(e.clientY); rot(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6)); lastX = e.clientX;
    const sous = (e.target as HTMLElement | null)?.closest?.<HTMLElement>('[data-preview]');
    if (sous) montrer(sous.dataset.preview!); else cacher();
  };
  const focus = (e: Event) => {
    const el = e.currentTarget as HTMLElement; const r = el.getBoundingClientRect();
    x(r.right - 140); y(r.top + r.height / 2); montrer(el.dataset.preview!);
  };
  lignes.forEach((a) => { a.addEventListener('focus', focus); a.addEventListener('blur', cacher); });
  addEventListener('pointermove', move, { passive: true });
  addEventListener('scroll', cacher, { passive: true });
  const off = onScroll(cacher);
  lignes.slice(0, 8).forEach((a) => { const i = new Image(); i.src = a.dataset.preview!; });
  return () => { removeEventListener('pointermove', move); removeEventListener('scroll', cacher); off(); lignes.forEach((a) => { a.removeEventListener('focus', focus); a.removeEventListener('blur', cacher); }); };
}

/** Prix géants des formules : les chiffres s'écrivent (yPercent par caractère). Texte visible sans JS. */
function prixEcrits() {
  if (prefersReducedMotion()) return;
  document.querySelectorAll<HTMLElement>('[data-prix-ecrit]').forEach((el) => {
    const t = el.textContent || '';
    el.innerHTML = [...t].map((c) => `<span style="display:inline-block">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
    gsap.from(el.children, { yPercent: 70, autoAlpha: 0, duration: 0.7, ease: ease.out, stagger: 0.05, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
}

/** Mots géants de la salle : glissent à des vitesses différentes au défilement. */
function motsGeants() {
  if (prefersReducedMotion()) return;
  const mots = document.querySelectorAll<HTMLElement>('[data-mots] li');
  if (!mots.length) return;
  mots.forEach((m, k) => {
    // Dérive bornée vers l'intérieur du .wrap : mot 1 (aligné à gauche) 0 → +60, mot 2 (à droite) 0 → −50,
    // mot 3 (retrait 0,5em) +35 → 0. Aucun mot ne passe au-delà de son bord d'alignement.
    const [de0, a0] = ([[0, 60], [0, -50], [35, 0]] as const)[k % 3];
    // Marge réelle : largeur de la boîte moins largeur du texte, pour ne jamais rogner à 360-412 px.
    const r = document.createRange(); r.selectNodeContents(m);
    const marge = Math.max(0, m.clientWidth - r.getBoundingClientRect().width - (k % 3 === 2 ? 0 : 0));
    const f = Math.min(1, marge / Math.max(Math.abs(de0), Math.abs(a0)));
    const de = de0 * f, a = a0 * f;
    gsap.fromTo(m, { x: de }, { x: a, ease: 'none', scrollTrigger: { trigger: m.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/** Tableau des horaires : la ligne du jour réel est marquée (aucune date en dur). */
function aujourdhui() {
  const jour = JOURS[new Date().getDay()];
  document.querySelectorAll<HTMLElement>(`[data-jour-ligne-tab="${jour}"]`).forEach((tr) => { tr.dataset.aujourdhui = ''; });
}

/** Index sticky : la rubrique en cours de lecture est marquée (aria-current), un trait doré glisse sous elle,
 *  l'index défile pour la garder visible (mobile). Un clic ou une ancre dans l'URL met à jour sans attendre le défilement. */
function rubriques() {
  const nav = document.querySelector<HTMLElement>('.rubriques');
  if (!nav) return;
  const liens = [...nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
  const cibles = liens.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));
  const trait = nav.querySelector<HTMLElement>('.rubriques__trait');
  const reduit = prefersReducedMotion();
  let actif = -2, raf = 0;
  const marquer = (i: number) => {
    if (i === actif) return;
    actif = i;
    liens.forEach((a, k) => { if (k === i) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    if (!trait) return;
    if (i < 0) { trait.style.opacity = '0'; return; }
    const a = liens[i];
    trait.style.opacity = '1';
    trait.style.setProperty('--x', `${a.offsetLeft}px`);
    trait.style.setProperty('--w', `${a.offsetWidth}px`);
    const vise = a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2;
    if (nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: Math.max(0, vise), behavior: reduit ? 'auto' : 'smooth' });
  };
  const lire = () => {
    raf = 0;
    const seuil = nav.getBoundingClientRect().bottom + 24;
    let k = -1;
    cibles.forEach((c, j) => { if (c && c.getBoundingClientRect().top <= seuil) k = j; });
    marquer(k);
  };
  const demande = () => { if (!raf) raf = requestAnimationFrame(lire); };
  const clic = (e: Event) => { const i = liens.indexOf(e.currentTarget as HTMLAnchorElement); if (i >= 0) marquer(i); };
  liens.forEach((a) => a.addEventListener('click', clic));
  addEventListener('scroll', demande, { passive: true });
  addEventListener('resize', demande, { passive: true });
  lire();
  return () => { if (raf) cancelAnimationFrame(raf); removeEventListener('scroll', demande); removeEventListener('resize', demande); liens.forEach((a) => a.removeEventListener('click', clic)); };
}

/** Dragon du logo : respire très lentement (échelle et angle), ralentit au survol. Repos du site ; absent en reduced motion. */
function dragon() {
  const logo = document.querySelector<HTMLElement>('.ardoise__logo');
  if (!logo || prefersReducedMotion()) return;
  const t = gsap.to(logo, { rotate: 4, scale: 1.04, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  const lent = () => gsap.to(t, { timeScale: 0.25, duration: 0.6 });
  const vif = () => gsap.to(t, { timeScale: 1, duration: 0.6 });
  logo.addEventListener('pointerenter', lent); logo.addEventListener('pointerleave', vif);
  return () => { t.kill(); logo.removeEventListener('pointerenter', lent); logo.removeEventListener('pointerleave', vif); };
}
