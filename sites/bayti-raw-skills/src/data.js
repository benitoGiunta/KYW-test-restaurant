// Toutes les données viennent de data/restaurants/bayti/donnees.json (règle « faits uniquement »).
// Ce module ne fait que normaliser (casse, œ, prix fr-BE) et regrouper.
import d from '../../../data/restaurants/bayti/donnees.json';

const oe = (s) => (s || '').replace(/\bboeuf\b/g, 'bœuf').replace(/\bBoeuf\b/g, 'Bœuf')
  // Corrections de casse et d'accord des libellés sources (noms et prix inchangés).
  .replace('de Houmous,', 'de houmous,').replace(', Crème de', ', crème de').replace(/d'alep\b/g, "d'Alep").replace('au pistache', 'à la pistache');
const majuscule = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

/** « 7,5 € » → « 7,50 € » ; « 8 € » reste « 8 € » ; null → null. */
export const prix = (p) => {
  if (!p) return null;
  const m = String(p).match(/(\d+)(?:,(\d+))?\s*€/);
  if (!m) return null;
  const dec = m[2] ? ',' + m[2].padEnd(2, '0') : '';
  return `${m[1]}${dec}\u00a0€`;
};

export const nom = d.nom;
export const baseline = d.baseline;
export const devise = 'Deux mondes, une table.';
export const tel = '0492 07 25 76';
export const telHref = 'tel:' + d.telephone;
export const email = d.email;
export const reservation = d.reservation.url;
export const reseaux = { instagram: d.reseaux.instagram, facebook: d.reseaux.facebook };
export const geo = d.geo;
export const adresse = d.adresse;
export const comptoir = d.adresse_comptoir;
export const adresseTexte = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const comptoirTexte = `${d.adresse_comptoir.rue} ${d.adresse_comptoir.numero}, ${d.adresse_comptoir.cp} ${d.adresse_comptoir.commune}`;
export const note = d.avis.google.note ? String(d.avis.google.note).replace('.', ',') : null;
export const avis = d.extraits_avis[0] ? { texte: d.extraits_avis[0].texte, auteur: 'Brenda C., avis Google' } : null;
export const services = d.services;

// Horaires : « restaurant 18:00-21:00 ; comptoir traiteur 11:00-19:00 » → { restaurant: [18, 21], comptoir: [11, 19] }
const h = (s) => s.replace(/^(\d{2}):(\d{2})$/, (_, a, b) => `${+a}\u00a0h${b === '00' ? '' : '\u00a0' + b}`);
const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
export const horaires = jours.map((j) => {
  const v = d.horaires[j] || '';
  const r = v.match(/restaurant (\d{2}:\d{2})-(\d{2}:\d{2})/);
  const c = v.match(/comptoir traiteur (\d{2}:\d{2})-(\d{2}:\d{2})/);
  return {
    jour: j,
    restaurant: r ? `${h(r[1])} – ${h(r[2])}` : null,
    comptoir: c ? `${h(c[1])} – ${h(c[2])}` : null,
    brut: { restaurant: r ? [r[1], r[2]] : null, comptoir: c ? [c[1], c[2]] : null },
  };
});
export const horairesLigne = 'Du mardi au samedi · restaurant 18 h – 21 h · comptoir 11 h – 19 h · fermé dimanche et lundi';

// Menus (formules)
export const menuSoir = { nom: 'Menu 8 services', prix: prix(d.menus[0].prix), texte: 'Le soir, sur place' };
export const menuDecouverte = {
  nom: 'Menu Découverte à emporter',
  prix: prix(d.menus[1].prix),
  unite: 'par personne',
  contenu: d.menus[1].description.split(',').map((s) => majuscule(s.trim())),
};

// Carte du soir : 8 services numérotés
export const services8 = d.carte[0].plats.map((p) => {
  const m = p.nom.match(/^(\d{2})\.\s*(.+)$/);
  return { n: m ? m[1] : '', nom: oe(m ? m[2] : p.nom), description: oe(p.description) };
});

// Carte du comptoir : familles
const titreFamille = (c) => c.split('·').pop().trim();
const idFamille = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
export const familles = d.carte.slice(1).map((c) => {
  const titre = majuscule(titreFamille(c.categorie).toLowerCase().replace('mezzes', 'mezzés'));
  return {
    titre,
    id: idFamille(titre),
    plats: c.plats.map((p) => ({
      nom: oe(majuscule(p.nom)),
      description: p.description ? majuscule(oe(p.description)) : null,
      prix: prix(p.prix),
      piece: p.note === 'achat par pièce',
      regimes: p.regimes || [],
    })),
  };
});

export const trouver = (n) => {
  for (const f of familles) for (const p of f.plats) if (p.nom.toLowerCase() === n.toLowerCase()) return p;
  throw new Error('Plat absent de donnees.json : ' + n);
};

export const horairesSchema = [
  ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
];
