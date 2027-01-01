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

// Horaires : plages de donnees.json, affichées avec la mention « à confirmer ».
const h = d.horaires;
const jours = ['mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const plages = (j) => [...h[j].matchAll(/(\d\d:\d\d)-(\d\d:\d\d)/g)].map((m) => [m[1], m[2]]);
const texte = (j) => plages(j).map(([a, b]) => `de ${Number(a.slice(0, 2))}${nbsp}h à ${Number(b.slice(0, 2))}${nbsp}h`).join(' et ');
export const horairesPhrase = `Mardi ${texte('mardi')}. Du mercredi au samedi ${texte('mercredi')}. Fermé le dimanche et le lundi.`;
export const horairesCourt = `Mar. ${texte('mardi')}. Mer. au sam. ${texte('mercredi')} (à confirmer).`;
export const horairesSchema = jours.flatMap((j, i) => plages(j).map(([opens, closes]) => ({
  '@type': 'OpeningHoursSpecification', dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][i], opens, closes, description: 'À confirmer',
})));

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
  { piste: 'École hôtelière de Namur', detail: 'Diplômé.' },
  { piste: 'L\u2019Air du Temps', detail: 'Liernu' },
  { piste: 'Bon-Bon', detail: 'Bruxelles' },
  { piste: 'Les Terres d\u2019ici', detail: 'La Hulpe' },
  { piste: 'INCORRECT', detail: `Rue Haute Marcelle, depuis le ${'4 juin 2024'}` },
];
export const dateFr = (iso) => iso ? new Date(iso + 'T12:00:00').toLocaleDateString('fr-BE', { day: 'numeric', month: 'long', year: 'numeric' }) : null;
