// Mouvement signé (R10) : « l'enseigne se balance ».
// Tout le contenu est peint sans ce script ; il ne fait qu'ajouter la révélation au défilement,
// le balancement au passage du pointeur et le CTA d'en-tête qui se remplit quand celui du héros sort de l'écran.

const enCours = (el: Element) => el.getAnimations().some((a) => a.playState === 'running');

function revelation(cibles: HTMLElement[]) {
  const parParent = new Map<Element, number>();
  const aObserver: HTMLElement[] = [];
  for (const el of cibles) {
    // Ce qui est déjà dans le premier écran ne bouge pas : pas de saut après le premier rendu.
    if (el.getBoundingClientRect().top < innerHeight) continue;
    const parent = el.parentElement ?? document.body;
    const i = parParent.get(parent) ?? 0;
    parParent.set(parent, i + 1);
    // Retards décroissants (choreograph : jamais d'écart uniforme) : 0, 130, 184, 225 ms…
    el.style.setProperty('--retard', `${Math.round(130 * Math.sqrt(i))}ms`);
    el.classList.add('accrocher');
    aObserver.push(el);
  }
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('accroche');
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -10% 0px' });
  aObserver.forEach((el) => io.observe(el));
}

function balancement(pendus: HTMLElement[]) {
  for (const el of pendus) {
    el.addEventListener('animationend', (e) => {
      if (e.target !== el || e.animationName !== 'balance') return;
      el.classList.remove('balance');
      el.classList.add('pose');
    });
    el.addEventListener('pointerenter', (e) => {
      if (enCours(el)) return;
      const r = el.getBoundingClientRect();
      // Poussée depuis la gauche : le bas part à droite (rotation négative autour de l'accroche).
      el.style.setProperty('--sens', e.clientX < r.left + r.width / 2 ? '-1' : '1');
      el.classList.remove('pose');
      void el.offsetWidth;
      el.classList.add('balance');
    });
  }
}

function ctaEntete() {
  const cta = document.querySelector('.entete__cta');
  const heros = document.querySelector('.scene .bouton--plein');
  if (!cta || !heros) return;
  new IntersectionObserver(([e]) => cta.classList.toggle('est-plein', !e.isIntersecting)).observe(heros);
}

export function initMouvement() {
  ctaEntete();
  if (!document.documentElement.classList.contains('motion')) return;
  const pendus = [...document.querySelectorAll<HTMLElement>('.pendu')];
  revelation(pendus.filter((el) => !el.closest('.scene') && !el.classList.contains('perdu__plaque')));
  balancement(pendus);
}
