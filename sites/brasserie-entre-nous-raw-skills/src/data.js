// Toutes les données du site viennent de donnees.json (copie de data/restaurants/brasserie-entre-nous/donnees.json).
// Ce module ne fait que normaliser les formats (fr-BE) ; il n'ajoute aucun fait.
import d from './donnees.json';

const NB = '\u202f'; // espace fine insécable
export const nom = d.nom;
export const adresse = d.adresse;
export const adresseTexte = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const geo = d.geo;
export const email = d.email;
export const reseaux = d.reseaux;
export const reservationUrl = d.reservation.url;
export const positionnement = d.positionnement;
export const google = d.avis?.google?.note ? d.avis.google : null;

// Téléphone : +32 81 22 16 31 → 081 22 16 31 (affichage), tel:+3281221631 (lien).
export const telInternational = d.telephone;
export const tel = d.telephone.replace(/^\+32\s?/, '0');
export const telHref = 'tel:' + d.telephone.replace(/\s/g, '');

// Prix : « 9,90 € » → « 9,90 € » avec espace fine insécable ; null reste null.
export const prix = (p) => (p ? p.replace(/\s*€/, `${NB}€`).trim() : null);
const nombre = (p) => (p ? parseFloat(p.replace(',', '.')) : null);

// Typographie des noms : espaces insécables dans les guillemets, « gr » inexistant (donnees.json utilise g).
const typo = (t) => (t || '').replace(/«\s*/g, '«\u00a0').replace(/\s*»/g, '\u00a0»').replace(/\+\/-\s*/g, '±\u00a0').replace(/(\d)\s*g\)/g, `$1${NB}g)`);

export const rubriques = d.carte.map((r, i) => ({
  id: ['entrees', 'salades', 'brasserie', 'boucher', 'poissons', 'pates'][i] || `rubrique-${i}`,
  titre: r.categorie,
  plats: r.plats.map((p) => ({ nom: typo(p.nom), description: p.description || '', prix: prix(p.prix) })),
}));
export const rubrique = (id) => rubriques.find((r) => r.id === id);
export const nbLignes = rubriques.reduce((s, r) => s + r.plats.length, 0);
const tous = d.carte.flatMap((r) => r.plats.map((p) => nombre(p.prix))).filter((n) => n && n > 5);
const fmt = (n) => n.toFixed(2).replace('.', ',') + `${NB}€`;
export const prixMin = fmt(Math.min(...tous));
export const prixMax = fmt(Math.max(...tous));

// Recherche d'un plat par fragment de nom (sert aux sélections de l'accueil et de la maison, jamais à inventer).
export const plat = (fragment) => {
  for (const r of rubriques) for (const p of r.plats) if (p.nom.toLowerCase().includes(fragment.toLowerCase())) return p;
  throw new Error(`Plat introuvable dans donnees.json : ${fragment}`);
};
export const plats = (filtre) => rubriques.flatMap((r) => r.plats.filter(filtre));

// Horaires : « 09:00-15:30 » → « 9 h – 15 h 30 ».
const heure = (h) => { const [H, M] = h.split(':'); return `${parseInt(H, 10)}${NB}h${M === '00' ? '' : NB + M}`; };
const plage = (v) => (!v || v === 'fermé' ? null : v.split('-').map(heure).join(' – '));
const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
export const horaires = JOURS.map((j) => ({ jour: j, texte: plage(d.horaires[j]), brut: d.horaires[j] }));
// Ligne résumée (pied) : jours consécutifs de même plage regroupés.
const groupes = [];
for (const h of horaires) {
  const g = groupes[groupes.length - 1];
  if (g && g.texte === h.texte) g.fin = h.jour; else groupes.push({ debut: h.jour, fin: h.jour, texte: h.texte });
}
const court = (j) => j.slice(0, 3) + '.';
export const horairesLigne = groupes
  .map((g) => `${g.debut === g.fin ? court(g.debut) : court(g.debut) + '–' + court(g.fin)} ${g.texte ?? 'fermé'}`)
  .join(' · ');
export const joursOuverts = horaires.filter((h) => h.texte);
export const jourFerme = horaires.filter((h) => !h.texte).map((h) => h.jour);

// JSON-LD : plages d'ouverture (champs sûrs).
const EN = { lundi: 'Monday', mardi: 'Tuesday', mercredi: 'Wednesday', jeudi: 'Thursday', vendredi: 'Friday', samedi: 'Saturday', dimanche: 'Sunday' };
export const horairesLd = horaires.filter((h) => h.texte).map((h) => {
  const [o, c] = h.brut.split('-');
  return { '@type': 'OpeningHoursSpecification', dayOfWeek: EN[h.jour], opens: o, closes: c };
});

// Sauces maison : la description de la ligne « Les sauces maison ».
const sauces = plat('sauces maison');
export const saucesListe = sauces.description.split(',').map((s) => s.trim());
export const saucesPrix = sauces.prix;

// Source : data/restaurants/brasserie-entre-nous/dossier.md (« Offre et carte », « Pratique », relevés sur le site du restaurant).
export const accompagnements = 'frites, croquettes, pomme au four, pâtes ou gratin dauphinois';
export const services = [
  ['Terrasse', 'oui'], ['Climatisation', 'oui'], ['Coin fumeurs', 'oui'], ['Plats à emporter', 'oui'],
  ['Événements privés', 'oui'], ['Animaux', 'acceptés'], ['Espèces et sans contact', 'acceptés'],
  ['Visa, MasterCard, Maestro, débit', 'acceptées'], ['Ticket Restaurant', 'accepté'],
];
