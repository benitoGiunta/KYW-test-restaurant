// Toutes les données du site viennent de donnees.json (copie de data/restaurants/ferme-blanche-d-asie/donnees.json).
// Ce module ne fait que normaliser : casse, apostrophes, œ, format fr-BE. Il n'ajoute aucun fait.
import d from './donnees.json';

export const nom = d.nom; // « La Ferme Blanche d'Asie »
export const nomAffiche = d.nom.replace("'", '’');
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} Malonne`;
export const geo = d.geo;
export const telephone = d.telephone; // 081 44 64 89
export const telHref = 'tel:+3281446489';
export const email = d.email;
export const facebook = d.reseaux.facebook;
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${d.geo.lat},${d.geo.lon}`;

// ---------- Typographie ----------
const typo = (s: string) =>
  s
    .replace(/\s+/g, ' ')
    .replace(/\(\s+/g, '(')
    .replace(/\s+\)/g, ')')
    .replace(/\s+,/g, ',')
    .replace(/\b([dlDL]) (?=[aeiouyéèêhAEIOUYÉ])/g, "$1’")
    .replace(/'/g, '’')
    .replace(/\bthai\b/g, 'thaï')
    .replace(/\btipan\b/g, 'ti-pan')
    .replace(/\bSt-Jacques\b/g, 'Saint-Jacques')
    .replace(/\b([Rr]aviolis) au crevettes?\b/g, '$1 aux crevettes')
    .replace(/Boeuf/g, 'Bœuf')
    .replace(/boeuf/g, 'bœuf')
    .replace(/Oeuf/g, 'Œuf')
    .replace(/oeuf/g, 'œuf')
    .trim();

export const prix = (n: number) =>
  new Intl.NumberFormat('fr-BE', { style: 'currency', currency: 'EUR' }).format(n).replace(/\s/g, '\u00A0');

// Corrections d'accord et noms tronqués (le nom complet « nid d'hirondelle » figure dans la description des menus).
const corrections: Record<number, string> = {
  2: 'Potage crème nid d’hirondelle',
  17: 'Tofu sauté au beurre à l’ail',
  39: 'Saint-Jacques sautées à l’ail',
  40: 'Calamars sautés basilic thaï',
  50: 'Assortiment de plateaux',
  107: 'Nouilles sautées au poulet',
  112: 'Légumes sautés',
  113: 'Nouilles sautées (accompagnement)',
  200: 'Menu découverte 5 services',
};
const notes: Record<number, string> = {
  50: 'À partir de 2 personnes, prix par personne.',
  200: 'À partir de 2 personnes, prix par personne.',
};

export interface Plat { n: number; nom: string; detail: string | null; allergenes: string | null; prix: number; prixTexte: string }

const lirePlat = (p: { nom: string; description: string | null; prix: number }): Plat => {
  const m = p.nom.match(/^(\d+)\.\s*(.*)$/);
  const n = m ? Number(m[1]) : 0;
  let nomP = corrections[n] ?? typo(m ? m[2] : p.nom);
  nomP = nomP.charAt(0).toUpperCase() + nomP.slice(1);
  let detail: string | null = null;
  let allergenes: string | null = null;
  if (p.description) {
    const a = p.description.match(/\(\s*contient([^)]*)\)/i);
    if (a) allergenes = typo(a[1]).replace(/^[\s,]+|[\s,]+$/g, '').toLowerCase().replace(/\s*,\s*/g, ', ');
    detail = typo(p.description.replace(/\(\s*contient[^)]*\)/i, '').replace(/^Comprend\s*:\s*/i, '')).replace(/\.$/, '');
  }
  if (notes[n]) detail = detail ? `${detail}. ${notes[n]}` : notes[n];
  // L’assortiment 50 reprend les plats du menu découverte : ne pas répéter la liste.
  if (n === 50) detail = 'Les cinq plats du menu découverte, à partir de 2 personnes.';
  return { n, nom: nomP, detail, allergenes, prix: p.prix, prixTexte: prix(p.prix) };
};

const familles = d.carte.map((c) => ({ titre: typo(c.categorie), plats: c.plats.map(lirePlat).sort((a, b) => a.n - b.n) }));
export const toutesLesLignes = familles.flatMap((f) => f.plats);
export const nombreDePrix = toutesLesLignes.length;

