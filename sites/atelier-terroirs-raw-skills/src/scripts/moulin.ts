// Mouvement du moulin (R10) : révélations au défilement, rotation de la tête, crans de la carte.
// Aucun contenu n'attend ce script : sans lui, tout reste visible (seuls les ornements sont animés).
const root = document.documentElement;
const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. Révélation au défilement : bagues, fûts, mouture reçoivent .vu à l'entrée dans l'écran.
if (root.classList.contains('anime') && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) if (e.isIntersecting) { e.target.classList.add('vu'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('.bagues, main .fut, .mouture').forEach((el) => io.observe(el));

  // 2. Le moulin tourne avec la page : --tour = défilement (px), lu par la tête des fûts.
  let image = 0;
  const tourne = () => { image = 0; root.style.setProperty('--tour', String(Math.round(scrollY))); };
  addEventListener('scroll', () => { if (!image) image = requestAnimationFrame(tourne); }, { passive: true });
  tourne();
} else {
  document.querySelectorAll('.bagues, main .fut, .mouture').forEach((el) => el.classList.add('vu'));
}

// 3. Signature : les crans de mouture suivent la lecture de la carte.
const crans = document.querySelector<HTMLElement>('.crans');
if (crans) {
  const liste = crans.querySelector('ol')!;
  const liens = [...crans.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
  const curseur = document.createElement('span');
  curseur.className = 'crans__curseur';
  curseur.setAttribute('aria-hidden', 'true');
  liste.append(curseur);
  const cibles = liens.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1)))).filter(Boolean) as HTMLElement[];
  let actif: HTMLAnchorElement | null = null;

  const place = (a: HTMLAnchorElement) => {
    liste.style.setProperty('--cx', `${a.offsetLeft}px`);
    liste.style.setProperty('--cw', `${a.offsetWidth}px`);
  };
  const active = (a: HTMLAnchorElement | null) => {
    if (a === actif) return;
    actif?.removeAttribute('aria-current');
    actif = a;
    if (!a) { crans.classList.remove('suit'); return; }
    a.setAttribute('aria-current', 'location');
    place(a);
    crans.classList.add('suit');
    // Garde le cran actif visible dans la barre (mobile), sans faire défiler la page.
    const g = a.offsetLeft - (liste.clientWidth - a.offsetWidth) / 2;
    liste.scrollTo({ left: g, behavior: reduit ? 'auto' : 'smooth' });
  };

  // Le cran actif est la dernière rubrique dont le titre a passé la ligne de lecture (40 % de l'écran).
  // Un clic sur un cran l'active tout de suite et fige le suivi pendant le défilement doux.
  let fige = 0;
  liens.forEach((a) => a.addEventListener('click', () => { active(a); clearTimeout(fige); fige = window.setTimeout(() => { fige = 0; }, 1000); }));
  let image = 0;
  const lit = () => {
    image = 0;
    if (fige) return;
    const ligne = innerHeight * 0.4;
    // Rubriques côte à côte (grille à 2 colonnes) : à hauteur égale, la première l'emporte.
    let i = -1, haut = -Infinity;
    cibles.forEach((c, k) => { const t = c.getBoundingClientRect().top; if (t <= ligne && t > haut + 4) { i = k; haut = t; } });
    const fin = cibles.length ? cibles[cibles.length - 1].closest('section')!.getBoundingClientRect().bottom < ligne * 0.5 : true;
    active(i >= 0 && !fin ? liens[i] : null);
    // Revenu en haut de page : la barre repart du premier cran.
    if (i < 0 && liste.scrollLeft > 0) liste.scrollTo({ left: 0 });
  };
  addEventListener('scroll', () => { if (!image) image = requestAnimationFrame(lit); }, { passive: true });
  new ResizeObserver(() => { if (actif) place(actif); }).observe(liste);
  lit();
}
