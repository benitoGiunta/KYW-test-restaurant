// Toutes les données viennent de data/restaurants/yummy-ramen/donnees.json (règle « faits uniquement »).
// Ce module ne fait que normaliser (casse, œ, format fr-BE) et regrouper ; il n'ajoute aucun fait.
import d from '../../../../data/restaurants/yummy-ramen/donnees.json';

const oe = (s) => (s || '').replace(/\boeuf/g, 'œuf').replace(/\bOeuf/g, 'Œuf').replace(/\bboeuf/g, 'bœuf');
const apos = (s) => s.replace(/'/g, '’');
// Fautes de la carte imprimée corrigées à l'affichage (accords, « pc » / « pcs »).
const fautes = (s) => s.replace(/Mochi glace/, 'Mochi glacé').replace(/d'algue$/, "d'algues").replace(/^(Porc|Tofu) 2 pc$/, '$1 (2 pcs)');
const propre = (s) => apos(oe(fautes(s)));

export const nom = d.nom;
export const avis = d.avis.google; // { note, nombre }
export const noteFr = String(avis.note).replace('.', ',');
export const extraits = d.extraits_avis.map((a) => ({ texte: propre(a.texte), date: a.date, source: /Takeaway/.test(a.source) ? 'Takeaway' : null }));

export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const geo = d.geo;
export const telephone = d.telephone; // +32 81 43 50 06
export const telLocal = '0' + d.telephone.replace('+32 ', ''); // 081 43 50 06
export const telHref = 'tel:' + d.telephone.replace(/\s/g, '');
export const commande = d.reservation.url; // commande en ligne
export const facebook = d.reseaux.facebook;
export const autresCanaux = d.reseaux.autre; // « Uber Eats, Too Good To Go (paniers surprise) »
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${geo.lat},${geo.lon}`;

// Horaires : mardi à dimanche identiques, lundi fermé (sauf jours fériés).
const h = d.horaires;
const fr = (plage) => plage.split(', ').map((p) => p.split('-').map((t) => {
  const [hh, mm] = t.split(':');
  return mm === '00' ? `${Number(hh)}\u00a0h` : `${Number(hh)}\u00a0h\u00a0${mm}`;
}).join('\u00a0–\u2060\u00a0'));
const jours = ['mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const identiques = jours.every((j) => h[j] === h.mardi);
if (!identiques) throw new Error('Horaires non identiques : prévoir un tableau (R15).');
export const services = fr(h.mardi); // ['12 h – 15 h 30', '18 h – 22 h 30']
export const horairesPhrase = `Du mardi au dimanche, ${services[0]} et ${services[1]}`;
export const fermeture = 'Fermé le lundi, sauf jours fériés';
export const horairesLigne = `Mar.–dim. ${services.join(' · ')} · lundi fermé, sauf jours fériés`;
// Moyens de paiement annoncés par le site du restaurant (dossier.md).
export const paiement = 'Visa, espèces, sans contact';

// Carte : 7 familles, 89 lignes. Numérotation 1–26 pour ramen et nouilles (ordre de donnees.json).
const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\(.*?\)/g, '').trim().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
const courts = {
  'Ramen (bols)': 'Ramen',
  'Nouilles': 'Nouilles',
  'Menus (ramen + accompagnement)': 'Menus',
  'Suppléments': 'Suppléments',
  'Accompagnements': 'Accompagnements',
  'Desserts': 'Desserts',
  'Boissons': 'Boissons',
};
let n = 0;
export const familles = d.carte.map((f) => {
  const numerotee = f.categorie === 'Ramen (bols)' || f.categorie === 'Nouilles';
  const menus = f.categorie.startsWith('Menus');
  return {
    titre: courts[f.categorie] || f.categorie,
    titreLong: f.categorie.replace('(bols)', '').trim(),
    id: slug(courts[f.categorie] || f.categorie),
    plats: f.plats.map((p) => {
      let no = null;
      let nomPlat = propre(p.nom);
      if (numerotee) no = String(++n);
      if (menus) { const m = nomPlat.match(/^([A-E]) : (.*)$/); if (m) { no = m[1]; nomPlat = m[2]; } }
      const desc = p.description || '';
      return {
        no,
        nom: nomPlat,
        prix: p.prix.replace(' €', '\u00a0€'),
        vegi: /végétarien/.test(desc) || /\bvegi\b|vegan/i.test(nomPlat),
        epice: /épicé/.test(desc) || /épicé/.test(nomPlat),
      };
    }),
  };
});
export const nbLignes = familles.reduce((s, f) => s + f.plats.length, 0);
export const tous = familles.flatMap((f) => f.plats.map((p) => ({ ...p, famille: f.titre })));
export const plat = (debut) => {
  const p = tous.find((x) => x.nom.startsWith(debut));
  if (!p) throw new Error('Plat absent de donnees.json : ' + debut);
  return p;
};
export const famille = (titre) => familles.find((f) => f.titre === titre);
export const vegis = tous.filter((p) => p.vegi && (p.famille === 'Ramen' || p.famille === 'Nouilles'));
export const menuPrix = d.menus[0].prix.replace(' €', '\u00a0€');
export const valeurs = d.valeurs.map((v) => v.replace(/\s*\(site\)/, ''));
export const typeCuisine = d.type_cuisine;
export const siteActuel = d.site_actuel;
