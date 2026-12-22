// Chapitre « Ce qui ne se voit plus » : la signature. Chaque légende pose sa couche au défilement (scrub) :
// le trait se tire (stroke-dashoffset, pathLength="1"), puis la teinte et les hachures viennent, puis le repère.
// Couche active : défilement, jauge (clic et flèches), survol du dessin. Sans JS ou en mouvement réduit,
// la coupe reste entière et teintée (aucun état initial n'est posé en CSS).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, prefersReducedMotion, isMobile } from '../engine';

gsap.registerPlugin(ScrollTrigger);

function poserAuScrub(chapitre: HTMLElement, legendes: HTMLElement[]) {
  const dessin = chapitre.querySelector<SVGSVGElement>('.chapitre__dessin .coupe');
  if (!dessin) return;
  legendes.forEach((legende) => {
    const n = legende.dataset.legende;
    const groupes = [...dessin.querySelectorAll<SVGGElement>(`[data-couche="${n}"]`)];
    const couche = groupes.filter((g) => !g.classList.contains('repere'));
    const reperes = groupes.filter((g) => g.classList.contains('repere'));
    const traits = couche.flatMap((g) => [...g.querySelectorAll<SVGPathElement>('.trait[pathLength]')]);
    const pointilles = couche.flatMap((g) => [...g.querySelectorAll<SVGPathElement>('.trait:not([pathLength])')]);
    const aplats = couche.flatMap((g) => [...g.querySelectorAll<SVGPathElement>('.teinte, .motif')]);

    gsap.set(traits, { strokeDasharray: 1, strokeDashoffset: 1 });
    gsap.set([...pointilles, ...aplats, ...reperes], { opacity: 0 });

    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: legende,
        // Desktop : la couche se pose pendant que la légende monte du bas au milieu de l'écran (ligne de bascule).
        // Mobile : la coupe est collée en haut (45svh), la légende se lit dessous : fenêtre plus basse.
        start: () => (isMobile() ? 'top 98%' : 'top 92%'),
        end: () => (isMobile() ? 'top 62%' : 'top 50%'),
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    })
      .to(traits, { strokeDashoffset: 0, duration: 0.55, stagger: 0.06 })
      .to(pointilles, { opacity: 0.6, duration: 0.2 }, '-=0.25')
      .to(aplats, { opacity: 1, duration: 0.35 }, '-=0.15')
      // Le repère arrive en dernier, au moment où la jauge bascule (JURY-2, correction 3).
      .to(reperes, { opacity: 1, duration: 0.08 });
  });
}

onPage(() => {
  const chapitre = document.querySelector<HTMLElement>('[data-chapitre]');
  if (!chapitre) return;
  const legendes = [...chapitre.querySelectorAll<HTMLElement>('[data-legende]')];
  const boutons = [...chapitre.querySelectorAll<HTMLButtonElement>('.jauge button')];
  const nom = chapitre.querySelector<HTMLElement>('.jauge__nom');
  let courant = 0;

  if (!prefersReducedMotion()) poserAuScrub(chapitre, legendes);

  const activer = (n: number) => {
    if (n === courant) return;
    courant = n;
    chapitre.querySelectorAll('.coupe [data-couche]').forEach((g) => g.classList.toggle('is-active', Number(g.getAttribute('data-couche')) === n));
    boutons.forEach((b, i) => (i === n - 1 ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')));
    if (nom) nom.textContent = `${n}/${legendes.length} · ${legendes[n - 1].dataset.nom}`;
  };
  const aller = (n: number) => {
    const cible = legendes[Math.min(Math.max(n, 1), legendes.length) - 1];
    cible.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    activer(Number(cible.dataset.legende));
  };

  // Couche active : elle bascule quand le titre de la légende passe la ligne de lecture (milieu de l'écran en
  // bureau, bas de la fenêtre de pose en mobile), là même où la couche finit de se poser : le dessin, la jauge
  // et le texte disent toujours la même couche (JURY-1, correction 4).
  const triggers = legendes.map((l, i) =>
    ScrollTrigger.create({
      trigger: l.querySelector('h3') ?? l,
      // Mobile (JURY-2, correction 3) : le titre est à ~4 px du haut de la légende ; 63 % le fait basculer au moment
      // où la pose finit (haut de légende à 62 %) et où le repère apparaît.
      start: () => (isMobile() ? 'top 63%' : 'top 50%'),
      invalidateOnRefresh: true,
      onEnter: () => activer(i + 1),
      onLeaveBack: () => activer(Math.max(i, 1)),
    }),
  );
  boutons.forEach((b, i) => {
    b.addEventListener('click', () => aller(i + 1));
    b.addEventListener('keydown', (e) => {
      const pas = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
      if (!pas) return;
      e.preventDefault();
      const n = Math.min(Math.max((courant || i + 1) + pas, 1), legendes.length);
      boutons[n - 1].focus();
      aller(n);
    });
  });
  chapitre.querySelectorAll('.coupe [data-couche]').forEach((g) =>
    g.addEventListener('pointerenter', () => activer(Number(g.getAttribute('data-couche')))),
  );
  activer(1);
  return () => triggers.forEach((t) => t.kill());
});
