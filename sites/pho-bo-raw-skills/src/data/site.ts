// Toutes les données viennent de data/restaurants/pho-bo/donnees.json (aucun fait ajouté ici).
// Seules la casse, l'orthographe évidente et la ponctuation des libellés sont normalisées (R11).
import d from '../../../../data/restaurants/pho-bo/donnees.json';

export const nom = 'Phở Bo';
export const baseline = d.baseline; // « Vietnamese Streetfood & Drinks »
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const geo = d.geo;
export const telephone = d.telephone; // 081 400 628
export const telHref = 'tel:+3281400628';
export const commandeUrl = d.reservation.url; // boutique Order & Eat, à emporter
export const siteActuel = d.site_actuel;

// Prix au format fr-BE : 16,50 €
export const prix = (p: number) => `${p.toFixed(2).replace('.', ',')}\u00a0€`;
// Heures : « 11:00 » → « 11 h », « 15:30 » → « 15 h 30 »
const h = (s: string) => { const [H, M] = s.split(':'); return `${Number(H)}\u00a0h${M === '00' ? '' : `\u00a0${M}`}`; };

const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export const horaires = jours.map((j) => {
  const v = (d.horaires as Record<string, string>)[j];
  if (!v || v === 'fermé') return { jour: j, ferme: true, texte: 'Fermé', fin: null as string | null };
  const [a, b] = v.split('-');
  return { jour: j, ferme: false, texte: `${h(a)} – ${h(b)}`, debut: h(a), fin: h(b) };
});
// Résumé en une ligne (pied de page, R15)
export const horairesLigne = 'Lundi au samedi dès 11\u00a0h, jusqu’à 15\u00a0h\u00a030 le lundi, 16\u00a0h du mardi au jeudi et le samedi, 18\u00a0h le vendredi. Fermé le dimanche.';

// Normalisation des libellés (fautes évidentes de la carte en ligne)
const corr: [RegExp, string][] = [
  [/\s*🍃/g, ''], [/\bmenth\b/g, 'menthe'], [/poussde soja/g, 'pousses de soja'], [/cocasseries|concassées/g, 'concassées'],
  [/\bboeuf\b/g, 'bœuf'], [/\blegumes\b/g, 'légumes'], [/basilics/g, 'basilic'], [/\bvegi\b/g, 'végétarien'],
  [/au légumes/g, 'aux légumes'], [/au crevettes/g, 'aux crevettes'], [/Soup Wan Tan/g, 'Soupe wan tan'],
  [/salé au porc/g, 'salées au porc'], [/ciboulette salé/g, 'ciboulette salées'], [/Pâte de riz sauté/g, 'Pâtes de riz sautées'],
  [/légumes saison/g, 'légumes de saison'], [/concombre fraîche/gi, 'concombre frais'], [/pomme vert/g, 'pomme verte'],
  [/menthe fraîche perils fraîche/g, 'menthe fraîche'], [/arachide concassées/g, 'arachides concassées'], [/ciboulette salées végétarien\b/g, 'ciboulette salées végétariennes'], [/oignons frite\b/g, 'oignons frits'],
  [/Riz et crudité au bœuf Loc-lac/gi, 'Loc-lac de bœuf, riz et crudités'], [/Wok de bœuf au sauté et citronnelle/gi, 'Bobun au bœuf sauté à la citronnelle'],
  [/\s+\./g, '.'], [/\.\s*(?=[a-zà-ü])/g, ', '], [/\s{2,}/g, ' '],
];
const norm = (s: string) => corr.reduce((t, [a, b]) => t.replace(a, b), s).trim();
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// Descriptions : la phrase du phở spécial est reformulée sans le superlatif non vérifiable ;
// les sauces entre tirets deviennent « sauce : … ».
// Énumérations de la carte en ligne : mêmes ingrédients, virgules et accords rétablis.
const bobunBase = 'Vermicelles de riz froids, carotte, concombre, salade, pousses de soja, oignon, coriandre, menthe fraîche, cacahuète et son délicieux nem';
const enumerations: Record<string, string> = {
  R1: 'Avocat, pomme, oignons frits, salade fraîche mix saison, spicy mayonnaise',
  R2: 'Concombre frais, pomme verte, oignons immergés, sauce satay, oignons frits',
  R3: 'Ananas, pomme verte, feuilles de citronnelle fraîche, oignons frits, curry mayonnaise',
  R4: 'Concombre, carotte marinée, menthe fraîche, oignons frits',
  R5: 'Ananas, arachides concassées, menthe fraîche, miso mayonnaise',
  R6: 'Pomme, arachides concassées, menthe fraîche, coriandre fraîche, spicy mayonnaise',
  N1: bobunBase, N2: bobunBase, N3: bobunBase, N4: bobunBase,
};
const desc = (s: string | null, code: string) => {
  if (!s) return null;
  if (s.startsWith('Bœuf charale')) return 'Émincés de bœuf cru, bœuf mijoté, boulettes de bœuf, pâtes de riz, légumes aromatiques';
  let t = s.replace(/^\((veggie)\)\s*/i, '');
  const sauce = t.match(/-\s*([^-]+?)\s*-\s*$/);
  t = t.replace(/-\s*[^-]+?\s*-\s*$/, '').replace(/[.\s]+$/, '');
  t = enumerations[code] ?? cap(norm(t.toLowerCase()).replace(/\.$/, ''));
  return sauce ? `${t}. Sauce\u00a0: ${norm(sauce[1].toLowerCase()).replace(/^sauce\s+|\s+sauce$/g, '')}` : t;
};

export type Plat = { code: string; nom: string; description: string | null; prix: number; veggie: boolean };
export type Rubrique = { id: string; titre: string; plats: Plat[] };
const ids: Record<string, string> = {
  'Soupe phở': 'pho', 'Spécialités maison': 'maison', 'Rice paper rolls': 'rolls', 'Bobun vermicelle': 'bobun',
  'Pâtes de riz': 'pates', 'Spécialités thaï': 'thai', 'Extras': 'extras', 'Boissons': 'boissons',
};
const titres: Record<string, string> = { 'Spécialités thaï': 'Spécialités thaïes', 'Soupe phở': 'Soupe phở' };
export const carte: Rubrique[] = (d.carte as any[]).map((r) => ({
  id: ids[r.categorie] ?? r.categorie,
  titre: titres[r.categorie] ?? r.categorie,
  plats: r.plats.map((p: any) => {
    const m = String(p.nom).match(/^([A-Z]\d+[a-z]?)\.\s*(.*)$/);
    const brut = m ? m[2] : String(p.nom);
    return {
      code: m ? m[1] : '',
      nom: cap(norm(brut.replace(/^L’eau/, 'Eau'))),
      description: desc(p.description, m ? m[1] : ''),
      prix: p.prix,
      veggie: /🍃|veggie|vegi/i.test(`${p.nom} ${p.description ?? ''}`) && !/veggie|vegi/i.test(String(p.nom)),
    } as Plat;
  }),
}));
export const nbPlats = carte.reduce((n, r) => n + r.plats.length, 0);
export const trouve = (code: string) => carte.flatMap((r) => r.plats).find((p) => p.code === code)!;
