// Remplissage exact (direction immobile : ce n'est pas du mouvement, c'est de la composition).
// Le CSS pose une estimation (chasse moyenne de League Gothic) ; une fois les polices chargées, on mesure la ligne
// la plus longue de chaque élément [data-ajuste] et on règle sa variable de corps pour qu'elle touche la colonne.
// Les éléments ajustés sont sous la ligne de flottaison au chargement : pas de décalage visible (CLS).
//   data-ajuste="--xl"      variable CSS à régler (en px) sur l'élément
//   data-ajuste-ref         enfant dont le font-size vaut cette variable (sinon l'élément lui-même)
//   data-ajuste-max="0.62"  plafond en fraction de la hauteur de fenêtre (facultatif)
const lignes = (el: HTMLElement) => {
  // Une ligne = un enfant en bloc ; des enfants en ligne (le numéro en bureau) forment une seule ligne : l'élément.
  const enfants = [...el.children].filter((c) => !c.classList.contains('sr-only')) as HTMLElement[];
  const blocs = enfants.filter((c) => getComputedStyle(c).display === 'block');
  return blocs.length ? blocs : [el];
};

const largeurTexte = (el: HTMLElement) => {
  const r = document.createRange();
  r.selectNodeContents(el);
  return r.getBoundingClientRect().width;
};

function ajusteUn(el: HTMLElement) {
  const nom = el.dataset.ajuste!;
  const dispo = el.clientWidth - parseFloat(getComputedStyle(el).paddingLeft) - parseFloat(getComputedStyle(el).paddingRight);
  const max = parseFloat(el.dataset.ajusteMax || '0') * innerHeight || Infinity;
  el.style.removeProperty(nom);
  // Deux passes : le corps des mots de liaison a un plancher (max(2.5rem, …)), donc la relation n'est pas tout à fait linéaire.
  for (let i = 0; i < 2; i++) {
    const ref = el.querySelector<HTMLElement>('[data-ajuste-ref]') || el; // l'élément dont le corps vaut la variable
    const actuel = parseFloat(getComputedStyle(ref).fontSize);
    const plus = Math.max(...lignes(el).map(largeurTexte));
    if (!plus || !dispo) return;
    el.style.setProperty(nom, `${Math.min(max, (actuel * dispo * 0.992) / plus).toFixed(2)}px`);
  }
}

let largeur = 0;
export function ajuste() {
  const els = document.querySelectorAll<HTMLElement>('[data-ajuste]');
  if (!els.length) return;
  document.fonts.ready.then(() => { largeur = innerWidth; els.forEach(ajusteUn); });
}

// Une seule écoute pour tout le site (les pages changent par le routeur, la fenêtre reste).
let attente = 0;
export function ecouteRedimension() {
  addEventListener('resize', () => {
    if (innerWidth === largeur) return; // la barre d'adresse mobile change la hauteur seule : on ne recompose pas
    cancelAnimationFrame(attente);
    attente = requestAnimationFrame(ajuste);
  }, { passive: true });
}
