// Module pilote « Le 126 » : UNE variable, la position du visiteur dans la maison (progression du scroll par pièce).
// Elle remplit le trait laiton du couloir de chaque pièce (`--f` sur [data-piece]), nomme la pièce courante sur la
// plaque fixe (#piece) et, au repos, fait passer un reflet le long du couloir du hero (quelqu'un traverse la maison).
// Le pointeur (ou la vitesse de scroll au toucher) déplace la lueur derrière le 126. Une seule horloge : gsap.ticker.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, onScroll, ease, isTouch, prefersReducedMotion } from '../engine';

gsap.registerPlugin(ScrollTrigger);

/** Entrée de repos : t en secondes, x et y de -0,5 à 0,5, retardés. Reste à zéro en mouvement réduit. */
export const idle = { t: 0, x: 0, y: 0 };
let idleOn = false;
export function startIdle() {
  if (idleOn || prefersReducedMotion()) return;
  idleOn = true;
  const touch = isTouch();
  const aim = { x: 0, y: 0 };
  if (touch) onScroll(({ velocity }) => { aim.y = gsap.utils.clamp(-0.5, 0.5, velocity / 40); });
  else addEventListener('pointermove', (e) => { aim.x = e.clientX / innerWidth - 0.5; aim.y = e.clientY / innerHeight - 0.5; }, { passive: true });
  gsap.ticker.add((t) => {
    const r = gsap.ticker.deltaRatio();
    if (touch) aim.y *= Math.pow(0.9, r);
    const k = 1 - Math.pow(0.95, r);
    idle.t = t; idle.x += (aim.x - idle.x) * k; idle.y += (aim.y - idle.y) * k;
  });
}

// Statut d'ouverture, heure de Bruxelles (jamais l'horloge locale du visiteur).
type Jour = { schema: string; ouvert: boolean; midi?: { debut: string; fin: string }; soir?: { debut: string; fin: string } };
const min = (h: string) => { const [a, b] = h.split(':').map(Number); return a * 60 + b; };
const lisible = (h: string) => { const [a, b] = h.split(':'); return `${Number(a)}\u00a0h${b === '00' ? '' : `\u00a0${b}`}`; };
function statut(semaine: Jour[]) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Brussels', weekday: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const i = semaine.findIndex((j) => j.schema === get('weekday'));
  const now = Number(get('hour')) * 60 + Number(get('minute'));
  const services = (j: Jour) => [j.midi, j.soir].filter(Boolean) as { debut: string; fin: string }[];
  const jour = semaine[i];
  if (!jour) return null;
  for (const s of services(jour)) {
    if (now >= min(s.debut) && now < min(s.fin)) return { ouvert: true, texte: `Ouvert maintenant, jusqu’à ${lisible(s.fin)}` };
    if (now < min(s.debut)) return { ouvert: false, texte: `Fermé pour l’instant. On ouvre à ${lisible(s.debut)}` };
  }
  const noms = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
  for (let d = 1; d <= 7; d++) {
    const j = semaine[(i + d) % 7];
    const s = services(j)[0];
    if (j.ouvert && s) return { ouvert: false, texte: `Fermé maintenant. ${d === 1 ? 'Demain' : noms[(i + d) % 7]} dès ${lisible(s.debut)}` };
  }
  return null;
}

export function startMaison() {
  onPage(({ intro }) => {
    const reduit = prefersReducedMotion();
    const pieces = gsap.utils.toArray<HTMLElement>('[data-piece]');
    const plaque = document.getElementById('piece');
    const nom = plaque?.querySelector<HTMLElement>('.piece__nom');
    const triggers: ScrollTrigger[] = [];

    // 1. Le couloir se remplit pièce par pièce ; la plaque nomme la pièce que l'on traverse.
    const nommer = (el: HTMLElement | null) => {
      if (!plaque || !nom) return;
      plaque.classList.toggle('is-on', !!el);
      const label = el?.dataset.piece;
      if (!label || nom.textContent === label) return;
      nom.textContent = label;
      if (!reduit) gsap.fromTo(nom, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: ease.inOut });
    };
    pieces.forEach((el) => {
      triggers.push(ScrollTrigger.create({
        trigger: el, start: 'top 55%', end: 'bottom 55%', invalidateOnRefresh: true,
        onUpdate: reduit ? undefined : (s) => el.style.setProperty('--f', s.progress.toFixed(4)),
        onToggle: (s) => { if (s.isActive) nommer(el); else if (el === pieces[pieces.length - 1] && s.direction > 0) nommer(null); },
      }));
    });
    nommer(pieces[0] ?? null);

    // 2. Intro : le trait du hero se dessine depuis la porte (premier frame : 126 et couloir vide).
    const hero = document.querySelector<HTMLElement>('[data-piece].hero, [data-piece].entete, [data-piece].perdue');
    if (hero && !reduit) intro.fromTo(hero, { '--intro': 0 }, { '--intro': 1, duration: 1.2, ease: ease.inOut }, 0.1);

    // 3. Statut d'ouverture (hero de l'accueil).
    const st = document.querySelector<HTMLElement>('[data-statut]');
    if (st?.dataset.semaine) {
      const r = statut(JSON.parse(st.dataset.semaine));
      if (r) { st.querySelector('.statut__txt')!.textContent = r.texte; st.classList.toggle('is-ouvert', r.ouvert); st.hidden = false; }
    }

    // 4. Repos : un reflet traverse le couloir du hero ; la lueur derrière le 126 suit le pointeur.
    const pas = document.querySelector<HTMLElement>('.pas__reflet');
    const lueur = document.querySelector<HTMLElement>('.hero__lueur');
    if (!pas || reduit) return () => triggers.forEach((t) => t.kill());
    const rail = pas.parentElement!;
    let h = rail.offsetHeight;
    const len = () => pas.offsetHeight;
    const wrap = () => gsap.utils.wrap(-len(), h);
    let w = wrap();
    const lx = lueur ? gsap.quickSetter(lueur, 'x', 'px') : null;
    const ly = lueur ? gsap.quickSetter(lueur, 'y', 'px') : null;
    const tick = () => {
      gsap.set(pas, { y: w(idle.t * 90 + idle.y * 60) }); // 90 px/s, vitesse constante : jamais de point mort
      if (lx && ly) { lx(idle.x * 70); ly(idle.y * 40); }
    };
    const onResize = () => { h = rail.offsetHeight; w = wrap(); };
    addEventListener('resize', onResize);
    triggers.push(ScrollTrigger.create({ trigger: rail.closest('section') ?? rail, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)) }));
    return () => { gsap.ticker.remove(tick); removeEventListener('resize', onResize); triggers.forEach((t) => t.kill()); };
  });
}