const trouve = (n: number) => toutesLesLignes.find((p) => p.n === n)!;

// Rubriques de la carte : l'ordre et les intitulés de donnees.json ; « Les plats » est regroupé par ingrédient
// principal (lecture seulement, rien n'est ajouté).
const plats = familles.find((f) => f.titre === 'Les plats')!.plats;
const groupe = (re: RegExp) => plats.filter((p) => re.test(p.nom));
const platsGroupes = [
  { titre: 'Fruits de mer et poisson', plats: groupe(/fruits de mer|sole|scampi/i).filter((p) => !/^(riz|nouille|légumes|tofu)/i.test(p.nom)) },
  { titre: 'Poulet', plats: groupe(/^poulet/i) },
  { titre: 'Canard', plats: groupe(/canard/i) },
  { titre: 'Bœuf', plats: groupe(/^bœuf/i) },
  { titre: 'Riz, nouilles, légumes et tofu', plats: groupe(/^(riz|nouille|légumes|tofu)/i) },
];
const dejaClasses = new Set(platsGroupes.flatMap((g) => g.plats.map((p) => p.n)));
const autres = plats.filter((p) => !dejaClasses.has(p.n) && p.n !== 50);
// « Plat royal » et « Assortiment de plateaux » restent en tête de rubrique.
export const rubriques = [
  { id: 'potages', titre: 'Les potages', sous: [{ titre: null, plats: familles[0].plats }] },
  { id: 'entrees', titre: 'Les entrées', sous: [{ titre: null, plats: familles[1].plats }] },
  { id: 'plats', titre: 'Les plats', sous: [{ titre: 'Le plat royal', plats: autres }, ...platsGroupes] },
];

export const menuDecouverte = {
  ligne: trouve(200),
  services: ['Bœuf aux oignons', 'Canard aux fruits frais', 'Poulet sauce coriandre', 'Filet de perche sauce coriandre', 'Scampis à l’ail'],
};
export const plateaux = trouve(50);

// Plats nommés sur l'accueil (R13) et signatures avec photo sur la carte.
export const signatures = {
  canardLaque: trouve(81),
  casserole: trouve(48),
  scampisAil: trouve(57),
  platRoyal: trouve(49),
  dimSum: trouve(22),
};

// Noms de plats pour l'anneau décoratif (aria-hidden).
export const anneauNoms = [...new Set([81, 57, 22, 48, 106, 41, 78, 30].map((n) => trouve(n).nom))];

// ---------- Horaires ----------
const heure = (h: string) => {
  if (h === '00:00') return 'minuit';
  const [hh, mm] = h.split(':');
  return `${Number(hh)}\u00A0h${mm === '00' ? '' : '\u00A0' + mm}`;
};
const plage = (s: string) => s.split(',').map((p) => p.trim().split('-').map(heure).join(' – '));
const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export const horaires = jours.map((j) => ({ jour: j, services: plage((d.horaires as Record<string, string>)[j]) }));
export const horairesLigne = '7 jours sur 7, midi et soir · 12\u00A0h – 14\u00A0h\u00A030 et 18\u00A0h – 23\u00A0h (samedi soir jusqu’à minuit, dimanche midi jusqu’à 15\u00A0h\u00A030)';

// ---------- Salles, pratique, avis ----------
export const salles = {
  vip: 'Salle VIP : 26 personnes au plus, toilette privée, accès à la terrasse',
  grande: 'Grande salle privée : environ 300 personnes',
  reservation: 'Réservation par téléphone ou sur place, acompte demandé',
};
export const pratique = {
  paiements: 'Espèces, Visa, Mastercard, Maestro, Bancontact',
  langues: 'Français, chinois',
  emporter: '−10\u00A0% sur les plats à emporter',
  commande: 'Commande sur tablette, à table',
  atouts: ['Parking privé', 'Salle climatisée', 'Service rapide'],
};
export const avis = d.extraits_avis
  .filter((a) => a.source !== 'WebSearch' && !/Jms/.test(a.texte))
  .map((a) => ({ texte: typo(a.texte).replace(/ !/g, '\u00A0!').replace(/!$/, '\u00A0!'), auteur: a.source }));
