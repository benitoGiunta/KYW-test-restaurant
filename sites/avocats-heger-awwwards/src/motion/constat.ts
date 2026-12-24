// Module pilote « Le constat » : la variable est le stylo.
// Cocher trace la croix (deux traits, comme à la main) et réécrit le relevé ;
// au repos, le stylo repasse (deux passages au plus, puis s'arrête) le contour des cases vides visibles ;
// le pointeur, le clavier ou le défilement l'interrompent aussitôt. Une seule horloge : gsap (ticker, delayedCall).
import { gsap } from 'gsap';
import { onPage, onScroll, ease, prefersReducedMotion } from '../engine';

const VIDE = 'Aucune case cochée. Vous pouvez aussi appeler sans rien cocher.';
const CLE = 'constat-matieres';
const CLE_CASES = 'constat-cases'; // rang des cases cochées, pour les recocher au retour
const OFFSET = 1.05; // pathLength 1 + cap rond : 1,05 masque tout le trait
// GSAP arrondit les valeurs en px (autoRound) : 1,05 deviendrait 1 et laisserait un point.
gsap.defaults({ autoRound: false } as gsap.TweenVars);

function traits(input: HTMLInputElement) {
  return [...(input.nextElementSibling?.querySelectorAll<SVGPathElement>('.case__x') ?? [])];
}

/** Trace (ou efface) la croix d'une case. */
function tracer(input: HTMLInputElement, anime: boolean) {
  const [t1, t2] = traits(input);
  if (!t1 || !t2) return;
  gsap.killTweensOf([t1, t2]);
  if (!anime) {
    [t1, t2].forEach((t) => { t.style.strokeDashoffset = String(input.checked ? 0 : OFFSET); });
    return;
  }
  if (input.checked) {
    gsap.timeline()
      .fromTo(t1, { strokeDashoffset: OFFSET }, { strokeDashoffset: 0, duration: 0.24, ease: ease.soft }, 0)
      .fromTo(t2, { strokeDashoffset: OFFSET }, { strokeDashoffset: 0, duration: 0.24, ease: ease.soft }, 0.3);
  } else {
    gsap.to([t2, t1], { strokeDashoffset: OFFSET, duration: 0.25, ease: ease.soft, stagger: 0.05 });
  }
}

/** État de repos : le stylo repasse le contour de quelques cases vides visibles, deux fois au plus (WCAG 2.2.2). */
function startIdle(root: HTMLElement) {
  const contours = [...root.querySelectorAll<SVGRectElement>('.case__contour')];
  let visible = false;
  let tl: gsap.core.Timeline | null = null;
  let attente: gsap.core.Tween | null = null;

  const vides = () => contours.filter((r) => {
    const input = r.closest('.circ')?.querySelector<HTMLInputElement>('input');
    if (input?.checked) return false;
    const b = r.getBoundingClientRect();
    return b.bottom > 0 && b.top < innerHeight;
  }).slice(0, 6);

  let passages = 0;
  const repasser = () => {
    if (passages >= 2) return;
    const cibles = visible ? vides() : [];
    if (!cibles.length) return void (attente = gsap.delayedCall(2, repasser));
    tl = gsap.timeline({ onComplete: () => { passages++; attente = gsap.delayedCall(1.2, repasser); } })
      .fromTo(cibles, { strokeDashoffset: OFFSET, opacity: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: ease.inOut, stagger: 0.07 }, 0)
      .to(cibles, { opacity: 0, duration: 0.6, ease: ease.soft, stagger: 0.07 }, '+=0.5')
      .set(cibles, { clearProps: 'strokeDashoffset,opacity' });
  };

  const arreter = () => {
    attente?.kill();
    if (tl) { tl.kill(); gsap.set(contours, { clearProps: 'strokeDashoffset,opacity' }); tl = null; }
  };
  // Influence du pointeur (et du clavier, du défilement) : le stylo se pose, reprend 3 s après.
  const reveil = () => { arreter(); attente = gsap.delayedCall(3, repasser); };

  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(root);
  addEventListener('pointermove', reveil, { passive: true });
  addEventListener('keydown', reveil);
  const sansScroll = onScroll((s) => { if (Math.abs(s.velocity) > 0.1) reveil(); });
  reveil();
  return () => {
    arreter();
    io.disconnect();
    removeEventListener('pointermove', reveil);
    removeEventListener('keydown', reveil);
    sansScroll();
  };
}

