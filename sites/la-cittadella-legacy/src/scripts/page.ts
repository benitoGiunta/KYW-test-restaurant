// Interactions de La Cittadella : reveal, jour courant, menu, copie du code, formulaire. Chaque bloc est isolé et optionnel.
const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Un seul reveal : les éléments [data-reveal] entrent une fois (opacité + 12 px), visibles sans script.
const cibles = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
if (reduit || !('IntersectionObserver' in window)) {
  cibles.forEach((e) => e.classList.add('is-in'));
} else {
  const io = new IntersectionObserver((vues) => {
    vues.forEach((v) => {
      if (!v.isIntersecting) return;
      // Un saut (ancre, retour de page) ne laisse jamais de bloc masqué au-dessus : tout ce qui précède entre aussi.
      const rang = cibles.indexOf(v.target as HTMLElement);
      cibles.slice(0, rang + 1).forEach((e) => { e.classList.add('is-in'); io.unobserve(e); });
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  cibles.forEach((e) => io.observe(e));
  // Un saut de scroll (ancre, fin de page) dépasse des blocs sans qu'aucun ne croise l'écran : ceux déjà passés entrent aussi.
  let tic = false;
  addEventListener('scroll', () => {
    if (tic) return; tic = true;
    requestAnimationFrame(() => { tic = false; cibles.forEach((e) => { if (!e.classList.contains('is-in') && e.getBoundingClientRect().bottom < 0) { e.classList.add('is-in'); io.unobserve(e); } }); });
  }, { passive: true });
}

// Jour courant des horaires (fuseau de Namur). Le 25/12 et le 01/01, aucun horaire n’est connu : aucun jour n’est marqué.
const jour = new Intl.DateTimeFormat('fr-BE', { weekday: 'long', timeZone: 'Europe/Brussels' }).format(new Date()).toLowerCase();
const date = new Intl.DateTimeFormat('fr-BE', { day: '2-digit', month: '2-digit', timeZone: 'Europe/Brussels' }).format(new Date());
const ferie = date === '25/12' || date === '01/01';
document.querySelectorAll<HTMLElement>('[data-schedule] tr[data-day]').forEach((tr) => {
  if (ferie || tr.dataset.day !== jour) return;
  tr.setAttribute('aria-current', 'date');
  const th = tr.querySelector('th');
  if (th) { const m = document.createElement('small'); m.className = 'schedule__today'; m.textContent = 'Aujourd’hui'; th.append(m); }
});

// Menu mobile (popover) : état et libellé du bouton, fermeture au retour au bureau.
const menu = document.getElementById('menu');
const bouton = document.querySelector<HTMLButtonElement>('.nav__toggle');
if (menu && bouton) {
  menu.addEventListener('toggle', (e) => {
    const ouvert = (e as ToggleEvent).newState === 'open';
    bouton.setAttribute('aria-expanded', String(ouvert));
    bouton.setAttribute('aria-label', ouvert ? 'Fermer le menu' : 'Menu');
  });
  matchMedia('(min-width: 60.0625rem)').addEventListener('change', (e) => { if (e.matches && menu.matches(':popover-open')) menu.hidePopover(); });
}

// Copie du code promo : le libellé du bouton est le retour, pas de toast.
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
  if (!navigator.clipboard) return;
  btn.hidden = false;
  const etiquette = btn.querySelector<HTMLElement>('[data-copy-label]')!;
  const vivant = btn.nextElementSibling as HTMLElement | null;
  const base = etiquette.textContent ?? '';
  let t: number;
  btn.addEventListener('click', async () => {
    let texte = 'Code copié';
    try { await navigator.clipboard.writeText(btn.dataset.copy ?? ''); btn.dataset.state = 'copied'; } catch { texte = 'Copie impossible, notez le code'; }
    etiquette.textContent = texte; if (vivant) vivant.textContent = texte;
    clearTimeout(t);
    t = window.setTimeout(() => { etiquette.textContent = base; if (vivant) vivant.textContent = ''; delete btn.dataset.state; }, 2500);
  });
});

// Formulaire de contact : validation au blur puis à la saisie ; aucun faux envoi.
const messages: Record<string, Record<string, string>> = {
  nom: { valueMissing: 'Indiquez votre nom.' },
  email: { valueMissing: 'Indiquez votre adresse e-mail.', typeMismatch: 'Cette adresse semble incomplète. Écrivez-la sous la forme nom@exemple.be.' },
  message: { valueMissing: 'Écrivez votre message.' },
};
document.querySelectorAll<HTMLFormElement>('form[data-endpoint]').forEach((form) => {
  const champs = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input[name], textarea[name]')];
  const note = form.querySelector<HTMLElement>('[data-note]');
  const touches = new WeakSet<Element>();
  const verifier = (f: HTMLInputElement | HTMLTextAreaElement) => {
    const aide = document.getElementById(`${f.id}-help`);
    const vide = f.required && !f.value.trim();
    const mauvais = vide || !f.checkValidity();
    const regles = messages[f.name] ?? {};
    const cle = vide ? 'valueMissing' : Object.keys(regles).find((k) => (f.validity as unknown as Record<string, boolean>)[k]);
    if (mauvais) f.setAttribute('aria-invalid', 'true'); else f.removeAttribute('aria-invalid');
    if (aide) aide.textContent = mauvais ? (cle && regles[cle]) || 'Vérifiez ce champ.' : '';
    return !mauvais;
  };
  champs.forEach((f) => {
    f.addEventListener('blur', () => { touches.add(f); verifier(f); });
    f.addEventListener('input', () => { if (touches.has(f)) verifier(f); });
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    champs.forEach((f) => touches.add(f));
    const invalides = champs.filter((f) => !verifier(f));
    if (invalides.length) { invalides[0].focus(); if (note) note.textContent = 'Corrigez les champs signalés pour continuer.'; return; }
    if (!form.dataset.endpoint) { if (note) note.textContent = 'Rien n’a été envoyé : ce formulaire n’est pas encore relié.'; return; }
    fetch(form.dataset.endpoint, { method: 'POST', body: new FormData(form) })
      .then((r) => { if (note) note.textContent = r.ok ? 'Message envoyé.' : 'L’envoi a échoué. Réessayez dans une minute.'; })
      .catch(() => { if (note) note.textContent = 'L’envoi a échoué. Réessayez dans une minute.'; });
  });
});
