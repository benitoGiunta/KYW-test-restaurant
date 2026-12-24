// Signature d10 : la photo de la grange se découvre de bas en haut, rang de panneaux par rang, sur son dessin à la craie.
// Pilote --haut (bord haut du masque, en % de la photo), --legende (opacité de la légende) et --couture (filet lichen
// qui suit le bord du masque). Deux régimes, choisis par gsap.matchMedia :
//   - bureau (≥ 1024 px) sur l'accueil : la scène .ouverture est collante dans .ouverture-piste (course 140 vh, posée
//     par la classe .est-piste seulement si la scène tient dans l'écran) et le défilement fait avancer les rangs ;
//   - sinon (mobile, fiche, écran trop bas) : une seule fois au passage, 1,2 s.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const doux = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/** Bord haut du masque pour une progression p (0 → 1) : attente, puis un palier par rang (65 % en mouvement, 35 % tenu). */
export function hautDe(p: number, paliers: number[], attente: number): number {
  const pts = [100, ...paliers];
  const n = pts.length - 1;
  if (p <= attente) return 100;
  if (p >= 1) return pts[n];
  const seg = ((p - attente) / (1 - attente)) * n;
  const i = Math.min(n - 1, Math.floor(seg));
  const f = seg - i;
  const t = f >= 0.65 ? 1 : doux(f / 0.65);
  return pts[i] + (pts[i + 1] - pts[i]) * t;
}

export function piloter(trait: HTMLElement) {
  const paliers = (trait.dataset.paliers || '72.28,54.88,37.58,0').split(',').map(Number);
  const premier = paliers[0];
  trait.classList.add('trait--pilote', 'est-visible');
  const poser = (p: number, attente: number) => {
    const h = hautDe(p, paliers, attente);
    trait.style.setProperty('--haut', h.toFixed(3));
    trait.style.setProperty('--legende', String(gsap.utils.clamp(0, 1, (100 - h) / (100 - premier))));
    trait.style.setProperty('--couture', String(gsap.utils.clamp(0, 1, Math.min((100 - h) / 4, h / 4))));
  };
  const piste = trait.closest<HTMLElement>('.ouverture-piste');
  const scene = piste?.querySelector<HTMLElement>('.ouverture') ?? null;
  const enteteH = () => document.querySelector<HTMLElement>('.entete')?.offsetHeight ?? 0;

  const unePasse = () => {
    poser(0, 0);
    const etat = { p: 0 };
    const st = ScrollTrigger.create({
      trigger: trait, start: 'center 60%', once: true,
      onEnter: () => gsap.to(etat, { p: 1, duration: 1.2, ease: 'none', onUpdate: () => poser(etat.p, 0) }),
    });
    return () => { st.kill(); gsap.killTweensOf(etat); };
  };

  const mm = gsap.matchMedia();
  mm.add({ bureau: '(min-width: 1024px)', etroit: '(max-width: 1023.98px)' }, (ctx) => {
    const { bureau } = ctx.conditions as { bureau: boolean };
    const tient = !!(piste && scene) && scene.offsetHeight <= innerHeight - enteteH() + 1;
    if (!bureau || !tient) return unePasse();
    piste!.classList.add('est-piste');
    poser(0, 0.1);
    const st = ScrollTrigger.create({
      trigger: piste, start: () => `top ${enteteH()}px`, end: () => `+=${innerHeight * 1.4}`,
      scrub: 0.5, refreshPriority: 1, invalidateOnRefresh: true,
      onUpdate: (s) => poser(s.progress, 0.1),
    });
    requestAnimationFrame(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
    return () => { st.kill(); piste!.classList.remove('est-piste'); };
  });
}
