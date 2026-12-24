// Pages intérieures (phase 2b) : variantes de la signature « Cinq atouts ».
// - reponse (data-motion="reponse") : sous une question fixe, la réponse (enfants directs du conteneur) bascule à
//   son entrée, volet suspendu par le haut qui retombe ; même mode « liste » que l'accueil à 390 (atouts.ts).
// - crans (data-motion="crans", sur la section) : une suite numérotée (méthode 1/5-5/5, deux temps 1/2-2/2) reste
//   listée en entier ; le cran qui passe la ligne de lecture (55 % de la fenêtre) bascule en vert et le grand
//   compteur de la colonne de titre (collant ≥ 900 px) bascule au même numéro. Sans épinglage : rien n'est caché.
// Sans JS ou mouvement réduit : ce module n'est jamais chargé, la suite reste verte et statique.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { liste } from './atouts';

export function reponse(el: HTMLElement) {
  const items = [...el.children].filter((n): n is HTMLElement => n instanceof HTMLElement);
  if (items.length) liste(el, items);
}

export function crans(section: HTMLElement) {
  const lignes = [...section.querySelectorAll<HTMLElement>('.suite > li')];
  const chiffre = section.querySelector<HTMLElement>('.crans__chiffre');
  if (lignes.length < 2) return;
  section.dataset.mode = 'crans';
  let courant = -1;
  const poser = (i: number) => {
    if (i === courant) return;
    const sens = i > courant ? 1 : -1;
    courant = i;
    lignes.forEach((li, k) => li.classList.toggle('est-actif', k === i));
    const titre = lignes[i].firstElementChild as HTMLElement | null; // texte du cran (titre et glose)
    if (titre) {
      gsap.killTweensOf(titre);
      gsap.fromTo(titre, { rotationX: -70 * sens, yPercent: 35 * sens, transformOrigin: '50% 0%', transformPerspective: 800 },
        { rotationX: 0, yPercent: 0, duration: 0.42, ease: 'back.out(1.1)', clearProps: 'transform' });
    }
    if (chiffre) {
      gsap.killTweensOf(chiffre);
      gsap.to(chiffre, { rotationX: 90 * sens, yPercent: -60 * sens, duration: 0.16, ease: 'power2.in', transformPerspective: 600,
        onComplete: () => {
          chiffre.textContent = String(i + 1);
          gsap.fromTo(chiffre, { rotationX: -90 * sens, yPercent: 60 * sens }, { rotationX: 0, yPercent: 0, duration: 0.3, ease: 'back.out(1.2)', clearProps: 'transform' });
        } });
    }
  };
  poser(0);
  lignes.forEach((li, k) => ScrollTrigger.create({
    trigger: li, start: 'top 55%', end: 'bottom 55%',
    onEnter: () => poser(k), onEnterBack: () => poser(k),
    onLeaveBack: () => { if (k === 0) poser(0); },
  }));
}
