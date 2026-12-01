// Drivers de page du gabarit « Affiche ». Chacun tourne sur chaque page via onPage() (test de présence), dans le
// gsap.context du moteur : tweens et ScrollTriggers sont revertés au changement de page ; le reste via le cleanup.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ease, isMobile, jumpTo, onPage, onScroll, prefersReducedMotion } from '../engine';

gsap.registerPlugin(ScrollTrigger, SplitText);
const CLAP = { duration: 0.35, ease: ease.spring } as const;
const q = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];

export function registerDrivers() {
  onPage(ouvert);
  onPage(aujourdhui);
  onPage(entete);
  onPage(menuMobile);
  onPage(claque);
  onPage(cercles);
  onPage(empile);
  onPage(galerie);
  onPage(marquee);
  onPage(idle);
  onPage(disque);
  onPage(heroPlat);
  onPage(carteCats);
  onPage(carteRecherche);
}

/* Pastille « ouvert jusqu'à » : calculée à l'heure du visiteur à partir des horaires (data-horaires). */
function ouvert() {
  const pastilles = q('[data-ouvert]');
  if (!pastilles.length) return;
  const now = new Date();
  const jour = (now.getDay() + 6) % 7; // 0 = lundi
  const minutes = now.getHours() * 60 + now.getMinutes();
  const toMin = (h: string) => parseInt(h.slice(0, 2), 10) * 60 + parseInt(h.slice(3, 5), 10);
  const noms = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
  pastilles.forEach((p) => {
    const horaires: { ouverture: string; fermeture: string }[][] = JSON.parse(p.dataset.horaires || '[]');
    const auj = horaires[jour] || [];
    const enCours = auj.find((c) => minutes >= toMin(c.ouverture) && minutes < toMin(c.fermeture));
    const prochain = auj.find((c) => minutes < toMin(c.ouverture));
    let texte = '';
    let etat = 'ferme';
    if (enCours) { texte = `Ouvert jusqu'à ${enCours.fermeture.replace(':', 'h')}`; etat = 'ouvert'; }
    else if (prochain) { texte = `Ouvre à ${prochain.ouverture.replace(':', 'h')}`; etat = 'bientot'; }
    else {
      for (let d = 1; d <= 7; d++) {
        const j = (jour + d) % 7;
        if (horaires[j]?.length) { texte = `Fermé · ouvre ${noms[j]} ${horaires[j][0].ouverture.replace(':', 'h')}`; break; }
      }
    }
    if (texte) { p.textContent = texte; p.dataset.etat = etat; }
  });
}

/* Étiquette « aujourd'hui » sur la carte du jour courant. */
function aujourdhui() {
  const cartes = q('[data-horaires-cartes] [data-jour]');
  if (!cartes.length) return;
  const jour = (new Date().getDay() + 6) % 7;
  cartes.forEach((c) => {
    const ok = Number(c.dataset.jour) === jour;
    c.classList.toggle('is-aujourdhui', ok);
    const e = c.querySelector<HTMLElement>('[data-aujourdhui]');
    if (e) e.hidden = !ok;
  });
}

/* En-tête : s'efface vers le bas, revient vers le haut. */
function entete() {
  const h = document.querySelector<HTMLElement>('[data-header]');
  if (!h) return;
  let last = 0;
  const off = onScroll(({ y }) => {
    if (h.classList.contains('is-open')) return;
    h.classList.toggle('is-hidden', y > last && y > 120);
    last = y;
  });
  return () => { off(); h.classList.remove('is-hidden'); };
}

/* Menu mobile : bouton aria-expanded, affiche jaune plein écran. */
function menuMobile() {
  const b = document.querySelector<HTMLButtonElement>('[data-burger]');
  const m = document.querySelector<HTMLElement>('[data-menu]');
  const h = document.querySelector<HTMLElement>('[data-header]');
  if (!b || !m || !h) return;
  const set = (open: boolean) => {
    b.setAttribute('aria-expanded', String(open));
    b.textContent = open ? 'Fermer' : 'Menu';
    m.classList.toggle('is-open', open);
    h.classList.toggle('is-open', open);
    document.documentElement.classList.toggle('lenis-stopped', open);
  };
  const toggle = () => set(b.getAttribute('aria-expanded') !== 'true');
  const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') set(false); };
  b.addEventListener('click', toggle);
  document.addEventListener('keydown', esc);
  return () => { b.removeEventListener('click', toggle); document.removeEventListener('keydown', esc); set(false); };
}

