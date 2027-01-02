// Mouvement du mur de cubes (R10). Rien ici ne masque du contenu : sans JS ou en reduced motion, tout est déjà peint.
const html = document.documentElement;
const mouvement = html.classList.contains('motion');

// 1. Révélation au défilement : chaque Carreau se pose dans le mur (clip-path du cube qui s'ouvre), une seule fois.
if (mouvement && 'IntersectionObserver' in window) {
  const cibles = document.querySelectorAll<HTMLElement>('[data-revele], .nid');
  const attente = new Map<Element, HTMLElement[]>();
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (!e.isIntersecting) continue;
      attente.get(e.target)?.forEach((c) => c.classList.add('vu'));
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0 });
  // On observe le parent : le clip-path de l'état fermé réduit (à zéro pour les rectangles) la surface vue par l'observateur.
  cibles.forEach((c) => {
    const repere = c.parentElement ?? c;
    attente.set(repere, [...(attente.get(repere) ?? []), c]);
    io.observe(repere);
  });
} else {
  document.querySelectorAll('[data-revele], .nid').forEach((c) => c.classList.add('vu'));
}

// 2. Interaction signature : le mur se signe. Le cube du motif sous le pointeur s'éclaire (calé sur la grille
// isométrique du fond, 64 × 110,85 px) et laisse une traînée ; un clic ou un toucher y « signe » un cube qui reste.
const PAS_X = 64;
const PAS_Y = 55.4256; // demi-hauteur de tuile : une rangée de cubes sur deux est décalée de 32 px
const MAX_SIGNES = 14;

function caler(x: number, y: number) {
  const k0 = Math.round(y / PAS_Y);
  let best = { cx: 0, cy: 0, d: Infinity };
  for (let k = k0 - 1; k <= k0 + 1; k++) {
    const dec = ((k % 2) + 2) % 2 ? PAS_X / 2 : 0;
    const i = Math.round((x - dec) / PAS_X);
    const cx = dec + i * PAS_X;
    const cy = k * PAS_Y;
    const d = (cx - x) ** 2 + (cy - y) ** 2;
    if (d < best.d) best = { cx, cy, d };
  }
  return best;
}

function poser(couche: HTMLElement, cx: number, cy: number, classe: string) {
  const c = document.createElement('span');
  c.className = `mur__cube ${classe}`;
  c.style.left = `${cx}px`;
  c.style.top = `${cy}px`;
  couche.appendChild(c);
  return c;
}

if (mouvement) {
  const fin = matchMedia('(hover: hover) and (pointer: fine)').matches;
  document.querySelectorAll<HTMLElement>('.mur').forEach((mur) => {
    const couche = document.createElement('span');
    couche.className = 'mur__lumiere';
    couche.setAttribute('aria-hidden', 'true');
    mur.prepend(couche);
    let dernier = '';
    const local = (ev: PointerEvent) => {
      const r = mur.getBoundingClientRect();
      return caler(ev.clientX - r.left, ev.clientY - r.top);
    };
    if (fin) {
      mur.addEventListener('pointermove', (ev) => {
        // Pas de traînée au-dessus d'une Inscription, d'un bouton ou d'une photo : seulement sur le mur nu.
        if ((ev.target as Element).closest('.inscription, .carreau, .vitrine__cadre, a, button')) return;
        const { cx, cy } = local(ev);
        const cle = `${cx}|${cy}`;
        if (cle === dernier) return;
        dernier = cle;
        const c = poser(couche, cx, cy, 'mur__cube--passe');
        c.addEventListener('animationend', () => c.remove(), { once: true });
      });
    }
    mur.addEventListener('pointerdown', (ev) => {
      if ((ev.target as Element).closest('.inscription, .carreau, .vitrine__cadre, a, button')) return;
      const { cx, cy } = local(ev);
      poser(couche, cx, cy, 'mur__cube--signe');
      const signes = couche.querySelectorAll('.mur__cube--signe');
      if (signes.length > MAX_SIGNES) signes[0].remove();
    });
  });
}
