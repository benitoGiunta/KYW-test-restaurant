// Le choix des postes : une seule liste, partagée par les cases, les coupes, les boutons et le formulaire.
// Gardée dans sessionStorage (confort du visiteur) ; `?postes=murs,sols` la préremplit.
import { gsap } from 'gsap';
import { onPage, prefersReducedMotion } from '../engine';
import { tracer } from '../motion/trace';

const CLE = 'd12-postes';
let choix: string[] | null = null;

const lire = (): string[] => {
  try { return JSON.parse(sessionStorage.getItem(CLE) ?? '[]'); } catch { return []; }
};
const ecrire = (v: string[]) => {
  try { sessionStorage.setItem(CLE, JSON.stringify(v)); } catch { /* navigation privée : le choix reste en mémoire */ }
};

onPage(() => {
  const demandes = new URLSearchParams(location.search).get('postes');
  choix = demandes ? demandes.split(',') : (choix ?? lire());
  const postesTotal = 4;
  const cases = [...document.querySelectorAll<HTMLInputElement>('input[data-poste-case]')];
  const boutons = [...document.querySelectorAll<HTMLButtonElement>('button[data-ajouter]')];

  let avant: string[] | null = null; // choix au rendu précédent : null au premier rendu (rien ne s'anime)
  const peindre = () => {
    const v = choix!;
    const n = v.length;
    const anime = avant !== null;
    for (const c of cases) c.checked = v.includes(c.value);
    // Sans JS, la coupe d'ouverture suit les cases par CSS (:has) ; avec JS, le trait est posé par GSAP (styles en ligne).
    for (const g of document.querySelectorAll<SVGGElement>('[data-trace], [data-bulle]')) {
      const id = g.dataset.trace ?? g.dataset.bulle ?? '';
      const on = v.includes(id);
      g.classList.toggle('est-choisi', on);
      if (g.dataset.trace && (!anime || on !== avant!.includes(id))) tracer(g, on, anime);
    }
    const ferme = n === postesTotal;
    // À quatre postes, un seul contour continu remplace les quatre (les contours s'effacent en CSS, base.css).
    const etaitFerme = avant !== null && avant.length === postesTotal;
    for (const g of document.querySelectorAll<SVGGElement>('[data-enveloppe]')) {
      if (!anime || ferme !== etaitFerme) tracer(g, ferme, anime);
    }
    const html = document.documentElement;
    html.style.setProperty('--postes', String(n));
    html.classList.toggle('enveloppe-fermee', ferme); // l'intérieur se teinte, le bouton s'allume (base.css)
    for (const b of boutons) {
      const on = v.includes(b.dataset.ajouter!);
      b.setAttribute('aria-pressed', String(on));
      b.querySelector('[data-libelle]')!.textContent = on ? 'Ajouté à ma demande' : 'Ajouter ce poste à ma demande';
    }
    for (const el of document.querySelectorAll('[data-envoyer]')) {
      el.textContent = n === 0 ? 'Demander un devis' : n === 1 ? 'Continuer avec 1 poste' : `Continuer avec ${n} postes`;
    }
    for (const el of document.querySelectorAll('[data-compte]')) {
      el.textContent = n === 0 ? 'Aucun poste choisi' : n === 4 ? 'Quatre postes choisis : l’enveloppe est fermée' : n === 1 ? 'Un poste choisi' : `${n} postes choisis`;
    }
    for (const el of document.querySelectorAll<HTMLElement>('[data-pastille]')) {
      el.textContent = String(n);
      el.hidden = n === 0;
      if (anime && n !== avant!.length && n > 0 && !prefersReducedMotion()) {
        gsap.fromTo(el, { scale: 1.4 }, { scale: 1, duration: 0.4, ease: 'power3.out', overwrite: true });
      }
    }
    avant = [...v];
  };

  const changer = (id: string, on: boolean) => {
    const v = new Set(choix!);
    if (on) v.add(id); else v.delete(id);
    choix = [...v];
    ecrire(choix);
    peindre();
  };

  const auChange = (e: Event) => {
    const c = e.target as HTMLInputElement;
    if (c.matches?.('input[data-poste-case]')) changer(c.value, c.checked);
  };
  const auClic = (e: Event) => {
    // Les pastilles de la coupe sont des cases à cocher (événement change) : rien à faire ici pour elles.
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-ajouter]');
    if (b) changer(b.dataset.ajouter!, b.getAttribute('aria-pressed') !== 'true');
  };
  document.addEventListener('change', auChange);
  document.addEventListener('click', auClic);
  ecrire(choix);
  peindre();
  return () => {
    document.removeEventListener('change', auChange);
    document.removeEventListener('click', auClic);
  };
});
