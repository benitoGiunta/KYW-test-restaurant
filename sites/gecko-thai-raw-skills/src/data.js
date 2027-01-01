// Toutes les données viennent de data/restaurants/gecko-thai/donnees.json (normalisées ici : fr-BE, œ, casse).
export { euro };
import d from '../../../data/restaurants/gecko-thai/donnees.json';

const oe = (s = '') => s.replace(/\b([Bb])oeuf/g, '$1œuf').replace(/\b([Oo])euf/g, (m, o) => (o === 'O' ? 'Œuf' : 'œuf'));
const euro = (s) => s.replace(/(\d+)[.,](\d{2})\s*€/g, '$1,$2\u00a0€');
const propre = (s = '') => oe(euro(s).replace(/\s*\(prix selon garniture[^)]*\)/i, '').replace(/\s*\.\.\..*$/, '').replace(/\s+/g, ' ').replace(/ :/g, '\u00a0:').trim())
  .replace(/([^.])$/, '$1.');

/** « veggie 10.00€, poulet 11.50€ » → [{ libelle, prix }] ; « 13.50€ » → [{ libelle: '', prix }] */
export function prix(p = '') {
  // Namur : « cornet / boîte ou assiette : végétarien 8.50€/14.50€, … »
  if (/^cornet\s*\//i.test(p)) return [...p.matchAll(/([\p{L}]+)\s+(\d+[.,]\d{2})\s*€\s*\/\s*(\d+[.,]\d{2})\s*€/gu)].map((m) => {
    const cornet = m[2].replace('.', ',') + '\u00a0€', boite = m[3].replace('.', ',') + '\u00a0€';
    return { libelle: m[1].replace('veggie', 'végétarien').replace('boeuf', 'bœuf'), cornet, boite, prix: boite };
  });
  // « 1.00€ (petit sachet) / 2.50€ (grand sachet) »
  const formats = [...p.matchAll(/(\d+[.,]\d{2})\s*€\s*\(([^)]+)\)/g)];
  if (formats.length) return formats.map((m) => ({ libelle: m[2], prix: m[1].replace('.', ',') + '\u00a0€' }));
  return p.split(/,\s*(?=[^\d])/).map((seg) => {
    const m = seg.trim().match(/^(.*?)\s*(\d+[.,]\d{2})\s*€$/);
    if (!m) return null;
    const lib = oe(euro(m[1]).replace(/\s*\/\s*/g, '/')).replace('veggie', 'végétarien').replace(/\//g, ' / ');
    return { libelle: lib, prix: m[2].replace('.', ',') + '\u00a0€' };
  }).filter(Boolean);
}

function plat(p) {
  const m = p.nom.match(/^(\d+)\s*·\s*(.*)$/);
  let nom = m ? m[2] : p.nom;
  const piquant = /\(piquant\)/.test(nom);
  nom = nom.replace(/\s*\(piquant\)/, '');
  const grille = prix(p.prix);
  return { num: m ? m[1] : null, nom: oe(nom), piquant, description: p.description ? propre(p.description) : '', grille };
}
const familles = (carte) => carte.map((f) => ({ id: f.categorie.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-'), titre: f.categorie, plats: f.plats.map(plat) }));

export const nom = d.nom;
export const baseline = d.baseline;
export const email = d.email;
export const traiteur = d.traiteur;
export const commande = d.reservation.url;
export const valeurs = d.valeurs;
export const equipe = d.equipe;
export const carteGrez = familles(d.carte);
export const carteNamur = familles(d.etablissements[1].carte);
export const avis = d.extraits_avis;

const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const heure = (h) => h.replace(/^0?(\d+):(\d{2})$/, (x, a, b) => `${a}\u00a0h${b === '00' ? '' : '\u00a0' + b}`);
const creneau = (c) => c.split('-').map(heure).join(' – ');
function horaires(h) {
  return JOURS.map((j) => {
    const v = h[j];
    if (!v || v === 'fermé') return { jour: j, midi: null, soir: null };
    const cs = v.split(/,\s*/);
    const midi = cs.find((c) => parseInt(c) < 16);
    const soir = cs.find((c) => parseInt(c) >= 16);
    return { jour: j, midi: midi ? creneau(midi) : null, soir: soir ? creneau(soir) : null };
  });
}
const telHref = (t) => 'tel:+32' + t.replace(/\D/g, '').replace(/^0/, '');
const telAff = (t) => t.replace(/\s*\/\s*/, ' ').replace(/^(\d{3}) (\d{2})(\d{2})(\d{2})$/, '$1 $2 $3 $4').replace(/^(\d{3}) (\d{2}) (\d{2}) (\d{2})$/, '$1 $2 $3 $4');

const [eg, en] = d.etablissements;
export const adresses = [
  { id: 'grez', ville: 'Grez-Doiceau', nom: eg.nom, rue: `${d.adresse.rue} ${d.adresse.numero}`, cp: `${d.adresse.cp} ${d.adresse.commune}`,
    tel: telAff(eg.telephone), telHref: telHref(eg.telephone), geo: eg.geo, horaires: horaires(eg.horaires),
    resume: 'mardi soir, du mercredi au dimanche midi et soir, jours fériés inclus', feries: 'ouvert', repere: 'Le long de la chaussée de Wavre, en face du Colruyt.' },
  { id: 'namur', ville: 'Namur', nom: en.nom, rue: 'Rue de la Halle 1', cp: '5000 Namur',
    tel: telAff(en.telephone), telHref: telHref(en.telephone), geo: en.geo, horaires: horaires(en.horaires),
    resume: 'du mardi au samedi, midi et soir, fermé les jours fériés', feries: 'fermé', repere: 'Dans la vieille ville, depuis 2013.' },
];
export const maps = (g) => `https://www.google.com/maps/search/?api=1&query=${g.lat},${g.lon}`;
export const trouve = (carte, num) => carte.flatMap((f) => f.plats).find((p) => p.num === num);
