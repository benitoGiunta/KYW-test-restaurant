// Toutes les données viennent de data/restaurants/pizza-mania-florennes/donnees.json.
// Ici : normalisation seulement (casse, œ, coquilles, format fr-BE), jamais d'ajout de fait.
import d from '../../../data/restaurants/pizza-mania-florennes/donnees.json';

export const nom = d.nom;
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const geo = d.geo;
export const telIntl = d.telephone.replace(/\s/g, '');
export const telAffiche = '071 71 28 92';
export const commander = d.reservation.url;
export const facebook = d.reseaux.facebook;
export const avis = d.avis.takeaway; // { note, nombre }
export const bce = d.numero_bce;
export const tva = d.tva;

// Horaires : une seule plage connue ; les jours divergent entre sources (R14) : on ne les affirme pas.
const plages = [...new Set(Object.values(d.horaires))];
export const plage = plages.length === 1 ? plages[0].replace(/(\d+):(\d+)/g, (_, h, m) => `${Number(h)} h ${m === '00' ? '' : m}`.trim()).replace('-', ' à ') : null;

export const prix = (n) => n.toLocaleString('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '\u00a0€';

const corrections = [
  [/\boeuf\b/g, 'œuf'], [/proscuitto/gi, 'prosciutto'], [/amende/g, 'amande'], [/fraiche/g, 'fraîche'],
  [/viande haché(?!e)/g, 'viande hachée'], [/\bmaredsous/g, 'Maredsous'], [/3 ingrédient au/g, '3 ingrédients au'], [/,(?=\S)/g, ', '],
  [/jambon ananas/g, 'jambon, ananas'], [/œuf curry/g, 'œuf, curry'], [/\s+\./g, '.'],
];
const propre = (s) => (s ? corrections.reduce((t, [a, b]) => t.replace(a, b), s) : s);

// Boissons : noms commerciaux ramenés à une forme lisible (même produit, même contenance).
const boisson = (n) => n
  .replace(/Coca-Cola Zero Sugar Coke Soft drink/i, 'Coca-Cola Zero')
  .replace(/Coca-Cola Cherry Coke Soft Drink/i, 'Coca-Cola Cherry')
  .replace(/Coca-Cola Coke Soft drink/i, 'Coca-Cola')
  .replace(/FANTA EXOTIC Lemonade SLEEKCAN/i, 'Fanta Exotic')
  .replace(/FANTA LEMON Lemonade SLEEKCAN/i, 'Fanta Lemon')
  .replace(/SPRITE Lemonade SLEEKCAN/i, 'Sprite')
  .replace(/ Lemonade/i, '')
  .replace(/Red bull/i, 'Red Bull')
  .replace(/\s*330\s*ML\b/i, ' 33 cl').replace(/\s*1500 ml\b/i, ' 1,5 l').replace(/\s*1\.5 L\b/i, ' 1,5 l')
  .replace(/(\d+)cl\b/i, ' $1 cl').replace(/\s+/g, ' ').trim();

const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// La description commune « Base sauce tomate et mozzarella » est dite une fois par famille (R15).
const BASE = /^Base sauce tomate et mozzarella,\s*/;
export const familles = d.carte.map((c) => {
  const titre = c.categorie.replace('les préstigieuses', 'prestigieuses');
  const estBoisson = c.categorie === 'Boissons';
  const plats = c.plats.map((p) => {
    const desc = estBoisson ? null : propre(p.description);
    return {
      nom: estBoisson ? boisson(p.nom) : p.nom.replace(/^Pizza /, '').replace(/^\w/, (l) => l.toUpperCase()).replace('Maredsous Sp', 'Maredsous spéciale').replace('Proscuitto', 'Prosciutto').replace('Jalapenos', 'Jalapeños'),
      garniture: desc && BASE.test(desc) ? desc.replace(BASE, '').replace(/\.$/, '') : desc?.replace(/\.$/, '') ?? null,
      surBase: desc ? BASE.test(desc) : false,
      baseAutre: desc && /^Base sauce curry/.test(desc) ? 'base sauce curry et mozzarella' : null,
      prix: p.prix,
    };
  }).map((p) => (p.baseAutre ? { ...p, garniture: p.garniture.replace(/^Base sauce curry et mozzarella,\s*/, '') } : p));
  const px = plats.map((p) => p.prix);
  return { titre, id: slug(titre), plats, min: Math.min(...px), max: Math.max(...px), pizzas: c.categorie.startsWith('Pizzas') };
});

export const nbLignes = familles.reduce((t, f) => t + f.plats.length, 0);
export const nbPizzas = familles.filter((f) => f.pizzas).reduce((t, f) => t + f.plats.length, 0);
const tous = familles.flatMap((f) => f.plats);
export const trouver = (n) => tous.find((p) => p.nom === n);

// Plats nommés (R13) : spécialités citées par donnees.json.specialites.
export const signatures = ['La Mania', 'Maredsous spéciale', 'Tartiflette', 'Chicago', 'Miami'].map(trouver);
export const miniMania = d.menus[0];

// Extraits d'avis réels, positifs, tels quels (prénom seul).
export const extraits = d.extraits_avis
  .filter((a) => !/long|attendu|incomplète/i.test(a.texte))
  .map((a) => ({ texte: a.texte.replace(/\s+,/g, ',').replace(/\.{3,}$/, '.').replace(/^pizza délicieuses/, 'Pizzas délicieuses').replace(/notifié/, 'notifiés').replace(/\s*idem/, ' Idem').replace(/\s+Bien/, ' bien').replace(/\. le /, '. Le '), prenom: (a.source.match(/\(([^)]+)\)/) || [])[1] }));
export const specialites = d.specialites;
