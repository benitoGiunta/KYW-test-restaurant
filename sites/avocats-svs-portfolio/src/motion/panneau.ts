// Le panneau de l'accueil : sept affiches réelles empilées dans une vue collante (CSS, html.motion), une piste de
// sept écrans de défilement. Chaque cran franchi fait basculer les lamelles (24 en bureau, 8 au téléphone, où le
// glisser vertical du doigt fait le même travail que la molette). Aimant au repos vers le cran visé ;
// sommaire, Tab et flèches sautent d'une affiche à l'autre en une seule bascule.
import { onPage, onScroll, scrollToTarget, isMobile, prefersReducedMotion } from '../engine';
import { gsap } from 'gsap';
import { creerTrivision, copie } from './trivision';

const SUIVANT = ['ArrowDown', 'ArrowRight', 'PageDown'];
const PRECEDENT = ['ArrowUp', 'ArrowLeft', 'PageUp'];
// Même condition que dans signature.css : sous ce seuil, la scène n'est pas épinglée.
const ECRAN_BAS = '(max-height: 620px) and (orientation: landscape)';

onPage(() => {
  const panneau = document.querySelector<HTMLElement>('[data-panneau]');
  const vue = panneau?.querySelector<HTMLElement>('[data-vue]');
  if (!panneau || !vue) return;
  const affiches = [...vue.querySelectorAll<HTMLElement>(':scope > .affiche')];
  const liens = [...panneau.querySelectorAll<HTMLAnchorElement>('[data-sommaire] a')];
  const ol = panneau.querySelector<HTMLElement>('[data-sommaire] ol');
  // Sommaire : entrée courante marquée, et ramenée au milieu de la barre quand elle défile (téléphone).
  const marquer = (i: number, doux: boolean) => {
    liens.forEach((a, k) => (k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    const li = liens[i]?.parentElement;
    if (ol && li && ol.scrollWidth > ol.clientWidth)
      ol.scrollTo({ left: li.offsetLeft - (ol.clientWidth - li.offsetWidth) / 2, behavior: doux ? 'smooth' : 'auto' });
  };
  // Clavier : l'entrée qui reçoit le focus est ramenée dans la bande, sans déplacer la page.
  ol?.addEventListener('focusin', (e) => {
    const li = (e.target as HTMLElement).closest('li');
    if (li && ol.scrollWidth > ol.clientWidth) ol.scrollTo({ left: li.offsetLeft - (ol.clientWidth - li.offsetWidth) / 2 });
  });
  const bas = matchMedia(ECRAN_BAS);
  const recharger = () => location.reload();
  bas.addEventListener('change', recharger);
  const oublier = () => bas.removeEventListener('change', recharger);
  if (prefersReducedMotion() || bas.matches) {
    // Mouvement réduit ou écran bas : les affiches se suivent ; seul le sommaire suit la lecture.
    const vu = new IntersectionObserver(
      (entrees) => entrees.forEach((e) => e.isIntersecting && marquer(affiches.indexOf(e.target as HTMLElement), false)),
      { rootMargin: '-50% 0px -50% 0px' },
    );
    affiches.forEach((a) => vu.observe(a));
    return () => { vu.disconnect(); oublier(); };
  }
  const N = affiches.length;
  if (N < 2) return oublier;
  const tri = creerTrivision(vue, { n: () => (isMobile() ? 8 : 24), pas: () => (isMobile() ? 0.055 : 0.025) });
  const borne = (i: number) => Math.max(0, Math.min(N - 1, i));
  let vivant = true;
  let affichee = 0; // affiche réelle montrée
  let voulue = 0; // affiche visée (la file ne garde que la dernière)
  let posee = 0; // dernier cran où le défilement s'est arrêté
  let saut: number | null = null; // saut programmé en cours : le défilement ne pilote plus
  let enCours = false;
  let aimant = 0;
  let filet = 0;

  const montrer = (i: number) => {
    affiches.forEach((a, k) => a.classList.toggle('est-active', k === i));
    marquer(i, true);
    panneau.dataset.actif = String(i);
  };

  async function pompe() {
    if (enCours) return;
    enCours = true;
    while (vivant && voulue !== affichee) {
      const de = affichee;
      const vers = voulue;
      // Téléphone : 8 lamelles larges hachent deux textes à la fois ; le texte sortant s'efface avant la bascule
      // (la copie de départ ne garde que l'aplat, le chiffre).
      const texte = isMobile() ? affiches[de].querySelector<HTMLElement>('.affiche__texte') : null;
      if (texte) await gsap.to(texte, { opacity: 0, duration: 0.15, ease: 'power1.in', overwrite: true });
      const tour = tri.tourner(copie(affiches[de]), copie(affiches[vers]), vers > de ? 1 : -1);
      montrer(vers);
      affichee = vers;
      if (texte) gsap.set(texte, { clearProps: 'opacity' });
      await tour;
    }
    tri.cacher();
    enCours = false;
    dispatchEvent(new CustomEvent('kyw:aplat'));
  }

  const viser = (i: number) => {
    voulue = borne(i);
    pompe();
  };
  // Position dans la piste, en écrans : 0 = affiche 01, N-1 = dernière.
  const position = () => -panneau.getBoundingClientRect().top / vue.clientHeight;
  const haut = () => panneau.getBoundingClientRect().top + scrollY;

  function aller(i: number, duree = 1, immediat = false) {
    i = borne(i);
    saut = i;
    viser(i);
    clearTimeout(filet);
    const fin = () => {
      if (saut === i) saut = null;
      posee = i;
    };
    filet = window.setTimeout(fin, duree * 1000 + 250);
    scrollToTarget(haut() + i * vue.clientHeight, { duration: duree, immediate: immediat, lock: !immediat, onComplete: fin });
  }

  function aimanter() {
    if (saut !== null) return;
    const p = position();
    if (p <= 0.002 || p >= N - 1 - 0.002) return void (posee = borne(Math.round(p)));
    let i = Math.round(p);
    if (Math.abs(p - i) < 0.002) return void (posee = i);
    if (i === posee && Math.abs(p - posee) > 0.06) i = posee + Math.sign(p - posee);
    aller(i, 0.6);
  }

  const offScroll = onScroll(() => {
    if (saut === null) {
      const p = position();
      // Un cran bascule dès 12 % d'écran parcouru dans le sens du geste (pas au milieu) : la réponse est immédiate.
      if (p > -1 && p < N) {
        let i = Math.round(p);
        if (i === posee && Math.abs(p - posee) > 0.12) i = posee + Math.sign(p - posee);
        viser(i);
      }
    }
    clearTimeout(aimant);
    aimant = window.setTimeout(aimanter, 160);
  });

  const clic = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest('a');
    const i = liens.indexOf(a as HTMLAnchorElement);
    if (i < 0) return;
    e.preventDefault();
    e.stopPropagation(); // Lenis (anchors) viserait la section empilée, pas le cran
    aller(i, 1.1);
    affiches[i].focus({ preventScroll: true });
  };
  const focus = (e: FocusEvent) => {
    const i = affiches.indexOf((e.target as HTMLElement).closest('.affiche') as HTMLElement);
    if (i >= 0 && i !== saut && i !== voulue) aller(i, 0, true);
  };
  const touche = (e: KeyboardEvent) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    if ((e.target as HTMLElement).closest?.('input, textarea, select, [contenteditable]')) return;
    const sens = SUIVANT.includes(e.key) ? 1 : PRECEDENT.includes(e.key) ? -1 : 0;
    const p = position();
    if (!sens || p < -0.05 || p > N - 1 + 0.05) return;
    const cible = (saut ?? voulue) + sens;
    if (cible < 0 || cible > N - 1) return; // aux bouts, le défilement natif sort du panneau
    e.preventDefault();
    aller(cible, 0.9);
  };
  const redim = () => {
    clearTimeout(aimant);
    aimant = window.setTimeout(aimanter, 200);
  };

  panneau.querySelector('[data-sommaire]')?.addEventListener('click', clic as EventListener);
  vue.addEventListener('focusin', focus);
  document.addEventListener('keydown', touche);
  addEventListener('resize', redim);
  montrer(0);
  const ancre = affiches.findIndex((a) => `#${a.id}` === location.hash);
  if (ancre > 0) requestAnimationFrame(() => aller(ancre, 0, true));

  return () => {
    vivant = false;
    oublier();
    offScroll();
    clearTimeout(aimant);
    clearTimeout(filet);
    document.removeEventListener('keydown', touche);
    removeEventListener('resize', redim);
    tri.detruire();
  };
});
