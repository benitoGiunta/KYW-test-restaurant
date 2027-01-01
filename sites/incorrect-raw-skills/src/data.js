// Toutes les données viennent de src/data/donnees.json (copie de data/restaurants/incorrect/donnees.json).
// Ici : normalisation d'affichage seulement (format fr-BE, typographie), aucun fait ajouté.
import d from './data/donnees.json';

const nbsp = '\u00a0';
const typo = (s) => (s ?? '')
  .replace(/'/g, '\u2019')
  .replace(/“([^”]*)”/g, `«${nbsp}$1${nbsp}»`)
  .replace(/(\d+,\d{2})(?!\s*€)/g, `$1${nbsp}€`);
const prix = (p) => (p ? String(p).split('/').map((x) => {
  const v = x.trim();
  return (v.includes(',') ? v : `${v},00`) + `${nbsp}€`;
}).join(' / ') : null);

export const nom = 'INCORRECT';
export const nomStyle = d.nom; // INCORЯECT (balises title et JSON-LD)
export const baseline = typo(d.baseline);
export const tel = d.telephone;
export const telHref = 'tel:+32' + d.telephone.replace(/\s/g, '').replace(/^0/, '');
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const geo = d.geo;
export const reservation = d.reservation.url;
export const reseaux = d.reseaux;
export const avisGoogle = d.avis.google;
export const avisTripadvisor = d.avis.tripadvisor;
export const extraits = d.extraits_avis.map((a) => ({ texte: typo(a.texte), auteur: a.source.replace(/^Google \(([^)]+)\).*$/, '$1') }));
export const equipe = d.equipe;
export const presse = d.presse;

export const carte = d.carte.map((c) => ({
  rubrique: typo(c.categorie).replace(/\s*\(accompagnements\)/, ''),
  note: /accompagnements/.test(c.categorie) ? 'Accompagnements' : null,
  id: c.categorie.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  plats: c.plats.map((p) => ({
    nom: typo(p.nom).replace(/\s*\((le [^)]*)\)/, ''),
    mention: (p.nom.match(/\((le [^)]*)\)/) || [])[1] || null,
    description: p.description ? typo(p.description.replace(/^(\d[\d,]*) \/ (\d[\d,]*) \/ (\d[\d,]*)$/, (_, a, b, c2) => `Au verre : ${prix(a)}, ${prix(b)} ou ${prix(c2)}`)) : null,
    prix: prix(p.prix),
  })),
}));
export const nbLignes = carte.reduce((n, c) => n + c.plats.length, 0);
export const plat = (n) => carte.flatMap((c) => c.plats).find((p) => p.nom.startsWith(n));

// Horaires (R14) : donnees.json marque les jours « à confirmer » ; seule la partie concordante
// (fermé dimanche et lundi, service du soir du mardi au samedi de 18 h à 21 h) devient une phrase.
const h = d.horaires;
const soir = ['mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'].every((j) => /18:00-21:00/.test(h[j]));
export const horairesPhrase = soir && h.lundi === 'fermé' && h.dimanche === 'fermé'
  ? 'Du mardi au samedi, le soir de 18 h à 21 h. Fermé le dimanche et le lundi.'
  : 'Horaires du moment sur la réservation en ligne.';
export const horairesCourt = soir ? 'Mar. au sam. soir, 18 h à 21 h' : 'Horaires sur la réservation en ligne';
export const horairesMidi = 'Pour un midi, les tables disponibles sont sur la réservation en ligne.';

// Faits de la maison (donnees.json : histoire, valeurs, specialites)
export const faits = {
  ouverture: '4 juin 2024',
  levain: 'Pâte au levain, reposée 48 heures',
  farine: 'Farine belge des moulins Bodson',
  local: '80 % des ingrédients viennent de producteurs locaux',
  saison: 'Carte renouvelée tous les deux mois, au fil des saisons',
  fermentation: 'Fermentation maison : pains, pickles, lactofermentations, sauces',
  vegetal: 'Une cuisine très végétale',
};
export const parcours = [
  { piste: 'Ancien boulanger', detail: 'Le levain vient de là.' },
  { piste: 'École hôtelière de Namur', detail: 'Diplômé, comme beaucoup de cuisiniers de la ville.' },
  { piste: 'L\u2019Air du Temps', detail: 'Liernu' },
  { piste: 'Bon-Bon', detail: 'Bruxelles' },
  { piste: 'Les Terres d\u2019ici', detail: 'La Hulpe' },
  { piste: 'INCORRECT', detail: `Rue Haute Marcelle, depuis le ${'4 juin 2024'}` },
];
export const dateFr = (iso) => iso ? new Date(iso + 'T12:00:00').toLocaleDateString('fr-BE', { day: 'numeric', month: 'long', year: 'numeric' }) : null;
