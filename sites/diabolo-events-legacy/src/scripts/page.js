/* Phase 2 : état du jour, repère de section, menu, formulaire. Rien de caché au repos dépendant de ce script. */
const TZ = 'Europe/Brussels';
const NOMS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const heureFr = (h) => h.replace(':', ' h ').replace(' h 00', ' h');

/* ---- jour courant : bandeau et horaires ---- */
(function jour() {
  const strip = document.querySelector('.strip');
  if (!strip) return;
  const now = new Date();
  const ymd = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
  const wd = new Intl.DateTimeFormat('en-US', { timeZone: TZ, weekday: 'short' }).format(now);
  const idx = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[wd];
  const { debut, fin, ouverts, heure } = strip.dataset;
  if (ymd < debut || ymd > fin || idx === undefined) return;
  const open = ouverts.split(',').map(Number);
  const h = heureFr(heure);
  const txt = strip.querySelector('[data-etat]');
  if (open.includes(idx)) {
    txt.textContent = `Ouvert ce soir dès ${h}`;
    strip.dataset.etat = 'ouvert';
  } else {
    let k = 1;
    while (k < 8 && !open.includes((idx + k) % 7)) k++;
    txt.textContent = `Fermé aujourd’hui, on rouvre ${NOMS[(idx + k) % 7]} dès ${h}`;
    strip.dataset.etat = 'ferme';
  }
  document.querySelectorAll('.sched [data-jours]').forEach((row) => {
    if (row.dataset.jours.split(',').map(Number).includes(idx)) {
      row.setAttribute('aria-current', 'date');
      row.querySelector('dd')?.append(' · aujourd’hui');
    }
  });
})();

/* ---- menu : se ferme au choix d'un lien ---- */
(function menu() {
  const m = document.getElementById('menu');
  if (!m) return;
  m.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => { try { m.hidePopover(); } catch (e) { /* pas de popover */ } }));
})();

/* ---- repère de section dans la nav (accueil) ---- */
(function spy() {
  const liens = [...document.querySelectorAll('#menu a[href*="#"]')];
  if (!liens.length || !('IntersectionObserver' in window)) return;
  const cibles = liens.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean);
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => {
      const a = liens.find((l) => l.hash === `#${e.target.id}`);
      if (!a) return;
      if (e.isIntersecting) { liens.forEach((l) => l.removeAttribute('aria-current')); a.setAttribute('aria-current', 'location'); }
      else if (a.getAttribute('aria-current') === 'location') a.removeAttribute('aria-current');
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  cibles.forEach((c) => io.observe(c));
})();

/* ---- formulaire qui ne poste nulle part (data-endpoint vide) ---- */
document.querySelectorAll('form[data-endpoint]').forEach((form) => {
  const status = form.querySelector('[data-status]');
  const submit = form.querySelector('[type="submit"]');
  const champs = [...form.querySelectorAll('input[required], select[required], textarea[required]')];
  const MSG = {
    vide: 'Ce champ est obligatoire.',
    email: 'Écrivez l’adresse sous la forme nom@societe.be.',
    tel: 'Écrivez un numéro de téléphone, par exemple 0471 23 45 67.',
    nb: 'Indiquez un nombre de personnes, par exemple 40.',
  };
  const touched = new WeakSet();
  const erreur = (el) => {
    const v = el.value.trim();
    if (!v) return MSG.vide;
    if (el.type === 'email' && !el.checkValidity()) return MSG.email;
    if (el.type === 'tel' && !/^\+?[\d\s./()-]{8,}$/.test(v)) return MSG.tel;
    if (el.type === 'number' && !(Number(v) >= 1)) return MSG.nb;
    return '';
  };
  const montre = (el) => {
    const aide = document.getElementById(`${el.id}-help`);
    const msg = erreur(el);
    if (msg) { el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', `${el.id}-help`); } else { el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); }
    if (aide) aide.textContent = msg;
    return !msg;
  };
  champs.forEach((el) => {
    el.addEventListener('blur', () => { touched.add(el); montre(el); });
    el.addEventListener('input', () => { if (touched.has(el)) montre(el); });
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    champs.forEach((el) => touched.add(el));
    const faux = champs.filter((el) => !montre(el));
    if (faux.length) {
      status.dataset.etat = 'erreur';
      status.textContent = faux.length === 1 ? 'Un champ est à corriger.' : `${faux.length} champs sont à corriger.`;
      faux[0].focus();
      return;
    }
    const ep = form.dataset.endpoint;
    if (!ep) { status.dataset.etat = 'info'; status.textContent = 'Rien n’a été envoyé : ce formulaire n’est pas encore relié.'; return; }
    submit.disabled = true;
    fetch(ep, { method: 'POST', body: new FormData(form) })
      .then((r) => { status.dataset.etat = r.ok ? 'ok' : 'erreur'; status.textContent = r.ok ? 'Demande reçue. Nous revenons vers vous.' : 'L’envoi a échoué. Réessayez dans une minute.'; })
      .catch(() => { status.dataset.etat = 'erreur'; status.textContent = 'L’envoi a échoué. Réessayez dans une minute.'; })
      .finally(() => { submit.disabled = false; });
  });
});
