// Toutes les données viennent de data/restaurants/le-ponti-2/donnees.json (aucune invention).
import R from '../../../data/restaurants/le-ponti-2/donnees.json';
import G from '../../../data/restaurants/le-ponti-2/site-actuel/pages/repas-de-groupe/infos.json';

export { R };
export const nom = R.nom;
export const rue = `${R.adresse.rue} ${R.adresse.numero}`;
export const localite = `${R.adresse.cp} ${R.adresse.commune}`;
export const adresse = `${rue}, ${localite}`;
export const telAffiche = R.telephone;
export const telLien = 'tel:+32' + R.telephone.replace(/\s/g, '').replace(/^0/, '');
export const email = R.email;
export const reserver = R.reservation.url;
export const facebook = R.reseaux.facebook;
export const maps = `https://www.google.com/maps/search/?api=1&query=${R.geo.lat},${R.geo.lon}`;

// Heures au format fr-BE : « 11:30-14:30 » → « 11 h 30 – 14 h 30 ».
const h = (t: string) => t.replace(/^(\d{1,2}):(\d{2})$/, (_, a, b) => `${Number(a)}\u00a0h${b === '00' ? '' : '\u00a0' + b}`);
export const plage = (p: string) => p.split('-').map((t) => h(t.trim())).join('\u00a0– ');
export const jours = Object.entries(R.horaires as Record<string, string>).map(([jour, v]) => {
  const ferme = /ferm/i.test(v);
  const services = ferme ? [] : v.split(',').map((s) => plage(s.trim()));
  return { jour, ferme, midi: services[0] ?? null, soir: services[1] ?? null };
});
const ouverts = jours.filter((j) => !j.ferme);
const memes = ouverts.every((j) => j.midi === ouverts[0].midi && j.soir === ouverts[0].soir);
const fermes = jours.filter((j) => j.ferme).map((j) => j.jour);
export const horairesLigne = memes && ouverts.length
  ? `Du ${ouverts[0].jour} au ${ouverts[ouverts.length - 1].jour}, ${ouverts[0].midi} et ${ouverts[0].soir}${fermes.length ? ` · fermé le ${fermes.join(', ')}` : ''}`
  : 'Horaires détaillés sur la page infos';

// Carte : libellé court + précision entre parenthèses.
export type Plat = { nom: string; description: string | null; prix: string | null };
const slug = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const rubriques = R.carte.map((c) => {
  const m = c.categorie.match(/^(.*?)\s*\((.*)\)\s*$/);
  return { id: slug(c.categorie.replace(/\(.*\)/, '')), titre: m ? m[1] : c.categorie, precision: m ? m[2] : null, plats: c.plats as Plat[] };
});
// Trois travées du pont (regroupement de présentation, ordre de la carte conservé).
const T = [
  { n: 'I', titre: 'Antipasti, pâtes et salades', ids: ['entrees-froides', 'entrees-chaudes', 'pates', 'grandes-salades'] },
  { n: 'II', titre: 'Pizzas, escalopes et viandes', ids: ['pizzas', 'supplements-pizzas', 'escalopes-de-veau-panees', 'escalopes-de-veau-non-panees', 'viandes'] },
  { n: 'III', titre: 'Desserts et bar', ids: ['douceurs-maison', 'coupes-glaces', 'cocktails-signatures', 'cocktails-classiques', 'cocktails-sans-alcool', 'digestifs'] },
];
export const travees = T.map((t) => ({ ...t, rubriques: rubriques.filter((r) => t.ids.includes(r.id)) }));
const places = travees.flatMap((t) => t.rubriques.map((r) => r.id));
const oubliees = rubriques.filter((r) => !places.includes(r.id)).map((r) => r.id);
if (oubliees.length) throw new Error('Rubriques hors travée : ' + oubliees.join(', '));

export const plat = (rub: string, n: string) => {
  const p = rubriques.find((r) => r.id === rub)?.plats.find((x) => x.nom === n);
  if (!p) throw new Error(`Plat introuvable : ${rub} / ${n}`);
  return p;
};
export const menu3 = R.menus[0];
// Menu 3 services : découpage de la description réelle en trois piles.
export const piles = menu3.description.split(/\.\s*(?=Plat|Dessert)/).map((s) => {
  const [t, ...r] = s.split(':');
  return { titre: t.trim(), texte: r.join(':').trim().replace(/\.$/, '') };
});
// Repas de groupe : absent de donnees.json, repris de la page « Repas de groupe » du site actuel (relevé dans site-actuel/).
export const groupe = { description: R.menus[1]?.description ?? 'Anniversaires, fêtes de famille, repas d’entreprise et événements privés : menus personnalisés sur demande selon les envies et le budget' };
export const espaces = ['Salle principale', 'Véranda', 'Pergola', 'Terrasse couverte', 'Jardin Magnolia'];
if (!espaces.every((e) => G.texte.toLowerCase().includes(e.toLowerCase()))) throw new Error('Espaces non trouvés dans la page repas de groupe');
export const nbLignes = rubriques.reduce((s, r) => s + r.plats.length, 0);
