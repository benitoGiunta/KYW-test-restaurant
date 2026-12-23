// Carte tamponnée, fiches et onglets de public. Branché par onPage() sur les pages qui les portent.
export function carte() {
  const nettoyage: (() => void)[] = [];
  const on = <T extends EventTarget>(el: T, type: string, fn: (e: any) => void) => {
    el.addEventListener(type, fn);
    nettoyage.push(() => el.removeEventListener(type, fn));
  };
  let declencheur: HTMLElement | SVGElement | null = null;
  const marquer = (classe: string, id: string | null) => {
    document.querySelectorAll(`.${classe}`).forEach((e) => e.classList.remove(classe));
    if (id) document.querySelectorAll(`[data-jur="${id}"], [data-route="${id}"]`).forEach((e) => e.classList.add(classe));
  };
  const fermer = (rendre = true) => {
    const ouvert = document.querySelector<HTMLDialogElement>('dialog.panneau[open]');
    if (!ouvert) return;
    ouvert.close();
    marquer('is-actif', null);
    history.replaceState(history.state, '', location.pathname + location.search);
    if (rendre) declencheur?.focus({ preventScroll: true });
  };
  const ouvrir = (id: string) => {
    const d = document.getElementById(`j-${id}`) as HTMLDialogElement | null;
    if (!d) return;
    fermer(false);
    d.show();
    d.scrollTop = 0;
    marquer('is-actif', id);
    d.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
  };
  document.querySelectorAll<HTMLElement>('[data-jur]').forEach((el) => {
    const id = el.getAttribute('data-jur')!;
    on(el, 'click', (e: Event) => { e.preventDefault(); if (!el.closest('.panneau')) declencheur = el; ouvrir(id); });
    for (const t of ['pointerenter', 'focus']) on(el, t, () => marquer('is-survol', id));
    for (const t of ['pointerleave', 'blur']) on(el, t, () => marquer('is-survol', null));
  });
  document.querySelectorAll('[data-fermer]').forEach((b) => on(b, 'click', (e: Event) => { e.preventDefault(); fermer(); }));
  on(document, 'keydown', (e: KeyboardEvent) => { if (e.key === 'Escape') fermer(); });
  if (location.hash.startsWith('#j-')) ouvrir(location.hash.slice(3));

  const boutons = document.querySelectorAll<HTMLButtonElement>('[data-onglets] button');
  boutons.forEach((b) => on(b, 'click', () => {
    const p = b.dataset.public ?? '';
    document.getElementById('main')!.dataset.filtre = p;
    boutons.forEach((x) => x.setAttribute('aria-pressed', String((x.dataset.public ?? '') === p)));
  }));
  return () => {
    nettoyage.forEach((f) => f());
    delete document.getElementById('main')?.dataset.filtre;
  };
}
