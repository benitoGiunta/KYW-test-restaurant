// O'Poké raw-skills · amélioration progressive (phase 2). Sans JS, tout le contenu reste visible et lisible.
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. Repli de la révélation au défilement (navigateurs sans animation-timeline) : l'anneau se trace en entrant.
if (!calme && !CSS.supports('animation-timeline: view()') && 'IntersectionObserver' in window) {
  const anneaux = [...document.querySelectorAll('main .anneau')].filter((a) => !a.closest('.scene-bol'));
  const vus = new IntersectionObserver((entrees) => {
    for (const e of entrees) if (e.isIntersecting) { e.target.classList.add('vu'); vus.unobserve(e.target); }
  }, { threshold: 0.3 });
  document.documentElement.classList.add('tour-js');
  anneaux.forEach((a) => vus.observe(a));
}

// 2. Interaction signature (page sauces) : choisir une sauce la fait tomber dans le bol.
const roue = document.querySelector('.roue');
if (roue) {
  const bol = roue.querySelector(':scope > .anneau');
  const echo = document.createElement('p');
  echo.className = 'roue-echo';
  echo.setAttribute('aria-live', 'polite');
  bol.append(echo);
  const goutte = document.createElement('span');
  goutte.className = 'goutte';
  goutte.setAttribute('aria-hidden', 'true');
  roue.append(goutte);
  const boutons = [];
  const choisir = (li, bouton) => {
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b === bouton)));
    const nom = li.querySelector('.sauce-nom')?.textContent || '';
    const note = li.querySelector('.sauce-note')?.textContent || '';
    echo.replaceChildren();
    const b = document.createElement('b');
    b.textContent = nom;
    echo.append(b);
    if (note) { const s = document.createElement('span'); s.textContent = note; echo.append(s); }
    echo.classList.add('plein');
    goutte.style.setProperty('--a', li.style.getPropertyValue('--a'));
    goutte.classList.add('plein');
  };
  const survol = matchMedia('(hover: hover)').matches;
  roue.querySelectorAll('li').forEach((li) => {
    const bouton = document.createElement('button');
    bouton.type = 'button';
    bouton.className = 'sauce';
    bouton.setAttribute('aria-pressed', 'false');
    bouton.append(...li.childNodes);
    li.append(bouton);
    boutons.push(bouton);
    bouton.addEventListener('click', () => choisir(li, bouton));
    bouton.addEventListener('focus', () => choisir(li, bouton));
    if (survol) bouton.addEventListener('mouseenter', () => choisir(li, bouton));
  });
}

// 3. Carte : l'index collant suit la lecture (famille en cours marquée et ramenée dans la bande).
const index = document.querySelector('.index-carte');
if (index && 'IntersectionObserver' in window) {
  const liens = [...index.querySelectorAll('a[href^="#"]')];
  const bande = index.querySelector('ul');
  const cibles = liens.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean);
  const marquer = (id) => liens.forEach((a) => {
    const actif = a.hash === `#${id}`;
    if (actif) { a.setAttribute('aria-current', 'true'); bande.scrollTo({ left: a.offsetLeft - 24 }); } else a.removeAttribute('aria-current');
  });
  const lecture = new IntersectionObserver((entrees) => {
    const vue = entrees.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
    if (vue) marquer(vue.target.id);
  }, { rootMargin: '-25% 0px -65% 0px' });
  cibles.forEach((c) => lecture.observe(c));
  // Au-dessus de la première famille, aucune n'est en cours.
  addEventListener('scroll', () => {
    if (cibles[0].getBoundingClientRect().top > innerHeight * .35 && index.querySelector('[aria-current]')) { marquer(''); bande.scrollTo({ left: 0 }); }
  }, { passive: true });
}

// 4. Le CTA collant (mobile) et le CTA d'en-tête (bureau) s'effacent tant qu'un autre bouton Commander est à l'écran (une action principale par écran).
const collants = document.querySelectorAll('.cta-mobile, .entete-cta');
if (collants.length && 'IntersectionObserver' in window) {
  const visibles = new Set();
  const garde = new IntersectionObserver((entrees) => {
    for (const e of entrees) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    collants.forEach((c) => c.classList.toggle('cache', visibles.size > 0));
  });
  document.querySelectorAll('main .bouton, .pied .bouton').forEach((b) => garde.observe(b));
}
