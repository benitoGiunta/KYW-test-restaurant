// Phase 2 : mouvement et interactions. Rien ici n'est nécessaire pour lire le site :
// sans JS ou en reduced motion, tout est peint et visible (classe `mouvement` posée dans <head>).

const html = document.documentElement;
const enMouvement = () => html.classList.contains('mouvement');

/** Révélation au défilement liée à l'objet : le trait rose se peint quand son titre entre, les étiquettes se posent. */
function revelations() {
  const cibles = document.querySelectorAll<HTMLElement>('main .trait, .annee__chiffre, .vitrine__piece, .selection__piece, .journee__frise');
  if (!enMouvement()) return;
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('peint');
      io.unobserve(e.target); // une seule fois : le trait ne s'efface pas en remontant
    }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.2 });
  cibles.forEach((c) => io.observe(c));
}

/** Accueil : l'appel de l'en-tête reste discret tant que celui du héros est à l'écran (un seul appel plein par écran). */
function appelEntete() {
  const entete = document.querySelector<HTMLElement>('[data-cta-entete]');
  const heros = document.querySelector<HTMLElement>('.scene .bouton--plein');
  if (!entete || !heros) return;
  const io = new IntersectionObserver(([e]) => entete.classList.toggle('est-plein', !e.isIntersecting), { threshold: 0 });
  io.observe(heros);
}

/** Signature de la carte : le coup de pinceau de l'index suit la lecture (famille à l'écran). */
function indexQuiSuit() {
  const index = document.querySelector<HTMLElement>('.index-pinceau');
  if (!index) return;
  const liens = new Map<string, HTMLAnchorElement>();
  index.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => liens.set(a.hash.slice(1), a));
  const liste = index.querySelector('ul');
  let actif: HTMLAnchorElement | undefined;
  const activer = (id: string) => {
    const a = liens.get(id);
    if (!a || a === actif) return;
    actif?.classList.remove('actif');
    actif?.removeAttribute('aria-current');
    a.classList.add('actif');
    a.setAttribute('aria-current', 'location');
    actif = a;
    // En mobile, l'index défile seul pour garder l'entrée active visible (aucune largeur calculée).
    if (liste && liste.scrollWidth > liste.clientWidth) {
      liste.scrollTo({ left: a.offsetLeft - 16, behavior: enMouvement() ? 'smooth' : 'auto' });
    }
  };
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) if (e.isIntersecting) activer(e.target.id);
  }, { rootMargin: '-30% 0px -60% 0px' });
  document.querySelectorAll<HTMLElement>('.famille').forEach((f) => io.observe(f));
}

/** Filtre de la carte : cherche un produit, ouvre les rubriques qui le contiennent, masque le reste. */
function filtreCarte() {
  const boite = document.querySelector<HTMLElement>('[data-filtre]');
  const champ = boite?.querySelector<HTMLInputElement>('input');
  const bilan = boite?.querySelector<HTMLElement>('[data-filtre-bilan]');
  if (!boite || !champ || !bilan) return;
  boite.hidden = false;
  const norm = (t: string) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
  const rubriques = [...document.querySelectorAll<HTMLDetailsElement>('.rubrique')];
  const ouvertes = new Map(rubriques.map((r) => [r, r.open]));
  const lignes = rubriques.map((r) => ({
    r,
    items: [...r.querySelectorAll<HTMLElement>('.plat, tbody tr')].map((el) => ({ el, txt: norm(el.textContent ?? '') })),
    titre: norm(r.querySelector('.rubrique__titre')?.textContent ?? ''),
  }));
  const appliquer = () => {
    const q = norm(champ.value);
    let total = 0;
    for (const { r, items, titre } of lignes) {
      const toutLeTitre = q !== '' && titre.includes(q);
      let n = 0;
      for (const { el, txt } of items) {
        const ok = q === '' || toutLeTitre || txt.includes(q);
        el.hidden = !ok;
        if (ok) n++;
      }
      r.hidden = q !== '' && n === 0;
      r.open = q === '' ? (ouvertes.get(r) ?? false) : n > 0;
      if (q !== '') total += n;
    }
    document.querySelectorAll<HTMLElement>('.famille').forEach((f) => {
      f.hidden = q !== '' && !f.querySelector('.rubrique:not([hidden])');
    });
    bilan.textContent = q === '' ? '' : total === 0 ? 'Aucun produit de la carte ne correspond.' : `${total} produit${total > 1 ? 's' : ''} sur la carte.`;
  };
  champ.addEventListener('input', appliquer);
  boite.querySelector('button')?.addEventListener('click', () => { champ.value = ''; appliquer(); champ.focus(); });
}

export function lancerMouvement() {
  revelations();
  appelEntete();
  indexQuiSuit();
  filtreCarte();
}
