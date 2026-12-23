// Données réelles : data/restaurants/oh-happy-food (dossier.md, donnees.json, site-actuel/). Rien d'inventé.
export const resto = {
  nom: 'Oh Happy Food',
  baseline: 'Cuisine douce, saine et gourmande',
  tel: '+32 498 57 73 21',
  telHref: 'tel:+32498577321',
  email: 'gwen.evrard@gmail.com',
  rue: 'Chemin de la Sablonnière 8',
  ville: '5100 Wépion (Namur)',
  facebookEpicurieux: 'https://www.facebook.com/lesepicurieux.be/',
};

export const pages = [
  { href: 'about-us/', label: 'À propos' },
  { href: 'our-services/', label: 'Services' },
  { href: 'agenda/', label: 'Agenda' },
  { href: 'contactus/', label: 'Contact' },
];

export const services = [
  { n: '1', titre: 'Ateliers culinaires', texte: 'Un thème, un menu en trois services ou un moment parent-enfant : on cuisine ensemble, puis on déguste.', href: 'ateliers/', lien: 'Voir les ateliers' },
  { n: '2', titre: 'Teambuilding', texte: 'Une équipe aux fourneaux, chez vous ou à Wépion, pour un moment savoureux et hors du temps.', href: 'teambuilding/', lien: 'Voir le teambuilding' },
  { n: '3', titre: 'Enfants de 6 à 12 ans', texte: 'Ateliers extrascolaires les mardis après l’école et stages pendant les congés.', href: 'ateliers-extrascolaires/', lien: 'Voir les ateliers enfants' },
  { n: '4', titre: 'Service traiteur', texte: 'Des formules pour vos repas en famille ou vos lunchs d’entreprise.', href: 'contactus/', lien: 'Demander une formule' },
];

export const philo = [
  'Parce que manger, c’est la santé !',
  'Parce que manger est une fête !',
  'Parce que manger est un moment de partage et de découvertes !',
  'Parce que bien manger, c’est se respecter et respecter les autres et notre planète !',
];

export const agenda = [
  { quand: 'Les mardis après l’école', titre: 'Ateliers de cuisine pour enfants', detail: 'Enfants de 6 à 12 ans, ateliers extrascolaires pour l’asbl Les Epicurieux.', href: 'ateliers-extrascolaires/' },
  { quand: 'Pendant les congés', titre: 'Stages de cuisine pour enfants', detail: 'Le stage « Cuisine de fêtes et de partage » a eu lieu les 21 et 22 décembre 2026, avec Les Epicurieux.', href: 'stages-pour-enfants/' },
  { quand: 'Sur demande', titre: 'Ateliers culinaires', detail: 'Entre adultes ou en parent-enfant(s), en groupe privé dès 8 personnes.', href: 'ateliers/' },
  { quand: 'Sur demande', titre: 'Teambuilding culinaire', detail: 'Chez vous, à Wépion ou à La Plante.', href: 'teambuilding/' },
];

export const formules = [
  { titre: 'Teambuilding culinaire', prix: 'dès 75 €', unite: 'HTVA par personne', note: 'Plusieurs thèmes, cuisine du monde ou cuisine santé, sur votre lieu ou à Wépion ou La Plante.' },
  { titre: 'Atelier parent-enfant', prix: '65 €', unite: 'un parent et un enfant', note: 'Un deuxième enfant peut accompagner chaque parent pour 25 € de plus. Animation, recettes et boissons comprises.' },
  { titre: 'Atelier à thème ou menu en trois services', prix: 'selon la recette', unite: 'prix variable', note: 'Groupe privé dès 8 personnes. Tablier et matériel fournis.' },
];

// photos : fichiers du client (public/photos), sujet = photos/index.json
export const ph = {
  assiette: { f: '30-assiette-legumes-varies', w: 1280, h: 1920, alt: 'Assiette ronde de légumes, fruits, noix et graines, vue de dessus' },
  bandeau: { f: '01-bandeau-tartines-banane', w: 1400, h: 566, alt: 'Tartines à la banane sur une assiette fleurie' },
  ustensiles: { f: '02-ustensiles-atelier', w: 1400, h: 1400, alt: 'Fouets, verres et couverts sur une table d’atelier' },
  tajine: { f: '03-tajine-vegetarien', w: 1400, h: 1400, alt: 'Tajine végétarien aux boulettes' },
  samoussas: { f: '04-samoussas', w: 1400, h: 1400, alt: 'Samoussas dorés sur une assiette' },
  soupe: { f: '05-soupe-coco', w: 1400, h: 1400, alt: 'Verrines de soupe au lait de coco' },
  rouleaux: { f: '06-rouleaux-printemps', w: 1400, h: 1400, alt: 'Rouleaux de printemps' },
  atelierEnfants: { f: '09-atelier-enfants-cake-pops', w: 1400, h: 1400, alt: 'Des enfants préparent des cake pops, on ne voit que leurs mains' },
  galette: { f: '10-galette-coeur', w: 1400, h: 1400, alt: 'Galette en forme de cœur' },
  muffins: { f: '11-mini-muffins', w: 1400, h: 1400, alt: 'Mini-muffins aux pépites sur une grille' },
  cakepops: { f: '13-cake-pops-chocolat', w: 1400, h: 1400, alt: 'Cake pops au chocolat' },
  salade: { f: '14-salade-composee', w: 1400, h: 933, alt: 'Salade composée sur une table dressée' },
  muesli: { f: '15-bol-muesli-kiwi', w: 1400, h: 933, alt: 'Bol de muesli avec kiwi et pomme' },
  penne: { f: '16-salade-penne', w: 1400, h: 933, alt: 'Salade de pennes aux épinards et artichauts' },
  pancakes: { f: '22-pancakes-bocal', w: 1400, h: 1400, alt: 'Pancakes dans un bocal sur une nappe vichy' },
  etoile: { f: '24-tartines-etoile', w: 1400, h: 1400, alt: 'Tartines en forme d’étoile, à la banane' },
  animaux: { f: '25-toasts-animaux', w: 1400, h: 1400, alt: 'Toasts découpés en animaux sur une assiette fleurie' },
  biscuits: { f: '28-biscuits-coeur', w: 1400, h: 1400, alt: 'Biscuits complets en forme de cœur' },
};

// Bord déchiré (Hum) : polygone de bruit de valeur à graine, bord bas ou les quatre bords.
function rng(seed: number) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
export function torn(seed: number, mode: 'bottom' | 'top' | 'all' = 'bottom', amp = 1.4): string {
  const r = rng(seed); const n = 36; const pts: string[] = [];
  const j = () => (r() * amp).toFixed(2);
  if (mode === 'top' || mode === 'all') { for (let i = 0; i <= n; i++) pts.push(`${((i / n) * 100).toFixed(2)}% ${j()}%`); }
  else pts.push('0% 0%', '100% 0%');
  if (mode === 'all') { for (let i = 1; i < 8; i++) pts.push(`${(100 - r() * amp * 0.6).toFixed(2)}% ${((i / 8) * 100).toFixed(2)}%`); }
  if (mode === 'bottom' || mode === 'all') { for (let i = n; i >= 0; i--) pts.push(`${((i / n) * 100).toFixed(2)}% ${(100 - r() * amp).toFixed(2)}%`); }
  else pts.push('100% 100%', '0% 100%');
  if (mode === 'all') { for (let i = 7; i > 0; i--) pts.push(`${(r() * amp * 0.6).toFixed(2)}% ${((i / 8) * 100).toFixed(2)}%`); }
  return `polygon(${pts.join(',')})`;
}
