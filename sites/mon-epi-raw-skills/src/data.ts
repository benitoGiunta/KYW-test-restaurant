// Toutes les données viennent de data/restaurants/mon-epi/donnees.json (aucun fait ajouté ici).
import R from '../../../data/restaurants/mon-epi/donnees.json';

export { R };
export const nom = 'Monepi Boulangerie';
export const telAffiche = R.telephone.replace('+32 ', '0'); // 0491 18 29 35
export const telLien = 'tel:' + R.telephone.replace(/\s/g, '');
export const facebook = R.reseaux.facebook;
export const adresse = `${R.adresse.rue} ${R.adresse.numero}`;
export const commune = `${R.adresse.cp} Loyers (Namur)`;
export const carteLien = `https://www.openstreetmap.org/?mlat=${R.geo.lat}&mlon=${R.geo.lon}#map=17/${R.geo.lat}/${R.geo.lon}`;
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${R.geo.lat},${R.geo.lon}`;

// R14 : seul le vendredi est connu ; les autres jours ne sont jamais affirmés.
export const horairesLigne = 'Vendredi, 9 h à 18 h';
export const horairesPhrase = 'Le magasin de Loyers est ouvert le vendredi, de 9 h à 18 h.';

const majuscule = (s: string) => s.replace(/^Epeautre/, 'Épeautre').replace(/\bEpeautre\b/g, 'épeautre');
const euro = (p: string) => p.split(/\s*-\s*/).map((x) => `${x.trim()} €`).join(' – ');
const minus = (s: string) => s.replace(/(^|, )([A-ZÉ])(?=[a-zéèû])/g, (_m, a, l) => a + l.toLowerCase());

export interface Produit { nom: string; poids: string | null; composition: string; prix: string; prixBrut: string }

function produit(p: { nom: string; description: string; prix: string }): Produit {
  let d = p.description;
  // le nom répété en tête de description (« Blé complet, 800 g, … ») est retiré
  if (d.startsWith(p.nom + ',')) d = d.slice(p.nom.length + 1).trim();
  let poids: string | null = null;
  const m = d.match(/^((?:\d+ g ou )?\d+ g|Petite ou grande)(?:,| ;)\s*/);
  if (m) { poids = m[1].replace('Petite ou grande', 'petite ou grande'); d = d.slice(m[0].length); }
  return { nom: majuscule(p.nom), poids, composition: minus(d).replace(/'/g, '’').replace(/%/g, ' %').replace(/\s+ %/g, ' %'), prix: euro(p.prix), prixBrut: p.prix };
}

export interface Famille { id: string; titre: string; phrase: string; produits: Produit[] }
const phrases: Record<string, string> = {
  'Pains au levain': 'Le levain bio, la farine, le sel marin, l’eau. Rien d’autre.',
  'Pains à la levure': 'Les mêmes farines, levées à la levure.',
  'Viennoiseries': 'Pâtes à l’épeautre blanc et au beurre.',
  'Petite boulangerie': 'Baguettes, pistolets, ficelles et faluches.',
  'Sans gluten': 'Châtaigne ou quinoa, au levain ou à la levure.',
};
const slug = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]+/g, '-').replace(/-$/, '');
export const familles: Famille[] = R.carte
  .filter((c) => c.plats.length > 0) // « Quiches » est vide : omise
  .map((c) => ({ id: slug(c.categorie), titre: c.categorie, phrase: phrases[c.categorie] ?? '', produits: c.plats.map(produit) }));

export const trouve = (famille: string, nomProduit: string) =>
  familles.find((f) => f.titre === famille)!.produits.find((p) => p.nom === majuscule(nomProduit))!;

export const avis = R.extraits_avis.map((a) => ({
  texte: a.texte
    .replace(/\.\.\./g, '…').replace(/,(?=\S)/g, ', ').replace(/\bl authenticité/, 'l’authenticité')
    .replace(/a l ancienne/, 'à l’ancienne').replace(/Jolie petit/, 'Joli petit').replace(/un lieux/, 'un lieu')
    .replace(/ !/g, '\u00a0!').replace(/\s+…/g, '…'),
  auteur: (a.source.match(/\(([^)]+)\)/)?.[1] ?? '').replace(/^(\S+)\s+(\S).*$/, '$1 $2.'),
}));

export const presse = R.presse.map((p) => ({
  ...p,
  dateFr: p.date ? new Date(p.date).toLocaleDateString('fr-BE', { day: 'numeric', month: 'long', year: 'numeric' }) : null,
}));

export const farines = ['Blé demi-gris', 'Blé blanc', 'Épeautre demi-gris', 'Petit épeautre'];
