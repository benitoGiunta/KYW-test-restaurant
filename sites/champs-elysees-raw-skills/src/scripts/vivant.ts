// Champs Elysées · raw-skills · phase 2 : révélations, index de carte qui suit la lecture, filtre de carte.
// Amélioration progressive : sans ce script, tout le contenu est visible et la carte reste en <details> natifs.
const racine = document.documentElement;
const motion = racine.classList.contains('motion');

// 1. Révélation au défilement : médaillons et frises s'ouvrent une seule fois (états posés sous html.motion).
// Le cadre (figure) et le parent de la frise sont observés : un élément rogné par clip-path n'intersecte pas.
// Les médaillons de la scène d'accueil ont déjà leur séquence d'entrée : pas de seconde entrée.
const medaillons = [...document.querySelectorAll<HTMLElement>('.medaillon:not(.medaillon--tete)')].filter((m) => !m.closest('.scene'));
medaillons.forEach((m) => m.classList.add('revele'));
const cibles = new Map<Element, HTMLElement[]>();
const ajoute = (obs: Element, el: HTMLElement) => cibles.set(obs, [...(cibles.get(obs) || []), el]);
medaillons.forEach((m) => ajoute(m, m));
document.querySelectorAll<HTMLElement>('.frise').forEach((f) => ajoute(f.parentElement || f, f));
const tout = () => cibles.forEach((els) => els.forEach((e) => e.classList.add('vu')));
if (motion && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) if (e.isIntersecting) { cibles.get(e.target)?.forEach((el) => el.classList.add('vu')); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
  cibles.forEach((_, obs) => io.observe(obs));
  addEventListener('beforeprint', tout);
} else tout();

// 2. Carte : l'index s'allume comme la frise au fil de la lecture (interaction signature).
const index = document.querySelector<HTMLElement>('.index');
if (index) {
  const ol = index.querySelector('ol') as HTMLOListElement;
  const liens = [...index.querySelectorAll<HTMLAnchorElement>('a')];
  const familles = liens.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))) as HTMLDetailsElement | null);
  // En deux colonnes, deux rubriques partagent le même haut : la première l'emporte, sauf celle qu'on a cliquée.
  let choisi = -1;
  liens.forEach((a, i) => a.addEventListener('click', () => { const f = familles[i]; choisi = i; if (f) { f.hidden = false; f.open = true; } }));
  // Vedettes : le lien vers la famille l'ouvre.
  document.querySelectorAll<HTMLAnchorElement>('.vedettes a').forEach((a) => a.addEventListener('click', () => {
    const f = familles.find((x) => x && `#${x.id}` === a.hash); if (f) { f.hidden = false; f.open = true; }
  }));
  let courant = -2;
  let attente = false;
  const maj = () => {
    attente = false;
    const ligne = index.getBoundingClientRect().bottom + 32;
    let k = -1;
    let haut = -Infinity;
    familles.forEach((f, i) => {
      if (!f || f.hidden) return;
      const top = f.getBoundingClientRect().top;
      if (top <= ligne && top > haut + 1) { k = i; haut = top; }
    });
    const clic = familles[choisi];
    if (clic && !clic.hidden && Math.abs(clic.getBoundingClientRect().top - haut) <= 1) k = choisi;
    if (k === courant) return;
    courant = k;
    liens.forEach((a, i) => {
      a.classList.toggle('est-lue', i < k);
      if (i === k) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
    if (k >= 0) {
      const a = liens[k];
      ol.scrollTo({ left: a.offsetLeft - (ol.clientWidth - a.offsetWidth) / 2, behavior: motion ? 'smooth' : 'auto' });
    } else ol.scrollTo({ left: 0 });
  };
  addEventListener('scroll', () => { if (!attente) { attente = true; requestAnimationFrame(maj); } }, { passive: true });
  maj();
}

// 3. Carte : filtre (R11, plus de 60 lignes). États : vide (carte entière), résultats, aucun résultat.
const filtre = document.querySelector<HTMLElement>('.filtre');
if (filtre) {
  filtre.hidden = false;
  const champ = filtre.querySelector('input') as HTMLInputElement;
  const sortie = filtre.querySelector('output') as HTMLOutputElement;
  const vide = document.querySelector<HTMLElement>('.familles .vide');
  const norm = (t: string) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae');
  const fams = [...document.querySelectorAll<HTMLDetailsElement>('.famille')];
  const ouvertes = fams.map((f) => f.open);
  const titres = fams.map((f) => norm(f.querySelector('h2')?.textContent || ''));
  const lignes = fams.map((f) => [...f.querySelectorAll('li')].map((li) => ({ li, t: norm(li.textContent || '') })));
  fams.forEach((f, i) => f.addEventListener('toggle', () => { if (!champ.value.trim()) ouvertes[i] = f.open; }));
  champ.addEventListener('input', () => {
    const q = norm(champ.value.trim());
    let n = 0;
    fams.forEach((f, i) => {
      const rubrique = q !== '' && titres[i].includes(q);
      let m = 0;
      for (const { li, t } of lignes[i]) { const ok = !q || rubrique || t.includes(q); li.hidden = !ok; if (ok) m++; }
      f.hidden = q !== '' && m === 0;
      f.open = q ? m > 0 : ouvertes[i];
      if (q) n += m;
    });
    if (vide) vide.hidden = !q || n > 0;
    sortie.textContent = q ? (n ? `${n} résultat${n > 1 ? 's' : ''} sur la carte` : '') : '';
  });
}
