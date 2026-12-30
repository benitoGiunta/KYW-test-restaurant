// Toutes les données viennent de data/restaurants/pizzeria-roma/donnees.json (aucun fait ajouté ici).
import d from '../../../../data/restaurants/pizzeria-roma/donnees.json';

const nbsp = '\u00a0';
// Normalisation de la casse et de la ponctuation (R11), sans changer le sens.
const fautes = [
  [/\s+,/g, ','], [/,(?=\S)/g, ', '], [/\bchaire de\b/gi, 'chair de'], [/olives noire\b/gi, 'olives noires'],
  // Orthographe des PDF du client (noms et prix inchangés).
  [/moyonnaise/g, 'mayonnaise'], [/copaux/g, 'copeaux'], [/\bpinons? de pin\b/gi, 'pignons de pin'],
  [/\bPates\b/g, 'Pâtes'], [/\bpates\b/g, 'pâtes'], [/\bmais\b/g, 'maïs'], [/sauce sucré(?!e)/g, 'sauce sucrée'],
  [/boeuf/g, 'bœuf'], [/\boeuf/g, 'œuf'], [/\bOeuf/g, 'Œuf'],
];
export function propre(t) {
  if (!t) return null;
  let s = t.trim();
  for (const [a, b] of fautes) s = s.replace(a, b);
  s = s.replace(/'/g, '’');
  return s.charAt(0).toUpperCase() + s.slice(1);
}
// « 10,00 € (33 cm) / 22,50 € (maxi 50 cm) » → { p33, p50 } ; prix simple → { prix }
export function prixDe(p) {
  if (!p) return {};
  const m33 = p.match(/([\d,]+)\s*€\s*\(33 cm\)/);
  const m50 = p.match(/([\d,]+)\s*€\s*\(maxi 50 cm\)/);
  if (m33 || m50) return { p33: m33 ? `${m33[1]}${nbsp}€` : null, p50: m50 ? `${m50[1]}${nbsp}€` : null };
  return { prix: p.replace(/\s*€/, `${nbsp}€`) };
}

export const nom = d.nom;
export const telephone = d.telephone; // +32 81 73 49 38
export const telHref = 'tel:' + d.telephone.replace(/\s/g, '');
export const telLocal = '081' + nbsp + '73' + nbsp + '49' + nbsp + '38';
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const geo = d.geo;
export const maps = `https://www.google.com/maps/search/?api=1&query=${d.geo.lat},${d.geo.lon}`;
export const reservationUrl = d.reservation.url;
export const reseaux = d.reseaux;
export const valeurs = d.valeurs.map((v) => v.replace(/'/g, '’'));
export const livraison = d.livraison;
export const baseline = d.baseline;

const ancres = { 'Pizzas (33 cm, maxi 50 cm)': 'pizzas', 'Pâtes': 'pates', 'Pains': 'pains', 'Salades': 'salades', 'Viande': 'viande', 'Desserts': 'desserts', 'Boissons': 'boissons' };
const titres = { 'Pizzas (33 cm, maxi 50 cm)': 'Pizzas', 'Viande': 'Viande' };
export const carte = d.carte.map((r) => ({
  id: ancres[r.categorie] || r.categorie.toLowerCase(),
  titre: titres[r.categorie] || r.categorie,
  deuxTailles: r.plats.some((p) => /maxi 50 cm/.test(p.prix || '')),
  plats: r.plats.map((p) => ({ nom: propre(p.nom), description: propre(p.description), nouveaute: !!p.nouveaute, ...prixDe(p.prix) })),
}));
export const nbPlats = carte.reduce((n, r) => n + r.plats.length, 0);
export const plat = (n) => carte.flatMap((r) => r.plats).find((p) => p.nom === n);

// Horaires : « 11:30-14:00, 18:00-22:00 » → services en format fr-BE (11 h 30).
const h = (t) => t.replace(/^0/, '').replace(/:00$/, ' h').replace(/:(\d\d)$/, ' h $1').replace(/ /g, nbsp);
export const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'].map((j) => {
  const v = d.horaires[j];
  if (!v || /ferm/i.test(v)) return { jour: j, midi: null, soir: null, ferme: true };
  const services = v.split(',').map((s) => s.trim().split('-'));
  const midi = services.find(([o]) => parseInt(o) < 16);
  const soir = services.find(([o]) => parseInt(o) >= 16);
  return { jour: j, midi: midi ? `${h(midi[0])}–${h(midi[1])}` : null, soir: soir ? `${h(soir[0])}–${h(soir[1])}` : null, ferme: false, brut: services };
});
// Résumé en une ligne pour le pied (R15).
export const horairesLigne = `Lun.–ven. ${jours[0].midi} et ${jours[0].soir} · sam. ${jours[5].soir} · dim. fermé`;
const nomsJours = { lundi: 'Monday', mardi: 'Tuesday', mercredi: 'Wednesday', jeudi: 'Thursday', vendredi: 'Friday', samedi: 'Saturday' };
export const horairesSchema = jours.filter((j) => !j.ferme).flatMap((j) => j.brut.map(([o, c]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: nomsJours[j.jour], opens: o, closes: c })));
