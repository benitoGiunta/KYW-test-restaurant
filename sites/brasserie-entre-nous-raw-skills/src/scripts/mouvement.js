// Mouvement (R10) et états de la carte. Rien n'est nécessaire à la lecture : sans JS, tout est déjà écrit.
const racine = document.documentElement;
const motion = racine.classList.contains('motion');

// 2 · Révélation au défilement : les points de suite d'une vignette se tracent quand elle entre à l'écran.
// Écarts décroissants (choreograph : jamais de décalage uniforme), plafonnés pour qu'une longue rubrique ne fasse pas attendre.
if (motion) {
  const delais = (els) => els.forEach((el, i) => el.style.setProperty('--d', `${Math.round(110 * Math.log2(i + 1.6))}ms`));
  const cibles = [...document.querySelectorAll('.vignette, .sauces__liste')];
  cibles.forEach((c) => delais([...c.querySelectorAll(c.matches('.sauces__liste') ? 'li' : '.suite__points')].slice(0, 12)));
  const vu = new IntersectionObserver((entrees) => {
    for (const e of entrees) if (e.isIntersecting) { e.target.classList.add('est-vue'); vu.unobserve(e.target); }
  }, { rootMargin: '0px 0px -12% 0px' });
  // Un saut de défilement (ancre, molette rapide) peut passer une vignette sans qu'elle croise l'écran : elle est écrite aussi.
  let attente = false;
  addEventListener('scroll', () => {
    if (attente) return; attente = true;
    requestAnimationFrame(() => {
      attente = false;
      cibles.forEach((c) => { if (!c.classList.contains('est-vue') && c.getBoundingClientRect().top < innerHeight) { c.classList.add('est-vue'); vu.unobserve(c); } });
    });
  }, { passive: true });
  cibles.forEach((c) => {
    // Déjà à l'écran au chargement : écrit tout de suite, sans attendre le premier défilement.
    if (c.getBoundingClientRect().top < innerHeight * 0.88) c.classList.add('est-vue');
    else vu.observe(c);
  });
}

// 3 · Interaction signature : au doigt, toucher une ligne de la carte l'entoure au feutre (la souris le fait au survol, en CSS).
document.querySelectorAll('[data-entourer]').forEach((zone) => {
  zone.addEventListener('pointerup', (e) => {
    if (e.pointerType === 'mouse') return;
    const ligne = e.target.closest('.suite__ligne');
    if (!ligne || !ligne.querySelector('.suite__cercle')) return;
    zone.querySelectorAll('.suite__ligne.entoure').forEach((l) => l !== ligne && l.classList.remove('entoure'));
    ligne.classList.toggle('entoure');
  });
});

// Index de la carte : la rubrique en cours de lecture est marquée dans l'index collant, qui la garde visible.
const index = document.querySelector('.index');
if (index) {
  const liens = new Map([...index.querySelectorAll('a[href^="#"]')].map((a) => [a.getAttribute('href').slice(1), a]));
  const lecture = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (!e.isIntersecting) continue;
      liens.forEach((a) => a.removeAttribute('aria-current'));
      const a = liens.get(e.target.id);
      if (!a) continue;
      a.setAttribute('aria-current', 'true');
      const ul = a.closest('ul');
      const gauche = a.offsetLeft - (ul.clientWidth - a.offsetWidth) / 2;
      ul.scrollTo({ left: gauche, behavior: motion ? 'smooth' : 'auto' });
    }
  }, { rootMargin: '-35% 0px -60% 0px' });
  liens.forEach((_, id) => { const s = document.getElementById(id); if (s) lecture.observe(s); });
  // Au-dessus de la première rubrique, aucune n'est en cours de lecture.
  const premiere = document.getElementById(liens.keys().next().value);
  addEventListener('scroll', () => {
    if (!premiere || premiere.getBoundingClientRect().top <= innerHeight * 0.4) return;
    const a = index.querySelector('a[aria-current]');
    if (!a) return;
    a.removeAttribute('aria-current');
    a.closest('ul').scrollTo({ left: 0 });
  }, { passive: true });
}
