// Motion globale du site. La pesée (repérage de la tranche) est ici : elle vit sur chaque page.
// Un seul geste, « peser » : les disques se posent (0,6 → 1, décalés de 0,08 s) sans jamais disparaître du premier
// rendu ; le disque repéré se tasse puis reprend sa taille, son taux monte en grand. Aucun mouvement au repos.
// Reduced motion : rien n'est animé, tout est posé d'emblée (les états restent : anneau, taux, disque devant).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, ease, prefersReducedMotion } from '../engine';

gsap.registerPlugin(ScrollTrigger);
const lire = (v: string) => Number(v.replace(/[^\d,.]/g, '').replace(/\./g, '').replace(',', '.'));
const ecrire = (m: number) => new Intl.NumberFormat('fr-BE', { maximumFractionDigits: 2 }).format(m);

function entrees() {
  // Premier écran : la pesée se pose dès le premier rendu (échelle seule, jamais d'opacité).
  document.querySelectorAll<HTMLElement>('.pesee__rang').forEach((r) => {
    gsap.from(r.children, { scale: 0.6, duration: 1.1, ease: ease.out, stagger: 0.08, clearProps: 'transform' });
  });
  // Rangées, mini pesées, disque vide : à l'entrée dans l'écran.
  gsap.utils.toArray<HTMLElement>('.rang, .mini, .vide').forEach((r) => {
    const cibles = r.classList.contains('vide') ? [r] : [...r.children];
    gsap.from(cibles, { scale: 0.6, duration: 1, ease: ease.out, stagger: 0.08, clearProps: 'transform', scrollTrigger: { trigger: r, start: 'top 90%', once: true } });
  });
}

export function setupMotion() {
  onPage(() => {
    const anime = !prefersReducedMotion();
    const params = new URLSearchParams(location.search);
    const off: (() => void)[] = [];
    // Préremplissage depuis la phrase ou la pesée (?montant=, ?matiere=, ?profil=).
    params.forEach((v, k) => {
      document.querySelectorAll<HTMLInputElement | HTMLSelectElement>(`[data-prerempli] [name="${CSS.escape(k)}"]`).forEach((el) => { el.value = v; });
    });
    // Phrase de fin de page : inerte sans JS (method="dialog", bouton désactivé) ; le script la rend envoyable vers le
    // formulaire prérempli /dossier/ (GET interne, préremplissage seulement).
    document.querySelectorAll<HTMLFormElement>('form[data-phrase]').forEach((f) => {
      if (f.dataset.action) { f.method = 'get'; f.action = f.dataset.action; }
      const b = f.querySelector<HTMLButtonElement>('button[type="submit"]');
      if (b) b.disabled = false;
    });
    document.querySelectorAll<HTMLElement>('[data-pesee]').forEach((bloc) => {
      const champ = bloc.querySelector<HTMLInputElement>('[data-montant]');
      const disques = [...bloc.querySelectorAll<HTMLElement>('[data-tranche]')];
      const annonce = bloc.querySelector<HTMLElement>('[data-annonce]');
      const repere = bloc.querySelector<HTMLElement>('[data-repere]');
      if (!champ || !disques.length) return;
      const repos = annonce?.textContent ?? '';
      const dire = (t: string) => { if (annonce) annonce.textContent = t; };
      let avant: number | null = null;
      const peser = () => {
        const m = lire(champ.value);
        const actif = m > 0 ? disques.findIndex((d) => !d.dataset.max || m <= Number(d.dataset.max)) : -1;
        disques.forEach((d, i) => {
          d.classList.toggle('est-actif', i === actif);
          d.classList.toggle('avant-actif', actif > 0 && i === actif - 1);
        });
        const d = disques[actif];
        dire(d ? `Votre montant tombe dans la tranche « ${d.dataset.texte} » : ${d.dataset.taux}. Aucun total calculé.` : repos);
        if (repere) repere.textContent = d?.dataset.taux ?? '';
        const porter = bloc.querySelector<HTMLAnchorElement>('[data-porter]');
        if (porter) porter.search = m > 0 ? `?montant=${m}` : '';
        // Le disque repéré se tasse puis reprend sa taille ; son taux monte en grand (pas au chargement).
        if (anime && d && avant !== null && actif !== avant) {
          gsap.fromTo(d, { scale: 0.93 }, { scale: 1, duration: 0.7, ease: ease.out, clearProps: 'transform', overwrite: 'auto' });
          const grand = d.querySelector('.disque__grand');
          if (grand) gsap.fromTo(grand, { yPercent: 35, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: ease.out, clearProps: 'transform,opacity' });
        }
        avant = actif;
      };
      // En quittant le champ, le montant s'écrit comme sur une convention (18 000).
      const formater = () => { const m = lire(champ.value); if (m > 0) champ.value = ecrire(m); };
      champ.addEventListener('input', peser);
      champ.addEventListener('blur', formater);
      off.push(() => { champ.removeEventListener('input', peser); champ.removeEventListener('blur', formater); });
      // Survol ou focus d'un disque : la tranche est lue.
      disques.forEach((d) => {
        const lireTranche = () => dire(`Tranche ${d.dataset.texte} : ${d.dataset.taux}.`);
        const b = d.querySelector('button');
        b?.addEventListener('click', lireTranche);
        b?.addEventListener('focus', lireTranche);
        off.push(() => { b?.removeEventListener('click', lireTranche); b?.removeEventListener('focus', lireTranche); });
      });
      if (champ.value) formater();
      peser();
    });
    // Mobile : le champ collant se cale sous l'en-tête mesuré.
    const tete = document.querySelector<HTMLElement>('.header');
    if (tete) document.documentElement.style.setProperty('--h-collant', `${tete.offsetHeight}px`);
    if (anime) entrees();
    return () => off.forEach((f) => f());
  });
}