/* Cartes qui claquent (bento, horaires, équipe, avis) : scale 1.06 → 1, y 24 → 0, stagger 0.06, en entrant. */
function claque() {
  if (prefersReducedMotion()) return;
  q('[data-claque]').forEach((grille) => {
    const cartes = [...grille.children];
    gsap.set(cartes, { autoAlpha: 0, scale: 1.06, y: 24 });
    ScrollTrigger.create({
      trigger: grille, start: 'top 85%', once: true,
      onEnter: () => gsap.to(cartes, { autoAlpha: 1, scale: 1, y: 0, ...CLAP, stagger: 0.06, clearProps: 'transform' }),
    });
  });
}

/* Numéros cerclés qui se remplissent (comment ça marche). */
function cercles() {
  if (prefersReducedMotion()) return;
  q('[data-cercles]').forEach((liste) => {
    const cercles = q('.cercle', liste);
    ScrollTrigger.create({
      trigger: liste, start: 'top 80%', once: true,
      onEnter: () => gsap.to(cercles, { '--rempli': 1, duration: 0.45, ease: ease.spring, stagger: 0.12 }),
    });
  });
}

/* Signature « ça s'empile » : scène sticky, timeline scrubée (le déclencheur est la section haute .empile, pas la scène
   sticky elle-même : sa hauteur < celle du viewport rendait start > end, l'animation sautait d'un coup). Chaque couche tombe à son tour, l'item 0n s'allume,
   le prix claque en caractères au dernier état. Reduced : CSS (pile complète, liste allumée). */
function empile() {
  const section = document.querySelector<HTMLElement>('[data-empile]');
  if (!section) return;
  const couches = q('[data-couche]', section);
  const items = q('[data-empile-item]', section);
  const prix = section.querySelector<HTMLElement>('[data-empile-prix]');
  if (prefersReducedMotion() || !couches.length) { items.forEach((i) => i.classList.add('is-on')); return; }
  const split = prix ? SplitText.create(prix, { type: 'chars', aria: 'none' }) : null;
  const tl = gsap.timeline({
    scrollTrigger: { trigger: section.closest<HTMLElement>('.empile') ?? section, start: 'top top+=56', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true,
      onUpdate: (st) => { const n = Math.floor(st.progress * (couches.length + 0.4)); items.forEach((it, i) => it.classList.toggle('is-on', i < n)); } },
  });
  couches.forEach((c, i) => {
    tl.fromTo(c, { yPercent: -60, rotate: i % 2 ? 8 : -8, autoAlpha: 0, transformOrigin: '50% 50%' }, { yPercent: 0, rotate: 0, autoAlpha: 1, duration: 1, ease: ease.spring }, i * 0.9);
  });
  if (split) tl.from(split.chars, { yPercent: 110, autoAlpha: 0, duration: 0.6, stagger: 0.05, ease: ease.spring }, couches.length * 0.9 - 0.2);
  tl.to({}, { duration: 0.4 });
  return () => { split?.revert(); items.forEach((i) => i.classList.remove('is-on')); };
}

/* Galerie inclinée : pan horizontal épinglé (desktop), scroll-snap natif (mobile, CSS). */
function galerie() {
  const section = document.querySelector<HTMLElement>('[data-galerie]');
  const piste = section?.querySelector<HTMLElement>('[data-galerie-piste]');
  if (!section || !piste || prefersReducedMotion() || isMobile()) return;
  const tw = gsap.to(piste, {
    x: () => -(piste.scrollWidth - window.innerWidth),
    ease: 'none',
    scrollTrigger: { trigger: section, start: 'top top', end: () => `+=${piste.scrollWidth - window.innerWidth}`, scrub: 0.6, pin: true, invalidateOnRefresh: true, anticipatePin: 1 },
  });
  // Clavier : un lien de la piste qui prend le focus hors écran (disque « Réserver une table ») ramène la piste
  // jusqu'à lui (scroll vertical équivalent, sans lissage) ; le scrub est terminé tout de suite.
  const onFocus = (e: FocusEvent) => {
    const st = tw.scrollTrigger;
    const el = e.target as HTMLElement;
    if (!st || !(el instanceof HTMLElement) || !piste.contains(el)) return;
    const max = piste.scrollWidth - window.innerWidth;
    if (max <= 0) return;
    const gauche = el.getBoundingClientRect().left - piste.getBoundingClientRect().left;
    const x = Math.min(max, Math.max(0, gauche + el.offsetWidth / 2 - window.innerWidth / 2));
    const y = st.start + (x / max) * (st.end - st.start);
    jumpTo(y);
    st.update();
    st.getTween?.()?.progress(1);
    gsap.set(piste, { x: -x });
  };
  section.addEventListener('focusin', onFocus);
  return () => section.removeEventListener('focusin', onFocus);
}

