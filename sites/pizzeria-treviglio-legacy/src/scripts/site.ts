// Interactions de la maquette : jour courant, état du menu, chapitre courant, validation du formulaire.
// Rien ici n'est nécessaire pour lire la page : sans script, tout le contenu est visible.

// 1. Menu mobile : aria-expanded suit l'état réel du popover.
const menu = document.getElementById('menu');
const menuBtn = document.querySelector<HTMLButtonElement>('.menu-btn');
if (menu && menuBtn) {
  menu.addEventListener('toggle', (e) => {
    menuBtn.setAttribute('aria-expanded', String((e as ToggleEvent).newState === 'open'));
  });
}

// 2. Jour courant dans les horaires (fuseau de Namur).
const jours: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
const court = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'Europe/Brussels' }).format(new Date());
document.querySelectorAll<HTMLElement>('.schedule [data-day]').forEach((row) => {
  if (Number(row.dataset.day) !== jours[court]) return;
  row.setAttribute('aria-current', 'date');
  const dd = row.querySelector('dd');
  if (dd) {
    const tag = document.createElement('span');
    tag.className = 'today';
    tag.textContent = 'Aujourd’hui';
    dd.append(tag);
  }
});

// 3. Carte : le chapitre en cours de lecture est signalé dans la barre de chapitres.
const liens = new Map<string, HTMLAnchorElement>();
document.querySelectorAll<HTMLAnchorElement>('.jump a[href^="#"]').forEach((a) => liens.set(a.hash.slice(1), a));
if (liens.size && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      liens.forEach((a) => a.removeAttribute('aria-current'));
      const a = liens.get(en.target.id);
      if (a) {
        a.setAttribute('aria-current', 'true');
        a.scrollIntoView({ inline: 'center', block: 'nearest' });
      }
    });
  }, { rootMargin: '-25% 0px -65% 0px' });
  document.querySelectorAll('.cat').forEach((s) => io.observe(s));
  // Remonté au-dessus du premier chapitre : aucun n'est en cours de lecture.
  const premier = document.querySelector('.cat');
  window.addEventListener('scroll', () => {
    if (!premier || premier.getBoundingClientRect().top <= window.innerHeight * 0.35) return;
    if (!document.querySelector('.jump a[aria-current]')) return;
    liens.forEach((a) => a.removeAttribute('aria-current'));
    document.querySelector('.jump')?.scrollTo({ left: 0 });
  }, { passive: true });
}

// 4. Formulaire de réservation : valide au blur puis à l'input, prépare un e-mail (mailto).
const NBSP = '\u00a0';
type Champ = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
function message(el: Champ): string {
  const v = el.validity;
  if (v.valueMissing) {
    if (el instanceof HTMLInputElement && el.type === 'checkbox') return 'Cochez cette case pour que nous puissions répondre.';
    if (el instanceof HTMLSelectElement) return 'Choisissez une raison de contact.';
    return 'Ce champ est obligatoire.';
  }
  if (v.typeMismatch) return `Cette adresse semble incomplète. Écrivez-la sous la forme nom@exemple.be.`;
  if (v.patternMismatch) return `Écrivez uniquement les chiffres du numéro, par exemple 0470 00 00 00.`;
  return 'Cette valeur n’est pas valide.';
}
function verifier(el: Champ): boolean {
  const aide = document.getElementById(`${el.id}-aide`);
  const ok = el.checkValidity();
  if (ok) el.removeAttribute('aria-invalid'); else el.setAttribute('aria-invalid', 'true');
  if (aide) aide.textContent = ok ? '' : message(el);
  return ok;
}
document.querySelectorAll<HTMLFormElement>('form[data-mailto]').forEach((form) => {
  const champs = Array.from(form.querySelectorAll<Champ>('input, select, textarea'));
  const etat = form.querySelector<HTMLElement>('[data-status]');
  champs.forEach((el) => {
    el.addEventListener('blur', () => { el.dataset.touched = ''; verifier(el); });
    const revalider = () => { if ('touched' in el.dataset || el.hasAttribute('aria-invalid')) verifier(el); };
    el.addEventListener('input', revalider);
    el.addEventListener('change', revalider);
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const invalides = champs.filter((el) => { el.dataset.touched = ''; return !verifier(el); });
    if (invalides.length) {
      if (etat) etat.textContent = invalides.length === 1 ? '1 champ à corriger avant d’envoyer.' : `${invalides.length} champs à corriger avant d’envoyer.`;
      invalides[0].focus();
      return;
    }
    const d = new FormData(form);
    const v = (n: string) => String(d.get(n) ?? '').trim();
    const corps = [v('message'), '', `${v('prenom')} ${v('nom')}`, v('email'), v('telephone')].join('\r\n');
    if (etat) etat.textContent = etat.dataset.apres ?? '';
    window.location.href = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(v('motif'))}&body=${encodeURIComponent(corps)}`;
  });
});
