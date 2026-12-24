// La farde : une seule liste cochée, partagée par toutes les pages (sessionStorage).
// Le glisser (desktop) est dans table.ts : il coche la case et émet « change », comme un clic.
const CLE = 'd12-farde';
// Accroches du mouvement (table.ts) : transition du changement de situation, peinture de la farde.
export const crochets: { avantChoix: ((appliquer: () => void) => void) | null } = { avantChoix: null };
type Etat = { pieces: Record<string, string>; situation: string };

let memoire: Etat = { pieces: {}, situation: '' };
const lire = (): Etat => {
  try { return { ...memoire, ...JSON.parse(sessionStorage.getItem(CLE) ?? '{}') }; } catch { return memoire; }
};
const ecrire = (e: Etat) => {
  memoire = e;
  try { sessionStorage.setItem(CLE, JSON.stringify(e)); } catch { /* stockage refusé : la mémoire suffit */ }
};

function peindre(etat: Etat) {
  const noms = Object.values(etat.pieces);
  const n = noms.length;
  document.querySelectorAll<HTMLInputElement>('input[data-piece]').forEach((i) => { i.checked = i.dataset.piece! in etat.pieces; });
  document.querySelectorAll('[data-farde-compte]').forEach((el) => { el.textContent = `${n} pièce${n > 1 ? 's' : ''}`; });
  document.querySelectorAll<HTMLElement>('[data-farde-badge]').forEach((el) => { el.textContent = String(n); el.hidden = n === 0; });
  document.querySelectorAll<HTMLElement>('[data-farde-vide]').forEach((el) => { el.hidden = n > 0; });
  // Emplacements de la table : chaque pièce utile a sa place, pleine quand elle est cochée.
  document.querySelectorAll<HTMLElement>('[data-emplacement]').forEach((li) => { li.classList.toggle('est-range', li.dataset.emplacement! in etat.pieces); });
  document.querySelectorAll<HTMLElement>('[data-farde-liste]').forEach((ul) => {
    const places = ul.closest('[data-farde]')?.querySelectorAll<HTMLElement>('[data-emplacement]:not([hidden])');
    const ici = new Set([...(places ?? [])].map((e) => e.dataset.emplacement));
    const autres = Object.entries(etat.pieces).filter(([id]) => !ici.has(id)).map(([, nom]) => nom);
    ul.replaceChildren(...autres.map((nom) => Object.assign(document.createElement('li'), { textContent: nom })));
    const zone = ul.closest<HTMLElement>('.farde__autres');
    if (zone) zone.hidden = autres.length === 0;
  });
  document.querySelectorAll<HTMLInputElement>('[data-farde-champ]').forEach((i) => { i.value = noms.join(', '); });
  // Jauge de la barre basse (390 px) : part des documents de la page rangés dans la farde.
  const total = document.querySelectorAll('[data-doc]:not([hidden])').length || Math.max(n, 1);
  document.querySelectorAll<HTMLElement>('[data-farde-jauge]').forEach((el) => { el.style.setProperty('--rempli', String(Math.min(n / total, 1))); });
  document.dispatchEvent(new CustomEvent('farde:peinte', { detail: { n } }));
}

export function initFarde() {
  const stop = new AbortController();
  const { signal } = stop;
  peindre(lire());

  document.addEventListener('change', (ev) => {
    const i = ev.target as HTMLInputElement;
    if (!i.matches?.('input[data-piece]')) return;
    const etat = lire();
    if (i.checked) etat.pieces[i.dataset.piece!] = i.dataset.nom!; else delete etat.pieces[i.dataset.piece!];
    ecrire(etat);
    peindre(etat);
  }, { signal });

  const table = document.querySelector<HTMLElement>('[data-table]');
  if (table) {
    const liens = [...table.querySelectorAll<HTMLAnchorElement>('[data-situation]')];
    const choisir = (lien: HTMLAnchorElement, anime = false) => {
      if (anime && crochets.avantChoix) return crochets.avantChoix(() => choisir(lien));
      const ids = lien.dataset.pieces!.split(',');
      const zone = table.querySelector('.table__docs')!;
      const docs = [...table.querySelectorAll<HTMLElement>('[data-doc]')];
      docs.forEach((d) => { const k = ids.indexOf(d.dataset.doc!); d.hidden = k < 0; if (k < 0) delete d.dataset.slot; else d.dataset.slot = String(k + 1); });
      ids.forEach((id) => { const d = docs.find((x) => x.dataset.doc === id); if (d) zone.append(d); });
      table.querySelectorAll<HTMLElement>('[data-emplacement]').forEach((li) => { li.hidden = !ids.includes(li.dataset.emplacement!); });
      ids.forEach((id) => { const li = table.querySelector(`[data-emplacement="${id}"]`); li?.parentElement?.append(li); });
      table.querySelectorAll('[data-farde-attendu]').forEach((el) => { el.textContent = String(ids.length); });
      liens.forEach((l) => l.toggleAttribute('aria-current', false));
      lien.setAttribute('aria-current', 'true');
      table.querySelector('[data-phrase-cible]')!.textContent = `« ${lien.dataset.phrase} »`;
      peindre(lire());
    };
    if (table.hasAttribute('data-surplace')) {
      liens.forEach((l) => l.addEventListener('click', (ev) => {
        if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
        ev.preventDefault();
        choisir(l, true);
        ecrire({ ...lire(), situation: l.dataset.situation! });
        const s = document.querySelector<HTMLSelectElement>('[data-rdv-situation]');
        if (s) s.value = l.textContent!.trim();
      }, { signal }));
      const retenu = liens.find((l) => l.dataset.situation === lire().situation);
      if (retenu) choisir(retenu);
    } else {
      const ici = liens.find((l) => l.hasAttribute('aria-current'));
      if (ici) ecrire({ ...lire(), situation: ici.dataset.situation! });
    }
  }

  const form = document.querySelector<HTMLFormElement>('[data-rdv]');
  if (form) {
    const select = form.querySelector<HTMLSelectElement>('[data-rdv-situation]')!;
    const option = [...select.options].find((o) => o.dataset.id === lire().situation);
    if (option) select.value = option.value;
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const corps = [...new FormData(form)].filter(([, v]) => v).map(([k, v]) => `${k} : ${v}`).join('\n');
      location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent('Demande de rendez-vous')}&body=${encodeURIComponent(corps)}`;
    }, { signal });
  }

  return () => stop.abort();
}
