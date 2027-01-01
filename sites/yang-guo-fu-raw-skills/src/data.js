// Toutes les données viennent de data/restaurants/yang-guo-fu/donnees.json (normalisées ici : casse, œ, espaces fr-BE).
import d from '../../../data/restaurants/yang-guo-fu/donnees.json';

const NBSP = '\u00a0';
const propre = (s) =>
  (s || '')
    .replace(/\bBoeuf\b/g, 'Bœuf').replace(/\bboeuf\b/g, 'bœuf').replace(/\boeuf\b/g, 'œuf')
    .replace(/champignons des mer\b/g, 'champignons de mer').replace(/choux pointues/g, 'chou pointu')
    .replace(/^Pate de riz$/, 'Pâte de riz').replace(/shitake/g, 'shiitake')
    .replace(/(\d)\s?(g|ml|cl)\b/g, `$1${NBSP}$2`).replace(/(\d)\s?pcs?\b/g, (m, n) => `${n}${NBSP}${n === '1' ? 'pièce' : 'pièces'}`)
    .replace(/\s?€/g, `${NBSP}€`).replace(/\s*\.$/, '')
    .replace(/^\(([^)]+)\),\s*/, (m, x) => `${x[0].toUpperCase()}${x.slice(1)}, `);
const casse = (s) => s.replace(/^Menu (\p{L})/u, (m, l) => 'Menu ' + l.toUpperCase()).replace(/ De /g, ' de ').replace(/ Et /g, ' et ');
const chinois = (nom) => {
  const m = nom.match(/^(.*?)\s*\(([\u3400-\u9fff]+)\)$/);
  return m ? { fr: propre(m[1]), zh: m[2] } : { fr: propre(nom), zh: null };
};

export const nom = d.nom;
export const adresse = d.adresse;
export const geo = d.geo;
export const tel = d.telephone;
export const telHref = 'tel:+32' + d.telephone.replace(/\s/g, '').replace(/^0/, '');
export const siteActuel = d.site_actuel;
export const commande = d.site_actuel_analyse?.pages?.includes('online_order/') ? `${d.site_actuel.replace(/\/$/, '')}/online_order/` : null;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const osm = `https://www.openstreetmap.org/?mlat=${d.geo.lat}&mlon=${d.geo.lon}#map=18/${d.geo.lat}/${d.geo.lon}`;

// Horaires : une phrase si les jours ouverts sont identiques (R15) ; un jour à null n'est jamais affirmé (R14).
const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const h = (x) => { const [hh, mm] = x.split(':'); return `${Number(hh)}${NBSP}h${mm !== '00' ? NBSP + mm : ''}`; };
const services = (v) => v.split(',').map((s) => s.trim().split('-'));
const connus = jours.filter((j) => d.horaires[j]);
const inconnus = jours.filter((j) => !d.horaires[j]);
const memes = connus.every((j) => d.horaires[j] === d.horaires[connus[0]]);
const consecutifs = connus.every((j, i) => i === 0 || jours.indexOf(j) === jours.indexOf(connus[i - 1]) + 1);
export const horaires = {
  memes: memes && consecutifs,
  services: memes ? services(d.horaires[connus[0]]).map(([a, b]) => ({ de: a, a: b, texte: `${h(a)} à ${h(b)}` })) : [],
  premier: connus[0], dernier: connus[connus.length - 1], inconnus,
  table: jours.map((j) => ({ jour: j, valeur: d.horaires[j] ? services(d.horaires[j]).map(([a, b]) => `${h(a)} à ${h(b)}`).join(' et ') : null })),
};
horaires.phrase = horaires.memes
  ? `Du ${horaires.premier} au ${horaires.dernier}, de ${horaires.services.map((s) => s.texte).join(' et de ')}.`
  : null;
horaires.court = horaires.memes ? `${horaires.premier[0].toUpperCase()}${horaires.premier.slice(1, 3)}. à ${horaires.dernier.slice(0, 3)}. · ${horaires.services.map((s) => s.texte.replace(' à ', '-').replace(/\u00a0/g, '')).join(' · ')}` : null;

// Carte
const cat = (motif) => d.carte.find((c) => motif.test(c.categorie));
const poids = cat(/Composez/).plats[0];
const pm = poids.nom.match(/([\d,]+)\s*€\s*\/\s*100\s*g,\s*minimum\s*(\d+)\s*g/);
const prix100 = pm ? Number(pm[1].replace(',', '.')) : null;
const mini = pm ? Number(pm[2]) : null;
const euro = (n) => n.toLocaleString('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + NBSP + '€';
export const bol = {
  prix100: euro(prix100), minimum: `${mini}${NBSP}g`, prixMinimum: euro(Math.round(prix100 * mini) / 100), prix100Num: prix100, miniNum: mini,
  gestes: poids.description.split(/,\s*/).map((g) => g.replace(/\s*\(bouillon\)/, '')).map((g) => g[0].toUpperCase() + g.slice(1)),
};
const photosBouillons = ['05-bouillon-creme-crevettes.jpg', '06-bouillon-tomate.jpg', '07-nouilles-sauce-arachide.jpg', '08-bouillon-tom-yum.jpg'];
export const bouillons = cat(/Bouillons/).plats.map((p, i) => ({ ...chinois(p.nom), description: propre(p.description), vegan: /vegan/i.test(p.description), photo: photosBouillons[i] }));
export const epices = (() => { const m = cat(/Bouillons/).plats[0].description.match(/^(\S+),\s*(\S+)\s+ou\s+(\S+)\s+(épicé)/i); return m ? [m[1], m[2], m[3]].map((x) => `${x[0].toUpperCase()}${x.slice(1).toLowerCase()} ${m[4].toLowerCase()}`) : []; })();
export const sauces = cat(/Sauces/).plats.map((p) => ({ ...chinois(p.nom), description: propre(p.description) }));
const malatang = cat(/Malatang \(avec bouillon\)/);
const mix = cat(/Mala Mix/);
const version = (c) => c.categorie.replace(/^Commande en ligne : /, '').replace(/\s*\((.+)\)$/, '');
const precision = (c) => (c.categorie.match(/\((.+)\)$/) || [])[1];
export const versions = [malatang, mix].map((c) => ({ nom: version(c), precision: precision(c) }));
export const menus = malatang.plats.map((p) => {
  const autre = mix.plats.find((q) => q.nom === p.nom);
  return { nom: casse(propre(p.nom)), description: propre(p.description), prix: propre(p.prix), prixMix: autre ? propre(autre.prix) : null };
});
const simple = (c) => c.plats.map((p) => ({ nom: propre(p.nom), detail: propre(p.description), prix: propre(p.prix) }));
export const supplements = simple(cat(/suppléments/));
export const boissons = simple(cat(/boissons/));
export const specialites = d.specialites;
export const typeCuisine = d.type_cuisine;
