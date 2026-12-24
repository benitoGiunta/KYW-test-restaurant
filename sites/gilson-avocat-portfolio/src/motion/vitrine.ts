// Vitrine de l'équipe : la figure change par le CSS (:has, sans JS) ; ici six lamelles basculent de l'ancienne
// figure vers la nouvelle par-dessus. Pointeur fin seulement (au téléphone, vignettes en ligne).
import { onPage, isTouch, prefersReducedMotion } from '../engine';
import { creerTrivision } from './trivision';

onPage(() => {
  const equipe = document.querySelector<HTMLElement>('.equipe');
  const vitrine = equipe?.querySelector<HTMLElement>('.vitrine');
  const liste = equipe?.querySelector<HTMLElement>('ul');
  if (!equipe || !vitrine || !liste || prefersReducedMotion() || isTouch()) return;
  const figures = [...vitrine.querySelectorAll<HTMLElement>(':scope > figure')];
  const liens = [...liste.querySelectorAll<HTMLAnchorElement>('li a')];
  const tri = creerTrivision(vitrine, { n: () => 6, pas: () => 0.035, duree: 0.55, classe: 'lamelles--vitrine' });
  let vivant = true;
  let affichee = 0;
  let voulue = 0;
  let enCours = false;

  const face = (i: number) => {
    const f = document.createElement('div');
    f.className = 'vitrine__face';
    f.appendChild(figures[i].cloneNode(true));
    return f;
  };
  async function pompe() {
    if (enCours) return;
    enCours = true;
    while (vivant && voulue !== affichee) {
      const de = affichee;
      const vers = voulue;
      affichee = vers;
      await tri.tourner(face(de), face(vers), vers > de ? 1 : -1);
    }
    tri.cacher();
    enCours = false;
  }
  const viser = (i: number) => {
    if (i < 0) return;
    voulue = i;
    pompe();
  };
  const survol = (e: Event) => viser(liens.indexOf((e.target as HTMLElement).closest('a') as HTMLAnchorElement));
  const sortie = () => viser(0);
  const flou = (e: FocusEvent) => {
    if (!liste.contains(e.relatedTarget as Node)) viser(0);
  };
  liste.addEventListener('pointerover', survol);
  liste.addEventListener('pointerleave', sortie);
  liste.addEventListener('focusin', survol);
  liste.addEventListener('focusout', flou);
  return () => {
    vivant = false;
    tri.detruire();
  };
});
