// Menu : le popover natif gère ouverture, Échap et clic extérieur ; on le ferme au choix d'une ancre.
const menu = document.getElementById('menu');
menu?.addEventListener('click', (e) => {
  if ((e.target as Element).closest('a') && menu.matches(':popover-open')) menu.hidePopover();
});
matchMedia('(min-width: 68.001rem)').addEventListener('change', (e) => {
  if (e.matches && menu?.matches(':popover-open')) menu.hidePopover();
});

// Registre « qui pratique quoi » : filtre par avocate. Sans script, la liste complète reste affichée.
const filtre = document.querySelector<HTMLElement>('[data-filtre]');
if (filtre) {
  const boutons = [...filtre.querySelectorAll<HTMLButtonElement>('button')];
  const groupes = [...document.querySelectorAll<HTMLElement>('.registre')];
  const filtrer = (qui: string) => {
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.value === qui)));
    groupes.forEach((g) => {
      let reste = 0;
      g.querySelectorAll<HTMLElement>('li').forEach((li) => {
        li.hidden = qui !== '' && !li.dataset.qui!.split(' ').includes(qui);
        if (!li.hidden) reste++;
        li.querySelectorAll<HTMLElement>('[data-nom]').forEach((c) => c.classList.toggle('est-autre', qui !== '' && c.dataset.nom !== qui));
      });
      g.hidden = reste === 0;
      g.classList.add('vu');
    });
  };
  boutons.forEach((b) => b.addEventListener('click', () => filtrer(b.value)));
  filtre.hidden = false;
}

// Un seul reveal : le trait de section se tire à l'arrivée. Le texte n'est jamais masqué.
const traits = [...document.querySelectorAll<HTMLElement>('[data-trait]')];
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const vue = new IntersectionObserver((entrees) => entrees.forEach((e) => {
    if (!e.isIntersecting && e.boundingClientRect.top >= 0) return;
    e.target.classList.add('vu');
    vue.unobserve(e.target);
  }), { rootMargin: '0px 0px -10% 0px' });
  traits.forEach((t) => (t.getBoundingClientRect().top < innerHeight ? t.classList.add('vu', 'sans-trace') : vue.observe(t)));
  document.documentElement.classList.add('reveal-on');
}
