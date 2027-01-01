// Toutes les données du site viennent de data/restaurants/o-poke/donnees.json (aucune autre source de faits).
import d from '../../../data/restaurants/o-poke/donnees.json';

const nbsp = '\u00a0';
export const nom = d.nom; // « O'Poké »
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const geo = d.geo;
export const telHref = `tel:${d.telephone}`;
// +32493998599 → 0493 99 85 99
export const telAffiche = d.telephone.replace(/^\+32(\d{3})(\d{2})(\d{2})(\d{2})$/, '0$1 $2 $3 $4').replace(/ /g, nbsp);
export const commande = (d.reseaux.autre || '').match(/https?:\/\/\S+/)?.[0] || null;
export const typeCuisine = d.type_cuisine;
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${d.geo.lat},${d.geo.lon}`;

// Horaires : « 11:30-14:15, 17:30-21:15 » → [['11 h 30', '14 h 15'], …]
const h = (t) => t.replace(/^0/, '').replace(':', ' h ').replace(' h 00', ' h').replace(/ /g, '\u00a0');
export const jours = Object.entries(d.horaires).map(([jour, v]) => ({
  jour,
  ferme: /ferm/i.test(v),
  services: /ferm/i.test(v) ? [] : v.split(',').map((s) => s.trim().split('-').map(h)),
}));
const ouverts = jours.filter((j) => !j.ferme);
const memes = ouverts.every((j) => JSON.stringify(j.services) === JSON.stringify(ouverts[0].services));
const regulier = memes && ouverts.length;
const Maj = (t) => t.replace(/^./, (c) => c.toUpperCase());
// U+2060 (jointure) : aucune coupure à l'intérieur d'une plage
export const horairesLigne = regulier
  ? `Du ${ouverts[0].jour} au ${ouverts.at(-1).jour}, ${ouverts[0].services.map(([a, b]) => `${a}\u2060–\u2060${b}`).join(' et ')}`
  : 'Horaires sur la page infos';
export const horairesAccueil = regulier
  ? `${Maj(ouverts[0].jour)} à ${ouverts.at(-1).jour}, ${ouverts[0].services.map(([a, b]) => `${a}\u00a0à\u00a0${b}`).join(' et ')}`
  : horairesLigne;

// Carte normalisée
const prix = (p) => (p ? p.replace(/\s*€/, `${nbsp}€`) : null);
const pieces = (n) => n.match(/(\d+) pièces?/)?.[1] || null;
export const carte = d.carte.map((c) => ({
  categorie: c.categorie,
  id: c.categorie.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]+/g, '-').replace(/-$/, ''),
  plats: c.plats.map((p) => {
    const m = p.nom.match(/^(.*?)\s*\((.*)\)\s*$/);
    const nom = p.nom.replace(/^Nems végétarien /, 'Nems végétariens ');
    return { nom, court: (m ? m[1] : p.nom).replace(/^Nems végétarien /, 'Nems végétariens '), precision: m ? m[2] : null, prix: prix(p.prix), pieces: pieces(p.nom) };
  }),
}));
export const famille = (cat) => carte.find((c) => c.categorie === cat);
export const bowls = famille('Poké bowl').plats; // petit, grand
export const bento = famille('Bento').plats[0];
export const entrees = famille('Entrées').plats;
export const sauces = famille('Sauces').plats;
export const nbLignes = carte.reduce((s, c) => s + c.plats.length, 0);

// Seul avis positif exploitable
export const avis = d.extraits_avis.find((a) => a.texte === 'Incroyable') || null;
export const avisAuteur = avis ? (avis.source.match(/client Takeaway\.com, ([^)]+)\)/)?.[1] || null) : null;
