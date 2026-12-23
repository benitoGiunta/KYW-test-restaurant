// Signature d12 : la table vue du dessus. Desktop à pointeur fin seulement (≥ 1024 px, sans reduced motion) :
// les documents tombent en stagger, oscillent d'un degré au repos, se glissent (Draggable + Inertia) ou se cochent,
// et se rangent DANS la farde (le haut de la feuille dépasse du rabat). La case native reste la seule source de vérité :
// glisser coche la case et émet « change », farde.ts met à jour la liste, le compteur et le formulaire.
import { gsap } from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { crochets } from './farde';

gsap.registerPlugin(Draggable, InertiaPlugin);

const ECHELLE = 0.5; // feuille rangée
const DEPASSE = 60; // px de feuille qui dépassent au-dessus de la farde
const Z = { range: 2, farde: 3, table: 4, main: 10 };

export function initTable(intro: gsap.core.Timeline) {
  const table = document.querySelector<HTMLElement>('[data-table] .table');
  if (!table) return;
  const farde = table.querySelector<HTMLElement>('[data-farde]')!;
  const docs = [...table.querySelectorAll<HTMLElement>('[data-doc]')];
  const mm = gsap.matchMedia();

  mm.add('(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    const etat = new Map<HTMLElement, 'table' | 'range'>();
    const repos = new Map<HTMLElement, gsap.core.Tween>();
    const base = (d: HTMLElement) => parseFloat(getComputedStyle(d).getPropertyValue('--r')) || 0;
    const coche = (d: HTMLElement) => d.querySelector<HTMLInputElement>('input')!.checked;
    const visibles = () => docs.filter((d) => !d.hidden);
    let suspendu = false;

    // Position cible (centre) d'un document : sa place sur la table, ou sa place k sur n dans la farde.
    function cible(d: HTMLElement) {
      const w = d.offsetWidth, h = d.offsetHeight;
      const cx0 = d.offsetLeft + w / 2, cy0 = d.offsetTop + h / 2;
      if (!coche(d)) return { x: 0, y: 0, scale: 1, rotation: base(d) };
      const ranges = visibles().filter(coche);
      const k = ranges.indexOf(d), n = ranges.length;
      const ws = w * ECHELLE, marge = 14;
      const pas = n > 1 ? Math.min(ws * 0.78, (farde.offsetWidth - 2 * marge - ws) / (n - 1)) : 0;
      const cx = farde.offsetLeft + marge + ws / 2 + k * pas;
      const cy = farde.offsetTop - DEPASSE + (h * ECHELLE) / 2;
      return { x: cx - cx0, y: cy - cy0, scale: ECHELLE, rotation: (k % 2 ? 2.5 : -2) + (k % 3) - 1 };
    }

    function bercer(d: HTMLElement) {
      repos.get(d)?.kill();
      const r = base(d);
      repos.set(d, gsap.fromTo(d, { rotation: r - 0.5 }, { rotation: r + 0.5, duration: gsap.utils.random(2.6, 4.2), ease: 'sine.inOut', yoyo: true, repeat: -1, delay: gsap.utils.random(0, 1.2) }));
    }
    const calmer = (d: HTMLElement) => { repos.get(d)?.kill(); repos.delete(d); };

    // Va à sa place. `vitesse` : le document vient d'être lâché, l'atterrissage suit son élan (InertiaPlugin).
    function aller(d: HTMLElement, anime: boolean, vitesse = false) {
      const t = cible(d);
      const vers = coche(d) ? 'range' : 'table';
      const avant = etat.get(d);
      etat.set(d, vers);
      calmer(d);
      gsap.killTweensOf(d, 'x,y,scale,rotation'); // l'opacité de la chute reste à son tween
      if (!anime) {
        gsap.set(d, { ...t, zIndex: Z[vers] });
        if (vers === 'table') bercer(d);
        return;
      }
      if (avant === 'range' && vers === 'range' && !vitesse) {
        // Déjà dans la farde : la pile se resserre ou s'écarte.
        gsap.to(d, { ...t, zIndex: Z.range, duration: 0.45, ease: 'power2.out' });
        return;
      }
      const tl = gsap.timeline();
      const vx = vitesse ? InertiaPlugin.getVelocity(d, 'x') || 0 : 0;
      const vy = vitesse ? InertiaPlugin.getVelocity(d, 'y') || 0 : 0;
      if (vitesse) InertiaPlugin.untrack(d, 'x,y');
      const glisse = vitesse
        ? { inertia: { x: { velocity: vx, end: t.x }, y: { velocity: vy, end: vers === 'range' ? t.y - 44 : t.y } }, duration: { min: 0.35, max: 0.8 } }
        : { x: t.x, y: vers === 'range' ? t.y - 44 : t.y, duration: 0.6, ease: 'power3.inOut' };
      if (vers === 'range') {
        // Au-dessus de la farde, puis glissée dedans : le bas de la feuille passe sous le rabat.
        tl.set(d, { zIndex: Z.main })
          .to(d, { ...glisse }, 0)
          .to(d, { scale: t.scale, rotation: t.rotation, duration: 0.55, ease: 'power3.out' }, 0)
          .set(d, { zIndex: Z.range })
          .to(d, { y: t.y, duration: 0.32, ease: 'power2.in' });
      } else {
        // Sort de la farde par le haut, puis revient à sa place sur la table.
        if (avant === 'range' && !vitesse) tl.to(d, { y: '-=44', duration: 0.22, ease: 'power2.out' });
        tl.set(d, { zIndex: Z.table })
          .to(d, { ...glisse })
          .to(d, { scale: 1, rotation: t.rotation, duration: 0.55, ease: 'back.out(1.4)' }, '<')
          .add(() => bercer(d));
      }
    }

    const placer = (anime: boolean) => visibles().forEach((d) => {
      const vers = coche(d) ? 'range' : 'table';
      if (!anime || etat.get(d) !== vers || vers === 'range') aller(d, anime && (etat.get(d) !== vers || vers === 'range'));
    });

    // État initial : documents posés invisibles, puis chute en stagger (le titre est déjà peint).
    table.classList.add('is-anime');
    const surTable = visibles().filter((d) => !coche(d));
    visibles().forEach((d) => aller(d, false));
    surTable.forEach(calmer);
    gsap.set(surTable, { opacity: 0 });
    table.classList.add('is-pret');
    intro.fromTo(surTable, { y: (i) => -70 - i * 6, rotation: (i, d) => base(d as HTMLElement) - 12, opacity: 0 }, {
      y: 0, rotation: (i, d) => base(d as HTMLElement), opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.07,
      onComplete: () => surTable.forEach(bercer),
    }, 0.1);

    // Glisser. Le drapeau se pose dans onDragStart : isDragging est déjà faux dans onRelease.
    let glisse = false;
    const drags = docs.map((d) => Draggable.create(d, {
      type: 'x,y', dragClickables: true, zIndexBoost: false, minimumMovement: 6, cursor: 'grab', activeCursor: 'grabbing',
      onPress() { calmer(d); gsap.killTweensOf(d); },
      onDragStart() {
        glisse = true;
        InertiaPlugin.track(d, 'x,y');
        gsap.set(d, { zIndex: Z.main });
        gsap.to(d, { scale: 1.04, rotation: base(d) * 0.4, duration: 0.25, ease: 'power2.out' });
        farde.classList.add('is-cible');
      },
      onDrag() { farde.classList.toggle('is-survol', this.hitTest(farde, '25%')); },
      onRelease() {
        farde.classList.remove('is-cible', 'is-survol');
        if (!glisse) { aller(d, true); return; }
        const dedans = this.hitTest(farde, '25%');
        const input = d.querySelector<HTMLInputElement>('input')!;
        if (dedans !== input.checked) {
          input.checked = dedans;
          suspendu = true;
          input.dispatchEvent(new Event('change', { bubbles: true }));
          suspendu = false;
        }
        aller(d, true, true);
        visibles().filter((x) => x !== d && coche(x)).forEach((x) => aller(x, true)); // la pile se resserre
        setTimeout(() => { glisse = false; }, 0); // le clic qui suit le lâcher ne doit pas décocher
      },
    })[0]);
    const bloquerClic = (ev: Event) => { if (glisse) { ev.preventDefault(); ev.stopPropagation(); } };
    docs.forEach((d) => d.addEventListener('click', bloquerClic, true));

    // Case cochée au clic ou au clavier : le document vole vers la farde (ou en ressort).
    const surPeinture = () => { if (!suspendu && !enChoix) placer(true); };
    document.addEventListener('farde:peinte', surPeinture);

    // Changement de situation : les feuilles posées s'envolent, les nouvelles tombent.
    let enChoix = false;
    crochets.avantChoix = (appliquer) => {
      const parties = visibles().filter((d) => !coche(d));
      parties.forEach(calmer);
      enChoix = true;
      gsap.to(parties, {
        y: '+=26', opacity: 0, duration: 0.22, ease: 'power2.in', stagger: 0.025,
        onComplete: () => {
          appliquer();
          enChoix = false;
          const arrivees = visibles().filter((d) => !coche(d));
          visibles().forEach((d) => aller(d, false));
          arrivees.forEach(calmer);
          gsap.fromTo(arrivees, { y: -60, rotation: (i, d) => base(d as HTMLElement) - 10, opacity: 0 }, {
            y: 0, rotation: (i, d) => base(d as HTMLElement), opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.06,
            onComplete: () => arrivees.forEach(bercer),
          });
        },
      });
    };

    let premier = true; // le premier appel de l'observateur arrive pendant la chute : l'ignorer
    const ro = new ResizeObserver(() => { if (premier) { premier = false; return; } if (!enChoix) placer(false); });
    ro.observe(table);

    return () => {
      ro.disconnect();
      drags.forEach((x) => x.kill());
      repos.forEach((t) => t.kill());
      docs.forEach((d) => d.removeEventListener('click', bloquerClic, true));
      document.removeEventListener('farde:peinte', surPeinture);
      crochets.avantChoix = null;
      table.classList.remove('is-anime', 'is-pret');
    };
  });

  return () => mm.revert();
}

