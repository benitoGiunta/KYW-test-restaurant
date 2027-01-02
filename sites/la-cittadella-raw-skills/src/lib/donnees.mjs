// Toutes les données viennent de data/restaurants/la-cittadella/donnees.json (aucune invention).
import d from '../../../../data/restaurants/la-cittadella/donnees.json';

export const nom = d.nom;
export const telephone = d.telephone;
export const telHref = 'tel:' + d.telephone.replace(/\s+/g, '');
export const telLocal = '081 51 27 04'; // même numéro, écriture nationale belge
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const geo = d.geo;
export const reseaux = d.reseaux;
export const siteActuel = d.site_actuel;
export const reservationUrl = d.reservation.url;
export const commandeUrl = d.site_actuel.replace(/\/$/, '') + '/menu';
export const histoire = d.histoire;
// Orthographe et ponctuation corrigées à l'affichage, sans changer le sens (revue F1-4).
const corrections = [['Pizzaïolo passionné. J\'ai', 'pizzaïolo passionné, j\'ai'], ['savoir faire', 'savoir-faire'], ['d\'origines italienne', 'd\'origine italienne']];
const brute = (d.histoire.match(/«\s*([^»]+?)\s*»/) || [])[1] || null;
export const citation = brute && corrections.reduce((t, [a, b]) => t.replace(a, b), brute);
export const specialites = d.specialites;
export const livraison = d.livraison;
export const codePromo = (d.livraison.promo.match(/[A-Z]+-\d+/) || [])[0] || null;

// Prix : « 12.00 (à partir de) » -> { texte: '12,00 €', des: true }
export const euro = (n) => n.toLocaleString('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '\u00a0€';
export function prix(brut) {
  if (brut == null) return null;
  const m = String(brut).match(/(\d+(?:[.,]\d+)?)/);
  if (!m) return null;
  return { texte: euro(parseFloat(m[1].replace(',', '.'))), des: /partir/.test(brut) };
}
const fr = (s) => s.replace(/\bfraiche\b/gi, (w) => (w[0] === 'F' ? 'Fraîche' : 'fraîche')).replace(/\bMozza\b/, 'mozzarella').replace(/aux choix/i, 'au choix');
function ingredients(desc) {
  if (!desc) return null;
  return fr(desc).split(/\s*,\s*/).map((x, i) => (i === 0 ? x.charAt(0).toUpperCase() + x.slice(1).toLowerCase() : x.toLowerCase())).join(', ');
}
const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const groupe = (c) => (/^(Crée|Pizza)/.test(c) ? 'pizzas' : /^(Originals|Pâtes|Salades)/.test(c) ? 'plats' : 'cote');
const libelle = { 'Pizza Végétarienne': 'Pizzas végétariennes', 'Crée ta Pizza': 'Crée ta pizza', Originals: 'Les originaux', Dessert: 'Desserts' };
export const carte = d.carte.map((c) => ({
  id: slug(c.categorie),
  titre: libelle[c.categorie] || c.categorie.replace(/^Pizza (\w)/, (_, l) => 'Pizzas ' + l.toLowerCase()),
  groupe: groupe(c.categorie),
  plats: c.plats.map((p) => ({ nom: p.nom, description: ingredients(p.description), prix: prix(p.prix) })),
}));
export const nbLignes = carte.reduce((n, c) => n + c.plats.length, 0);
export const trouver = (n) => carte.flatMap((c) => c.plats).find((p) => p.nom.toLowerCase() === n.toLowerCase());

// Horaires
const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const h = (t) => { const [hh, mm] = t.split(':'); return `${parseInt(hh, 10)}\u00a0h${mm === '00' ? '' : '\u00a0' + mm}`; };
export const horaires = jours.map((j) => {
  const v = d.horaires[j];
  const plages = !v || /ferm/i.test(v) ? [] : v.split(/\s*,\s*/).map((p) => p.split('-'));
  const midi = plages.find(([a]) => parseInt(a, 10) < 15) || null;
  const soir = plages.find(([a]) => parseInt(a, 10) >= 15) || null;
  return { jour: j, ferme: plages.length === 0, midi: midi && `${h(midi[0])} à ${h(midi[1])}`, soir: soir && `${h(soir[0])} à ${h(soir[1])}`, plages };
});
export const horairesLigne = 'Midi et soir, mercredi fermé, samedi soir seulement';
const dayMap = { lundi: 'Monday', mardi: 'Tuesday', mercredi: 'Wednesday', jeudi: 'Thursday', vendredi: 'Friday', samedi: 'Saturday', dimanche: 'Sunday' };
export const horairesSchema = horaires.flatMap((j) => j.plages.map(([o, c]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: dayMap[j.jour], opens: o, closes: c })));
