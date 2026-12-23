// Module pilote « le numéro » (patterns.md § 1). Une variable : le numéro composé (index dans les vedettes).
// Elle est distribuée à l'odomètre du hero (roues), au texte du plat (nom, prix) et au rideau (numéro de l'accueil).
// Entrées : un seul tour à l’arrivée (moins de 5 s), pointeur (les roues penchent
// d'un dixième de chiffre vers lui), clic sur l'odomètre (numéro suivant). Pause hors écran ; rien en mouvement réduit.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, ease, prefersReducedMotion } from '../engine';
import { idle, startIdle } from './idle';

type Vedette = { n: string; nom: string; prix: string };
const SIGNES = ['', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
const PAS = 100 / SIGNES.length; // yPercent d'un cran de roue
const ROUES = 3;
const REPOS = 1.3; // secondes entre deux numéros
const TOUR = [1, 3, 0]; // 55, 100 puis retour au 31 : moins de 5 s, puis le numéro reste fixe

export const numero = { index: 0, n: '31' };
const crans = (n: string) => Array.from({ length: ROUES }, (_, i) => (n[i] ? SIGNES.indexOf(n[i]) : 0));

export function startNumero() {
  startIdle();
  onPage(() => {
    const bon = document.querySelector<HTMLElement>('[data-odometre]');
    const cible = bon?.querySelector<HTMLElement>('[data-odo]');
    const texte = bon?.querySelector<HTMLElement>('[data-odo-txt]');
    if (!bon || !cible || !texte || prefersReducedMotion()) return; // repli : le numéro imprimé reste
    const vedettes: Vedette[] = JSON.parse(bon.dataset.odometre || '[]');
    if (vedettes.length < 2) return;

    // Construction des roues (le texte d'origine reste pour la mesure du repli, caché ici).
    const statique = cible.textContent || '';
    cible.textContent = '';
    const odo = document.createElement('span');
    odo.className = 'odo';
    const pistes: HTMLElement[] = [];
    for (let i = 0; i < ROUES; i++) {
      const roue = document.createElement('span');
      roue.className = 'odo__roue';
      const piste = document.createElement('span');
      piste.className = 'odo__piste';
      SIGNES.forEach((s) => { const c = document.createElement('span'); c.textContent = s || ' '; piste.append(c); });
      roue.append(piste); odo.append(roue); pistes.push(piste);
    }
    cible.append(odo);
    const pos = crans(vedettes[0].n).map((v) => ({ v }));
    const sets = pistes.map((p) => gsap.quickSetter(p, 'yPercent'));

    // Les roues sont redessinées au ticker tant que le hero est à l'écran : position + pointeur.
    const tick = () => {
      for (let i = 0; i < ROUES; i++) {
        // Au plus 0,06 cran : le chiffre voisin ne paraît jamais (écart de 0,28 em entre deux glyphes).
        const souffle = idle.y * 0.05 * (1 - i * 0.25) + idle.x * 0.015;
        sets[i](-(pos[i].v + souffle) * PAS);
      }
    };
    tick();

    let compte: gsap.core.Tween | null = null;
    const tour = [...TOUR];
    const composer = (index: number) => {
      numero.index = (index + vedettes.length) % vedettes.length;
      const v = vedettes[numero.index];
      numero.n = v.n;
      const cibles = crans(v.n);
      // Les grosses roues (gauche) roulent plus lentement que les petites, stagger 60 ms.
      pos.forEach((p, i) => gsap.to(p, { v: cibles[i], duration: 0.9 - i * 0.1, delay: i * 0.06, ease: ease.out, overwrite: true }));
      gsap.timeline()
        .to(texte, { autoAlpha: 0, duration: 0.25, ease: ease.soft })
        .add(() => { texte.textContent = `${v.nom}, ${v.prix}`; })
        .to(texte, { autoAlpha: 1, duration: 0.4, ease: ease.soft });
      planifier();
    };
    const planifier = () => { compte?.kill(); if (tour.length) compte = gsap.delayedCall(REPOS, () => composer(tour.shift()!)); };

    const clic = () => { tour.length = 0; composer(numero.index + 1); };
    cible.addEventListener('click', clic);
    const st = ScrollTrigger.create({
      trigger: bon, start: 'top bottom', end: 'bottom top',
      onToggle: (s) => {
        if (s.isActive) { gsap.ticker.add(tick); planifier(); }
        else { gsap.ticker.remove(tick); compte?.kill(); }
      },
    });
    const visibilite = () => { if (document.hidden) compte?.kill(); else if (st.isActive) planifier(); };
    document.addEventListener('visibilitychange', visibilite);

    return () => {
      gsap.ticker.remove(tick); compte?.kill(); st.kill();
      cible.removeEventListener('click', clic);
      document.removeEventListener('visibilitychange', visibilite);
      cible.textContent = statique;
      numero.index = 0; numero.n = vedettes[0].n;
    };
  });
}
