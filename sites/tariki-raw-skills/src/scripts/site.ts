// Améliorations progressives : tout le contenu reste lisible sans ce script.
let io: IntersectionObserver | null = null;

// Infos : jour courant surligné (heure de Bruxelles), d'après les horaires réels du tableau.
const jourBxl = new Intl.DateTimeFormat('fr-BE', { weekday: 'long', timeZone: 'Europe/Brussels' }).format(new Date()).toLowerCase();
document.querySelector(`.grille tr[data-jour="${jourBxl}"]`)?.classList.add('aujourdhui');

// Carte : onglet de service Midi / Soir (interaction signature, tirée des affiches).
const choix = document.querySelectorAll<HTMLButtonElement>('.service__choix');
const mot = document.querySelector<HTMLElement>('[data-mot]');
const root = document.documentElement;
function choisir(service: string, anime: boolean) {
  const appliquer = () => {
    root.dataset.service = service;
    choix.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.service === service)));
    if (mot) mot.textContent = service === 'midi' ? 'Midi' : 'Soir';
    observer();
  };
  const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (anime && !reduit && 'startViewTransition' in document) (document as any).startViewTransition(appliquer);
  else appliquer();
}
if (choix.length) {
  choisir('soir', false);
  choix.forEach((b) => b.addEventListener('click', () => choisir(b.dataset.service || 'soir', true)));
}

// Carte : la navigation de rubriques suit la lecture (voir observer()).
function observer() {
  const liens = [...document.querySelectorAll<HTMLAnchorElement>('.index__liste a')];
  if (!liens.length) return;
  io?.disconnect();
  const marquer = (id: string) => liens.forEach((a) => a.setAttribute('aria-current', String(a.hash === `#${id}`)));
  io = new IntersectionObserver(
    (entrees) => {
      const vues = entrees.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (vues[0]) {
        const id = vues[0].target.id;
        marquer(id);
        const actif = liens.find((a) => a.hash === `#${id}`);
        actif?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    },
    { rootMargin: '-30% 0px -60% 0px' },
  );
  document.querySelectorAll<HTMLElement>('.feuille__rubrique').forEach((s) => {
    if (s.offsetParent !== null) io!.observe(s);
  });
  const premier = [...document.querySelectorAll<HTMLElement>('.feuille__rubrique')].find((s) => s.offsetParent !== null);
  if (premier) marquer(premier.id);
}