// Fermeture de la farde avant de partir vers le formulaire : le rabat se rabat, les feuilles s'enfoncent.
export function fermerFarde(): Promise<void> | null {
  const farde = document.querySelector<HTMLElement>('.table [data-farde]');
  if (!farde || !document.documentElement.classList.contains('motion')) return null;
  const rabat = farde.querySelector('.farde__rabat');
  const ranges = [...document.querySelectorAll<HTMLElement>('.table.is-anime [data-doc]:not([hidden])')].filter((d) => d.querySelector('input')!.checked);
  return new Promise((fin) => {
    gsap.timeline({ onComplete: () => fin() })
      .to(ranges, { y: '+=46', duration: 0.35, ease: 'power2.in', stagger: 0.03 }, 0)
      .fromTo(rabat, { scaleY: 0 }, { scaleY: 1, duration: 0.45, ease: 'power3.inOut' }, 0.12)
      .to(farde, { scale: 0.98, duration: 0.2, yoyo: true, repeat: 1, ease: 'power1.inOut' }, 0.5);
  });
}

// Badge de l'accueil : retournement au clic (tactile) ; survol et focus en CSS.
export function initBadges() {
  const surClic = (ev: Event) => {
    const b = (ev.target as HTMLElement).closest?.<HTMLButtonElement>('[data-badge-retourner]');
    if (!b) return;
    const ouvert = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(ouvert));
    b.textContent = ouvert ? 'Voir le badge' : 'Voir les horaires';
    b.closest('[data-badge]')!.classList.toggle('is-retourne', ouvert);
  };
  document.addEventListener('click', surClic);
  return () => document.removeEventListener('click', surClic);
}
