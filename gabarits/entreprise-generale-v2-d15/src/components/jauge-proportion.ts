// Rail (révision finale) : chaque repère occupe dans le rail une part proportionnelle à la longueur de sa partie de
// page (du haut de sa cible au haut de la suivante ; la dernière jusqu'au bas de sa section). Lu par le CSS ≥ 1280
// (--part) ; la jauge de l'accueil (coupe dessinée à pas fixes) n'est pas concernée.
export function proportionner(nav: HTMLElement) {
  if (!nav.hasAttribute('data-proportion')) return;
  const liens = [...nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
  const cibles = liens.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));
  if (cibles.some((c) => !c)) return;
  const haut = (el: Element) => el.getBoundingClientRect().top + scrollY;
  const h = cibles.map((c, i) => {
    const fin = i < cibles.length - 1 ? haut(cibles[i + 1]!) : (() => { const s = c!.closest('section') ?? c!; return haut(s) + s.getBoundingClientRect().height; })();
    return Math.max(1, fin - haut(c!));
  });
  const moy = h.reduce((a, b) => a + b, 0) / h.length;
  liens.forEach((a, i) => a.parentElement?.style.setProperty('--part', (h[i] / moy).toFixed(3)));
}