/* Marquee de la carte : un ticker, vitesse liée à la vélocité de scroll. Reduced : fixe. */
function marquee() {
  const piste = document.querySelector<HTMLElement>('[data-marquee]');
  if (!piste || prefersReducedMotion()) return;
  let moitie = piste.scrollWidth / 2;
  const mesure = () => { moitie = piste.scrollWidth / 2; };
  document.fonts.ready.then(mesure); // la police change la largeur : sans re-mesure, le raccord de la boucle saute
  window.addEventListener('resize', mesure);
  let x = 0;
  let v = 0;
  const off = onScroll((s) => { v = s.velocity; });
  const tick = (_t: number, dt: number) => {
    x -= (0.06 + Math.min(Math.abs(v), 40) * 0.01) * dt;
    if (x <= -moitie) x += moitie;
    piste.style.transform = `translate3d(${x}px,0,0)`;
  };
  gsap.ticker.add(tick);
  return () => { gsap.ticker.remove(tick); off(); window.removeEventListener('resize', mesure); };
}

/* Idle : un seul objet lévite (le plat du hero, ±6 px), pause hors écran, rien en reduced. */
function idle() {
  const plat = document.querySelector<HTMLElement>('[data-levite]');
  if (!plat || prefersReducedMotion()) return;
  const t = gsap.to(plat, { y: -6, duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  ScrollTrigger.create({ trigger: plat, start: 'top bottom', end: 'bottom top', onToggle: (st) => (st.isActive ? t.play() : t.pause()) });
}

/* Disque CTA : rotation continue sur le ticker, ×3 au survol, immobile en reduced. */
function disque() {
  const disques = q('[data-disque]');
  if (!disques.length || prefersReducedMotion()) return;
  const offs: (() => void)[] = [];
  disques.forEach((d) => {
    const svg = d.querySelector<SVGElement>('[data-disque-texte]');
    if (!svg) return;
    let a = 0;
    let vitesse = 1;
    const tick = (_t: number, dt: number) => { a = (a + 0.018 * vitesse * dt) % 360; svg.style.transform = `rotate(${a}deg)`; };
    const on = () => { vitesse = 3; };
    const offh = () => { vitesse = 1; };
    gsap.ticker.add(tick);
    d.addEventListener('pointerenter', on);
    d.addEventListener('pointerleave', offh);
    offs.push(() => { gsap.ticker.remove(tick); d.removeEventListener('pointerenter', on); d.removeEventListener('pointerleave', offh); });
  });
  return () => offs.forEach((f) => f());
}

/* Hero : les 5 couches de la pizza tombent à l'entrée (teaser de « ça s'empile »), puis suivent le pointeur
   à des profondeurs différentes (souris seulement). Reduced : pizza posée, immobile. */
function heroPlat({ intro }: { intro: gsap.core.Timeline }) {
  const plat = document.querySelector<HTMLElement>('.hero__plat');
  const couches = q<SVGGElement>('[data-couche]', plat ?? document);
  if (!plat || !couches.length || prefersReducedMotion()) return;
  intro.from(couches, { yPercent: -45, rotate: (i) => (i % 2 ? 6 : -6), autoAlpha: 0, transformOrigin: '50% 50%', duration: 0.5, ease: ease.spring, stagger: 0.11 }, 0.35);
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const hero = plat.closest<HTMLElement>('.hero');
  if (!hero) return;
  const sets = couches.map((c, i) => ({ x: gsap.quickTo(c, 'x', { duration: 0.6, ease: 'power3.out' }), y: gsap.quickTo(c, 'y', { duration: 0.6, ease: 'power3.out' }), k: (i - 2) * 5 }));
  const move = (e: PointerEvent) => {
    const r = plat.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)));
    const ny = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)));
    sets.forEach(({ x, y, k }) => { x(nx * k); y(ny * k * 0.6); });
  };
  const rest = () => sets.forEach(({ x, y }) => { x(0); y(0); });
  hero.addEventListener('pointermove', move);
  hero.addEventListener('pointerleave', rest);
  return () => { hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerleave', rest); };
}

