// Le Ponti 2 · mouvement et interactions (phase 2).
// Tout le contenu est visible sans ce script : il ne fait qu'ajouter des états.
const racine = document.documentElement;
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. Révélation au défilement : les arches se lèvent, le tablier se trace (R10).
//    L'état caché n'existe que sous `.js.reveal-on` (posé ici), donc rien n'est masqué si le script échoue.
const cibles = [...document.querySelectorAll<HTMLElement | SVGElement>('[data-reveal]')];
if (!calme && 'IntersectionObserver' in window && cibles.length) {
  // Chromium ignore dans IntersectionObserver une cible coupée par son propre clip-path : on observe donc son parent
  // (une liste entière se lève alors d'un coup, décalée par --i), sauf pour le tablier SVG qui n'est pas coupé.
  const groupes = new Map<Element, Element[]>();
  for (const el of cibles) {
    const cle = el instanceof SVGElement ? el : el.parentElement!;
    groupes.set(cle, [...(groupes.get(cle) || []), el]);
  }
  const voir = (cle: Element) => { for (const el of groupes.get(cle) || []) el.classList.add('est-vu'); };
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      // Déjà dépassé (saut d'ancre, retour arrière) : révélé tout de suite.
      if (e.isIntersecting || e.boundingClientRect.top < 0) { voir(e.target); io.unobserve(e.target); }
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  // Ce qui est déjà dans le premier écran reste visible : pas de flash au chargement.
  for (const cle of groupes.keys()) {
    if (cle.getBoundingClientRect().top < innerHeight * 0.92) voir(cle);
    else io.observe(cle);
  }
  racine.classList.add('reveal-on');
}

// 2. En-tête : état « défilé » (ombre, bouton plein sur l'accueil) dès que l'ouverture est dépassée.
const entete = document.querySelector<HTMLElement>('.entete');
const ouverture = document.querySelector('main > section');
if (entete && ouverture && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => entete.classList.toggle('entete--defile', !e.isIntersecting), {
    rootMargin: '-45% 0px 0px 0px',
  }).observe(ouverture);
}

// En-tête mobile : la rangée de navigation se replie en descendant, revient en remontant.
if (entete) {
  let dernierY = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (Math.abs(y - dernierY) < 8 && y > 40) return;
    entete.classList.toggle('entete--replie', y > 40 && y > dernierY);
    dernierY = y;
  }, { passive: true });
}

// 3. Carte : filtre (R11, plus de 60 lignes) et index qui suit la lecture.
const filtre = document.querySelector<HTMLFormElement>('[data-filtre]');
if (filtre) {
  const champ = filtre.querySelector('input')!;
  const etat = filtre.querySelector<HTMLElement>('[data-filtre-etat]')!;
  const rubriques = [...document.querySelectorAll<HTMLDetailsElement>('.rubrique')];
  const ouvertes = new Map(rubriques.map((r) => [r, r.open]));
  const norm = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').toLowerCase().trim();
  const textes = new Map<HTMLElement, string>();
  for (const li of document.querySelectorAll<HTMLElement>('.plat')) textes.set(li, norm(li.textContent || ''));
  filtre.hidden = false;

  const appliquer = () => {
    const q = norm(champ.value);
    let total = 0;
    for (const r of rubriques) {
      const titre = norm(r.querySelector('summary')?.textContent || '');
      let n = 0;
      for (const li of r.querySelectorAll<HTMLElement>('.plat')) {
        const ok = !q || titre.includes(q) || textes.get(li)!.includes(q);
        li.hidden = !ok;
        if (ok) n++;
      }
      r.hidden = !!q && n === 0;
      r.open = q ? n > 0 : ouvertes.get(r)!;
      total += q ? n : 0;
    }
    for (const t of document.querySelectorAll<HTMLElement>('.travee-carte')) {
      t.hidden = !!q && !t.querySelector('.rubrique:not([hidden])');
    }
    filtre.classList.toggle('filtre--actif', !!q);
    etat.textContent = !q ? '' : total === 0
      ? `Aucun plat ne correspond à « ${champ.value.trim()} ». La carte complète reste juste en dessous une fois le champ effacé.`
      : `${total} ${total > 1 ? 'plats correspondent' : 'plat correspond'} à « ${champ.value.trim()} ».`;
  };
  champ.addEventListener('input', appliquer);
  filtre.addEventListener('reset', () => requestAnimationFrame(appliquer));
  // Mémorise les rubriques ouvertes à la main quand le filtre est vide.
  for (const r of rubriques) r.addEventListener('toggle', () => { if (!champ.value.trim()) ouvertes.set(r, r.open); });

  // Index : un clic ouvre la rubrique visée ; la rubrique lue porte la clé de voûte.
  const liens = new Map<string, HTMLAnchorElement>();
  for (const a of document.querySelectorAll<HTMLAnchorElement>('.index a[href^="#"]')) {
    const id = decodeURIComponent(a.hash.slice(1));
    liens.set(id, a);
    a.addEventListener('click', () => {
      const d = document.getElementById(id);
      if (d instanceof HTMLDetailsElement) { d.hidden = false; d.open = true; ouvertes.set(d, true); }
    });
  }
  let actif: HTMLAnchorElement | undefined;
  const suivre = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (!e.isIntersecting) continue;
      const a = liens.get(e.target.id);
      if (!a || a === actif) continue;
      actif?.classList.remove('est-actif');
      a.classList.add('est-actif');
      actif = a;
      // Index défilant (mobile) : garde le lien actif en vue sans faire sauter la page.
      const nav = a.closest<HTMLElement>('.index');
      if (nav && nav.scrollWidth > nav.clientWidth) {
        nav.scrollTo({ left: a.offsetLeft - nav.clientWidth / 3, behavior: calme ? 'auto' : 'smooth' });
      } else if (nav && nav.scrollHeight > nav.clientHeight) {
        nav.scrollTo({ top: a.offsetTop - nav.clientHeight / 2, behavior: calme ? 'auto' : 'smooth' });
      }
    }
  }, { rootMargin: '-30% 0px -60% 0px' });
  for (const r of rubriques) suivre.observe(r);
}
