// Règle horaire vivante : un curseur (la veilleuse) glisse le long des repères. `aller(h)` accepte une heure
// décimale (14.5 = 14h30) ; la position est interpolée entre les repères visibles (les traits sont masqués en mobile).
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export type RegleVive = { aller: (h: number) => void; mesurer: () => void; detruire: () => void };

export function regleVive(nav: HTMLElement): RegleVive | null {
  const ol = nav.querySelector<HTMLElement>('ol');
  const curseur = nav.querySelector<HTMLElement>('[data-curseur]');
  const horloge = nav.querySelector<HTMLElement>('[data-horloge]');
  if (!ol || !curseur) return null;
  let pts: [number, number][] = [];
  let h = 7;
  let lu = '';

  const aller = (v: number) => {
    h = v;
    let x = pts[0]?.[1] ?? 0;
    for (let k = 0; k < pts.length - 1; k++) {
      const [h0, x0] = pts[k], [h1, x1] = pts[k + 1];
      if (v >= h1) x = x1;
      else if (v >= h0) { x = x0 + ((x1 - x0) * (v - h0)) / (h1 - h0); break; }
    }
    curseur.style.setProperty('--x', `${x.toFixed(1)}px`);
    if (horloge) {
      const m = Math.floor(((v % 1) * 60) / 5) * 5;
      const txt = `${Math.floor(v)}h${String(m).padStart(2, '0')}`;
      if (txt !== lu) horloge.textContent = lu = txt;
    }
  };
  const mesurer = () => {
    const o = ol.getBoundingClientRect().left;
    pts = [...ol.children]
      .filter((li) => li !== curseur)
      .map((li, i) => { const r = li.getBoundingClientRect(); return [i + 7, r.width ? r.left + r.width / 2 - o : NaN] as [number, number]; })
      .filter((p) => !Number.isNaN(p[1]));
    aller(h);
  };

  nav.classList.add('regle--vive');
  mesurer();
  ScrollTrigger.addEventListener('refresh', mesurer);
  document.fonts?.ready.then(mesurer);
  return {
    aller, mesurer,
    detruire: () => { ScrollTrigger.removeEventListener('refresh', mesurer); nav.classList.remove('regle--vive'); },
  };
}