/* Carte : barre de catégories collante, la catégorie à l'écran est marquée (aria-current), la barre suit en
   défilement horizontal (mobile) sans faire défiler la page. */
function carteCats() {
  const nav = document.querySelector<HTMLElement>('[data-cats]');
  if (!nav) return;
  const liens = q<HTMLAnchorElement>('a', nav);
  const marque = (lien: HTMLAnchorElement | null) => {
    liens.forEach((l) => (l === lien ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current')));
    if (!lien) return;
    const x = lien.offsetLeft - (nav.clientWidth - lien.offsetWidth) / 2;
    nav.scrollTo({ left: Math.max(0, x), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };
  // Lenis neutralise le saut natif des ancres : les chips (hero et barre collante) défilent via le moteur, sous la barre.
  const aller = (e: MouseEvent) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    const cible = a && document.querySelector<HTMLElement>(a.hash);
    if (!a || !cible) return;
    e.preventDefault();
    const y = cible.getBoundingClientRect().top + window.scrollY - 132;
    if (prefersReducedMotion()) jumpTo(y);
    else { const p = { y: window.scrollY }; gsap.to(p, { y, duration: 0.9, ease: ease.inOut, overwrite: true, onUpdate: () => jumpTo(p.y) }); }
    history.replaceState(null, '', a.hash);
    cible.setAttribute('tabindex', '-1');
    cible.focus({ preventScroll: true });
  };
  document.addEventListener('click', aller);
  liens.forEach((lien) => {
    const section = document.querySelector<HTMLElement>(lien.hash);
    if (!section) return;
    ScrollTrigger.create({ trigger: section, start: 'top 45%', end: 'bottom 45%', onToggle: (st) => { if (st.isActive) marque(lien); else if (lien.getAttribute('aria-current')) marque(null); } });
  });
  return () => document.removeEventListener('click', aller);
}

/* Carte : recherche instantanée (nom, description), sections vides masquées, état annoncé, bouton « Effacer ». */
function carteRecherche() {
  const form = document.querySelector<HTMLFormElement>('[data-recherche]');
  const champ = form?.querySelector<HTMLInputElement>('input');
  const etat = form?.querySelector<HTMLElement>('[data-recherche-etat]');
  const effacer = form?.querySelector<HTMLButtonElement>('button[type="reset"]');
  if (!form || !champ || !etat || !effacer) return;
  const norm = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const sections = q('[data-categorie]');
  const lignes = sections.map((s) => ({ s, items: q('.carteliste li, .bento__carte', s).map((el) => ({ el, t: norm(el.textContent ?? '') })) }));
  const total = lignes.reduce((n, l) => n + l.items.length, 0);
  form.hidden = false;
  const filtrer = () => {
    const mots = norm(champ.value).split(/\s+/).filter(Boolean);
    let vus = 0;
    lignes.forEach(({ s, items }) => {
      let n = 0;
      items.forEach(({ el, t }) => { const ok = mots.every((m) => t.includes(m)); el.hidden = !ok; if (ok) n++; });
      s.hidden = mots.length > 0 && n === 0;
      vus += n;
    });
    effacer.hidden = !champ.value;
    etat.textContent = !mots.length ? '' : vus === 0 ? `Aucun plat ne correspond à « ${champ.value.trim()} ». Essayez un seul mot, par exemple « jambon ».` : `${vus} sur ${total} plat${vus > 1 ? 's' : ''}.`;
    etat.dataset.vide = String(mots.length > 0 && vus === 0);
    ScrollTrigger.refresh();
  };
  const reset = () => setTimeout(() => { filtrer(); champ.focus(); }, 0);
  champ.addEventListener('input', filtrer);
  form.addEventListener('reset', reset);
  form.addEventListener('submit', (e) => e.preventDefault());
  return () => { champ.removeEventListener('input', filtrer); form.removeEventListener('reset', reset); form.hidden = true; lignes.forEach(({ s, items }) => { s.hidden = false; items.forEach(({ el }) => (el.hidden = false)); }); };
}
