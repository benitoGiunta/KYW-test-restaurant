// Moteur M2/M3, chargé dynamiquement par components/mouvement/M2.astro. Valeurs de data-motion :
//   monte (défaut) · fondu · rideau (clip-path de bas en haut) · parallaxe (dérive verticale liée au défilement)
//   anneau (signature d03 : remplissage des arcs au défilement, épinglé ≥ 768 ; remplissage d'entrée < 768)
//   jalon (ligne de la liste : l'arc courant de son mini-anneau se remplit à l'entrée)
//   boucle (anneau des pages intérieures : ses arcs pleins se remplissent un à un à l'entrée, transition CSS)
// Option data-motion-delai="0.2". Le héros et l'image LCP ne portent jamais data-motion (LCP, G12).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const sortie = 'power3.out';

export async function demarrer(els: NodeListOf<HTMLElement>, o: { lenis: boolean }) {
  if (o.lenis) {
    const { default: Lenis } = await import('lenis');
    const l = new Lenis({ lerp: 0.12 });
    l.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => l.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  els.forEach((el) => {
    const genre = el.dataset.motion || 'monte';
    const delay = parseFloat(el.dataset.motionDelai || '0');
    const fin = () => el.classList.add('est-visible');
    if (genre === 'anneau') { anneau(el); return; }
    if (genre === 'lecture') { lecture(el); return; }
    if (genre === 'jalon' || genre === 'boucle') {
      ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: fin });
      return;
    }
    if (genre === 'parallaxe') {
      el.classList.add('est-visible');
      gsap.fromTo(el, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true } });
      return;
    }
    const de: gsap.TweenVars = genre === 'fondu' ? { autoAlpha: 0 } : genre === 'rideau' ? { clipPath: 'inset(100% 0 0 0)', autoAlpha: 1 } : { y: 40, autoAlpha: 0 };
    const vers: gsap.TweenVars = genre === 'rideau' ? { clipPath: 'inset(0% 0 0 0)' } : { y: 0 };
    gsap.fromTo(el, de, { ...vers, autoAlpha: 1, duration: 0.9, ease: sortie, delay, onStart: fin, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
}

/**
 * Signature « Jusqu'au bouclage ». f (0 à n) = nombre d'arcs remplis ; l'arc i reçoit --r = clamp(f - i, 0, 1).
 * Au centre : le temps et le jalon en cours, puis « Jusqu'au closing » quand f = n.
 * ≥ 768 : scène collante (classe .est-pistee sur la section, piste de 120vh), f suit le défilement (scrub).
 * < 768 : pas d'épinglage ; l'anneau se remplit une fois, arc après arc, à l'arrivée (≈ 4 s), centre visible.
 */
function anneau(el: HTMLElement) {
  const segs = Array.from(el.querySelectorAll<SVGGElement>('.anneau__seg'));
  const libelles = Array.from(el.querySelectorAll<SVGGElement>('.anneau__libelle'));
  const temps = el.querySelector<HTMLElement>('[data-temps]');
  const mot = el.querySelector<HTMLElement>('[data-mot]');
  const section = el.closest<HTMLElement>('[data-hero]');
  const legende = Array.from(el.querySelectorAll<HTMLElement>('[data-legende]'));
  let seq: { t: string; j: string }[] = [];
  try { seq = JSON.parse(el.dataset.jalons || '[]'); } catch { seq = []; }
  const n = segs.length;
  if (!n || !temps || !mot || !section) { el.classList.add('est-visible'); return; }
  const finTemps = el.dataset.finTemps || '';
  const finMot = el.dataset.finMot || '';
  let rang = -2;
  const ecrire = (k: number) => {
    if (k === rang) return;
    rang = k;
    const ferme = k >= n;
    const x = seq[Math.min(k, seq.length - 1)];
    temps.textContent = ferme ? finTemps : x?.t ?? '';
    // Coupure permise après « / » seulement (« organisation/​coordination ») : jamais au milieu d'un mot.
    mot.textContent = ferme ? finMot : (x?.j ?? '').replace(/\//g, '/\u200B');
    mot.classList.toggle('est-jalon', !ferme);
    libelles.forEach((l, i) => l.classList.toggle('est-courant', i === Math.min(k, n - 1)));
    // Légende du premier écran (≥ 1100) : le jalon en cours s'allume, les jalons passés restent pleins.
    legende.forEach((l, i) => { l.classList.toggle('est-courant', !ferme && i === k); l.classList.toggle('est-passe', ferme || i < k); });
    mot.animate([{ opacity: 0, translate: '0 0.35em' }, { opacity: 1, translate: '0 0' }], { duration: 260, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)' });
  };
  const etat = { f: 1 };
  const rendre = () => {
    const f = Math.min(n, Math.max(0, etat.f));
    segs.forEach((g, i) => {
      const r = Math.min(1, Math.max(0, f - i));
      g.style.setProperty('--r', r.toFixed(4));
      g.classList.toggle('est-plein', r >= 0.5);
    });
    // Jalon en cours = l'arc qui se remplit (au départ, f = 1 : le premier arc est plein, son jalon est lu).
    ecrire(f >= n - 0.001 ? n : Math.max(0, Math.ceil(f - 0.001) - 1));
  };
  el.classList.add('est-scrub');
  rendre();
  el.classList.add('est-visible');
  const mm = gsap.matchMedia();
  mm.add('(min-width: 768px)', () => {
    section.classList.add('est-pistee');
    // 0 → n sur 95 % de la piste : à 50 % quatre arcs pleins et le cinquième en cours, fermé avant la fin.
    etat.f = 1;
    const t = gsap.fromTo(etat, { f: 1 }, { f: 1 + (n - 1) / 0.95, ease: 'none', onUpdate: rendre, scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: 0.5, refreshPriority: 1 } });
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { t.scrollTrigger?.kill(); t.kill(); section.classList.remove('est-pistee'); etat.f = 1; rendre(); };
  });
  mm.add('(max-width: 767px)', () => {
    // Téléphone (jury final 3) : pas d'épinglage. L'anneau se remplit à l'arrivée, dans le premier écran (son centre
    // reste visible), arc après arc avec le nom de chaque étape au centre, et finit sur « Jusqu'au closing » (≈ 4 s).
    etat.f = 1; rendre();
    const t = gsap.fromTo(etat, { f: 1 }, { f: n, duration: 0.42 * (n - 1), delay: 0.5, ease: 'none', paused: true, onUpdate: rendre });
    const st = ScrollTrigger.create({ trigger: el, start: 'top 95%', once: true, onEnter: () => t.play() });
    return () => { st.kill(); t.kill(); etat.f = n; rendre(); };
  });
}

/**
 * Anneau piloté par la lecture : `el` porte [data-motion="lecture"] et contient un `.anneau` et des étapes
 * [data-etape="k"]. Quand l'étape k passe le tiers haut de l'écran, les arcs 1 à k sont pleins (arc courant marqué).
 * Sans JS ou en mouvement réduit (moteur non chargé), l'anneau garde son état final.
 */
function lecture(el: HTMLElement) {
  const segs = Array.from(el.querySelectorAll<SVGGElement>('.anneau .anneau__seg'));
  const libs = Array.from(el.querySelectorAll<SVGGElement>('.anneau .anneau__libelle'));
  const etapes = Array.from(el.querySelectorAll<HTMLElement>('[data-etape]'));
  el.classList.add('est-visible');
  if (!segs.length || !etapes.length) return;
  const poser = (k: number) => {
    segs.forEach((g, i) => { g.classList.toggle('est-plein', i < k); g.classList.toggle('anneau__seg--courant', i === k - 1); });
    libs.forEach((l, i) => l.classList.toggle('est-lu', i < k));
    etapes.forEach((e, i) => e.classList.toggle('est-lue', i < k));
  };
  poser(0);
  etapes.forEach((e) => {
    const k = parseInt(e.dataset.etape || '0', 10);
    ScrollTrigger.create({ trigger: e, start: 'top 62%', onEnter: () => poser(k), onLeaveBack: () => poser(k - 1) });
  });
  requestAnimationFrame(() => ScrollTrigger.refresh());
}