export function constat() {
  onPage(({ intro }) => {
    const nettoyages: (() => void)[] = [];
    const reduit = prefersReducedMotion();

    // Intro de l'accueil : les six lignes de l'index arrivent comme des lignes de formulaire.
    const index = document.querySelectorAll<HTMLElement>('[data-intro] li');
    if (index.length && !reduit) {
      intro.fromTo(index, { autoAlpha: 0, x: -24 }, { autoAlpha: 1, x: 0, duration: 0.9, ease: ease.out, stagger: 0.06 }, 0.1);
    }

    const form = document.querySelector<HTMLFormElement>('[data-constat]');
    const sortie = form?.querySelector<HTMLElement>('[data-releve]');
    if (form && sortie) {
      const cases = () => [...form.querySelectorAll<HTMLInputElement>('input[type=checkbox]')];
      const maj = (anime: boolean) => {
        const cochees = [...form.querySelectorAll<HTMLInputElement>('input:checked')];
        const noms = [...new Set(cochees.map((i) => i.dataset.matiere))];
        const texte = cochees.length
          ? `${cochees.length} ${cochees.length > 1 ? 'cases cochées' : 'case cochée'} : ${noms.join(', ')}. Dites-le au téléphone.`
          : VIDE;
        if (sortie.textContent === texte) return;
        sortie.textContent = texte;
        form.classList.toggle('a-coche', cochees.length > 0);
        if (anime && !reduit) gsap.fromTo(sortie, { opacity: 0.15, y: 6 }, { opacity: 1, y: 0, duration: 0.45, ease: ease.out, clearProps: 'transform,opacity' });
      };
      const change = (e: Event) => {
        const input = e.target as HTMLInputElement;
        if (input.type === 'checkbox') tracer(input, !reduit);
        maj(true);
        // Matières cochées reportées dans le formulaire de rendez-vous : reste dans l'onglet, rien n'est envoyé.
        const noms = [...new Set([...form.querySelectorAll<HTMLInputElement>('input:checked')].map((i) => i.dataset.matiere))];
        const rangs = cases().flatMap((i, n) => (i.checked ? [n] : []));
        try {
          if (noms.length) {
            sessionStorage.setItem(CLE, noms.join(', '));
            sessionStorage.setItem(CLE_CASES, JSON.stringify(rangs));
          } else {
            sessionStorage.removeItem(CLE);
            sessionStorage.removeItem(CLE_CASES);
          }
        } catch { /* stockage refusé : le formulaire reste vide */ }
      };
      // Au retour sur la page, les cases gardées dans l'onglet sont recochées, puis redessinées sans animation.
      try {
        const rangs: unknown = JSON.parse(sessionStorage.getItem(CLE_CASES) ?? 'null');
        if (Array.isArray(rangs)) cases().forEach((i, n) => { i.checked = rangs.includes(n); });
      } catch { /* stockage refusé : on garde l'état du navigateur */ }
      cases().forEach((i) => tracer(i, false));
      maj(false);
      form.addEventListener('change', change);
      nettoyages.push(() => form.removeEventListener('change', change));
    }

    const objet = document.querySelector<HTMLTextAreaElement>('textarea[name="Objet"]');
    if (objet && !objet.value) {
      try {
        const noms = sessionStorage.getItem(CLE);
        if (noms) objet.value = `Ma demande concerne : ${noms}.`;
      } catch { /* stockage refusé */ }
    }

    const stylo = form ?? document.querySelector<HTMLElement>('[data-stylo]');
    if (stylo && !reduit) nettoyages.push(startIdle(stylo));
    return () => nettoyages.forEach((n) => n());
  });
}
