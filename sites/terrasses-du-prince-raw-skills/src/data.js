// Toutes les données viennent de data/restaurants/terrasses-du-prince/donnees.json.
// Les champs incertains (chef 2026, menus de fêtes sans millésime, e-mails divergents) sont écartés ou dits au passé.
import d from '../../../data/restaurants/terrasses-du-prince/donnees.json';

const nbsp = (s) => (s || '').replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»').replace(/'/g, '\u2019');
const prix = (s) => (s || '').replace(/ €/g, '\u00a0€').replace(/\s*\|\s*/g, ' · ');

export const nom = d.nom;
export const baseline = d.baseline;
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const geo = d.geo;
export const tel = d.telephone;
export const telHref = 'tel:+32' + d.telephone.replace(/\s/g, '').replace(/^0/, '');
export const email = d.email;
export const reservation = d.reservation.url;
export const reseaux = { instagram: d.reseaux.instagram, facebook: d.reseaux.facebook };
export const osm = `https://www.openstreetmap.org/?mlat=${d.geo.lat}&mlon=${d.geo.lon}#map=17/${d.geo.lat}/${d.geo.lon}`;

// Horaires : « 12:00-14:30, 18:30-22:00 » → services { midi, soir } au format fr-BE.
const h = (t) => t.replace(/^0/, '').replace(/:00$/, ' h').replace(/:(\d\d)$/, ' h $1');
const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
export const horaires = jours.map((j) => {
  const plages = d.horaires[j].split(',').map((p) => p.trim().split('-').map(h));
  const midi = plages.find(([a]) => parseInt(a) < 16);
  const soir = plages.find(([a]) => parseInt(a) >= 16);
  return { jour: j, midi: midi ? `${midi[0]} – ${midi[1]}` : null, soir: soir ? `${soir[0]} – ${soir[1]}` : null };
});
export const horairesLigne = 'Cuisine ouverte de 12 h à 14 h 30 et de 18 h 30 à 22 h, sauf le samedi midi';

// Carte : rubriques normalisées (titre court + précision), prix fr-BE.
const rubriques = {
  'Pour débuter : en duo ou en solo': ['Pour débuter', 'en duo ou en solo'],
  'Plats - Brasserie': ['Plats de brasserie', null],
  'Viandes (sauces : poivre noir, roquefort, béarnaise, archiduc, beurre maître d\'hôtel)': ['Viandes', 'sauces : poivre noir, roquefort, béarnaise, archiduc, beurre maître d’hôtel'],
  'Desserts (tous faits maison, selon la carte)': ['Desserts', 'tous faits maison'],
  'Boissons (extraits)': ['À boire', 'une sélection'],
};
const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const carte = d.carte.map((r) => {
  const [titre, precision] = rubriques[r.categorie] || [r.categorie, null];
  return {
    id: slug(titre), titre, precision: precision ? nbsp(precision) : null,
    plats: r.plats.filter((p) => !p.placeholder).map((p) => ({ nom: nbsp(p.nom), description: p.description ? nbsp(p.description) : null, prix: prix(p.prix) })),
  };
});
export const nbLignes = carte.reduce((t, r) => t + r.plats.length, 0);
const trouve = (debut) => carte.flatMap((r) => r.plats).find((p) => p.nom.startsWith(debut));
// Vedette et signatures : les spécialités de donnees.json.specialites, avec leur prix de la carte.
export const vedette = trouve('Tartare de bœuf du Prince');
export const signatures = [trouve('La bouchée à la reine'), trouve('Boulets à la liégeoise'), trouve('Les solettes meunière'), trouve('Burger de bœuf')];

export const lunch = d.menus.filter((m) => /^(Plat du jour|Lunch)/.test(m.nom)).map((m) => ({
  nom: m.nom.replace(/ \(en semaine, le midi\)/, ''), prix: prix(m.prix),
}));
export const avis = { note: d.avis.resto_be.note, nombre: d.avis.resto_be.nombre };
export const extraits = [d.extraits_avis[1], d.extraits_avis[3]].map((e) => ({ texte: nbsp(e.texte), date: e.date }));
export const presse = d.presse.map((p) => ({ ...p, titre: nbsp(p.titre) }));
export const produitsLocaux = ['Saumon fumé de Gembloux', 'Petits gris de Namur', 'Bière Bertinchamps', 'Liqueur de Biercée', 'Fromage de Chimay'];
